(()=>{function $h(){typeof HTMLDialogElement=="function"&&HTMLDialogElement.prototype.showModal||(document.documentElement.classList.add("sin-dialog"),document.querySelectorAll("dialog").forEach(i=>{let e=null;Object.defineProperty(i,"open",{get:()=>i.hasAttribute("open"),configurable:!0}),i.returnValue="",i.showModal=()=>{i.setAttribute("open","")},i.show=i.showModal,i.close=t=>{i.hasAttribute("open")&&(t!==void 0&&(i.returnValue=t),i.removeAttribute("open"),i.dispatchEvent(new Event("close")))},i.addEventListener("click",t=>{e=t.target.closest("button")}),i.addEventListener("submit",t=>{if((t.target.getAttribute("method")||"").toLowerCase()!=="dialog")return;t.preventDefault();let n=t.submitter||e;i.close(n&&n.value||"")})}))}var cc="160",Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Np=1,zm=2,Qn=3,In=0,kt=1,Op=2;var Fi=100;var uc=204,hc=205;var Dp=0,Fm=1,Bm=2,yi=0,km=1,Hm=2,Gm=3,Vm=4,jm=5,Wm=6,qh="attached",$m="detached",Up=300,Rr=301,Cr=302,dc=303,pc=304,Ho=306,ji=1e3,bn=1001,Ma=1002,At=1003,to=1004;var va=1005;var Bt=1006,pu=1007;var Wi=1008;var ki=1009;var fu=1012,zp=1013,vi=1014,ei=1015,Ea=1016,Fp=1017,Bp=1018,Hi=1020;var Sn=1023;var Gi=1026,Lr=1027;var kp=1029;var Hp=1031,Gp=1033,Al=33776,Tl=33777,wl=33778,Rl=33779,Xh=35840,Yh=35841,Zh=35842,Kh=35843,Vp=36196,Jh=37492,Qh=37496,ed=37808,td=37809,nd=37810,id=37811,rd=37812,ad=37813,sd=37814,od=37815,ld=37816,cd=37817,ud=37818,hd=37819,dd=37820,pd=37821,Cl=36492,fd=36494,md=36495;var gd=36284,vd=36285,_d=36286;var Pr=2300,$i=2301,Ll=2302,yd=2400,xd=2401,bd=2402;var jp=0,Go=1,ja=2,Wp=3e3,Vi=3001;var Cn="",nt="srgb",_t="srgb-linear",mu="display-p3",Vo="display-p3-linear",no="linear",tt="srgb",io="rec709",ro="p3";var or=7680;var fc=35044;var Sd="300 es",mc=1035,Ir=2e3,ao=2001,Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,Ar=Math.PI/180,Nr=180/Math.PI;function sn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Lt[255&i]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[255&e]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[63&t|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[255&n]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function gc(i,e){return(i%e+e)%e}function _a(i,e,t){return(1-t)*i+t*e}function vc(i){return(i&i-1)==0&&i!==0}function so(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var jo={DEG2RAD:Ar,RAD2DEG:Nr,generateUUID:sn,clamp:dt,euclideanModulo:gc,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:_a,damp:function(i,e,t,n){return _a(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(gc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Md=i);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Ar},radToDeg:function(i){return i*Nr},isPowerOfTwo:vc,ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:so,setQuaternionFromProperEuler:function(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),m=s((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ze,denormalize:Ln},oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class i{constructor(e,t,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],g=r[0],f=r[3],y=r[6],v=r[1],_=r[4],x=r[7],R=r[2],M=r[5],A=r[8];return a[0]=s*g+o*v+l*R,a[3]=s*f+o*_+l*M,a[6]=s*y+o*x+l*A,a[1]=c*g+u*v+h*R,a[4]=c*f+u*_+h*M,a[7]=c*y+u*x+h*A,a[2]=d*g+p*v+m*R,a[5]=d*f+p*_+m*M,a[8]=d*y+p*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,d=o*l-u*a,p=c*a-s*l,m=t*h+n*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(r*c-u*n)*g,e[2]=(o*n-r*s)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(s*t-n*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Fe;function $p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){let i=Aa("canvas");return i.style.display="block",i}var Ed={};function ya(i){i in Ed||(Ed[i]=!0,console.warn(i))}var Ad=new Fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Td=new Fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bs={[_t]:{transfer:no,primaries:io,toReference:i=>i,fromReference:i=>i},[nt]:{transfer:tt,primaries:io,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Vo]:{transfer:no,primaries:ro,toReference:i=>i.applyMatrix3(Td),fromReference:i=>i.applyMatrix3(Ad)},[mu]:{transfer:tt,primaries:ro,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Td),fromReference:i=>i.applyMatrix3(Ad).convertLinearToSRGB()}},Xm=new Set([_t,Vo]),Ye={enabled:!0,_workingColorSpace:_t,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Xm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=bs[e].toReference;return(0,bs[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return bs[i].primaries},getTransfer:function(i){return i===Cn?no:bs[i].transfer}};function Tr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Il(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var lr,oo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=Aa("canvas")),lr.width=e.width,lr.height=e.height;let n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Tr(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Tr(t[n]/255)):t[n]=Tr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=sn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Nl(r[s].image)):a.push(Nl(r[s]))}else a=Nl(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,It=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=sn(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(ya("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Vi?nt:Cn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Up)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ya("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nt?Vi:Wp}set encoding(e){ya("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Vi?nt:Cn}};It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=Up,It.DEFAULT_ANISOTROPY=1;var Je=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],m=l[9],g=l[2],f=l[6],y=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,R=(y+1)/2,M=(u+d)/4,A=(h+g)/4,O=(m+f)/4;return _>x&&_>R?_<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(_),r=M/n,a=A/n):x>R?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=O/r):R<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),n=A/a,r=O/a),this.set(n,r,a,t),this}let v=Math.sqrt((f-m)*(f-m)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Nn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(ya("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Vi?nt:Cn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new It(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new lo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yc=class extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=a[s+0],p=a[s+1],m=a[s+2],g=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=u,void(e[t+3]=h);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(h!==g||l!==d||c!==p||u!==m){let f=1-o,y=l*d+c*p+u*m+h*g,v=y>=0?1:-1,_=1-y*y;if(_>Number.EPSILON){let R=Math.sqrt(_),M=Math.atan2(R,y*v);f=Math.sin(f*M)/R,o=Math.sin(o*M)/R}let x=o*v;if(l=l*f+d*x,c=c*f+p*x,u=u*f+m*x,h=h*f+g*x,f===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+u*h+l*p-c*d,e[t+1]=l*m+u*d+c*h-o*p,e[t+2]=c*m+u*p+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(a/2),d=l(n/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"YZX":this._x=d*u*h+c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h-d*p*m;break;case"XZY":this._x=d*u*h-c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=s*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(a),n*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+l*c+s*h-o*u,this.y=n+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new S,wd=new Nt,Ot=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,vn):vn.fromBufferAttribute(a,s),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Ms.subVectors(this.max,ca),cr.subVectors(e.a,ca),ur.subVectors(e.b,ca),hr.subVectors(e.c,ca),ui.subVectors(ur,cr),hi.subVectors(hr,ur),Ni.subVectors(cr,hr);let t=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-Ni.z,Ni.y,ui.z,0,-ui.x,hi.z,0,-hi.x,Ni.z,0,-Ni.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-Ni.y,Ni.x,0];return!!Dl(t,cr,ur,hr,Ms)&&(t=[1,0,0,0,1,0,0,0,1],!!Dl(t,cr,ur,hr,Ms)&&(Es.crossVectors(ui,hi),t=[Es.x,Es.y,Es.z],Dl(t,cr,ur,hr,Ms)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(vn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qn=[new S,new S,new S,new S,new S,new S,new S,new S],vn=new S,Ss=new Ot,cr=new S,ur=new S,hr=new S,ui=new S,hi=new S,Ni=new S,ca=new S,Ms=new S,Es=new S,Oi=new S;function Dl(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Oi.fromArray(i,a);let o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Km=new Ot,ua=new S,Ul=new S,Ht=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(ua,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Ul)),this.expandByPoint(ua.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new S,zl=new S,As=new S,di=new S,Fl=new S,Ts=new S,Bl=new S,ni=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zl.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),di.copy(this.origin).sub(zl);let a=.5*e.distanceTo(t),s=-this.direction.dot(As),o=di.dot(this.direction),l=-di.dot(As),c=di.lengthSq(),u=Math.abs(1-s*s),h,d,p,m;if(u>0)if(h=s*l-o,d=s*o-l,m=a*u,h>=0)if(d>=-m)if(d<=m){let g=1/u;h*=g,d*=g,p=h*(h+s*d+2*o)+d*(s*h+d+2*l)+c}else d=a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-s*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(h=Math.max(0,-(s*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c);else d=s>0?-a:a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(zl).addScaledVector(As,d),p}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),r=Xn.dot(Xn)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,r,a){Fl.subVectors(t,e),Ts.subVectors(n,e),Bl.crossVectors(Fl,Ts);let s,o=this.direction.dot(Bl);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}di.subVectors(this.origin,e);let l=s*this.direction.dot(Ts.crossVectors(di,Ts));if(l<0)return null;let c=s*this.direction.dot(Fl.cross(di));if(c<0||l+c>o)return null;let u=-s*di.dot(Bl);return u<0?null:this.at(u/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(e,t,n,r,a,s,o,l,c,u,h,d,p,m,g,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,h,d,p,m,g,f)}set(e,t,n,r,a,s,o,l,c,u,h,d,p,m,g,f){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=a,y[5]=s,y[9]=o,y[13]=l,y[2]=c,y[6]=u,y[10]=h,y[14]=d,y[3]=p,y[7]=m,y[11]=g,y[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),a=1/dr.setFromMatrixColumn(e,1).length(),s=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=s*u,p=s*h,m=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,m=c*u,g=c*h;t[0]=d+g*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,m=c*u,g=c*h;t[0]=d-g*o,t[4]=-s*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*u,t[9]=g-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*u,p=s*h,m=o*u,g=o*h;t[0]=l*u,t[4]=m*c-p,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,g=o*c;t[0]=l*u,t[4]=g-d*h,t[8]=m*h+p,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+m,t[10]=d-g*h}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=s*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Qm)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),pi.crossVectors(n,Xt),pi.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),pi.crossVectors(n,Xt)),pi.normalize(),ws.crossVectors(Xt,pi),r[0]=pi.x,r[4]=ws.x,r[8]=Xt.x,r[1]=pi.y,r[5]=ws.y,r[9]=Xt.y,r[2]=pi.z,r[6]=ws.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],g=n[6],f=n[10],y=n[14],v=n[3],_=n[7],x=n[11],R=n[15],M=r[0],A=r[4],O=r[8],I=r[12],U=r[1],Z=r[5],C=r[9],q=r[13],j=r[2],ue=r[6],ve=r[10],se=r[14],Y=r[3],ie=r[7],k=r[11],ee=r[15];return a[0]=s*M+o*U+l*j+c*Y,a[4]=s*A+o*Z+l*ue+c*ie,a[8]=s*O+o*C+l*ve+c*k,a[12]=s*I+o*q+l*se+c*ee,a[1]=u*M+h*U+d*j+p*Y,a[5]=u*A+h*Z+d*ue+p*ie,a[9]=u*O+h*C+d*ve+p*k,a[13]=u*I+h*q+d*se+p*ee,a[2]=m*M+g*U+f*j+y*Y,a[6]=m*A+g*Z+f*ue+y*ie,a[10]=m*O+g*C+f*ve+y*k,a[14]=m*I+g*q+f*se+y*ee,a[3]=v*M+_*U+x*j+R*Y,a[7]=v*A+_*Z+x*ue+R*ie,a[11]=v*O+_*C+x*ve+R*k,a[15]=v*I+_*q+x*se+R*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14];return e[3]*(+a*l*h-r*c*h-a*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*u-a*l*u)+e[11]*(+t*c*h-t*o*p-a*s*h+n*s*p+a*o*u-n*c*u)+e[15]*(-r*o*u-t*l*h+t*o*d+r*s*h-n*s*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],y=e[15],v=h*f*c-g*d*c+g*l*p-o*f*p-h*l*y+o*d*y,_=m*d*c-u*f*c-m*l*p+s*f*p+u*l*y-s*d*y,x=u*g*c-m*h*c+m*o*p-s*g*p-u*o*y+s*h*y,R=m*h*l-u*g*l-m*o*d+s*g*d+u*o*f-s*h*f,M=t*v+n*_+r*x+a*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=v*A,e[1]=(g*d*a-h*f*a-g*r*p+n*f*p+h*r*y-n*d*y)*A,e[2]=(o*f*a-g*l*a+g*r*c-n*f*c-o*r*y+n*l*y)*A,e[3]=(h*l*a-o*d*a-h*r*c+n*d*c+o*r*p-n*l*p)*A,e[4]=_*A,e[5]=(u*f*a-m*d*a+m*r*p-t*f*p-u*r*y+t*d*y)*A,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*y-t*l*y)*A,e[7]=(s*d*a-u*l*a+u*r*c-t*d*c-s*r*p+t*l*p)*A,e[8]=x*A,e[9]=(m*h*a-u*g*a-m*n*p+t*g*p+u*n*y-t*h*y)*A,e[10]=(s*g*a-m*o*a+m*n*c-t*g*c-s*n*y+t*o*y)*A,e[11]=(u*o*a-s*h*a-u*n*c+t*h*c+s*n*p-t*o*p)*A,e[12]=R*A,e[13]=(u*g*r-m*h*r+m*n*d-t*g*d-u*n*f+t*h*f)*A,e[14]=(m*o*r-s*g*r-m*n*l+t*g*l+s*n*f-t*o*f)*A,e[15]=(s*h*r-u*o*r+u*n*l-t*h*l-s*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,d=a*c,p=a*u,m=a*h,g=s*u,f=s*h,y=o*h,v=l*c,_=l*u,x=l*h,R=n.x,M=n.y,A=n.z;return r[0]=(1-(g+y))*R,r[1]=(p+x)*R,r[2]=(m-_)*R,r[3]=0,r[4]=(p-x)*M,r[5]=(1-(d+y))*M,r[6]=(f+v)*M,r[7]=0,r[8]=(m+_)*A,r[9]=(f-v)*A,r[10]=(1-(d+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=dr.set(r[0],r[1],r[2]).length(),s=dr.set(r[4],r[5],r[6]).length(),o=dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],_n.copy(this);let l=1/a,c=1/s,u=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),u=2*a/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,m;if(o===Ir)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==ao)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(s-a),d=(t+e)*c,p=(n+r)*u,m,g;if(o===Ir)m=(s+a)*h,g=-2*h;else{if(o!==ao)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*h,g=-1*h}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new S,_n=new we,Jm=new S(0,0,0),Qm=new S(1,1,1),pi=new S,ws=new S,Xt=new S,Rd=new we,Cd=new Nt,uo=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};uo.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},eg=0,Ld=new S,pr=new Nt,Yn=new we,Rs=new S,ha=new S,tg=new S,ng=new Nt,Pd=new S(1,0,0),Id=new S(0,1,0),Nd=new S(0,0,1),ig={type:"added"},rg={type:"removed"},ot=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new S,t=new uo,n=new Nt,r=new S(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new Fe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Nd,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rs.copy(e):Rs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ha,Rs,this.up):Yn.lookAt(Rs,ha,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(Yn),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ig)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let a=t[n];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ot.DEFAULT_UP=new S(0,1,0),ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new S,Zn=new S,kl=new S,Kn=new S,fr=new S,mr=new S,Od=new S,Hl=new S,Gl=new S,Vl=new S,Cs=!1,Bi=class i{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yn.subVectors(e,t),r.cross(yn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){yn.subVectors(r,t),Zn.subVectors(n,t),kl.subVectors(e,t);let s=yn.dot(yn),o=yn.dot(Zn),l=yn.dot(kl),c=Zn.dot(Zn),u=Zn.dot(kl),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,m=(s*u-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)!==null&&Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getUV(e,t,n,r,a,s,o,l){return Cs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cs=!0),this.getInterpolation(e,t,n,r,a,s,o,l)}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kn.x),l.addScaledVector(s,Kn.y),l.addScaledVector(o,Kn.z),l)}static isFrontFacing(e,t,n,r){return yn.subVectors(n,t),Zn.subVectors(e,t),yn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),.5*yn.cross(Zn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,a){return Cs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cs=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;fr.subVectors(r,n),mr.subVectors(a,n),Hl.subVectors(e,n);let l=fr.dot(Hl),c=mr.dot(Hl);if(l<=0&&c<=0)return t.copy(n);Gl.subVectors(e,r);let u=fr.dot(Gl),h=mr.dot(Gl);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(n).addScaledVector(fr,s);Vl.subVectors(e,a);let p=fr.dot(Vl),m=mr.dot(Vl);if(m>=0&&p<=m)return t.copy(a);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(mr,o);let f=u*m-p*h;if(f<=0&&h-u>=0&&p-m>=0)return Od.subVectors(a,r),o=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(Od,o);let y=1/(f+g+d);return s=g*y,o=d*y,t.copy(n).addScaledVector(fr,s).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=gc(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=jl(s,a,e+1/3),this.g=jl(s,a,e),this.b=jl(s,a,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=nt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){let n=qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Il(e.r),this.g=Il(e.g),this.b=Il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return Ye.fromWorkingColorSpace(Pt.copy(this),e),65536*Math.round(dt(255*Pt.r,0,255))+256*Math.round(dt(255*Pt.g,0,255))+Math.round(dt(255*Pt.b,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,a=Pt.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=nt){Ye.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Ls);let n=_a(fi.h,Ls.h,t),r=_a(fi.s,Ls.s,t),a=_a(fi.l,Ls.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Te;Te.NAMES=qp;var ag=0,Zt=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=1,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=hc,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uc&&(n.blendSrc=this.blendSrc),this.blendDst!==hc&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},e_=sg();function sg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var ht=new S,Ps=new oe,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ze(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),r=Ze(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),r=Ze(r,this.array),a=Ze(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fc&&(e.usage=this.usage),e}};var ho=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var og=0,rn=new we,Wl=new ot,gr=new S,Yt=new Ot,da=new Ot,Mt=new S,it=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($p(e)?po:ho)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Fe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Pe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Yt.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new S,1/0);if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];da.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Yt.min,da.min),Yt.expandByPoint(Mt),Mt.addVectors(Yt.max,da.max),Yt.expandByPoint(Mt)):(Yt.expandByPoint(da.min),Yt.expandByPoint(da.max))}Yt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Mt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Mt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mt.fromBufferAttribute(o,c),l&&(gr.fromBufferAttribute(e,c),Mt.add(gr)),r=Math.max(r,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let U=0;U<o;U++)c[U]=new S,u[U]=new S;let h=new S,d=new S,p=new S,m=new oe,g=new oe,f=new oe,y=new S,v=new S;function _(U,Z,C){h.fromArray(r,3*U),d.fromArray(r,3*Z),p.fromArray(r,3*C),m.fromArray(s,2*U),g.fromArray(s,2*Z),f.fromArray(s,2*C),d.sub(h),p.sub(h),g.sub(m),f.sub(m);let q=1/(g.x*f.y-f.x*g.y);isFinite(q)&&(y.copy(d).multiplyScalar(f.y).addScaledVector(p,-g.y).multiplyScalar(q),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-f.x).multiplyScalar(q),c[U].add(y),c[Z].add(y),c[C].add(y),u[U].add(v),u[Z].add(v),u[C].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let U=0,Z=x.length;U<Z;++U){let C=x[U],q=C.start;for(let j=q,ue=q+C.count;j<ue;j+=3)_(n[j+0],n[j+1],n[j+2])}let R=new S,M=new S,A=new S,O=new S;function I(U){A.fromArray(a,3*U),O.copy(A);let Z=c[U];R.copy(Z),R.sub(A.multiplyScalar(A.dot(Z))).normalize(),M.crossVectors(O,Z);let C=M.dot(u[U])<0?-1:1;l[4*U]=R.x,l[4*U+1]=R.y,l[4*U+2]=R.z,l[4*U+3]=C}for(let U=0,Z=x.length;U<Z;++U){let C=x[U],q=C.start;for(let j=q,ue=q+C.count;j<ue;j+=3)I(n[j+0]),I(n[j+1]),I(n[j+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new S,a=new S,s=new S,o=new S,l=new S,c=new S,u=new S,h=new S;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*u;for(let y=0;y<u;y++)d[m++]=c[p++]}return new vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let d=e(c[u],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new we,Di=new ni,Is=new Ht,Ud=new S,vr=new S,_r=new S,yr=new S,$l=new S,Ns=new S,Os=new oe,Ds=new oe,Us=new oe,zd=new S,Fd=new S,Bd=new S,zs=new S,Fs=new S,pt=class extends ot{constructor(e=new it,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ns.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&($l.fromBufferAttribute(h,e),s?Ns.addScaledVector($l,u):Ns.addScaledVector($l.sub(t),u))}t.add(Ns)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(a),Di.copy(e.ray).recast(e.near),Is.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Is,Ud)===null||Di.origin.distanceToSquared(Ud)>(e.far-e.near)**2))return;Dd.copy(a).invert(),Di.copy(e.ray).applyMatrix4(Dd),n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Di)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],y=s[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)r=Bs(this,y,e,n,c,u,h,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)r=Bs(this,s,e,n,c,u,h,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],y=s[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)r=Bs(this,y,e,n,c,u,h,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)r=Bs(this,s,e,n,c,u,h,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Bs(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,vr),i.getVertexPosition(l,_r),i.getVertexPosition(c,yr);let u=function(h,d,p,m,g,f,y,v){let _;if(_=d.side===kt?m.intersectTriangle(y,f,g,!0,v):m.intersectTriangle(g,f,y,d.side===In,v),_===null)return null;Fs.copy(v),Fs.applyMatrix4(h.matrixWorld);let x=p.ray.origin.distanceTo(Fs);return x<p.near||x>p.far?null:{distance:x,point:Fs.clone(),object:h}}(i,e,t,n,vr,_r,yr,zs);if(u){r&&(Os.fromBufferAttribute(r,o),Ds.fromBufferAttribute(r,l),Us.fromBufferAttribute(r,c),u.uv=Bi.getInterpolation(zs,vr,_r,yr,Os,Ds,Us,new oe)),a&&(Os.fromBufferAttribute(a,o),Ds.fromBufferAttribute(a,l),Us.fromBufferAttribute(a,c),u.uv1=Bi.getInterpolation(zs,vr,_r,yr,Os,Ds,Us,new oe),u.uv2=u.uv1),s&&(zd.fromBufferAttribute(s,o),Fd.fromBufferAttribute(s,l),Bd.fromBufferAttribute(s,c),u.normal=Bi.getInterpolation(zs,vr,_r,yr,zd,Fd,Bd,new S),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new S,materialIndex:0};Bi.getNormal(vr,_r,yr,h.normal),u.face=h}return u}var Or=class i extends it{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=0,p=0;function m(g,f,y,v,_,x,R,M,A,O,I){let U=x/A,Z=R/O,C=x/2,q=R/2,j=M/2,ue=A+1,ve=O+1,se=0,Y=0,ie=new S;for(let k=0;k<ve;k++){let ee=k*Z-q;for(let fe=0;fe<ue;fe++){let T=fe*U-C;ie[g]=T*v,ie[f]=ee*_,ie[y]=j,c.push(ie.x,ie.y,ie.z),ie[g]=0,ie[f]=0,ie[y]=M>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(fe/A),h.push(1-k/O),se+=1}}for(let k=0;k<O;k++)for(let ee=0;ee<A;ee++){let fe=d+ee+ue*k,T=d+ee+ue*(k+1),E=d+(ee+1)+ue*(k+1),F=d+(ee+1)+ue*k;l.push(fe,T,F),l.push(T,E,F),Y+=6}o.addGroup(p,Y,I),p+=Y,d+=se}m("z","y","x",-1,-1,n,t,e,s,a,0),m("z","y","x",1,-1,n,t,-e,s,a,1),m("x","z","y",1,1,e,n,t,r,s,2),m("x","z","y",1,-1,e,n,-t,r,s,3),m("x","y","z",1,-1,e,t,n,r,a,4),m("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Dr(i[t]);for(let r in n)e[r]=n[r]}return e}function Xp(i){return i.getRenderTarget()===null?i.outputColorSpace:Ye.workingColorSpace}var lg={clone:Dr,merge:Ut},ii=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wa=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends wa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Nr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ar*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Nr*Math.atan(Math.tan(.5*Ar*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ar*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xr=-90,xc=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gt(xr,1,e,t);r.layers=this.layers,this.add(r);let a=new gt(xr,1,e,t);a.layers=this.layers,this.add(a);let s=new gt(xr,1,e,t);s.layers=this.layers,this.add(s);let o=new gt(xr,1,e,t);o.layers=this.layers,this.add(o);let l=new gt(xr,1,e,t);l.layers=this.layers,this.add(l);let c=new gt(xr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ir)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ao)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fo=class extends It{constructor(e,t,n,r,a,s,o,l,c,u){super(e=e!==void 0?e:[],t=t!==void 0?t:Rr,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bc=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(ya("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Vi?nt:Cn),this.texture=new fo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Or(5,5,5),a=new ii({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:0});a.uniforms.tEquirect.value=t;let s=new pt(r,a),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Bt),new xc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},ql=new S,cg=new S,ug=new Fe,xn=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ql.subVectors(n,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ug.getNormalMatrix(e),r=this.coplanarPoint(ql).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Ht,ks=new S,Ur=class{constructor(e=new xn,t=new xn,n=new xn,r=new xn,a=new xn,s=new xn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],p=r[8],m=r[9],g=r[10],f=r[11],y=r[12],v=r[13],_=r[14],x=r[15];if(n[0].setComponents(l-a,d-c,f-p,x-y).normalize(),n[1].setComponents(l+a,d+c,f+p,x+y).normalize(),n[2].setComponents(l+s,d+u,f+m,x+v).normalize(),n[3].setComponents(l-s,d-u,f-m,x-v).normalize(),n[4].setComponents(l-o,d-h,f-g,x-_).normalize(),t===Ir)n[5].setComponents(l+o,d+h,f+g,x+_).normalize();else{if(t!==ao)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,h,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ks.x=r.normal.x>0?e.max.x:e.min.x,ks.y=r.normal.y>0?e.max.y:e.min.y,ks.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yp(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function hg(i,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),n.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=n.get(r);a&&(i.deleteBuffer(a.buffer),n.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=n.get(r);return void((!o||o.version<r.version)&&n.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=n.get(r);if(s===void 0)n.set(r,function(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer(),p;if(i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback(),c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=i.HALF_FLOAT}else p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=i.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let u=l.array,h=l._updateRange,d=l.updateRanges;if(i.bindBuffer(c,o),h.count===-1&&d.length===0&&i.bufferSubData(c,0,u),d.length!==0){for(let p=0,m=d.length;p<m;p++){let g=d[p];t?i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count):i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u.subarray(g.start,g.start+g.count))}l.clearUpdateRanges()}h.count!==-1&&(t?i.bufferSubData(c,h.offset*u.BYTES_PER_ELEMENT,u,h.offset,h.count):i.bufferSubData(c,h.offset*u.BYTES_PER_ELEMENT,u.subarray(h.offset,h.offset+h.count)),h.count=-1),l.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var mo=class i extends it{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let y=0;y<u;y++){let v=y*d-s;for(let _=0;_<c;_++){let x=_*h-a;m.push(x,-v,0),g.push(0,0,1),f.push(_/o),f.push(1-y/l)}}for(let y=0;y<l;y++)for(let v=0;v<o;v++){let _=v+c*y,x=v+c*(y+1),R=v+1+c*(y+1),M=v+1+c*y;p.push(_,x,M),p.push(x,R,M)}this.setIndex(p),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},De={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},de={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Rn={basic:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Ut([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Ut([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Ut([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Ut([de.points,de.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Ut([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Ut([de.common,de.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Ut([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Ut([de.sprite,de.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Ut([de.common,de.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Ut([de.lights,de.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Rn.physical={uniforms:Ut([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Hs={r:0,b:0,g:0};function dg(i,e,t,n,r,a,s){let o=new Te(0),l,c,u=a===!0?0:1,h=null,d=0,p=null;function m(g,f){g.getRGB(Hs,Xp(i)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,f,s)}return{getClearColor:function(){return o},setClearColor:function(g,f=1){o.set(g),u=f,m(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(g){u=g,m(o,u)},render:function(g,f){let y=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?m(o,u):v&&v.isColor&&(m(v,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ho)?(c===void 0&&(c=new pt(new Or(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Dr(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==tt,h===v&&d===v.version&&p===i.toneMapping||(c.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pt(new mo(2,2),new ii({name:"BackgroundMaterial",uniforms:Dr(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(v.colorSpace)!==tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),h===v&&d===v.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function pg(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||a!==null,o={},l=p(null),c=l,u=!1;function h(R){return n.isWebGL2?i.bindVertexArray(R):a.bindVertexArrayOES(R)}function d(R){return n.isWebGL2?i.deleteVertexArray(R):a.deleteVertexArrayOES(R)}function p(R){let M=[],A=[],O=[];for(let I=0;I<r;I++)M[I]=0,A[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:A,attributeDivisors:O,object:R,attributes:{},index:null}}function m(){let R=c.newAttributes;for(let M=0,A=R.length;M<A;M++)R[M]=0}function g(R){f(R,0)}function f(R,M){let A=c.newAttributes,O=c.enabledAttributes,I=c.attributeDivisors;A[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),I[R]!==M&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,M),I[R]=M)}function y(){let R=c.newAttributes,M=c.enabledAttributes;for(let A=0,O=M.length;A<O;A++)M[A]!==R[A]&&(i.disableVertexAttribArray(A),M[A]=0)}function v(R,M,A,O,I,U,Z){Z===!0?i.vertexAttribIPointer(R,M,A,I,U):i.vertexAttribPointer(R,M,A,O,I,U)}function _(){x(),u=!0,c!==l&&(c=l,h(c.object))}function x(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(R,M,A,O,I){let U=!1;if(s){let Z=function(C,q,j){let ue=j.wireframe===!0,ve=o[C.id];ve===void 0&&(ve={},o[C.id]=ve);let se=ve[q.id];se===void 0&&(se={},ve[q.id]=se);let Y=se[ue];return Y===void 0&&(Y=p(n.isWebGL2?i.createVertexArray():a.createVertexArrayOES()),se[ue]=Y),Y}(O,A,M);c!==Z&&(c=Z,h(c.object)),U=function(C,q,j,ue){let ve=c.attributes,se=q.attributes,Y=0,ie=j.getAttributes();for(let k in ie)if(ie[k].location>=0){let ee=ve[k],fe=se[k];if(fe===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),ee===void 0||ee.attribute!==fe||fe&&ee.data!==fe.data)return!0;Y++}return c.attributesNum!==Y||c.index!==ue}(R,O,A,I),U&&function(C,q,j,ue){let ve={},se=q.attributes,Y=0,ie=j.getAttributes();for(let k in ie)if(ie[k].location>=0){let ee=se[k];ee===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor));let fe={};fe.attribute=ee,ee&&ee.data&&(fe.data=ee.data),ve[k]=fe,Y++}c.attributes=ve,c.attributesNum=Y,c.index=ue}(R,O,A,I)}else{let Z=M.wireframe===!0;c.geometry===O.id&&c.program===A.id&&c.wireframe===Z||(c.geometry=O.id,c.program=A.id,c.wireframe=Z,U=!0)}I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(U||u)&&(u=!1,function(Z,C,q,j){if(n.isWebGL2===!1&&(Z.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let ue=j.attributes,ve=q.getAttributes(),se=C.defaultAttributeValues;for(let Y in ve){let ie=ve[Y];if(ie.location>=0){let k=ue[Y];if(k===void 0&&(Y==="instanceMatrix"&&Z.instanceMatrix&&(k=Z.instanceMatrix),Y==="instanceColor"&&Z.instanceColor&&(k=Z.instanceColor)),k!==void 0){let ee=k.normalized,fe=k.itemSize,T=t.get(k);if(T===void 0)continue;let E=T.buffer,F=T.type,J=T.bytesPerElement,P=n.isWebGL2===!0&&(F===i.INT||F===i.UNSIGNED_INT||k.gpuType===zp);if(k.isInterleavedBufferAttribute){let X=k.data,N=X.stride,D=k.offset;if(X.isInstancedInterleavedBuffer){for(let H=0;H<ie.locationSize;H++)f(ie.location+H,X.meshPerAttribute);Z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<ie.locationSize;H++)g(ie.location+H);i.bindBuffer(i.ARRAY_BUFFER,E);for(let H=0;H<ie.locationSize;H++)v(ie.location+H,fe/ie.locationSize,F,ee,N*J,(D+fe/ie.locationSize*H)*J,P)}else{if(k.isInstancedBufferAttribute){for(let X=0;X<ie.locationSize;X++)f(ie.location+X,k.meshPerAttribute);Z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<ie.locationSize;X++)g(ie.location+X);i.bindBuffer(i.ARRAY_BUFFER,E);for(let X=0;X<ie.locationSize;X++)v(ie.location+X,fe/ie.locationSize,F,ee,fe*J,fe/ie.locationSize*X*J,P)}}else if(se!==void 0){let ee=se[Y];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(ie.location,ee);break;case 3:i.vertexAttrib3fv(ie.location,ee);break;case 4:i.vertexAttrib4fv(ie.location,ee);break;default:i.vertexAttrib1fv(ie.location,ee)}}}}y()}(R,M,A,O),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:_,resetDefaultState:x,dispose:function(){_();for(let R in o){let M=o[R];for(let A in M){let O=M[A];for(let I in O)d(O[I].object),delete O[I];delete M[A]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let M=o[R.id];for(let A in M){let O=M[A];for(let I in O)d(O[I].object),delete O[I];delete M[A]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let M in o){let A=o[M];if(A[R.id]===void 0)continue;let O=A[R.id];for(let I in O)d(O[I].object),delete O[I];delete A[R.id]}},initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function fg(i,e,t,n){let r=n.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){i.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,u;if(r)c=i,u="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[u](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<l;u++)this.render(s[u],o[u]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let u=0;for(let h=0;h<l;h++)u+=o[h];t.update(u,a,1)}}}function mg(i,e,t){let n;function r(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=h>0,_=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:v&&_,maxSamples:a?i.getParameter(i.MAX_SAMPLES):0}}function gg(i){let e=this,t=null,n=0,r=!1,a=!1,s=new xn,o=new Fe,l={value:null,needsUpdate:!1};function c(u,h,d,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=d;v!==m;++v,_+=4)s.copy(u[v]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!r||p===null||p.length===0||a&&!g)a?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let y=a?0:n,v=4*y,_=f.clippingState||null;l.value=_,_=c(p,h,v,d);for(let x=0;x!==v;++x)_[x]=t[x];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}}}function vg(i){let e=new WeakMap;function t(r,a){return a===dc?r.mapping=Rr:a===pc&&(r.mapping=Cr),r}function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===dc||a===pc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new bc(s.height/2);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var zr=class extends wa{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kd=[.125,.215,.35,.446,.526,.582],pa=20,Xl=new zr,Hd=new Te,Yl=null,Zl=0,Kl=0,zi=(1+Math.sqrt(5))/2,br=1/zi,Gd=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,zi,br),new S(0,zi,-br),new S(br,0,zi),new S(-br,0,zi),new S(zi,br,0),new S(-zi,br,0)],go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Zl,Kl),e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Ea,format:Sn,colorSpace:_t,depthBuffer:!1},r=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(s){let o=[],l=[],c=[],u=s,h=s-4+1+kd.length;for(let d=0;d<h;d++){let p=Math.pow(2,u);l.push(p);let m=1/p;d>s-4?m=kd[d-s+4-1]:d===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,y=1+g,v=[f,f,y,f,y,y,f,f,y,y,f,y],_=6,x=6,R=3,M=2,A=1,O=new Float32Array(R*x*_),I=new Float32Array(M*x*_),U=new Float32Array(A*x*_);for(let C=0;C<_;C++){let q=C%3*2/3-1,j=C>2?0:-1,ue=[q,j,0,q+2/3,j,0,q+2/3,j+1,0,q,j,0,q+2/3,j+1,0,q,j+1,0];O.set(ue,R*x*C),I.set(v,M*x*C);let ve=[C,C,C,C,C,C];U.set(ve,A*x*C)}let Z=new it;Z.setAttribute("position",new vt(O,R)),Z.setAttribute("uv",new vt(I,M)),Z.setAttribute("faceIndex",new vt(U,A)),o.push(Z),u>4&&u--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(a)),this._blurMaterial=function(s,o,l){let c=new Float32Array(pa),u=new S(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:pa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:gu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(a,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,r){let a=new gt(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,u=l.toneMapping;l.getClearColor(Hd),l.toneMapping=yi,l.autoClear=!1;let h=new Kt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),d=new pt(new Or,h),p=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,p=!0):(h.color.copy(Hd),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(a.up.set(0,s[g],0),a.lookAt(o[g],0,0)):f===1?(a.up.set(0,0,s[g]),a.lookAt(0,o[g],0)):(a.up.set(0,s[g],0),a.lookAt(0,0,o[g]));let y=this._cubeSize;Gs(r,f*y,g>2?y:0,y,y),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=u,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Rr||e.mapping===Cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new pt(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Gs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,Xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Gd[(r-1)%Gd.length];this._blur(e,r-1,r,a,s)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new pt(this._lodPlanes[r],c),h=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,g=isFinite(a)?1+Math.floor(3*m):pa;g>pa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],y=0;for(let x=0;x<pa;++x){let R=x/m,M=Math.exp(-R*R/2);f.push(M),x===0?y+=M:x<g&&(y+=2*M)}for(let x=0;x<f.length;x++)f[x]=f[x]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let _=this._sizeLods[r];Gs(t,3*_*(r>v-4?r-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(u,Xl)}};function Vd(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function jd(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wd(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function _g(i){let e=new WeakMap,t=null;function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===dc||a===pc,o=a===Rr||a===Cr;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return t===null&&(t=new go(i)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(s&&l&&l.height>0||o&&l&&function(c){let u=0,h=6;for(let d=0;d<h;d++)c[d]!==void 0&&u++;return u===h}(l)){t===null&&(t=new go(i));let c=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",n),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function yg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function xg(i,e,t,n){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let h in c.attributes)e.remove(c.attributes[h]);for(let h in c.morphAttributes){let d=c.morphAttributes[h];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete r[c.id];let u=a.get(c);u&&(e.remove(u),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],u=l.index,h=l.attributes.position,d=0;if(u!==null){let g=u.array;d=u.version;for(let f=0,y=g.length;f<y;f+=3){let v=g[f+0],_=g[f+1],x=g[f+2];c.push(v,_,_,x,x,v)}}else{if(h===void 0)return;{let g=h.array;d=h.version;for(let f=0,y=g.length/3-1;f<y;f+=3){let v=f+0,_=f+1,x=f+2;c.push(v,_,_,x,x,v)}}}let p=new($p(c)?po:ho)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],i.ARRAY_BUFFER);let u=l.morphAttributes;for(let h in u){let d=u[h];for(let p=0,m=d.length;p<m;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return a.get(l)}}}function bg(i,e,t,n){let r=n.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){i.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,u){if(u===0)return;let h,d;if(r)h=i,d="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",h===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](a,c,s,l*o,u),t.update(c,a,u)},this.renderMultiDraw=function(l,c,u){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<u;d++)this.render(l[d]/o,c[d]);else{h.multiDrawElementsWEBGL(a,c,0,s,l,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,a,1)}}}function Sg(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Mg(i,e){return i[0]-e[0]}function Eg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Ag(i,e,t){let n={},r=new Float32Array(8),a=new WeakMap,s=new Je,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,u){let h=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,m=a.get(c);if(m===void 0||m.count!==p){let q=function(){Z.dispose(),a.delete(c),c.removeEventListener("dispose",q)};m!==void 0&&m.texture.dispose();let y=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],R=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],A=0;y===!0&&(A=1),v===!0&&(A=2),_===!0&&(A=3);let O=c.attributes.position.count*A,I=1;O>e.maxTextureSize&&(I=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let U=new Float32Array(O*I*4*p),Z=new co(U,O,I,p);Z.type=ei,Z.needsUpdate=!0;let C=4*A;for(let j=0;j<p;j++){let ue=x[j],ve=R[j],se=M[j],Y=O*I*4*j;for(let ie=0;ie<ue.count;ie++){let k=ie*C;y===!0&&(s.fromBufferAttribute(ue,ie),U[Y+k+0]=s.x,U[Y+k+1]=s.y,U[Y+k+2]=s.z,U[Y+k+3]=0),v===!0&&(s.fromBufferAttribute(ve,ie),U[Y+k+4]=s.x,U[Y+k+5]=s.y,U[Y+k+6]=s.z,U[Y+k+7]=0),_===!0&&(s.fromBufferAttribute(se,ie),U[Y+k+8]=s.x,U[Y+k+9]=s.y,U[Y+k+10]=s.z,U[Y+k+11]=se.itemSize===4?s.w:1)}}m={count:p,texture:Z,size:new oe(O,I)},a.set(c,m),c.addEventListener("dispose",q)}let g=0;for(let y=0;y<h.length;y++)g+=h[y];let f=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",h),u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{let d=h===void 0?0:h.length,p=n[c.id];if(p===void 0||p.length!==d){p=[];for(let v=0;v<d;v++)p[v]=[v,0];n[c.id]=p}for(let v=0;v<d;v++){let _=p[v];_[0]=v,_[1]=h[v]}p.sort(Eg);for(let v=0;v<8;v++)v<d&&p[v][1]?(o[v][0]=p[v][0],o[v][1]=p[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Mg);let m=c.morphAttributes.position,g=c.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let _=o[v],x=_[0],R=_[1];x!==Number.MAX_SAFE_INTEGER&&R?(m&&c.getAttribute("morphTarget"+v)!==m[x]&&c.setAttribute("morphTarget"+v,m[x]),g&&c.getAttribute("morphNormal"+v)!==g[x]&&c.setAttribute("morphNormal"+v,g[x]),r[v]=R,f+=R):(m&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),g&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),r[v]=0)}let y=c.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",r)}}}}function Tg(i,e,t,n){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let u=s.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return c},dispose:function(){r=new WeakMap}}}var vo=class extends It{constructor(e,t,n,r,a,s,o,l,c,u){if((u=u!==void 0?u:Gi)!==Gi&&u!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Gi&&(n=vi),n===void 0&&u===Lr&&(n=Hi),super(null,r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:At,this.minFilter=l!==void 0?l:At,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zp=new It,Kp=new vo(1,1);Kp.compareFunction=515;var Jp=new co,Qp=new yc,ef=new fo,$d=[],qd=[],Xd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=$d[r];if(a===void 0&&(a=new Float32Array(r),$d[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wo(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),xt(t,n)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),xt(t,n)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),xt(t,n)}}function Og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a=this.type===i.SAMPLER_2D_SHADOW?Kp:Zp;t.setTexture2D(e||a,r)}function Vg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qp,r)}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ef,r)}function Wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jp,r)}function $g(i,e){i.uniform1fv(this.addr,e)}function qg(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xg(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zg(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kg(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jg(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qg(i,e){i.uniform1iv(this.addr,e)}function e0(i,e){i.uniform2iv(this.addr,e)}function t0(i,e){i.uniform3iv(this.addr,e)}function n0(i,e){i.uniform4iv(this.addr,e)}function i0(i,e){i.uniform1uiv(this.addr,e)}function r0(i,e){i.uniform2uiv(this.addr,e)}function a0(i,e){i.uniform3uiv(this.addr,e)}function s0(i,e){i.uniform4uiv(this.addr,e)}function o0(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);yt(n,a)||(i.uniform1iv(this.addr,a),xt(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Zp,a[s])}function l0(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);yt(n,a)||(i.uniform1iv(this.addr,a),xt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Qp,a[s])}function c0(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);yt(n,a)||(i.uniform1iv(this.addr,a),xt(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||ef,a[s])}function u0(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);yt(n,a)||(i.uniform1iv(this.addr,a),xt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Jp,a[s])}var Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(r){switch(r){case 5126:return wg;case 35664:return Rg;case 35665:return Cg;case 35666:return Lg;case 35674:return Pg;case 35675:return Ig;case 35676:return Ng;case 5124:case 35670:return Og;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return zg;case 5125:return Fg;case 36294:return Bg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Wg}}(t.type)}},Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(r){switch(r){case 5126:return $g;case 35664:return qg;case 35665:return Xg;case 35666:return Yg;case 35674:return Zg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return r0;case 36295:return a0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return u0}}(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function Kd(i,e){i.seq.push(e),i.map[e.id]=e}function h0(i,e,t){let n=i.name,r=n.length;for(Jl.lastIndex=0;;){let a=Jl.exec(n),s=Jl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Kd(t,c===void 0?new Sc(o,i,e):new Mc(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new Ec(o),Kd(t,u)),t=u}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r);h0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d0=37297,p0=0;function Qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+function(o,l){let c=o.split(`
`),u=[],h=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=h;p<d;p++){let m=p+1;u.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return u.join(`
`)}(i.getShaderSource(e),s)}return r}function f0(i,e){let t=function(n){let r=Ye.getPrimaries(Ye.workingColorSpace),a=Ye.getPrimaries(n),s;switch(r===a?s="":r===ro&&a===io?s="LinearDisplayP3ToLinearSRGB":r===io&&a===ro&&(s="LinearSRGBToLinearDisplayP3"),n){case _t:case Vo:return[s,"LinearTransferOETF"];case nt:case mu:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[s,"LinearTransferOETF"]}}(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function m0(i,e){let t;switch(e){case km:t="Linear";break;case Hm:t="Reinhard";break;case Gm:t="OptimizedCineon";break;case Vm:t="ACESFilmic";break;case Wm:t="AgX";break;case jm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Sr(i){return i!==""}function ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(g0,_0)}var v0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function _0(i,e){let t=De[e];if(t===void 0){let n=v0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ac(t)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(y0,x0)}function x0(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ip(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b0(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=function(C){let q="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Np?q="SHADOWMAP_TYPE_PCF":C.shadowMapType===zm?q="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===Qn&&(q="SHADOWMAP_TYPE_VSM"),q}(t),c=function(C){let q="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case Rr:case Cr:q="ENVMAP_TYPE_CUBE";break;case Ho:q="ENVMAP_TYPE_CUBE_UV"}return q}(t),u=function(C){let q="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===Cr&&(q="ENVMAP_MODE_REFRACTION"),q}(t),h=function(C){let q="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Dp:q="ENVMAP_BLENDING_MULTIPLY";break;case Fm:q="ENVMAP_BLENDING_MIX";break;case Bm:q="ENVMAP_BLENDING_ADD"}return q}(t),d=function(C){let q=C.envMapCubeUVHeight;if(q===null)return null;let j=Math.log2(q)-2,ue=1/q;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:ue,maxMip:j}}(t),p=t.isWebGL2?"":function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Sr).join(`
`)}(t),m=function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Sr).join(`
`)}(t),g=function(C){let q=[];for(let j in C){let ue=C[j];ue!==!1&&q.push("#define "+j+" "+ue)}return q.join(`
`)}(a),f=r.createProgram(),y,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sr).join(`
`),y.length>0&&(y+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sr).join(`
`),v.length>0&&(v+=`
`)):(y=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),v=[p,ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?De.tonemapping_pars_fragment:"",t.toneMapping!==yi?m0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,f0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),s=Ac(s),s=ep(s,t),s=tp(s,t),o=Ac(o),o=ep(o,t),o=tp(o,t),s=np(s),o=np(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+y+s,R=_+v+o,M=Jd(r,r.VERTEX_SHADER,x),A=Jd(r,r.FRAGMENT_SHADER,R);function O(C){if(i.debug.checkShaderErrors){let q=r.getProgramInfoLog(f).trim(),j=r.getShaderInfoLog(M).trim(),ue=r.getShaderInfoLog(A).trim(),ve=!0,se=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(ve=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,M,A);else{let Y=Qd(r,M,"vertex"),ie=Qd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+Y+`
`+ie)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):j!==""&&ue!==""||(se=!1);se&&(C.diagnostics={runnable:ve,programLog:q,vertexShader:{log:j,prefix:y},fragmentShader:{log:ue,prefix:v}})}r.deleteShader(M),r.deleteShader(A),I=new wr(r,f),U=function(q,j){let ue={},ve=q.getProgramParameter(j,q.ACTIVE_ATTRIBUTES);for(let se=0;se<ve;se++){let Y=q.getActiveAttrib(j,se),ie=Y.name,k=1;Y.type===q.FLOAT_MAT2&&(k=2),Y.type===q.FLOAT_MAT3&&(k=3),Y.type===q.FLOAT_MAT4&&(k=4),ue[ie]={type:Y.type,location:q.getAttribLocation(j,ie),locationSize:k}}return ue}(r,f)}let I,U;r.attachShader(f,M),r.attachShader(f,A),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return I===void 0&&O(this),I},this.getAttributes=function(){return U===void 0&&O(this),U};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=r.getProgramParameter(f,d0)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p0++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=A,this}var S0=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function M0(i,e,t,n,r,a,s){let o=new Ta,l=new Tc,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,y,v,_,x){let R=_.fog,M=x.geometry,A=f.isMeshStandardMaterial?_.environment:null,O=(f.isMeshStandardMaterial?t:e).get(f.envMap||A),I=O&&O.mapping===Ho?O.image.height:null,U=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let Z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,C=Z!==void 0?Z.length:0,q,j,ue,ve,se=0;if(M.morphAttributes.position!==void 0&&(se=1),M.morphAttributes.normal!==void 0&&(se=2),M.morphAttributes.color!==void 0&&(se=3),U){let Et=Rn[U];q=Et.vertexShader,j=Et.fragmentShader}else q=f.vertexShader,j=f.fragmentShader,l.update(f),ue=l.getVertexShaderID(f),ve=l.getFragmentShaderID(f);let Y=i.getRenderTarget(),ie=x.isInstancedMesh===!0,k=x.isBatchedMesh===!0,ee=!!f.map,fe=!!f.matcap,T=!!O,E=!!f.aoMap,F=!!f.lightMap,J=!!f.bumpMap,P=!!f.normalMap,X=!!f.displacementMap,N=!!f.emissiveMap,D=!!f.metalnessMap,H=!!f.roughnessMap,re=f.anisotropy>0,ne=f.clearcoat>0,b=f.iridescence>0,le=f.sheen>0,G=f.transmission>0,V=re&&!!f.anisotropyMap,ce=ne&&!!f.clearcoatMap,pe=ne&&!!f.clearcoatNormalMap,me=ne&&!!f.clearcoatRoughnessMap,Se=b&&!!f.iridescenceMap,Le=b&&!!f.iridescenceThicknessMap,be=le&&!!f.sheenColorMap,Me=le&&!!f.sheenRoughnessMap,Oe=!!f.specularMap,ut=!!f.specularColorMap,Ae=!!f.specularIntensityMap,ke=G&&!!f.transmissionMap,Ue=G&&!!f.thicknessMap,wi=!!f.gradientMap,$t=!!f.alphaMap,L=f.alphaTest>0,xe=!!f.alphaHash,Ne=!!f.extensions,qe=!!M.attributes.uv1,B=!!M.attributes.uv2,qt=!!M.attributes.uv3,St=yi;return f.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(St=i.toneMapping)),{isWebGL2:u,shaderID:U,shaderType:f.type,shaderName:f.name,vertexShader:q,fragmentShader:j,defines:f.defines,customVertexShaderID:ue,customFragmentShaderID:ve,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:k,instancing:ie,instancingColor:ie&&x.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:_t,map:ee,matcap:fe,envMap:T,envMapMode:T&&O.mapping,envMapCubeUVHeight:I,aoMap:E,lightMap:F,bumpMap:J,normalMap:P,displacementMap:d&&X,emissiveMap:N,normalMapObjectSpace:P&&f.normalMapType===1,normalMapTangentSpace:P&&f.normalMapType===0,metalnessMap:D,roughnessMap:H,anisotropy:re,anisotropyMap:V,clearcoat:ne,clearcoatMap:ce,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,iridescence:b,iridescenceMap:Se,iridescenceThicknessMap:Le,sheen:le,sheenColorMap:be,sheenRoughnessMap:Me,specularMap:Oe,specularColorMap:ut,specularIntensityMap:Ae,transmission:G,transmissionMap:ke,thicknessMap:Ue,gradientMap:wi,opaque:f.transparent===!1&&f.blending===1,alphaMap:$t,alphaTest:L,alphaHash:xe,combine:f.combine,mapUv:ee&&g(f.map.channel),aoMapUv:E&&g(f.aoMap.channel),lightMapUv:F&&g(f.lightMap.channel),bumpMapUv:J&&g(f.bumpMap.channel),normalMapUv:P&&g(f.normalMap.channel),displacementMapUv:X&&g(f.displacementMap.channel),emissiveMapUv:N&&g(f.emissiveMap.channel),metalnessMapUv:D&&g(f.metalnessMap.channel),roughnessMapUv:H&&g(f.roughnessMap.channel),anisotropyMapUv:V&&g(f.anisotropyMap.channel),clearcoatMapUv:ce&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(f.sheenRoughnessMap.channel),specularMapUv:Oe&&g(f.specularMap.channel),specularColorMapUv:ut&&g(f.specularColorMap.channel),specularIntensityMapUv:Ae&&g(f.specularIntensityMap.channel),transmissionMapUv:ke&&g(f.transmissionMap.channel),thicknessMapUv:Ue&&g(f.thicknessMap.channel),alphaMapUv:$t&&g(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(P||re),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:qe,vertexUv2s:B,vertexUv3s:qt,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(ee||$t),fog:!!R,useFog:f.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ee&&f.map.isVideoTexture===!0&&Ye.getTransfer(f.map.colorSpace)===tt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===kt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Ne&&f.extensions.derivatives===!0,extensionFragDepth:Ne&&f.extensions.fragDepth===!0,extensionDrawBuffers:Ne&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ne&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ne&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)y.push(v),y.push(f.defines[v]);return f.isRawShaderMaterial===!1&&(function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}(y,f),function(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),v.push(o.mask)}(y,f),y.push(i.outputColorSpace)),y.push(f.customProgramCacheKey),y.join()},getUniforms:function(f){let y=m[f.type],v;if(y){let _=Rn[y];v=lg.clone(_.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,y){let v;for(let _=0,x=c.length;_<x;_++){let R=c[_];if(R.cacheKey===y){v=R,++v.usedTimes;break}}return v===void 0&&(v=new b0(i,y,f,a),c.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function E0(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ap(){let i=[],e=0,t=[],n=[],r=[];function a(s,o,l,c,u,h){let d=i[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:u,group:h},i[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=u,d.group=h),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(s,o,l,c,u,h){let d=a(s,o,l,c,u,h);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,u,h){let d=a(s,o,l,c,u,h);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=i.length;s<o;s++){let l=i[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||A0),n.length>1&&n.sort(o||rp),r.length>1&&r.sort(o||rp)}}}function T0(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new ap,i.set(e,[r])):t>=n.length?(r=new ap,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function w0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new Te};break;case"SpotLight":t={position:new S,direction:new S,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new S,halfWidth:new S,halfHeight:new S}}return i[e.id]=t,t}}}var R0=0;function C0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i,e){let t=new w0,n=function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let u;switch(c.type){case"DirectionalLight":case"SpotLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=u,u}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new S);let a=new S,s=new we,o=new we;return{setup:function(l,c){let u=0,h=0,d=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let p=0,m=0,g=0,f=0,y=0,v=0,_=0,x=0,R=0,M=0,A=0;l.sort(C0);let O=c===!0?Math.PI:1;for(let U=0,Z=l.length;U<Z;U++){let C=l[U],q=C.color,j=C.intensity,ue=C.distance,ve=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=q.r*j*O,h+=q.g*j*O,d+=q.b*j*O;else if(C.isLightProbe){for(let se=0;se<9;se++)r.probe[se].addScaledVector(C.sh.coefficients[se],j);A++}else if(C.isDirectionalLight){let se=t.get(C);if(se.color.copy(C.color).multiplyScalar(C.intensity*O),C.castShadow){let Y=C.shadow,ie=n.get(C);ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,r.directionalShadow[p]=ie,r.directionalShadowMap[p]=ve,r.directionalShadowMatrix[p]=C.shadow.matrix,v++}r.directional[p]=se,p++}else if(C.isSpotLight){let se=t.get(C);se.position.setFromMatrixPosition(C.matrixWorld),se.color.copy(q).multiplyScalar(j*O),se.distance=ue,se.coneCos=Math.cos(C.angle),se.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),se.decay=C.decay,r.spot[g]=se;let Y=C.shadow;if(C.map&&(r.spotLightMap[R]=C.map,R++,Y.updateMatrices(C),C.castShadow&&M++),r.spotLightMatrix[g]=Y.matrix,C.castShadow){let ie=n.get(C);ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,r.spotShadow[g]=ie,r.spotShadowMap[g]=ve,x++}g++}else if(C.isRectAreaLight){let se=t.get(C);se.color.copy(q).multiplyScalar(j),se.halfWidth.set(.5*C.width,0,0),se.halfHeight.set(0,.5*C.height,0),r.rectArea[f]=se,f++}else if(C.isPointLight){let se=t.get(C);if(se.color.copy(C.color).multiplyScalar(C.intensity*O),se.distance=C.distance,se.decay=C.decay,C.castShadow){let Y=C.shadow,ie=n.get(C);ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,r.pointShadow[m]=ie,r.pointShadowMap[m]=ve,r.pointShadowMatrix[m]=C.shadow.matrix,_++}r.point[m]=se,m++}else if(C.isHemisphereLight){let se=t.get(C);se.skyColor.copy(C.color).multiplyScalar(j*O),se.groundColor.copy(C.groundColor).multiplyScalar(j*O),r.hemi[y]=se,y++}}f>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=de.LTC_FLOAT_1,r.rectAreaLTC2=de.LTC_FLOAT_2):(r.rectAreaLTC1=de.LTC_HALF_1,r.rectAreaLTC2=de.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=de.LTC_FLOAT_1,r.rectAreaLTC2=de.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=de.LTC_HALF_1,r.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=h,r.ambient[2]=d;let I=r.hash;I.directionalLength===p&&I.pointLength===m&&I.spotLength===g&&I.rectAreaLength===f&&I.hemiLength===y&&I.numDirectionalShadows===v&&I.numPointShadows===_&&I.numSpotShadows===x&&I.numSpotMaps===R&&I.numLightProbes===A||(r.directional.length=p,r.spot.length=g,r.rectArea.length=f,r.point.length=m,r.hemi.length=y,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=x,r.spotShadowMap.length=x,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=x+R-M,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=A,I.directionalLength=p,I.pointLength=m,I.spotLength=g,I.rectAreaLength=f,I.hemiLength=y,I.numDirectionalShadows=v,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=A,r.version=R0++)},setupView:function(l,c){let u=0,h=0,d=0,p=0,m=0,g=c.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let v=l[f];if(v.isDirectionalLight){let _=r.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=r.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=r.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=r.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=r.hemi[m];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),m++}}},state:r}}function sp(i,e){let t=new L0(i,e),n=[],r=[];return{init:function(){n.length=0,r.length=0},state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:function(a){t.setup(n,a)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){r.push(a)}}}function P0(i,e){let t=new WeakMap;return{get:function(n,r=0){let a=t.get(n),s;return a===void 0?(s=new sp(i,e),t.set(n,[s])):r>=a.length?(s=new sp(i,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Rc=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function I0(i,e,t){let n=new Ur,r=new oe,a=new oe,s=new Je,o=new Rc({depthPacking:3201}),l=new Cc,c={},u=t.maxTextureSize,h={[In]:kt,[kt]:In,2:2},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new it;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Np;let y=this.type;function v(M,A){let O=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ti(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,O,d,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,O,p,g,null)}function _(M,A,O,I){let U=null,Z=O.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(Z!==void 0)U=Z;else if(U=O.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let C=U.uuid,q=A.uuid,j=c[C];j===void 0&&(j={},c[C]=j);let ue=j[q];ue===void 0&&(ue=U.clone(),j[q]=ue,A.addEventListener("dispose",R)),U=ue}return U.visible=A.visible,U.wireframe=A.wireframe,U.side=I===Qn?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:h[A.side],U.alphaMap=A.alphaMap,U.alphaTest=A.alphaTest,U.map=A.map,U.clipShadows=A.clipShadows,U.clippingPlanes=A.clippingPlanes,U.clipIntersection=A.clipIntersection,U.displacementMap=A.displacementMap,U.displacementScale=A.displacementScale,U.displacementBias=A.displacementBias,U.wireframeLinewidth=A.wireframeLinewidth,U.linewidth=A.linewidth,O.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(i.properties.get(U).light=O),U}function x(M,A,O,I,U){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Qn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld);let C=e.update(M),q=M.material;if(Array.isArray(q)){let j=C.groups;for(let ue=0,ve=j.length;ue<ve;ue++){let se=j[ue],Y=q[se.materialIndex];if(Y&&Y.visible){let ie=_(M,Y,I,U);M.onBeforeShadow(i,M,A,O,C,ie,se),i.renderBufferDirect(O,null,C,ie,M,se),M.onAfterShadow(i,M,A,O,C,ie,se)}}}else if(q.visible){let j=_(M,q,I,U);M.onBeforeShadow(i,M,A,O,C,j,null),i.renderBufferDirect(O,null,C,j,M,null),M.onAfterShadow(i,M,A,O,C,j,null)}}let Z=M.children;for(let C=0,q=Z.length;C<q;C++)x(Z[C],A,O,I,U)}function R(M){M.target.removeEventListener("dispose",R);for(let A in c){let O=c[A],I=M.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}this.render=function(M,A,O){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let I=i.getRenderTarget(),U=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),C=i.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let q=y!==Qn&&this.type===Qn,j=y===Qn&&this.type!==Qn;for(let ue=0,ve=M.length;ue<ve;ue++){let se=M[ue],Y=se.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ie=Y.getFrameExtents();if(r.multiply(ie),a.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/ie.x),r.x=a.x*ie.x,Y.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/ie.y),r.y=a.y*ie.y,Y.mapSize.y=a.y)),Y.map===null||q===!0||j===!0){let ee=this.type!==Qn?{minFilter:At,magFilter:At}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ti(r.x,r.y,ee),Y.map.texture.name=se.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let k=Y.getViewportCount();for(let ee=0;ee<k;ee++){let fe=Y.getViewport(ee);s.set(a.x*fe.x,a.y*fe.y,a.x*fe.z,a.y*fe.w),C.viewport(s),Y.updateMatrices(se,ee),n=Y.getFrustum(),x(A,O,Y.camera,se,this.type)}Y.isPointLightShadow!==!0&&this.type===Qn&&v(Y,O),Y.needsUpdate=!1}y=this.type,f.needsUpdate=!1,i.setRenderTarget(I,U,Z)}}function N0(i,e,t){let n=t.isWebGL2,r=new function(){let b=!1,le=new Je,G=null,V=new Je(0,0,0,0);return{setMask:function(ce){G===ce||b||(i.colorMask(ce,ce,ce,ce),G=ce)},setLocked:function(ce){b=ce},setClear:function(ce,pe,me,Se,Le){Le===!0&&(ce*=Se,pe*=Se,me*=Se),le.set(ce,pe,me,Se),V.equals(le)===!1&&(i.clearColor(ce,pe,me,Se),V.copy(le))},reset:function(){b=!1,G=null,V.set(-1,0,0,0)}}},a=new function(){let b=!1,le=null,G=null,V=null;return{setTest:function(ce){ce?J(i.DEPTH_TEST):P(i.DEPTH_TEST)},setMask:function(ce){le===ce||b||(i.depthMask(ce),le=ce)},setFunc:function(ce){if(G!==ce){switch(ce){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}G=ce}},setLocked:function(ce){b=ce},setClear:function(ce){V!==ce&&(i.clearDepth(ce),V=ce)},reset:function(){b=!1,le=null,G=null,V=null}}},s=new function(){let b=!1,le=null,G=null,V=null,ce=null,pe=null,me=null,Se=null,Le=null;return{setTest:function(be){b||(be?J(i.STENCIL_TEST):P(i.STENCIL_TEST))},setMask:function(be){le===be||b||(i.stencilMask(be),le=be)},setFunc:function(be,Me,Oe){G===be&&V===Me&&ce===Oe||(i.stencilFunc(be,Me,Oe),G=be,V=Me,ce=Oe)},setOp:function(be,Me,Oe){pe===be&&me===Me&&Se===Oe||(i.stencilOp(be,Me,Oe),pe=be,me=Me,Se=Oe)},setLocked:function(be){b=be},setClear:function(be){Le!==be&&(i.clearStencil(be),Le=be)},reset:function(){b=!1,le=null,G=null,V=null,ce=null,pe=null,me=null,Se=null,Le=null}}},o=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],p=null,m=!1,g=null,f=null,y=null,v=null,_=null,x=null,R=null,M=new Te(0,0,0),A=0,O=!1,I=null,U=null,Z=null,C=null,q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,ve=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(ve=parseFloat(/^WebGL (\d)/.exec(se)[1]),ue=ve>=1):se.indexOf("OpenGL ES")!==-1&&(ve=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),ue=ve>=2);let Y=null,ie={},k=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),fe=new Je().fromArray(k),T=new Je().fromArray(ee);function E(b,le,G,V){let ce=new Uint8Array(4),pe=i.createTexture();i.bindTexture(b,pe),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<G;me++)!n||b!==i.TEXTURE_3D&&b!==i.TEXTURE_2D_ARRAY?i.texImage2D(le+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage3D(le,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,ce);return pe}let F={};function J(b){c[b]!==!0&&(i.enable(b),c[b]=!0)}function P(b){c[b]!==!1&&(i.disable(b),c[b]=!1)}F[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(F[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),J(i.DEPTH_TEST),a.setFunc(3),H(!1),re(1),J(i.CULL_FACE),D(0);let X={[Fi]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)X[103]=i.MIN,X[104]=i.MAX;else{let b=e.get("EXT_blend_minmax");b!==null&&(X[103]=b.MIN_EXT,X[104]=b.MAX_EXT)}let N={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[uc]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function D(b,le,G,V,ce,pe,me,Se,Le,be){if(b!==0){if(m===!1&&(J(i.BLEND),m=!0),b===5)ce=ce||le,pe=pe||G,me=me||V,le===f&&ce===_||(i.blendEquationSeparate(X[le],X[ce]),f=le,_=ce),G===y&&V===v&&pe===x&&me===R||(i.blendFuncSeparate(N[G],N[V],N[pe],N[me]),y=G,v=V,x=pe,R=me),Se.equals(M)!==!1&&Le===A||(i.blendColor(Se.r,Se.g,Se.b,Le),M.copy(Se),A=Le),g=b,O=!1;else if(b!==g||be!==O){if(f===Fi&&_===Fi||(i.blendEquation(i.FUNC_ADD),f=Fi,_=Fi),be)switch(b){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}y=null,v=null,x=null,R=null,M.set(0,0,0),A=0,g=b,O=be}}else m===!0&&(P(i.BLEND),m=!1)}function H(b){I!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),I=b)}function re(b){b!==0?(J(i.CULL_FACE),b!==U&&(b===1?i.cullFace(i.BACK):b===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):P(i.CULL_FACE),U=b}function ne(b,le,G){b?(J(i.POLYGON_OFFSET_FILL),C===le&&q===G||(i.polygonOffset(le,G),C=le,q=G)):P(i.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:J,disable:P,bindFramebuffer:function(b,le){return u[b]!==le&&(i.bindFramebuffer(b,le),u[b]=le,n&&(b===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),b===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(b,le){let G=d,V=!1;if(b)if(G=h.get(le),G===void 0&&(G=[],h.set(le,G)),b.isWebGLMultipleRenderTargets){let ce=b.texture;if(G.length!==ce.length||G[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,me=ce.length;pe<me;pe++)G[pe]=i.COLOR_ATTACHMENT0+pe;G.length=ce.length,V=!0}}else G[0]!==i.COLOR_ATTACHMENT0&&(G[0]=i.COLOR_ATTACHMENT0,V=!0);else G[0]!==i.BACK&&(G[0]=i.BACK,V=!0);V&&(t.isWebGL2?i.drawBuffers(G):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(G))},useProgram:function(b){return p!==b&&(i.useProgram(b),p=b,!0)},setBlending:D,setMaterial:function(b,le){b.side===2?P(i.CULL_FACE):J(i.CULL_FACE);let G=b.side===kt;le&&(G=!G),H(G),b.blending===1&&b.transparent===!1?D(0):D(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let V=b.stencilWrite;s.setTest(V),V&&(s.setMask(b.stencilWriteMask),s.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),s.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ne(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):P(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:re,setLineWidth:function(b){b!==Z&&(ue&&i.lineWidth(b),Z=b)},setPolygonOffset:ne,setScissorTest:function(b){b?J(i.SCISSOR_TEST):P(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+j-1),Y!==b&&(i.activeTexture(b),Y=b)},bindTexture:function(b,le,G){G===void 0&&(G=Y===null?i.TEXTURE0+j-1:Y);let V=ie[G];V===void 0&&(V={type:void 0,texture:void 0},ie[G]=V),V.type===b&&V.texture===le||(Y!==G&&(i.activeTexture(G),Y=G),i.bindTexture(b,le||F[b]),V.type=b,V.texture=le)},unbindTexture:function(){let b=ie[Y];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,le){let G=l.get(le);G===void 0&&(G=new WeakMap,l.set(le,G));let V=G.get(b);V===void 0&&(V=i.getUniformBlockIndex(le,b.name),G.set(b,V))},uniformBlockBinding:function(b,le){let G=l.get(le).get(b);o.get(le)!==G&&(i.uniformBlockBinding(le,G,b.__bindingPointIndex),o.set(le,G))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){fe.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),fe.copy(b))},viewport:function(b){T.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),T.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Y=null,ie={},u={},h=new WeakMap,d=[],p=null,m=!1,g=null,f=null,y=null,v=null,_=null,x=null,R=null,M=new Te(0,0,0),A=0,O=!1,I=null,U=null,Z=null,C=null,q=null,fe.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),s.reset()}}}function O0(i,e,t,n,r,a,s){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return p?new OffscreenCanvas(T,E):Aa("canvas")}function g(T,E,F,J){let P=1;if((T.width>J||T.height>J)&&(P=J/Math.max(T.width,T.height)),P<1||E===!0){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let X=E?so:Math.floor,N=X(P*T.width),D=X(P*T.height);h===void 0&&(h=m(N,D));let H=F?m(N,D):h;return H.width=N,H.height=D,H.getContext("2d").drawImage(T,0,0,N,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+N+"x"+D+")."),H}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T}return T}function f(T){return vc(T.width)&&vc(T.height)}function y(T,E){return T.generateMipmaps&&E&&T.minFilter!==At&&T.minFilter!==Bt}function v(T){i.generateMipmap(T)}function _(T,E,F,J,P=!1){if(o===!1)return E;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=E;if(E===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),E===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),E===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),E===i.RGBA){let N=P?no:Ye.getTransfer(J);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=N===tt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return X!==i.R16F&&X!==i.R32F&&X!==i.RG16F&&X!==i.RG32F&&X!==i.RGBA16F&&X!==i.RGBA32F||e.get("EXT_color_buffer_float"),X}function x(T,E,F){return y(T,F)===!0||T.isFramebufferTexture&&T.minFilter!==At&&T.minFilter!==Bt?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function R(T){return T===At||T===to||T===va?i.NEAREST:i.LINEAR}function M(T){let E=T.target;E.removeEventListener("dispose",M),function(F){let J=n.get(F);if(J.__webglInit===void 0)return;let P=F.source,X=d.get(P);if(X){let N=X[J.__cacheKey];N.usedTimes--,N.usedTimes===0&&O(F),Object.keys(X).length===0&&d.delete(P)}n.remove(F)}(E),E.isVideoTexture&&u.delete(E)}function A(T){let E=T.target;E.removeEventListener("dispose",A),function(F){let J=F.texture,P=n.get(F),X=n.get(J);if(X.__webglTexture!==void 0&&(i.deleteTexture(X.__webglTexture),s.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(P.__webglFramebuffer[N]))for(let D=0;D<P.__webglFramebuffer[N].length;D++)i.deleteFramebuffer(P.__webglFramebuffer[N][D]);else i.deleteFramebuffer(P.__webglFramebuffer[N]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[N])}else{if(Array.isArray(P.__webglFramebuffer))for(let N=0;N<P.__webglFramebuffer.length;N++)i.deleteFramebuffer(P.__webglFramebuffer[N]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let N=0;N<P.__webglColorRenderbuffer.length;N++)P.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[N]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let N=0,D=J.length;N<D;N++){let H=n.get(J[N]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),s.memory.textures--),n.remove(J[N])}n.remove(J),n.remove(F)}(E)}function O(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let F=T.source;delete d.get(F)[E.__cacheKey],s.memory.textures--}let I=0;function U(T,E){let F=n.get(T);if(T.isVideoTexture&&function(J){let P=s.render.frame;u.get(J)!==P&&(u.set(J,P),J.update())}(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(J.complete!==!1)return void ve(F,T,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+E)}let Z={[ji]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},C={[At]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[pu]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},q={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function j(T,E,F){if(F?(i.texParameteri(T,i.TEXTURE_WRAP_S,Z[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Z[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,Z[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,C[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,C[E.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),E.wrapS===bn&&E.wrapT===bn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,R(E.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,R(E.minFilter)),E.minFilter!==At&&E.minFilter!==Bt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===At||E.minFilter!==va&&E.minFilter!==Wi||E.type===ei&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===Ea&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function ue(T,E){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",M));let J=E.source,P=d.get(J);P===void 0&&(P={},d.set(J,P));let X=function(N){let D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}(E);if(X!==T.__cacheKey){P[X]===void 0&&(P[X]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,F=!0),P[X].usedTimes++;let N=P[T.__cacheKey];N!==void 0&&(P[T.__cacheKey].usedTimes--,N.usedTimes===0&&O(E)),T.__cacheKey=X,T.__webglTexture=P[X].texture}return F}function ve(T,E,F){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);let P=ue(T,E),X=E.source;t.bindTexture(J,T.__webglTexture,i.TEXTURE0+F);let N=n.get(X);if(X.version!==N.__version||P===!0){t.activeTexture(i.TEXTURE0+F);let D=Ye.getPrimaries(Ye.workingColorSpace),H=E.colorSpace===Cn?null:Ye.getPrimaries(E.colorSpace),re=E.colorSpace===Cn||D===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ne=function(Me){return!o&&(Me.wrapS!==bn||Me.wrapT!==bn||Me.minFilter!==At&&Me.minFilter!==Bt)}(E)&&f(E.image)===!1,b=g(E.image,ne,!1,r.maxTextureSize);b=fe(E,b);let le=f(b)||o,G=a.convert(E.format,E.colorSpace),V,ce=a.convert(E.type),pe=_(E.internalFormat,G,ce,E.colorSpace,E.isVideoTexture);j(J,E,le);let me=E.mipmaps,Se=o&&E.isVideoTexture!==!0&&pe!==Vp,Le=N.__version===void 0||P===!0,be=x(E,b,le);if(E.isDepthTexture)pe=i.DEPTH_COMPONENT,o?pe=E.type===ei?i.DEPTH_COMPONENT32F:E.type===vi?i.DEPTH_COMPONENT24:E.type===Hi?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT16:E.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Gi&&pe===i.DEPTH_COMPONENT&&E.type!==fu&&E.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=vi,ce=a.convert(E.type)),E.format===Lr&&pe===i.DEPTH_COMPONENT&&(pe=i.DEPTH_STENCIL,E.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Hi,ce=a.convert(E.type))),Le&&(Se?t.texStorage2D(i.TEXTURE_2D,1,pe,b.width,b.height):t.texImage2D(i.TEXTURE_2D,0,pe,b.width,b.height,0,G,ce,null));else if(E.isDataTexture)if(me.length>0&&le){Se&&Le&&t.texStorage2D(i.TEXTURE_2D,be,pe,me[0].width,me[0].height);for(let Me=0,Oe=me.length;Me<Oe;Me++)V=me[Me],Se?t.texSubImage2D(i.TEXTURE_2D,Me,0,0,V.width,V.height,G,ce,V.data):t.texImage2D(i.TEXTURE_2D,Me,pe,V.width,V.height,0,G,ce,V.data);E.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(i.TEXTURE_2D,be,pe,b.width,b.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ce,b.data)):t.texImage2D(i.TEXTURE_2D,0,pe,b.width,b.height,0,G,ce,b.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,pe,me[0].width,me[0].height,b.depth);for(let Me=0,Oe=me.length;Me<Oe;Me++)V=me[Me],E.format!==Sn?G!==null?Se?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,V.width,V.height,b.depth,G,V.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,pe,V.width,V.height,b.depth,0,V.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,V.width,V.height,b.depth,G,ce,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,pe,V.width,V.height,b.depth,0,G,ce,V.data)}else{Se&&Le&&t.texStorage2D(i.TEXTURE_2D,be,pe,me[0].width,me[0].height);for(let Me=0,Oe=me.length;Me<Oe;Me++)V=me[Me],E.format!==Sn?G!==null?Se?t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,V.width,V.height,G,V.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,pe,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(i.TEXTURE_2D,Me,0,0,V.width,V.height,G,ce,V.data):t.texImage2D(i.TEXTURE_2D,Me,pe,V.width,V.height,0,G,ce,V.data)}else if(E.isDataArrayTexture)Se?(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,pe,b.width,b.height,b.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,b.width,b.height,b.depth,G,ce,b.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,b.width,b.height,b.depth,0,G,ce,b.data);else if(E.isData3DTexture)Se?(Le&&t.texStorage3D(i.TEXTURE_3D,be,pe,b.width,b.height,b.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,b.width,b.height,b.depth,G,ce,b.data)):t.texImage3D(i.TEXTURE_3D,0,pe,b.width,b.height,b.depth,0,G,ce,b.data);else if(E.isFramebufferTexture){if(Le)if(Se)t.texStorage2D(i.TEXTURE_2D,be,pe,b.width,b.height);else{let Me=b.width,Oe=b.height;for(let ut=0;ut<be;ut++)t.texImage2D(i.TEXTURE_2D,ut,pe,Me,Oe,0,G,ce,null),Me>>=1,Oe>>=1}}else if(me.length>0&&le){Se&&Le&&t.texStorage2D(i.TEXTURE_2D,be,pe,me[0].width,me[0].height);for(let Me=0,Oe=me.length;Me<Oe;Me++)V=me[Me],Se?t.texSubImage2D(i.TEXTURE_2D,Me,0,0,G,ce,V):t.texImage2D(i.TEXTURE_2D,Me,pe,G,ce,V);E.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(i.TEXTURE_2D,be,pe,b.width,b.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,ce,b)):t.texImage2D(i.TEXTURE_2D,0,pe,G,ce,b);y(E,le)&&v(J),N.__version=X.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function se(T,E,F,J,P,X){let N=a.convert(F.format,F.colorSpace),D=a.convert(F.type),H=_(F.internalFormat,N,D,F.colorSpace);if(!n.get(E).__hasExternalTextures){let re=Math.max(1,E.width>>X),ne=Math.max(1,E.height>>X);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,X,H,re,ne,E.depth,0,N,D,null):t.texImage2D(P,X,H,re,ne,0,N,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ee(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,P,n.get(F).__webglTexture,0,k(E)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,P,n.get(F).__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(T,E,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let J=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(F||ee(E)){let P=E.depthTexture;P&&P.isDepthTexture&&(P.type===ei?J=i.DEPTH_COMPONENT32F:P.type===vi&&(J=i.DEPTH_COMPONENT24));let X=k(E);ee(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,J,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,X,J,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let J=k(E);F&&ee(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,E.width,E.height):ee(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let J=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let P=0;P<J.length;P++){let X=J[P],N=a.convert(X.format,X.colorSpace),D=a.convert(X.type),H=_(X.internalFormat,N,D,X.colorSpace),re=k(E);F&&ee(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,H,E.width,E.height):ee(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,H,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,H,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(T){let E=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(J,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,J),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(P.depthTexture).__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);let X=n.get(P.depthTexture).__webglTexture,N=k(P);if(P.depthTexture.format===Gi)ee(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else{if(P.depthTexture.format!==Lr)throw new Error("Unknown depthTexture format");ee(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0)}})(E.__webglFramebuffer,T)}else if(F){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]=i.createRenderbuffer(),Y(E.__webglDepthbuffer[J],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),Y(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(T){return Math.min(r.maxSamples,T.samples)}function ee(T){let E=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(T,E){let F=T.colorSpace,J=T.format,P=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===mc||F!==_t&&F!==Cn&&(Ye.getTransfer(F)===tt?o===!1?e.has("EXT_sRGB")===!0&&J===Sn?(T.format=mc,T.minFilter=Bt,T.generateMipmaps=!1):E=oo.sRGBToLinear(E):J===Sn&&P===ki||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),E}this.allocateTextureUnit=function(){let T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T},this.resetTextureUnits=function(){I=0},this.setTexture2D=U,this.setTexture2DArray=function(T,E){let F=n.get(T);T.version>0&&F.__version!==T.version?ve(F,T,E):t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+E)},this.setTexture3D=function(T,E){let F=n.get(T);T.version>0&&F.__version!==T.version?ve(F,T,E):t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=function(T,E){let F=n.get(T);T.version>0&&F.__version!==T.version?function(J,P,X){if(P.image.length!==6)return;let N=ue(J,P),D=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+X);let H=n.get(D);if(D.version!==H.__version||N===!0){t.activeTexture(i.TEXTURE0+X);let re=Ye.getPrimaries(Ye.workingColorSpace),ne=P.colorSpace===Cn?null:Ye.getPrimaries(P.colorSpace),b=P.colorSpace===Cn||re===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let le=P.isCompressedTexture||P.image[0].isCompressedTexture,G=P.image[0]&&P.image[0].isDataTexture,V=[];for(let Ae=0;Ae<6;Ae++)V[Ae]=le||G?G?P.image[Ae].image:P.image[Ae]:g(P.image[Ae],!1,!0,r.maxCubemapSize),V[Ae]=fe(P,V[Ae]);let ce=V[0],pe=f(ce)||o,me=a.convert(P.format,P.colorSpace),Se=a.convert(P.type),Le=_(P.internalFormat,me,Se,P.colorSpace),be=o&&P.isVideoTexture!==!0,Me=H.__version===void 0||N===!0,Oe,ut=x(P,ce,pe);if(j(i.TEXTURE_CUBE_MAP,P,pe),le){be&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Le,ce.width,ce.height);for(let Ae=0;Ae<6;Ae++){Oe=V[Ae].mipmaps;for(let ke=0;ke<Oe.length;ke++){let Ue=Oe[ke];P.format!==Sn?me!==null?be?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,0,0,Ue.width,Ue.height,me,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,Le,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,0,0,Ue.width,Ue.height,me,Se,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,Le,Ue.width,Ue.height,0,me,Se,Ue.data)}}}else{Oe=P.mipmaps,be&&Me&&(Oe.length>0&&ut++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Le,V[0].width,V[0].height));for(let Ae=0;Ae<6;Ae++)if(G){be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,V[Ae].width,V[Ae].height,me,Se,V[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Le,V[Ae].width,V[Ae].height,0,me,Se,V[Ae].data);for(let ke=0;ke<Oe.length;ke++){let Ue=Oe[ke].image[Ae].image;be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,0,0,Ue.width,Ue.height,me,Se,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,Le,Ue.width,Ue.height,0,me,Se,Ue.data)}}else{be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,me,Se,V[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Le,me,Se,V[Ae]);for(let ke=0;ke<Oe.length;ke++){let Ue=Oe[ke];be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,0,0,me,Se,Ue.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,Le,me,Se,Ue.image[Ae])}}}y(P,pe)&&v(i.TEXTURE_CUBE_MAP),H.__version=D.version,P.onUpdate&&P.onUpdate(P)}J.__version=P.version}(F,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+E)},this.rebindTextures=function(T,E,F){let J=n.get(T);E!==void 0&&se(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ie(T)},this.setupRenderTarget=function(T){let E=T.texture,F=n.get(T),J=n.get(E);T.addEventListener("dispose",A),T.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,s.memory.textures++);let P=T.isWebGLCubeRenderTarget===!0,X=T.isWebGLMultipleRenderTargets===!0,N=f(T)||o;if(P){F.__webglFramebuffer=[];for(let D=0;D<6;D++)if(o&&E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer[D]=[];for(let H=0;H<E.mipmaps.length;H++)F.__webglFramebuffer[D][H]=i.createFramebuffer()}else F.__webglFramebuffer[D]=i.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer=[];for(let D=0;D<E.mipmaps.length;D++)F.__webglFramebuffer[D]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(X)if(r.drawBuffers){let D=T.texture;for(let H=0,re=D.length;H<re;H++){let ne=n.get(D[H]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&ee(T)===!1){let D=X?E:[E];F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let H=0;H<D.length;H++){let re=D[H];F.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let ne=a.convert(re.format,re.colorSpace),b=a.convert(re.type),le=_(re.internalFormat,ne,b,re.colorSpace,T.isXRRenderTarget===!0),G=k(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,F.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),j(i.TEXTURE_CUBE_MAP,E,N);for(let D=0;D<6;D++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let H=0;H<E.mipmaps.length;H++)se(F.__webglFramebuffer[D][H],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,H);else se(F.__webglFramebuffer[D],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(E,N)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){let D=T.texture;for(let H=0,re=D.length;H<re;H++){let ne=D[H],b=n.get(ne);t.bindTexture(i.TEXTURE_2D,b.__webglTexture),j(i.TEXTURE_2D,ne,N),se(F.__webglFramebuffer,T,ne,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,0),y(ne,N)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?D=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(D,J.__webglTexture),j(D,E,N),o&&E.mipmaps&&E.mipmaps.length>0)for(let H=0;H<E.mipmaps.length;H++)se(F.__webglFramebuffer[H],T,E,i.COLOR_ATTACHMENT0,D,H);else se(F.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,D,0);y(E,N)&&v(D),t.unbindTexture()}T.depthBuffer&&ie(T)},this.updateRenderTargetMipmap=function(T){let E=f(T)||o,F=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let J=0,P=F.length;J<P;J++){let X=F[J];if(y(X,E)){let N=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,D=n.get(X).__webglTexture;t.bindTexture(N,D),v(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(o&&T.samples>0&&ee(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],F=T.width,J=T.height,P=i.COLOR_BUFFER_BIT,X=[],N=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(T),H=T.isWebGLMultipleRenderTargets===!0;if(H)for(let re=0;re<E.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let re=0;re<E.length;re++){X.push(i.COLOR_ATTACHMENT0+re),T.depthBuffer&&X.push(N);let ne=D.__ignoreDepthValues!==void 0&&D.__ignoreDepthValues;if(ne===!1&&(T.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),H&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[re]),ne===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[N]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])),H){let b=n.get(E[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,b,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,P,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let re=0;re<E.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,D.__webglColorRenderbuffer[re]);let ne=n.get(E[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ee}function D0(i,e,t){let n=t.isWebGL2;return{convert:function(r,a=""){let s,o=Ye.getTransfer(a);if(r===ki)return i.UNSIGNED_BYTE;if(r===Fp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Bp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===fu)return i.UNSIGNED_SHORT;if(r===zp)return i.INT;if(r===vi)return i.UNSIGNED_INT;if(r===ei)return i.FLOAT;if(r===Ea)return n?i.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===Sn)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===Gi)return i.DEPTH_COMPONENT;if(r===Lr)return i.DEPTH_STENCIL;if(r===mc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===kp)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===Hp)return i.RG_INTEGER;if(r===Gp)return i.RGBA_INTEGER;if(r===Al||r===Tl||r===wl||r===Rl)if(o===tt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===Al)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===Al)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Xh||r===Yh||r===Zh||r===Kh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===Xh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Kh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Vp)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Jh||r===Qh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===Jh)return o===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Qh)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===ed||r===td||r===nd||r===id||r===rd||r===ad||r===sd||r===od||r===ld||r===cd||r===ud||r===hd||r===dd||r===pd){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===ed)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===td)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===nd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===id)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===rd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ad)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===od)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ld)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===cd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ud)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===pd)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Cl||r===fd||r===md){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Cl)return o===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===fd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===md)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===gd||r===vd||r===_d){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Cl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===gd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===vd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_d)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===Hi?n?i.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}}}var Lc=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},an=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),y=this._getHandJoint(c,g);f!==null&&(y.matrix.fromArray(f.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=f.radius),y.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pc=class extends Nn{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,m=null,g=t.getContextAttributes(),f=null,y=null,v=[],_=[],x=new oe,R=null,M=new gt;M.layers.enable(1),M.viewport=new Je;let A=new gt;A.layers.enable(2),A.viewport=new Je;let O=[M,A],I=new Lc;I.layers.enable(1),I.layers.enable(2);let U=null,Z=null;function C(k){let ee=_.indexOf(k.inputSource);if(ee===-1)return;let fe=v[ee];fe!==void 0&&(fe.update(k.inputSource,k.frame,c||s),fe.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",j);for(let k=0;k<v.length;k++){let ee=_[k];ee!==null&&(_[k]=null,v[k].disconnect(ee))}U=null,Z=null,e.setRenderTarget(f),p=null,d=null,h=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function j(k){for(let ee=0;ee<k.removed.length;ee++){let fe=k.removed[ee],T=_.indexOf(fe);T>=0&&(_[T]=null,v[T].disconnect(fe))}for(let ee=0;ee<k.added.length;ee++){let fe=k.added[ee],T=_.indexOf(fe);if(T===-1){for(let F=0;F<v.length;F++){if(F>=_.length){_.push(fe),T=F;break}if(_[F]===null){_[F]=fe,T=F;break}}if(T===-1)break}let E=v[T];E&&E.connect(fe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ee=v[k];return ee===void 0&&(ee=new xa,v[k]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(k){let ee=v[k];return ee===void 0&&(ee=new xa,v[k]=ee),ee.getGripSpace()},this.getHand=function(k){let ee=v[k];return ee===void 0&&(ee=new xa,v[k]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",q),r.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:r.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ti(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,fe=null,T=null;g.depth&&(T=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Lr:Gi,fe=g.stencil?Hi:vi);let E={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:a};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(E),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ti(d.textureWidth,d.textureHeight,{format:Sn,type:ki,depthTexture:new vo(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let ue=new S,ve=new S;function se(k,ee){ee===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ee.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;I.near=A.near=M.near=k.near,I.far=A.far=M.far=k.far,U===I.near&&Z===I.far||(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,Z=I.far);let ee=k.parent,fe=I.cameras;se(I,ee);for(let T=0;T<fe.length;T++)se(fe[T],ee);fe.length===2?function(T,E,F){ue.setFromMatrixPosition(E.matrixWorld),ve.setFromMatrixPosition(F.matrixWorld);let J=ue.distanceTo(ve),P=E.projectionMatrix.elements,X=F.projectionMatrix.elements,N=P[14]/(P[10]-1),D=P[14]/(P[10]+1),H=(P[9]+1)/P[5],re=(P[9]-1)/P[5],ne=(P[8]-1)/P[0],b=(X[8]+1)/X[0],le=N*ne,G=N*b,V=J/(-ne+b),ce=V*-ne;E.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ce),T.translateZ(V),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let pe=N+V,me=D+V,Se=le-ce,Le=G+(J-ce),be=H*D/me*pe,Me=re*D/me*pe;T.projectionMatrix.makePerspective(Se,Le,be,Me,pe,me),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}(I,M,A):I.projectionMatrix.copy(M.projectionMatrix),function(T,E,F){F===null?T.matrix.copy(E.matrixWorld):(T.matrix.copy(F.matrixWorld),T.matrix.invert(),T.matrix.multiply(E.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(E.projectionMatrix),T.projectionMatrixInverse.copy(E.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Nr*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}(k,I,ee)},this.getCamera=function(){return I},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)};let Y=null,ie=new Yp;ie.setAnimationLoop(function(k,ee){if(u=ee.getViewerPose(c||s),m=ee,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let T=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,T=!0);for(let E=0;E<fe.length;E++){let F=fe[E],J=null;if(p!==null)J=p.getViewport(F);else{let X=h.getViewSubImage(d,F);J=X.viewport,E===0&&(e.setRenderTargetTextures(y,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(y))}let P=O[E];P===void 0&&(P=new gt,P.layers.enable(E),P.viewport=new Je,O[E]=P),P.matrix.fromArray(F.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(F.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(J.x,J.y,J.width,J.height),E===0&&(I.matrix.copy(P.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),T===!0&&I.cameras.push(P)}}for(let fe=0;fe<v.length;fe++){let T=_[fe],E=v[fe];T!==null&&E!==void 0&&E.update(T,ee,c||s)}Y&&Y(k,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}};function z0(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===kt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===kt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Xp(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(r,a):a.isMeshToonMaterial?(n(r,a),function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)}(r,a)):a.isMeshPhongMaterial?(n(r,a),function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)}(r,a)):a.isMeshStandardMaterial?(n(r,a),function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),e.get(u).envMap&&(c.envMapIntensity.value=u.envMapIntensity)}(r,a),a.isMeshPhysicalMaterial&&function(c,u,h){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===kt&&c.clearcoatNormalScale.value.negate())),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))}(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),function(c,u){u.matcap&&(c.matcap.value=u.matcap)}(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far}(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))}(r,a),a.isLineDashedMaterial&&function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale}(r,a)):a.isPointsMaterial?function(c,u,h,d){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*d,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}(r,a,s,o):a.isSpriteMaterial?function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function F0(i,e,t,n){let r={},a={},s=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(h,d,p,m){let g=h.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let y=m[f];if(typeof g=="number"||typeof g=="boolean"){if(y!==g)return m[f]=g,!0}else if(y.equals(g)===!1)return y.copy(g),!0}return!1}function c(h){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),d}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(h,d){let p=d.program;n.uniformBlockBinding(h,p)},update:function(h,d){let p=r[h.id];p===void 0&&(function(f){let y=f.uniforms,v=0,_=16;for(let R=0,M=y.length;R<M;R++){let A=Array.isArray(y[R])?y[R]:[y[R]];for(let O=0,I=A.length;O<I;O++){let U=A[O],Z=Array.isArray(U.value)?U.value:[U.value];for(let C=0,q=Z.length;C<q;C++){let j=c(Z[C]),ue=v%_;ue!==0&&_-ue<j.boundary&&(v+=_-ue),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=j.storage}}}let x=v%_;x>0&&(v+=_-x),f.__size=v,f.__cache={}}(h),p=function(f){let y=function(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=y;let v=i.createBuffer(),_=f.__size,x=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}(h),r[h.id]=p,h.addEventListener("dispose",u));let m=d.program;n.updateUBOMapping(h,m);let g=e.render.frame;a[h.id]!==g&&(function(f){let y=r[f.id],v=f.uniforms,_=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let x=0,R=v.length;x<R;x++){let M=Array.isArray(v[x])?v[x]:[v[x]];for(let A=0,O=M.length;A<O;A++){let I=M[A];if(l(I,x,A,_)===!0){let U=I.__offset,Z=Array.isArray(I.value)?I.value:[I.value],C=0;for(let q=0;q<Z.length;q++){let j=Z[q],ue=c(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,U+C,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,C),C+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(h),a[h.id]=g)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);s=[],r={},a={}}}}var Ra=class{constructor(e={}){let{canvas:t=qm(),context:n=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:s;let p=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nt,this._useLegacyLights=!1,this.toneMapping=yi,this.toneMappingExposure=1;let _=this,x=!1,R=0,M=0,A=null,O=-1,I=null,U=new Je,Z=new Je,C=null,q=new Te(0),j=0,ue=t.width,ve=t.height,se=1,Y=null,ie=null,k=new Je(0,0,ue,ve),ee=new Je(0,0,ue,ve),fe=!1,T=new Ur,E=!1,F=!1,J=null,P=new we,X=new oe,N=new S,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function H(){return A===null?se:1}let re,ne,b,le,G,V,ce,pe,me,Se,Le,be,Me,Oe,ut,Ae,ke,Ue,wi,$t,L,xe,Ne,qe,B=n;function qt(w,W){for(let te=0;te<w.length;te++){let he=w[te],ae=t.getContext(he,W);if(ae!==null)return ae}return null}try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cc}`),t.addEventListener("webglcontextlost",vs,!1),t.addEventListener("webglcontextrestored",sa,!1),t.addEventListener("webglcontextcreationerror",Qt,!1),B===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),B=qt(W,w),B===null)throw qt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function St(){re=new yg(B),ne=new mg(B,re,e),re.init(ne),xe=new D0(B,re,ne),b=new N0(B,re,ne),le=new Sg(B),G=new E0,V=new O0(B,re,b,G,ne,xe,le),ce=new vg(_),pe=new _g(_),me=new hg(B,ne),Ne=new pg(B,re,me,ne),Se=new xg(B,me,le,Ne),Le=new Tg(B,Se,me,le),wi=new Ag(B,ne,V),Ae=new gg(G),be=new M0(_,ce,pe,re,ne,Ne,Ae),Me=new z0(_,G),Oe=new T0,ut=new P0(re,ne),Ue=new dg(_,ce,pe,b,Le,d,l),ke=new I0(_,Le,ne),qe=new F0(B,le,ne,b),$t=new fg(B,re,le,ne),L=new bg(B,re,le,ne),le.programs=be.programs,_.capabilities=ne,_.extensions=re,_.properties=G,_.renderLists=Oe,_.shadowMap=ke,_.state=b,_.info=le}St();let Et=new Pc(_,B);function vs(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function sa(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let w=le.autoReset,W=ke.enabled,te=ke.autoUpdate,he=ke.needsUpdate,ae=ke.type;St(),le.autoReset=w,ke.enabled=W,ke.autoUpdate=te,ke.needsUpdate=he,ke.type=ae}function Qt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function en(w){let W=w.target;W.removeEventListener("dispose",en),function(te){(function(he){let ae=G.get(he).programs;ae!==void 0&&(ae.forEach(function(ge){be.releaseProgram(ge)}),he.isShaderMaterial&&be.releaseShaderCache(he))})(te),G.remove(te)}(W)}function sr(w,W,te){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=kt,w.needsUpdate=!0,ys(w,W,te),w.side=In,w.needsUpdate=!0,ys(w,W,te),w.side=2):ys(w,W,te)}this.xr=Et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(w){w!==void 0&&(se=w,this.setSize(ue,ve,!1))},this.getSize=function(w){return w.set(ue,ve)},this.setSize=function(w,W,te=!0){Et.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ue=w,ve=W,t.width=Math.floor(w*se),t.height=Math.floor(W*se),te===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W))},this.getDrawingBufferSize=function(w){return w.set(ue*se,ve*se).floor()},this.setDrawingBufferSize=function(w,W,te){ue=w,ve=W,se=te,t.width=Math.floor(w*te),t.height=Math.floor(W*te),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(k)},this.setViewport=function(w,W,te,he){w.isVector4?k.set(w.x,w.y,w.z,w.w):k.set(w,W,te,he),b.viewport(U.copy(k).multiplyScalar(se).floor())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,W,te,he){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,W,te,he),b.scissor(Z.copy(ee).multiplyScalar(se).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){b.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(w=!0,W=!0,te=!0){let he=0;if(w){let ae=!1;if(A!==null){let ge=A.texture.format;ae=ge===Gp||ge===Hp||ge===kp}if(ae){let ge=A.texture.type,Ce=ge===ki||ge===vi||ge===fu||ge===Hi||ge===Fp||ge===Bp,Ie=Ue.getClearColor(),ze=Ue.getClearAlpha(),Be=Ie.r,He=Ie.g,Ve=Ie.b;Ce?(p[0]=Be,p[1]=He,p[2]=Ve,p[3]=ze,B.clearBufferuiv(B.COLOR,0,p)):(m[0]=Be,m[1]=He,m[2]=Ve,m[3]=ze,B.clearBufferiv(B.COLOR,0,m))}else he|=B.COLOR_BUFFER_BIT}W&&(he|=B.DEPTH_BUFFER_BIT),te&&(he|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",vs,!1),t.removeEventListener("webglcontextrestored",sa,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),Oe.dispose(),ut.dispose(),G.dispose(),ce.dispose(),pe.dispose(),Le.dispose(),Ne.dispose(),qe.dispose(),be.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",ci),Et.removeEventListener("sessionend",Ri),J&&(J.dispose(),J=null),Ci.stop()},this.renderBufferDirect=function(w,W,te,he,ae,ge){W===null&&(W=D);let Ce=ae.isMesh&&ae.matrixWorld.determinant()<0,Ie=function(mt,tn,Ft,je,We){tn.isScene!==!0&&(tn=D),V.resetTextureUnits();let oa=tn.fog,bl=je.isMeshStandardMaterial?tn.environment:null,Rm=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_t,xs=(je.isMeshStandardMaterial?pe:ce).get(je.envMap||bl),Cm=je.vertexColors===!0&&!!Ft.attributes.color&&Ft.attributes.color.itemSize===4,Lm=!!Ft.attributes.tangent&&(!!je.normalMap||je.anisotropy>0),Pm=!!Ft.morphAttributes.position,Im=!!Ft.morphAttributes.normal,Nm=!!Ft.morphAttributes.color,Gh=yi;je.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(Gh=_.toneMapping));let Vh=Ft.morphAttributes.position||Ft.morphAttributes.normal||Ft.morphAttributes.color,Om=Vh!==void 0?Vh.length:0,Xe=G.get(je),Dm=f.state.lights;if(E===!0&&(F===!0||mt!==I)){let nn=mt===I&&je.id===O;Ae.setState(je,mt,nn)}let mn=!1;je.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Dm.state.version||Xe.outputColorSpace!==Rm||We.isBatchedMesh&&Xe.batching===!1?mn=!0:We.isBatchedMesh||Xe.batching!==!0?We.isInstancedMesh&&Xe.instancing===!1?mn=!0:We.isInstancedMesh||Xe.instancing!==!0?We.isSkinnedMesh&&Xe.skinning===!1?mn=!0:We.isSkinnedMesh||Xe.skinning!==!0?We.isInstancedMesh&&Xe.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&Xe.instancingColor===!1&&We.instanceColor!==null||Xe.envMap!==xs||je.fog===!0&&Xe.fog!==oa?mn=!0:Xe.numClippingPlanes===void 0||Xe.numClippingPlanes===Ae.numPlanes&&Xe.numIntersection===Ae.numIntersection?(Xe.vertexAlphas!==Cm||Xe.vertexTangents!==Lm||Xe.morphTargets!==Pm||Xe.morphNormals!==Im||Xe.morphColors!==Nm||Xe.toneMapping!==Gh||ne.isWebGL2===!0&&Xe.morphTargetsCount!==Om)&&(mn=!0):mn=!0:mn=!0:mn=!0:mn=!0:(mn=!0,Xe.__version=je.version);let Pi=Xe.currentProgram;mn===!0&&(Pi=ys(je,tn,We));let jh=!1,la=!1,Sl=!1,Ct=Pi.getUniforms(),Ii=Xe.uniforms;if(b.useProgram(Pi.program)&&(jh=!0,la=!0,Sl=!0),je.id!==O&&(O=je.id,la=!0),jh||I!==mt){Ct.setValue(B,"projectionMatrix",mt.projectionMatrix),Ct.setValue(B,"viewMatrix",mt.matrixWorldInverse);let nn=Ct.map.cameraPosition;nn!==void 0&&nn.setValue(B,N.setFromMatrixPosition(mt.matrixWorld)),ne.logarithmicDepthBuffer&&Ct.setValue(B,"logDepthBufFC",2/(Math.log(mt.far+1)/Math.LN2)),(je.isMeshPhongMaterial||je.isMeshToonMaterial||je.isMeshLambertMaterial||je.isMeshBasicMaterial||je.isMeshStandardMaterial||je.isShaderMaterial)&&Ct.setValue(B,"isOrthographic",mt.isOrthographicCamera===!0),I!==mt&&(I=mt,la=!0,Sl=!0)}if(We.isSkinnedMesh){Ct.setOptional(B,We,"bindMatrix"),Ct.setOptional(B,We,"bindMatrixInverse");let nn=We.skeleton;nn&&(ne.floatVertexTextures?(nn.boneTexture===null&&nn.computeBoneTexture(),Ct.setValue(B,"boneTexture",nn.boneTexture,V)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}We.isBatchedMesh&&(Ct.setOptional(B,We,"batchingTexture"),Ct.setValue(B,"batchingTexture",We._matricesTexture,V));let Ml=Ft.morphAttributes;(Ml.position!==void 0||Ml.normal!==void 0||Ml.color!==void 0&&ne.isWebGL2===!0)&&wi.update(We,Ft,Pi),(la||Xe.receiveShadow!==We.receiveShadow)&&(Xe.receiveShadow=We.receiveShadow,Ct.setValue(B,"receiveShadow",We.receiveShadow)),je.isMeshGouraudMaterial&&je.envMap!==null&&(Ii.envMap.value=xs,Ii.flipEnvMap.value=xs.isCubeTexture&&xs.isRenderTargetTexture===!1?-1:1),la&&(Ct.setValue(B,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&(gn=Sl,(wn=Ii).ambientLightColor.needsUpdate=gn,wn.lightProbe.needsUpdate=gn,wn.directionalLights.needsUpdate=gn,wn.directionalLightShadows.needsUpdate=gn,wn.pointLights.needsUpdate=gn,wn.pointLightShadows.needsUpdate=gn,wn.spotLights.needsUpdate=gn,wn.spotLightShadows.needsUpdate=gn,wn.rectAreaLights.needsUpdate=gn,wn.hemisphereLights.needsUpdate=gn),oa&&je.fog===!0&&Me.refreshFogUniforms(Ii,oa),Me.refreshMaterialUniforms(Ii,je,se,ve,J),wr.upload(B,kh(Xe),Ii,V));var wn,gn;if(je.isShaderMaterial&&je.uniformsNeedUpdate===!0&&(wr.upload(B,kh(Xe),Ii,V),je.uniformsNeedUpdate=!1),je.isSpriteMaterial&&Ct.setValue(B,"center",We.center),Ct.setValue(B,"modelViewMatrix",We.modelViewMatrix),Ct.setValue(B,"normalMatrix",We.normalMatrix),Ct.setValue(B,"modelMatrix",We.matrixWorld),je.isShaderMaterial||je.isRawShaderMaterial){let nn=je.uniformsGroups;for(let El=0,Um=nn.length;El<Um;El++)if(ne.isWebGL2){let Wh=nn[El];qe.update(Wh,Pi),qe.bind(Wh,Pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pi}(w,W,te,he,ae);b.setMaterial(he,Ce);let ze=te.index,Be=1;if(he.wireframe===!0){if(ze=Se.getWireframeAttribute(te),ze===void 0)return;Be=2}let He=te.drawRange,Ve=te.attributes.position,rt=He.start*Be,fn=(He.start+He.count)*Be;ge!==null&&(rt=Math.max(rt,ge.start*Be),fn=Math.min(fn,(ge.start+ge.count)*Be)),ze!==null?(rt=Math.max(rt,0),fn=Math.min(fn,ze.count)):Ve!=null&&(rt=Math.max(rt,0),fn=Math.min(fn,Ve.count));let $n=fn-rt;if($n<0||$n===1/0)return;let Li;Ne.setup(ae,he,Ie,te,ze);let at=$t;if(ze!==null&&(Li=me.get(ze),at=L,at.setIndex(Li)),ae.isMesh)he.wireframe===!0?(b.setLineWidth(he.wireframeLinewidth*H()),at.setMode(B.LINES)):at.setMode(B.TRIANGLES);else if(ae.isLine){let mt=he.linewidth;mt===void 0&&(mt=1),b.setLineWidth(mt*H()),ae.isLineSegments?at.setMode(B.LINES):ae.isLineLoop?at.setMode(B.LINE_LOOP):at.setMode(B.LINE_STRIP)}else ae.isPoints?at.setMode(B.POINTS):ae.isSprite&&at.setMode(B.TRIANGLES);if(ae.isBatchedMesh)at.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)at.renderInstances(rt,$n,ae.count);else if(te.isInstancedBufferGeometry){let mt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,tn=Math.min(te.instanceCount,mt);at.renderInstances(rt,$n,tn)}else at.render(rt,$n)},this.compile=function(w,W,te=null){te===null&&(te=w),f=ut.get(te),f.init(),v.push(f),te.traverseVisible(function(ae){ae.isLight&&ae.layers.test(W.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),w!==te&&w.traverseVisible(function(ae){ae.isLight&&ae.layers.test(W.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),f.setupLights(_._useLegacyLights);let he=new Set;return w.traverse(function(ae){let ge=ae.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let Ie=ge[Ce];sr(Ie,te,ae),he.add(Ie)}else sr(ge,te,ae),he.add(ge)}),v.pop(),f=null,he},this.compileAsync=function(w,W,te=null){let he=this.compile(w,W,te);return new Promise(ae=>{function ge(){he.forEach(function(Ce){G.get(Ce).currentProgram.isReady()&&he.delete(Ce)}),he.size!==0?setTimeout(ge,10):ae(w)}re.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Wn=null;function ci(){Ci.stop()}function Ri(){Ci.start()}let Ci=new Yp;function zh(w,W,te,he){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||T.intersectsSprite(w)){he&&N.setFromMatrixPosition(w.matrixWorld).applyMatrix4(P);let ge=Le.update(w),Ce=w.material;Ce.visible&&g.push(w,ge,Ce,te,N.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||T.intersectsObject(w))){let ge=Le.update(w),Ce=w.material;if(he&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),N.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),N.copy(ge.boundingSphere.center)),N.applyMatrix4(w.matrixWorld).applyMatrix4(P)),Array.isArray(Ce)){let Ie=ge.groups;for(let ze=0,Be=Ie.length;ze<Be;ze++){let He=Ie[ze],Ve=Ce[He.materialIndex];Ve&&Ve.visible&&g.push(w,ge,Ve,te,N.z,He)}}else Ce.visible&&g.push(w,ge,Ce,te,N.z,null)}}let ae=w.children;for(let ge=0,Ce=ae.length;ge<Ce;ge++)zh(ae[ge],W,te,he)}function Fh(w,W,te,he){let ae=w.opaque,ge=w.transmissive,Ce=w.transparent;f.setupLightsView(te),E===!0&&Ae.setGlobalState(_.clippingPlanes,te),ge.length>0&&function(Ie,ze,Be,He){if((Be.isScene===!0?Be.overrideMaterial:null)!==null)return;let rt=ne.isWebGL2;J===null&&(J=new ti(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?Ea:ki,minFilter:Wi,samples:rt?4:0})),_.getDrawingBufferSize(X),rt?J.setSize(X.x,X.y):J.setSize(so(X.x),so(X.y));let fn=_.getRenderTarget();_.setRenderTarget(J),_.getClearColor(q),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear();let $n=_.toneMapping;_.toneMapping=yi,_s(Ie,Be,He),V.updateMultisampleRenderTarget(J),V.updateRenderTargetMipmap(J);let Li=!1;for(let at=0,mt=ze.length;at<mt;at++){let tn=ze[at],Ft=tn.object,je=tn.geometry,We=tn.material,oa=tn.group;if(We.side===2&&Ft.layers.test(He.layers)){let bl=We.side;We.side=kt,We.needsUpdate=!0,Bh(Ft,Be,He,je,We,oa),We.side=bl,We.needsUpdate=!0,Li=!0}}Li===!0&&(V.updateMultisampleRenderTarget(J),V.updateRenderTargetMipmap(J)),_.setRenderTarget(fn),_.setClearColor(q,j),_.toneMapping=$n}(ae,ge,W,te),he&&b.viewport(U.copy(he)),ae.length>0&&_s(ae,W,te),ge.length>0&&_s(ge,W,te),Ce.length>0&&_s(Ce,W,te),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function _s(w,W,te){let he=W.isScene===!0?W.overrideMaterial:null;for(let ae=0,ge=w.length;ae<ge;ae++){let Ce=w[ae],Ie=Ce.object,ze=Ce.geometry,Be=he===null?Ce.material:he,He=Ce.group;Ie.layers.test(te.layers)&&Bh(Ie,W,te,ze,Be,He)}}function Bh(w,W,te,he,ae,ge){w.onBeforeRender(_,W,te,he,ae,ge),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ae.onBeforeRender(_,W,te,he,w,ge),ae.transparent===!0&&ae.side===2&&ae.forceSinglePass===!1?(ae.side=kt,ae.needsUpdate=!0,_.renderBufferDirect(te,W,he,ae,w,ge),ae.side=In,ae.needsUpdate=!0,_.renderBufferDirect(te,W,he,ae,w,ge),ae.side=2):_.renderBufferDirect(te,W,he,ae,w,ge),w.onAfterRender(_,W,te,he,ae,ge)}function ys(w,W,te){W.isScene!==!0&&(W=D);let he=G.get(w),ae=f.state.lights,ge=f.state.shadowsArray,Ce=ae.state.version,Ie=be.getParameters(w,ae.state,ge,W,te),ze=be.getProgramCacheKey(Ie),Be=he.programs;he.environment=w.isMeshStandardMaterial?W.environment:null,he.fog=W.fog,he.envMap=(w.isMeshStandardMaterial?pe:ce).get(w.envMap||he.environment),Be===void 0&&(w.addEventListener("dispose",en),Be=new Map,he.programs=Be);let He=Be.get(ze);if(He!==void 0){if(he.currentProgram===He&&he.lightsStateVersion===Ce)return Hh(w,Ie),He}else Ie.uniforms=be.getUniforms(w),w.onBuild(te,Ie,_),w.onBeforeCompile(Ie,_),He=be.acquireProgram(Ie,ze),Be.set(ze,He),he.uniforms=Ie.uniforms;let Ve=he.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Ve.clippingPlanes=Ae.uniform),Hh(w,Ie),he.needsLights=function(rt){return rt.isMeshLambertMaterial||rt.isMeshToonMaterial||rt.isMeshPhongMaterial||rt.isMeshStandardMaterial||rt.isShadowMaterial||rt.isShaderMaterial&&rt.lights===!0}(w),he.lightsStateVersion=Ce,he.needsLights&&(Ve.ambientLightColor.value=ae.state.ambient,Ve.lightProbe.value=ae.state.probe,Ve.directionalLights.value=ae.state.directional,Ve.directionalLightShadows.value=ae.state.directionalShadow,Ve.spotLights.value=ae.state.spot,Ve.spotLightShadows.value=ae.state.spotShadow,Ve.rectAreaLights.value=ae.state.rectArea,Ve.ltc_1.value=ae.state.rectAreaLTC1,Ve.ltc_2.value=ae.state.rectAreaLTC2,Ve.pointLights.value=ae.state.point,Ve.pointLightShadows.value=ae.state.pointShadow,Ve.hemisphereLights.value=ae.state.hemi,Ve.directionalShadowMap.value=ae.state.directionalShadowMap,Ve.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ve.spotShadowMap.value=ae.state.spotShadowMap,Ve.spotLightMatrix.value=ae.state.spotLightMatrix,Ve.spotLightMap.value=ae.state.spotLightMap,Ve.pointShadowMap.value=ae.state.pointShadowMap,Ve.pointShadowMatrix.value=ae.state.pointShadowMatrix),he.currentProgram=He,he.uniformsList=null,He}function kh(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=wr.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Hh(w,W){let te=G.get(w);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}Ci.setAnimationLoop(function(w){Wn&&Wn(w)}),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(w){Wn=w,Et.setAnimationLoop(w),w===null?Ci.stop():Ci.start()},Et.addEventListener("sessionstart",ci),Et.addEventListener("sessionend",Ri),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(W),W=Et.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,W,A),f=ut.get(w,v.length),f.init(),v.push(f),P.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T.setFromProjectionMatrix(P),F=this.localClippingEnabled,E=Ae.init(this.clippingPlanes,F),g=Oe.get(w,y.length),g.init(),y.push(g),zh(w,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,ie),this.info.render.frame++,E===!0&&Ae.beginShadows();let te=f.state.shadowsArray;if(ke.render(te,w,W),E===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ue.render(g,w),f.setupLights(_._useLegacyLights),W.isArrayCamera){let he=W.cameras;for(let ae=0,ge=he.length;ae<ge;ae++){let Ce=he[ae];Fh(g,w,Ce,Ce.viewport)}}else Fh(g,w,W);A!==null&&(V.updateMultisampleRenderTarget(A),V.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(_,w,W),Ne.resetDefaultState(),O=-1,I=null,v.pop(),f=v.length>0?v[v.length-1]:null,y.pop(),g=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,W,te){G.get(w.texture).__webglTexture=W,G.get(w.depthTexture).__webglTexture=te;let he=G.get(w);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=te===void 0,he.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,W){let te=G.get(w);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,te=0){A=w,R=W,M=te;let he=!0,ae=null,ge=!1,Ce=!1;if(w){let Ie=G.get(w);Ie.__useDefaultFramebuffer!==void 0?(b.bindFramebuffer(B.FRAMEBUFFER,null),he=!1):Ie.__webglFramebuffer===void 0?V.setupRenderTarget(w):Ie.__hasExternalTextures&&V.rebindTextures(w,G.get(w.texture).__webglTexture,G.get(w.depthTexture).__webglTexture);let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let Be=G.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(ae=Array.isArray(Be[W])?Be[W][te]:Be[W],ge=!0):ae=ne.isWebGL2&&w.samples>0&&V.useMultisampledRTT(w)===!1?G.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[te]:Be,U.copy(w.viewport),Z.copy(w.scissor),C=w.scissorTest}else U.copy(k).multiplyScalar(se).floor(),Z.copy(ee).multiplyScalar(se).floor(),C=fe;if(b.bindFramebuffer(B.FRAMEBUFFER,ae)&&ne.drawBuffers&&he&&b.drawBuffers(w,ae),b.viewport(U),b.scissor(Z),b.setScissorTest(C),ge){let Ie=G.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,te)}else if(Ce){let Ie=G.get(w.texture),ze=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.__webglTexture,te||0,ze)}O=-1},this.readRenderTargetPixels=function(w,W,te,he,ae,ge,Ce){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){b.bindFramebuffer(B.FRAMEBUFFER,Ie);try{let ze=w.texture,Be=ze.format,He=ze.type;if(Be!==Sn&&xe.convert(Be)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ve=He===Ea&&(re.has("EXT_color_buffer_half_float")||ne.isWebGL2&&re.has("EXT_color_buffer_float"));if(!(He===ki||xe.convert(He)===B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)||He===ei&&(ne.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float"))||Ve))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=w.width-he&&te>=0&&te<=w.height-ae&&B.readPixels(W,te,he,ae,xe.convert(Be),xe.convert(He),ge)}finally{let ze=A!==null?G.get(A).__webglFramebuffer:null;b.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.copyFramebufferToTexture=function(w,W,te=0){let he=Math.pow(2,-te),ae=Math.floor(W.image.width*he),ge=Math.floor(W.image.height*he);V.setTexture2D(W,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,w.x,w.y,ae,ge),b.unbindTexture()},this.copyTextureToTexture=function(w,W,te,he=0){let ae=W.image.width,ge=W.image.height,Ce=xe.convert(te.format),Ie=xe.convert(te.type);V.setTexture2D(te,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,te.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,te.unpackAlignment),W.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,he,w.x,w.y,ae,ge,Ce,Ie,W.image.data):W.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,he,w.x,w.y,W.mipmaps[0].width,W.mipmaps[0].height,Ce,W.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,he,w.x,w.y,Ce,Ie,W.image),he===0&&te.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),b.unbindTexture()},this.copyTextureToTexture3D=function(w,W,te,he,ae=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ge=w.max.x-w.min.x+1,Ce=w.max.y-w.min.y+1,Ie=w.max.z-w.min.z+1,ze=xe.convert(he.format),Be=xe.convert(he.type),He;if(he.isData3DTexture)V.setTexture3D(he,0),He=B.TEXTURE_3D;else{if(!he.isDataArrayTexture&&!he.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");V.setTexture2DArray(he,0),He=B.TEXTURE_2D_ARRAY}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,he.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,he.unpackAlignment);let Ve=B.getParameter(B.UNPACK_ROW_LENGTH),rt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),fn=B.getParameter(B.UNPACK_SKIP_PIXELS),$n=B.getParameter(B.UNPACK_SKIP_ROWS),Li=B.getParameter(B.UNPACK_SKIP_IMAGES),at=te.isCompressedTexture?te.mipmaps[ae]:te.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,at.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,w.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,w.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,w.min.z),te.isDataTexture||te.isData3DTexture?B.texSubImage3D(He,ae,W.x,W.y,W.z,ge,Ce,Ie,ze,Be,at.data):te.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(He,ae,W.x,W.y,W.z,ge,Ce,Ie,ze,at.data)):B.texSubImage3D(He,ae,W.x,W.y,W.z,ge,Ce,Ie,ze,Be,at),B.pixelStorei(B.UNPACK_ROW_LENGTH,Ve),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,fn),B.pixelStorei(B.UNPACK_SKIP_ROWS,$n),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Li),ae===0&&he.generateMipmaps&&B.generateMipmap(He),b.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?V.setTextureCube(w,0):w.isData3DTexture?V.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?V.setTexture2DArray(w,0):V.setTexture2D(w,0),b.unbindTexture()},this.resetState=function(){R=0,M=0,A=null,b.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===mu?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===Vo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nt?Vi:Wp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Vi?nt:_t}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ic=class extends Ra{};Ic.prototype.isWebGL1Renderer=!0;var _o=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dt=new S,La=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),r=Ze(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),r=Ze(r,this.array),a=Ze(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var t_=new S,n_=new S,i_=new S,r_=new oe,a_=new oe,s_=new we,o_=new S,l_=new S,c_=new S,u_=new oe,h_=new oe,d_=new oe;var p_=new S,f_=new S;var op=new S,lp=new Je,cp=new Je,B0=new S,up=new we,Vs=new S,Ql=new Ht,hp=new we,ec=new ni,yo=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vs),this.boundingBox.expandByPoint(Vs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vs),this.boundingSphere.expandByPoint(Vs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(r),e.ray.intersectsSphere(Ql)!==!1&&(hp.copy(r).invert(),ec.copy(e.ray).applyMatrix4(hp),this.boundingBox!==null&&ec.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$m?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lp.fromBufferAttribute(r.attributes.skinIndex,e),cp.fromBufferAttribute(r.attributes.skinWeight,e),op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=cp.getComponent(a);if(s!==0){let o=lp.getComponent(a);up.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(B0.copy(op).applyMatrix4(up),s)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Pa=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nc=class extends It{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,u=1003,h,d){super(null,s,o,l,c,u,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=new we,k0=new we,xo=class i{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:k0;dp.multiplyMatrices(o,t[a]),dp.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nc(t,e,e,Sn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Pa),this.bones.push(s),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},qi=class extends vt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new we,pp=new we,js=[],fp=new Ot,H0=new we,fa=new pt,ma=new Ht,bo=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),fp.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),ma.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Mr),pp.multiplyMatrices(n,Mr),fa.matrixWorld=pp,fa.raycast(e,js);for(let s=0,o=js.length;s<o;s++){let l=js[s];l.instanceId=a,l.object=this,t.push(l)}js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let a=n[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var m_=new we,g_=new we,v_=new we,__=new we,y_=new Ur,x_=new Ot,b_=new Ht,S_=new S,M_=new Oc,E_=new pt;var Ia=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mp=new S,gp=new S,vp=new we,tc=new ni,Ws=new Ht,Fr=class extends ot{constructor(e=new it,t=new Ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)mp.fromBufferAttribute(t,r-1),gp.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=mp.distanceTo(gp);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),Ws.radius+=a,e.ray.intersectsSphere(Ws)===!1)return;vp.copy(r).invert(),tc.copy(e.ray).applyMatrix4(vp);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new S,u=new S,h=new S,d=new S,p=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null)for(let f=Math.max(0,s.start),y=Math.min(m.count,s.start+s.count)-1;f<y;f+=p){let v=m.getX(f),_=m.getX(f+1);if(c.fromBufferAttribute(g,v),u.fromBufferAttribute(g,_),tc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(d);x<e.near||x>e.far||t.push({distance:x,point:h.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,s.start),y=Math.min(g.count,s.start+s.count)-1;f<y;f+=p){if(c.fromBufferAttribute(g,f),u.fromBufferAttribute(g,f+1),tc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:h.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},_p=new S,yp=new S,So=class extends Fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)_p.fromBufferAttribute(t,r),yp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_p.distanceTo(yp);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends Fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Na=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xp=new we,Dc=new ni,$s=new Ht,qs=new S,Eo=class extends ot{constructor(e=new it,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),$s.radius+=a,e.ray.intersectsSphere($s)===!1)return;xp.copy(r).invert(),Dc.copy(e.ray).applyMatrix4(xp);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);h<d;h++){let p=c.getX(h);qs.fromBufferAttribute(u,p),bp(qs,p,l,r,e,t,this)}else for(let h=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);h<d;h++)qs.fromBufferAttribute(u,h),bp(qs,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function bp(i,e,t,n,r,a,s){let o=Dc.distanceSqToPoint(i);if(o<t){let l=new S;Dc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:s})}}var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new oe:new S);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,r=[],a=[],s=[],o=new S,l=new we;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new S)}a[0]=new S,s[0]=new S;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(dt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oa=class extends ln{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new oe,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uc=class extends Oa{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let d=(s-a)/c-(o-a)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+h)+(l-o)/h;d*=u,p*=u,r(s,o,d,p)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Xs=new S,nc=new vu,ic=new vu,rc=new vu,zc=class extends ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new S){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(Xs.subVectors(r[0],r[1]).add(r[0]),o=Xs);let h=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Xs.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),nc.initNonuniformCatmullRom(o.x,h.x,d.x,l.x,m,g,f),ic.initNonuniformCatmullRom(o.y,h.y,d.y,l.y,m,g,f),rc.initNonuniformCatmullRom(o.z,h.z,d.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(o.x,h.x,d.x,l.x,this.tension),ic.initCatmullRom(o.y,h.y,d.y,l.y,this.tension),rc.initCatmullRom(o.z,h.z,d.z,l.z,this.tension));return n.set(nc.calc(u),ic.calc(u),rc.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new S().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function ba(i,e,t,n){return function(r,a){let s=1-r;return s*s*a}(i,e)+function(r,a){return 2*(1-r)*r*a}(i,t)+function(r,a){return r*r*a}(i,n)}function Sa(i,e,t,n,r){return function(a,s){let o=1-a;return o*o*o*s}(i,e)+function(a,s){let o=1-a;return 3*o*o*a*s}(i,t)+function(a,s){return 3*(1-a)*a*a*s}(i,n)+function(a,s){return a*a*a*s}(i,r)}var Ao=class extends ln{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Sa(e,r.x,a.x,s.x,o.x),Sa(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends ln{constructor(e=new S,t=new S,n=new S,r=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new S){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Sa(e,r.x,a.x,s.x,o.x),Sa(e,r.y,a.y,s.y,o.y),Sa(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends ln{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends ln{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends ln{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ba(e,r.x,a.x,s.x),ba(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends ln{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ba(e,r.x,a.x,s.x),ba(e,r.y,a.y,s.y),ba(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(Sp(o,l.x,c.x,u.x,h.x),Sp(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:zc,CubicBezierCurve:Ao,CubicBezierCurve3:Fc,EllipseCurve:Oa,LineCurve:To,LineCurve3:Bc,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Ro,SplineCurve:Co}),kc=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Lo[r.type]().fromJSON(r))}return this}},Da=class extends kc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new To(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new wo(this.currentPoint.clone(),new oe(e,t),new oe(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Ao(this.currentPoint.clone(),new oe(e,t),new oe(n,r),new oe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new Oa(e,t,n,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Po=class i extends it{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new S,d=new oe,p=new S,m=new S,g=new S,f=0,y=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-f,p.z=0*y,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-f,p.z=0*y,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let v=0;v<=t;v++){let _=n+v*u*r,x=Math.sin(_),R=Math.cos(_);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*R,s.push(h.x,h.y,h.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let A=l[3*M+0]*x,O=l[3*M+1],I=l[3*M+0]*R;c.push(A,O,I)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,R=x,M=x+e.length,A=x+e.length+1,O=x+1;a.push(R,M,O),a.push(A,O,M)}this.setIndex(a),this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Hc=class i extends Po{constructor(e=1,t=1,n=4,r=8){let a=new Da;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ua=class i extends it{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new S,u=new oe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Io=class i extends it{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],d=[],p=[],m=0,g=[],f=n/2,y=0;function v(_){let x=m,R=new oe,M=new S,A=0,O=_===!0?e:t,I=_===!0?1:-1;for(let Z=1;Z<=r;Z++)h.push(0,f*I,0),d.push(0,I,0),p.push(.5,.5),m++;let U=m;for(let Z=0;Z<=r;Z++){let C=Z/r*l+o,q=Math.cos(C),j=Math.sin(C);M.x=O*j,M.y=f*I,M.z=O*q,h.push(M.x,M.y,M.z),d.push(0,I,0),R.x=.5*q+.5,R.y=.5*j*I+.5,p.push(R.x,R.y),m++}for(let Z=0;Z<r;Z++){let C=x+Z,q=U+Z;_===!0?u.push(q,q+1,C):u.push(q+1,q,C),A+=3}c.addGroup(y,A,_===!0?1:2),y+=A}(function(){let _=new S,x=new S,R=0,M=(t-e)/n;for(let A=0;A<=a;A++){let O=[],I=A/a,U=I*(t-e)+e;for(let Z=0;Z<=r;Z++){let C=Z/r,q=C*l+o,j=Math.sin(q),ue=Math.cos(q);x.x=U*j,x.y=-I*n+f,x.z=U*ue,h.push(x.x,x.y,x.z),_.set(j,M,ue).normalize(),d.push(_.x,_.y,_.z),p.push(C,1-I),O.push(m++)}g.push(O)}for(let A=0;A<r;A++)for(let O=0;O<a;O++){let I=g[O][A],U=g[O+1][A],Z=g[O+1][A+1],C=g[O][A+1];u.push(I,U,C),u.push(U,Z,C),R+=6}c.addGroup(y,R,0),y+=R})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gc=class i extends Io{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class i extends it{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(d,p,m,g){let f=g+1,y=[];for(let v=0;v<=f;v++){y[v]=[];let _=d.clone().lerp(m,v/f),x=p.clone().lerp(m,v/f),R=f-v;for(let M=0;M<=R;M++)y[v][M]=M===0&&v===f?_:_.clone().lerp(x,M/R)}for(let v=0;v<f;v++)for(let _=0;_<2*(f-v)-1;_++){let x=Math.floor(_/2);_%2==0?(l(y[v][x+1]),l(y[v+1][x]),l(y[v][x])):(l(y[v][x+1]),l(y[v+1][x+1]),l(y[v+1][x]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function u(d,p,m,g){g<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new S,m=new S,g=new S;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],g),o(p,m,g,d)})(r),function(d){let p=new S;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z}(n),function(){let d=new S;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let g=h(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(g,1-f)}var p;(function(){let m=new S,g=new S,f=new S,y=new S,v=new oe,_=new oe,x=new oe;for(let R=0,M=0;R<a.length;R+=9,M+=6){m.set(a[R+0],a[R+1],a[R+2]),g.set(a[R+3],a[R+4],a[R+5]),f.set(a[R+6],a[R+7],a[R+8]),v.set(s[M+0],s[M+1]),_.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),y.copy(m).add(g).add(f).divideScalar(3);let A=h(y);u(v,M+0,m,A),u(_,M+2,g,A),u(x,M+4,f,A)}})(),function(){for(let m=0;m<s.length;m+=6){let g=s[m+0],f=s[m+2],y=s[m+4],v=Math.max(g,f,y),_=Math.min(g,f,y);v>.9&&_<.1&&(g<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),y<.2&&(s[m+4]+=1))}}()}(),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(a.slice(),3)),this.setAttribute("uv",new Pe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Vc=class i extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ys=new S,Zs=new S,ac=new S,Ks=new Bi,jc=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Ar*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:f,c:y}=Ks;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),Ks.getNormal(ac),h[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let _=(v+1)%3,x=h[v],R=h[_],M=Ks[u[v]],A=Ks[u[_]],O=`${x}_${R}`,I=`${R}_${x}`;I in d&&d[I]?(ac.dot(d[I].normal)<=a&&(p.push(M.x,M.y,M.z),p.push(A.x,A.y,A.z)),d[I]=null):O in d||(d[O]={index0:c[v],index1:c[_],normal:ac.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];Ys.fromBufferAttribute(o,g),Zs.fromBufferAttribute(o,f),p.push(Ys.x,Ys.y,Ys.z),p.push(Zs.x,Zs.y,Zs.z)}this.setAttribute("position",new Pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Br=class extends Da{constructor(e){super(e),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Da().fromJSON(r))}return this}},G0=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Mp(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,u,h,d,p;if(n&&(a=function(m,g,f,y){let v=[],_,x,R,M,A;for(_=0,x=g.length;_<x;_++)R=g[_]*y,M=_<x-1?g[_+1]*y:m.length,A=Mp(m,R,M,y,!1),A===A.next&&(A.steiner=!0),v.push(Z0(A));for(v.sort(q0),_=0;_<v.length;_++)f=X0(v[_],f);return f}(i,e,a,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let m=t;m<r;m+=t)h=i[m],d=i[m+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return za(a,s,t,o,l,p,0),s};function Mp(i,e,t,n,r){let a,s;if(r===function(o,l,c,u){let h=0;for(let d=l,p=c-u;d<c;d+=u)h+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return h}(i,e,t,n)>0)for(a=e;a<t;a+=n)s=Ep(a,i[a],i[a+1],s);else for(a=t-n;a>=e;a-=n)s=Ep(a,i[a],i[a+1],s);return s&&$o(s,s.next)&&(Ba(s),s=s.next),s}function Yi(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!$o(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(Ba(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function za(i,e,t,n,r,a,s){if(!i)return;!s&&a&&function(u,h,d,p){let m=u;do m.z===0&&(m.z=Wc(m.x,m.y,h,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==u);m.prevZ.nextZ=null,m.prevZ=null,function(g){let f,y,v,_,x,R,M,A,O=1;do{for(y=g,g=null,x=null,R=0;y;){for(R++,v=y,M=0,f=0;f<O&&(M++,v=v.nextZ,v);f++);for(A=O;M>0||A>0&&v;)M!==0&&(A===0||!v||y.z<=v.z)?(_=y,y=y.nextZ,M--):(_=v,v=v.nextZ,A--),x?x.nextZ=_:g=_,_.prevZ=x,x=_;y=v}x.nextZ=null,O*=2}while(R>1)}(m)}(i,n,r,a);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,a?j0(i,n,r,a):V0(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ba(i),i=l.next,c=l.next;else if((i=l)===c){s?s===1?za(i=W0(Yi(i),e,t),e,t,n,r,a,2):s===2&&$0(i,e,t,n,r,a):za(Yi(i),e,t,n,r,a,1);break}}function V0(i){let e=i.prev,t=i,n=i.next;if(st(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=r<a?r<s?r:s:a<s?a:s,h=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&Er(r,o,a,l,s,c,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function j0(i,e,t,n){let r=i.prev,a=i,s=i.next;if(st(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=u<h?u<d?u:d:h<d?h:d,g=o>l?o>c?o:c:l>c?l:c,f=u>h?u>d?u:d:h>d?h:d,y=Wc(p,m,e,t,n),v=Wc(g,f,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=y&&x&&x.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&Er(o,u,l,h,c,d,_.x,_.y)&&st(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Er(o,u,l,h,c,d,x.x,x.y)&&st(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=y;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&Er(o,u,l,h,c,d,_.x,_.y)&&st(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Er(o,u,l,h,c,d,x.x,x.y)&&st(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function W0(i,e,t){let n=i;do{let r=n.prev,a=n.next.next;!$o(r,a)&&tf(r,n,n.next,a)&&Fa(r,a)&&Fa(a,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),Ba(n),Ba(n.next),n=i=a),n=n.next}while(n!==i);return Yi(n)}function $0(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&K0(s,o)){let l=nf(s,o);return s=Yi(s,s.next),l=Yi(l,l.next),za(s,e,t,n,r,a,0),void za(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function q0(i,e){return i.x-e.x}function X0(i,e){let t=function(r,a){let s,o=a,l=-1/0,c=r.x,u=r.y;do{if(u<=o.y&&u>=o.next.y&&o.next.y!==o.y){let f=o.x+(u-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let h=s,d=s.x,p=s.y,m,g=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Er(u<p?c:l,u,d,p,u<p?l:c,u,o.x,o.y)&&(m=Math.abs(u-o.y)/(c-o.x),Fa(o,r)&&(m<g||m===g&&(o.x>s.x||o.x===s.x&&Y0(s,o)))&&(s=o,g=m)),o=o.next;while(o!==h);return s}(i,e);if(!t)return e;let n=nf(t,i);return Yi(n,n.next),Yi(t,t.next)}function Y0(i,e){return st(i.prev,i,e.prev)<0&&st(e.next,i,i.next)<0}function Wc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Z0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Er(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function K0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&tf(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1}(i,e)&&(Fa(i,e)&&Fa(e,i)&&function(t,n){let r=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a}(i,e)&&(st(i.prev,i,e.prev)||st(i,e.prev,e))||$o(i,e)&&st(i.prev,i,i.next)>0&&st(e.prev,e,e.next)>0)}function st(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $o(i,e){return i.x===e.x&&i.y===e.y}function tf(i,e,t,n){let r=Qs(st(i,e,t)),a=Qs(st(i,e,n)),s=Qs(st(t,n,i)),o=Qs(st(t,n,e));return r!==a&&s!==o||!(r!==0||!Js(i,t,e))||!(a!==0||!Js(i,n,e))||!(s!==0||!Js(t,i,n))||!(o!==0||!Js(t,e,n))}function Js(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qs(i){return i>0?1:i<0?-1:0}function Fa(i,e){return st(i.prev,i,i.next)<0?st(i,e,i.next)>=0&&st(i,i.prev,e)>=0:st(i,e,i.prev)<0||st(i,i.next,e)<0}function nf(i,e){let t=new $c(i.i,i.x,i.y),n=new $c(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Ep(i,e,t,n){let r=new $c(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Ap(e),Tp(n,e);let s=e.length;t.forEach(Ap);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Tp(n,t[l]);let o=G0(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Ap(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qc=class i extends it{constructor(e=new Br([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:J0,_,x,R,M,A,O=!1;y&&(_=y.getSpacedPoints(u),O=!0,d=!1,x=y.computeFrenetFrames(u,!1),R=new S,M=new S,A=new S),d||(f=0,p=0,m=0,g=0);let I=o.extractPoints(c),U=I.shape,Z=I.holes;if(!xi.isClockWise(U)){U=U.reverse();for(let N=0,D=Z.length;N<D;N++){let H=Z[N];xi.isClockWise(H)&&(Z[N]=H.reverse())}}let C=xi.triangulateShape(U,Z),q=U;for(let N=0,D=Z.length;N<D;N++){let H=Z[N];U=U.concat(H)}function j(N,D,H){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(D,H)}let ue=U.length,ve=C.length;function se(N,D,H){let re,ne,b,le=N.x-D.x,G=N.y-D.y,V=H.x-N.x,ce=H.y-N.y,pe=le*le+G*G,me=le*ce-G*V;if(Math.abs(me)>Number.EPSILON){let Se=Math.sqrt(pe),Le=Math.sqrt(V*V+ce*ce),be=D.x-G/Se,Me=D.y+le/Se,Oe=((H.x-ce/Le-be)*ce-(H.y+V/Le-Me)*V)/(le*ce-G*V);re=be+le*Oe-N.x,ne=Me+G*Oe-N.y;let ut=re*re+ne*ne;if(ut<=2)return new oe(re,ne);b=Math.sqrt(ut/2)}else{let Se=!1;le>Number.EPSILON?V>Number.EPSILON&&(Se=!0):le<-Number.EPSILON?V<-Number.EPSILON&&(Se=!0):Math.sign(G)===Math.sign(ce)&&(Se=!0),Se?(re=-G,ne=le,b=Math.sqrt(pe)):(re=le,ne=G,b=Math.sqrt(pe/2))}return new oe(re/b,ne/b)}let Y=[];for(let N=0,D=q.length,H=D-1,re=N+1;N<D;N++,H++,re++)H===D&&(H=0),re===D&&(re=0),Y[N]=se(q[N],q[H],q[re]);let ie=[],k,ee=Y.concat();for(let N=0,D=Z.length;N<D;N++){let H=Z[N];k=[];for(let re=0,ne=H.length,b=ne-1,le=re+1;re<ne;re++,b++,le++)b===ne&&(b=0),le===ne&&(le=0),k[re]=se(H[re],H[b],H[le]);ie.push(k),ee=ee.concat(k)}for(let N=0;N<f;N++){let D=N/f,H=p*Math.cos(D*Math.PI/2),re=m*Math.sin(D*Math.PI/2)+g;for(let ne=0,b=q.length;ne<b;ne++){let le=j(q[ne],Y[ne],re);E(le.x,le.y,-H)}for(let ne=0,b=Z.length;ne<b;ne++){let le=Z[ne];k=ie[ne];for(let G=0,V=le.length;G<V;G++){let ce=j(le[G],k[G],re);E(ce.x,ce.y,-H)}}}let fe=m+g;for(let N=0;N<ue;N++){let D=d?j(U[N],ee[N],fe):U[N];O?(M.copy(x.normals[0]).multiplyScalar(D.x),R.copy(x.binormals[0]).multiplyScalar(D.y),A.copy(_[0]).add(M).add(R),E(A.x,A.y,A.z)):E(D.x,D.y,0)}for(let N=1;N<=u;N++)for(let D=0;D<ue;D++){let H=d?j(U[D],ee[D],fe):U[D];O?(M.copy(x.normals[N]).multiplyScalar(H.x),R.copy(x.binormals[N]).multiplyScalar(H.y),A.copy(_[N]).add(M).add(R),E(A.x,A.y,A.z)):E(H.x,H.y,h/u*N)}for(let N=f-1;N>=0;N--){let D=N/f,H=p*Math.cos(D*Math.PI/2),re=m*Math.sin(D*Math.PI/2)+g;for(let ne=0,b=q.length;ne<b;ne++){let le=j(q[ne],Y[ne],re);E(le.x,le.y,h+H)}for(let ne=0,b=Z.length;ne<b;ne++){let le=Z[ne];k=ie[ne];for(let G=0,V=le.length;G<V;G++){let ce=j(le[G],k[G],re);O?E(ce.x,ce.y+_[u-1].y,_[u-1].x+H):E(ce.x,ce.y,h+H)}}}function T(N,D){let H=N.length;for(;--H>=0;){let re=H,ne=H-1;ne<0&&(ne=N.length-1);for(let b=0,le=u+2*f;b<le;b++){let G=ue*b,V=ue*(b+1);J(D+re+G,D+ne+G,D+ne+V,D+re+V)}}}function E(N,D,H){l.push(N),l.push(D),l.push(H)}function F(N,D,H){P(N),P(D),P(H);let re=r.length/3,ne=v.generateTopUV(n,r,re-3,re-2,re-1);X(ne[0]),X(ne[1]),X(ne[2])}function J(N,D,H,re){P(N),P(D),P(re),P(D),P(H),P(re);let ne=r.length/3,b=v.generateSideWallUV(n,r,ne-6,ne-3,ne-2,ne-1);X(b[0]),X(b[1]),X(b[3]),X(b[1]),X(b[2]),X(b[3])}function P(N){r.push(l[3*N+0]),r.push(l[3*N+1]),r.push(l[3*N+2])}function X(N){a.push(N.x),a.push(N.y)}(function(){let N=r.length/3;if(d){let D=0,H=ue*D;for(let re=0;re<ve;re++){let ne=C[re];F(ne[2]+H,ne[1]+H,ne[0]+H)}D=u+2*f,H=ue*D;for(let re=0;re<ve;re++){let ne=C[re];F(ne[0]+H,ne[1]+H,ne[2]+H)}}else{for(let D=0;D<ve;D++){let H=C[D];F(H[2],H[1],H[0])}for(let D=0;D<ve;D++){let H=C[D];F(H[0]+ue*u,H[1]+ue*u,H[2]+ue*u)}}n.addGroup(N,r.length/3-N,0)})(),function(){let N=r.length/3,D=0;T(q,D),D+=q.length;for(let H=0,re=Z.length;H<re;H++){let ne=Z[H];T(ne,D),D+=ne.length}n.addGroup(N,r.length/3-N,1)}()}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Lo[r.type]().fromJSON(r)),new i(n,e.options)}},J0={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new oe(a,s),new oe(o,l),new oe(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],g=e[3*a],f=e[3*a+1],y=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new oe(s,1-l),new oe(c,1-h),new oe(d,1-m),new oe(g,1-y)]:[new oe(o,1-l),new oe(u,1-h),new oe(p,1-m),new oe(f,1-y)]}},Xc=class i extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yc=class i extends Xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zc=class i extends it{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/(r=Math.max(1,r)),p=new S,m=new oe;for(let g=0;g<=r;g++){for(let f=0;f<=n;f++){let y=a+f/n*s;p.x=h*Math.cos(y),p.y=h*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let g=0;g<r;g++){let f=g*(n+1);for(let y=0;y<n;y++){let v=y+f,_=v,x=v+n+1,R=v+n+2,M=v+1;o.push(_,x,M),o.push(x,R,M)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ka=class i extends it{constructor(e=new Br([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;xi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,y=m.length;f<y;f++){let v=m[f];xi.isClockWise(v)===!0&&(m[f]=v.reverse())}let g=xi.triangulateShape(p,m);for(let f=0,y=m.length;f<y;f++){let v=m[f];p=p.concat(v)}for(let f=0,y=p.length;f<y;f++){let v=p[f];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let f=0,y=g.length;f<y;f++){let v=g[f],_=v[0]+h,x=v[1]+h,R=v[2]+h;n.push(_,x,R),l+=3}}this.setIndex(n),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}},kr=class i extends it{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new S,d=new S,p=[],m=[],g=[],f=[];for(let y=0;y<=n;y++){let v=[],_=y/n,x=0;y===0&&s===0?x=.5/t:y===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let M=R/t;h.x=-e*Math.cos(r+M*a)*Math.sin(s+_*o),h.y=e*Math.cos(s+_*o),h.z=e*Math.sin(r+M*a)*Math.sin(s+_*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),f.push(M+x,1-_),v.push(c++)}u.push(v)}for(let y=0;y<n;y++)for(let v=0;v<t;v++){let _=u[y][v+1],x=u[y][v],R=u[y+1][v],M=u[y+1][v+1];(y!==0||s>0)&&p.push(_,x,M),(y!==n-1||l<Math.PI)&&p.push(x,R,M)}this.setIndex(p),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Kc=class i extends Xi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jc=class i extends it{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],u=new S,h=new S,d=new S;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let g=m/r*a,f=p/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(g),h.y=(e+t*Math.cos(f))*Math.sin(g),h.z=t*Math.sin(f),o.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let g=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,y=(r+1)*(p-1)+m,v=(r+1)*p+m;s.push(g,f,v),s.push(f,y,v)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Qc=class i extends it{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new S,d=new S,p=new S,m=new S,g=new S,f=new S,y=new S;for(let _=0;_<=n;++_){let x=_/n*a*Math.PI*2;v(x,a,s,e,p),v(x+.01,a,s,e,m),f.subVectors(m,p),y.addVectors(m,p),g.crossVectors(f,y),y.crossVectors(g,f),g.normalize(),y.normalize();for(let R=0;R<=r;++R){let M=R/r*Math.PI*2,A=-t*Math.cos(M),O=t*Math.sin(M);h.x=p.x+(A*y.x+O*g.x),h.y=p.y+(A*y.y+O*g.y),h.z=p.z+(A*y.z+O*g.z),l.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),c.push(d.x,d.y,d.z),u.push(_/n),u.push(R/r)}}for(let _=1;_<=n;_++)for(let x=1;x<=r;x++){let R=(r+1)*(_-1)+(x-1),M=(r+1)*_+(x-1),A=(r+1)*_+x,O=(r+1)*(_-1)+x;o.push(R,M,O),o.push(M,A,O)}function v(_,x,R,M,A){let O=Math.cos(_),I=Math.sin(_),U=R/x*_,Z=Math.cos(U);A.x=M*(2+Z)*.5*O,A.y=M*(2+Z)*I*.5,A.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},eu=class i extends it{constructor(e=new Ro(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new S,l=new S,c=new oe,u=new S,h=[],d=[],p=[],m=[];function g(f){u=e.getPointAt(f/t,u);let y=s.normals[f],v=s.binormals[f];for(let _=0;_<=r;_++){let x=_/r*Math.PI*2,R=Math.sin(x),M=-Math.cos(x);l.x=M*y.x+R*v.x,l.y=M*y.y+R*v.y,l.z=M*y.z+R*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(a===!1?t:0),function(){for(let f=0;f<=t;f++)for(let y=0;y<=r;y++)c.x=f/t,c.y=y/r,p.push(c.x,c.y)}(),function(){for(let f=1;f<=t;f++)for(let y=1;y<=r;y++){let v=(r+1)*(f-1)+(y-1),_=(r+1)*f+(y-1),x=(r+1)*f+y,R=(r+1)*(f-1)+y;m.push(v,_,R),m.push(_,x,R)}}()})(),this.setIndex(m),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},tu=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new S,a=new S;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],d=h.start;for(let p=d,m=d+h.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),y=o.getX(p+(g+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,y),wp(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),wp(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wp(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var A_=Object.freeze({__proto__:null,BoxGeometry:Or,CapsuleGeometry:Hc,CircleGeometry:Ua,ConeGeometry:Gc,CylinderGeometry:Io,DodecahedronGeometry:Vc,EdgesGeometry:jc,ExtrudeGeometry:qc,IcosahedronGeometry:Xc,LatheGeometry:Po,OctahedronGeometry:Yc,PlaneGeometry:mo,PolyhedronGeometry:Xi,RingGeometry:Zc,ShapeGeometry:ka,SphereGeometry:kr,TetrahedronGeometry:Kc,TorusGeometry:Jc,TorusKnotGeometry:Qc,TubeGeometry:eu,WireframeGeometry:tu});var bi=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cn=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function eo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ev(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Rp(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function rf(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push.apply(t,s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Si=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nu=class extends Si{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case xd:a=e,o=2*t-n;break;case bd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:s=e,l=2*n-t;break;case bd:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),g=m*m,f=g*m,y=-d*f+2*d*g-d*m,v=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*g+.5*m,x=p*f-p*g;for(let R=0;R!==o;++R)a[R]=y*s[u+R]+v*s[c+R]+_*s[l+R]+x*s[h+R];return a}},iu=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)a[d]=s[c+d]*h+s[l+d]*u;return a}},ru=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case $i:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Q0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ll,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[h+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=$i;var mi=class extends on{};mi.prototype.ValueTypeName="bool",mi.prototype.ValueBufferType=Array,mi.prototype.DefaultInterpolation=Pr,mi.prototype.InterpolantFactoryMethodLinear=void 0,mi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends on{};No.prototype.ValueTypeName="color";var ri=class extends on{};ri.prototype.ValueTypeName="number";var au=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Nt.slerpFlat(a,0,s,c-o,s,c,l);return a}},Pn=class extends on{InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};Pn.prototype.ValueTypeName="quaternion",Pn.prototype.DefaultInterpolation=$i,Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends on{};gi.prototype.ValueTypeName="string",gi.prototype.ValueBufferType=Array,gi.prototype.DefaultInterpolation=Pr,gi.prototype.InterpolantFactoryMethodLinear=void 0,gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends on{};ai.prototype.ValueTypeName="vector";var Oo=class{constructor(e,t=-1,n,r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(tv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=n.length;a!==s;++a)t.push(on.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=ev(l);l=Rp(l,1,u),c=Rp(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new ri(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,d,p,m){if(d.length!==0){let g=[],f=[];rf(d,g,f,p),g.length!==0&&m.push(new u(h,g,f))}},r=[],a=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(h&&h.length!==0)if(h[0].morphTargets){let d={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let m=0;m<h[p].morphTargets.length;m++)d[h[p].morphTargets[m]]=-1;for(let m in d){let g=[],f=[];for(let y=0;y!==h[p].morphTargets.length;++y){let v=h[p];g.push(v.time),f.push(v.morphTarget===m?1:0)}r.push(new ri(".morphTargetInfluence["+m+"]",g,f))}l=d.length*s}else{let d=".bones["+t[u].name+"]";n(ai,d+".position",h,"pos",r),n(Pn,d+".quaternion",h,"rot",r),n(ai,d+".scale",h,"scl",r)}}return r.length===0?null:new this(a,l,r,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function tv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return No;case"quaternion":return Pn;case"bool":case"boolean":return mi;case"string":return gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(i.type);if(i.times===void 0){let t=[],n=[];rf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},su=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},nv=new su,si=class{constructor(e){this.manager=e!==void 0?e:nv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jn={},ou=class extends Error{constructor(e,t){super(e),this.response=t}},Ha=class extends si{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=_i.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Jn[e]!==void 0)return void Jn[e].push({onLoad:t,onProgress:n,onError:r});Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Jn[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=d?parseInt(d):0,m=p!==0,g=0,f=new ReadableStream({start(y){(function v(){h.read().then(({done:_,value:x})=>{if(_)y.close();else{g+=x.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let M=0,A=u.length;M<A;M++){let O=u[M];O.onProgress&&O.onProgress(R)}y.enqueue(x),v()}})})()}});return new Response(f)}throw new ou(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{_i.add(e,c);let u=Jn[e];delete Jn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Jn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Jn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lu=class extends si{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_i.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;let o=Aa("img");function l(){u(),_i.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Do=class extends si{constructor(e){super(e)}load(e,t,n,r){let a=new It,s=new lu(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},Hr=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Uo=class extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new we,Cp=new S,Lp=new S,Ga=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=class extends Ga{constructor(){super(new gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Nr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},zo=class extends Hr{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pp=new we,ga=new S,oc=new S,uu=class extends Ga{constructor(){super(new gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),oc.copy(n.position),oc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oc),n.updateMatrixWorld(),r.makeTranslation(-ga.x,-ga.y,-ga.z),Pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pp)}},Fo=class extends Hr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new uu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hu=class extends Ga{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bo=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_i.get(e);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{t&&t(c),a.manager.itemEnd(e)}).catch(c=>{r&&r(c)}):(setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(e,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),_i.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});_i.add(e,l),a.manager.itemStart(e)}};var T_=new we,w_=new we,R_=new we;var C_=new S,L_=new Nt,P_=new S,I_=new S;var N_=new S,O_=new Nt,D_=new S,U_=new S;var _u="\\[\\]\\.:\\/",iv=new RegExp("["+_u+"]","g"),lc="[^"+_u+"]",rv="[^"+_u.replace("\\.","")+"]",av=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",lc)+/(WCOD+)?/.source.replace("WCOD",rv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc)+"$"),sv=["material","materials","bones","map"],Qe=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=av.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);sv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=class{constructor(i,e,t){let n=t||Qe.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray],Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);var ko=class{constructor(e,t,n=0,r=1/0){this.ray=new ni(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return du(e,this,n,t),n.sort(Ip),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)du(e[r],this,n,t);return n.sort(Ip),n}};function Ip(i,e){return i.distance-e.distance}function du(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let a=0,s=r.length;a<s;a++)du(r[a],e,t,!0)}}var Va=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var F_=new oe;var B_=new S,k_=new S;var H_=new S;var G_=new S,V_=new we,j_=new we;var W_=new S,$_=new Te,q_=new Te;var X_=new S,Y_=new S,Z_=new S;var K_=new S,J_=new wa;var Q_=new Ot;var ey=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);var af={type:"change"},yu={type:"start"},sf={type:"end"},qo=new ni,of=new xn,lv=Math.cos(70*jo.DEG2RAD),Xo=class extends Nn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new S,this.cursor=new S,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",Me),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Me),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(af),n.update(),a=r.NONE},this.update=function(){let L=new S,xe=new Nt().setFromUnitVectors(e.up,new S(0,1,0)),Ne=xe.clone().invert(),qe=new S,B=new Nt,qt=new S,St=2*Math.PI;return function(vs=null){let sa=n.object.position;L.copy(sa).sub(n.target),L.applyQuaternion(xe),o.setFromVector3(L),n.autoRotate&&a===r.NONE&&Z(I(vs)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Qt=n.minAzimuthAngle,en=n.maxAzimuthAngle;isFinite(Qt)&&isFinite(en)&&(Qt<-Math.PI?Qt+=St:Qt>Math.PI&&(Qt-=St),en<-Math.PI?en+=St:en>Math.PI&&(en-=St),Qt<=en?o.theta=Math.max(Qt,Math.min(en,o.theta)):o.theta=o.theta>(Qt+en)/2?Math.max(Qt,o.theta):Math.min(en,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?o.radius=ie(o.radius):o.radius=ie(o.radius*c),L.setFromSpherical(o),L.applyQuaternion(Ne),sa.copy(n.target).add(L),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let sr=!1;if(n.zoomToCursor&&M){let Wn=null;if(n.object.isPerspectiveCamera){let ci=L.length();Wn=ie(ci*c);let Ri=ci-Wn;n.object.position.addScaledVector(x,Ri),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ci=new S(R.x,R.y,0);ci.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),sr=!0;let Ri=new S(R.x,R.y,0);Ri.unproject(n.object),n.object.position.sub(Ri).add(ci),n.object.updateMatrixWorld(),Wn=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Wn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Wn).add(n.object.position):(qo.origin.copy(n.object.position),qo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(qo.direction))<lv?e.lookAt(n.target):(of.setFromNormalAndCoplanarPoint(n.object.up,n.target),qo.intersectPlane(of,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),sr=!0);return c=1,M=!1,sr||qe.distanceToSquared(n.object.position)>s||8*(1-B.dot(n.object.quaternion))>s||qt.distanceToSquared(n.target)>0?(n.dispatchEvent(af),qe.copy(n.object.position),B.copy(n.object.quaternion),qt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ae),n.domElement.removeEventListener("pointerdown",ce),n.domElement.removeEventListener("pointercancel",me),n.domElement.removeEventListener("wheel",be),n.domElement.removeEventListener("pointermove",pe),n.domElement.removeEventListener("pointerup",me),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Me),n._domElementKeyEvents=null)};let n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,o=new Va,l=new Va,c=1,u=new S,h=new oe,d=new oe,p=new oe,m=new oe,g=new oe,f=new oe,y=new oe,v=new oe,_=new oe,x=new S,R=new oe,M=!1,A=[],O={};function I(L){return L!==null?2*Math.PI/60*n.autoRotateSpeed*L:2*Math.PI/60/60*n.autoRotateSpeed}function U(L){let xe=Math.abs(L)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*xe)}function Z(L){l.theta-=L}function C(L){l.phi-=L}let q=function(){let L=new S;return function(Ne,qe){L.setFromMatrixColumn(qe,0),L.multiplyScalar(-Ne),u.add(L)}}(),j=function(){let L=new S;return function(Ne,qe){n.screenSpacePanning===!0?L.setFromMatrixColumn(qe,1):(L.setFromMatrixColumn(qe,0),L.crossVectors(n.object.up,L)),L.multiplyScalar(Ne),u.add(L)}}(),ue=function(){let L=new S;return function(Ne,qe){let B=n.domElement;if(n.object.isPerspectiveCamera){let qt=n.object.position;L.copy(qt).sub(n.target);let St=L.length();St*=Math.tan(n.object.fov/2*Math.PI/180),q(2*Ne*St/B.clientHeight,n.object.matrix),j(2*qe*St/B.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(q(Ne*(n.object.right-n.object.left)/n.object.zoom/B.clientWidth,n.object.matrix),j(qe*(n.object.top-n.object.bottom)/n.object.zoom/B.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function ve(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function se(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(L,xe){if(!n.zoomToCursor)return;M=!0;let Ne=n.domElement.getBoundingClientRect(),qe=L-Ne.left,B=xe-Ne.top,qt=Ne.width,St=Ne.height;R.x=qe/qt*2-1,R.y=-(B/St)*2+1,x.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function ie(L){return Math.max(n.minDistance,Math.min(n.maxDistance,L))}function k(L){h.set(L.clientX,L.clientY)}function ee(L){Y(L.clientX,L.clientX),y.set(L.clientX,L.clientY)}function fe(L){m.set(L.clientX,L.clientY)}function T(L){d.set(L.clientX,L.clientY),p.subVectors(d,h).multiplyScalar(n.rotateSpeed);let xe=n.domElement;Z(2*Math.PI*p.x/xe.clientHeight),C(2*Math.PI*p.y/xe.clientHeight),h.copy(d),n.update()}function E(L){v.set(L.clientX,L.clientY),_.subVectors(v,y),_.y>0?ve(U(_.y)):_.y<0&&se(U(_.y)),y.copy(v),n.update()}function F(L){g.set(L.clientX,L.clientY),f.subVectors(g,m).multiplyScalar(n.panSpeed),ue(f.x,f.y),m.copy(g),n.update()}function J(L){Y(L.clientX,L.clientY),L.deltaY<0?se(U(L.deltaY)):L.deltaY>0&&ve(U(L.deltaY)),n.update()}function P(L){let xe=!1;switch(L.code){case n.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(0,n.keyPanSpeed),xe=!0;break;case n.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(0,-n.keyPanSpeed),xe=!0;break;case n.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?Z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(n.keyPanSpeed,0),xe=!0;break;case n.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?Z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(-n.keyPanSpeed,0),xe=!0;break}xe&&(L.preventDefault(),n.update())}function X(L){if(A.length===1)h.set(L.pageX,L.pageY);else{let xe=$t(L),Ne=.5*(L.pageX+xe.x),qe=.5*(L.pageY+xe.y);h.set(Ne,qe)}}function N(L){if(A.length===1)m.set(L.pageX,L.pageY);else{let xe=$t(L),Ne=.5*(L.pageX+xe.x),qe=.5*(L.pageY+xe.y);m.set(Ne,qe)}}function D(L){let xe=$t(L),Ne=L.pageX-xe.x,qe=L.pageY-xe.y,B=Math.sqrt(Ne*Ne+qe*qe);y.set(0,B)}function H(L){n.enableZoom&&D(L),n.enablePan&&N(L)}function re(L){n.enableZoom&&D(L),n.enableRotate&&X(L)}function ne(L){if(A.length==1)d.set(L.pageX,L.pageY);else{let Ne=$t(L),qe=.5*(L.pageX+Ne.x),B=.5*(L.pageY+Ne.y);d.set(qe,B)}p.subVectors(d,h).multiplyScalar(n.rotateSpeed);let xe=n.domElement;Z(2*Math.PI*p.x/xe.clientHeight),C(2*Math.PI*p.y/xe.clientHeight),h.copy(d)}function b(L){if(A.length===1)g.set(L.pageX,L.pageY);else{let xe=$t(L),Ne=.5*(L.pageX+xe.x),qe=.5*(L.pageY+xe.y);g.set(Ne,qe)}f.subVectors(g,m).multiplyScalar(n.panSpeed),ue(f.x,f.y),m.copy(g)}function le(L){let xe=$t(L),Ne=L.pageX-xe.x,qe=L.pageY-xe.y,B=Math.sqrt(Ne*Ne+qe*qe);v.set(0,B),_.set(0,Math.pow(v.y/y.y,n.zoomSpeed)),ve(_.y),y.copy(v);let qt=(L.pageX+xe.x)*.5,St=(L.pageY+xe.y)*.5;Y(qt,St)}function G(L){n.enableZoom&&le(L),n.enablePan&&b(L)}function V(L){n.enableZoom&&le(L),n.enableRotate&&ne(L)}function ce(L){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(L.pointerId),n.domElement.addEventListener("pointermove",pe),n.domElement.addEventListener("pointerup",me)),ke(L),L.pointerType==="touch"?Oe(L):Se(L))}function pe(L){n.enabled!==!1&&(L.pointerType==="touch"?ut(L):Le(L))}function me(L){Ue(L),A.length===0&&(n.domElement.releasePointerCapture(L.pointerId),n.domElement.removeEventListener("pointermove",pe),n.domElement.removeEventListener("pointerup",me)),n.dispatchEvent(sf),a=r.NONE}function Se(L){let xe;switch(L.button){case 0:xe=n.mouseButtons.LEFT;break;case 1:xe=n.mouseButtons.MIDDLE;break;case 2:xe=n.mouseButtons.RIGHT;break;default:xe=-1}switch(xe){case Zi.DOLLY:if(n.enableZoom===!1)return;ee(L),a=r.DOLLY;break;case Zi.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enablePan===!1)return;fe(L),a=r.PAN}else{if(n.enableRotate===!1)return;k(L),a=r.ROTATE}break;case Zi.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enableRotate===!1)return;k(L),a=r.ROTATE}else{if(n.enablePan===!1)return;fe(L),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&n.dispatchEvent(yu)}function Le(L){switch(a){case r.ROTATE:if(n.enableRotate===!1)return;T(L);break;case r.DOLLY:if(n.enableZoom===!1)return;E(L);break;case r.PAN:if(n.enablePan===!1)return;F(L);break}}function be(L){n.enabled===!1||n.enableZoom===!1||a!==r.NONE||(L.preventDefault(),n.dispatchEvent(yu),J(L),n.dispatchEvent(sf))}function Me(L){n.enabled===!1||n.enablePan===!1||P(L)}function Oe(L){switch(wi(L),A.length){case 1:switch(n.touches.ONE){case Ki.ROTATE:if(n.enableRotate===!1)return;X(L),a=r.TOUCH_ROTATE;break;case Ki.PAN:if(n.enablePan===!1)return;N(L),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(n.touches.TWO){case Ki.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;H(L),a=r.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;re(L),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&n.dispatchEvent(yu)}function ut(L){switch(wi(L),a){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;ne(L),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;b(L),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;G(L),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;V(L),n.update();break;default:a=r.NONE}}function Ae(L){n.enabled!==!1&&L.preventDefault()}function ke(L){A.push(L.pointerId)}function Ue(L){delete O[L.pointerId];for(let xe=0;xe<A.length;xe++)if(A[xe]==L.pointerId){A.splice(xe,1);return}}function wi(L){let xe=O[L.pointerId];xe===void 0&&(xe=new oe,O[L.pointerId]=xe),xe.set(L.pageX,L.pageY)}function $t(L){let xe=L.pointerId===A[0]?A[1]:A[0];return O[xe]}n.domElement.addEventListener("contextmenu",Ae),n.domElement.addEventListener("pointerdown",ce),n.domElement.addEventListener("pointercancel",me),n.domElement.addEventListener("wheel",be,{passive:!1}),this.update()}};function xu(i,e){if(e===jp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ja||e===Go){let t=i.getIndex();if(t===null){let s=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ja)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=i.clone();return a.setIndex(r),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Yo=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new ku(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Mi.extractUrlBase(e);s=Mi.resolveURL(c,this.path)}else s=Mi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ha(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===df){try{s[Ge.KHR_BINARY_GLTF]=new Hu(e)}catch(h){r&&r(h);return}a=JSON.parse(s[Ge.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xu(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],d=a.extensionsRequired||[];switch(h){case Ge.KHR_MATERIALS_UNLIT:s[h]=new Au;break;case Ge.KHR_DRACO_MESH_COMPRESSION:s[h]=new Gu(a,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:s[h]=new Vu;break;case Ge.KHR_MESH_QUANTIZATION:s[h]=new ju;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function cv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],_t);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fo(u),c.distance=h;break;case"spot":c=new zo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Au=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let r=[];e.color=new Te(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],_t),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,nt))}return Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(o,o)}return Promise.all(a)}},Ru=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},Cu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],_t)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,nt)),s.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},Lu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},Pu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],_t),Promise.all(a)}},Iu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=r.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},Nu=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],_t),s.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,nt)),Promise.all(a)}},Ou=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(a)}},Du=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Uu=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},zu=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Fu=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,s.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Bu=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(p),u,h,d,r.mode,r.filter),p})})}else return null}},ku=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==un.TRIANGLES&&c.mode!==un.TRIANGLE_STRIP&&c.mode!==un.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let m of h){let g=new we,f=new S,y=new Nt,v=new S(1,1,1),_=new bo(m.geometry,m.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&y.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,g.compose(f,y,v));for(let x in l)if(x==="_COLOR_0"){let R=l[x];_.instanceColor=new qi(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);ot.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},df="glTF",Wa=12,lf={JSON:1313821514,BIN:5130562},Hu=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==df)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Wa,a=new DataView(e,Wa),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===lf.JSON){let c=new Uint8Array(e,Wa+s,o);this.content=n.decode(c)}else if(l===lf.BIN){let c=Wa+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=$u[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=$u[u]||u.toLowerCase();if(s[u]!==void 0){let d=n.accessors[e.attributes[u]],p=jr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(p){for(let m in p.attributes){let g=p.attributes[m],f=l[m];f!==void 0&&(g.normalized=f)}h(p)},o,c,_t,d)})})}},Vu=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ju=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},Zo=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,d=h*h,p=d*h,m=e*c,g=m-c,f=-2*p+3*d,y=p-d,v=1-f,_=y-d+h;for(let x=0;x!==o;x++){let R=s[g+x+o],M=s[g+x+l]*u,A=s[m+x+o],O=s[m+x]*u;a[x]=v*R+_*M+f*A+y*O}return a}},uv=new Nt,Wu=class extends Zo{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return uv.fromArray(a).normalize().toArray(a),a}},un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cf={9728:At,9729:Bt,9984:to,9985:pu,9986:va,9987:Wi},uf={33071:bn,33648:Ma,10497:ji},bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hv={CUBICSPLINE:void 0,LINEAR:$i,STEP:Pr},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),i.DefaultMaterial}function Ji(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pv(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(a){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function fv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mv(i){let e,t=i.extensions&&i.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mu(t.attributes):e=i.indices+":"+Mu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Mu(i.targets[n]);return e}function Mu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var vv=new we,Xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,a=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,a=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&a<98?this.textureLoader=new Do(this.options.manager):this.textureLoader=new Bo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ha(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return Ji(a,o,r),Ai(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(Mi.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=bu[r.type],o=jr[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new vt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=bu[r.type],c=jr[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,g,f;if(p&&p!==h){let y=Math.floor(d/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+y+":"+r.count,_=t.cache.get(v);_||(g=new c(o,y*p,r.count*p/u),_=new Ca(g,p/u),t.cache.add(v,_)),f=new La(_,l,d%p/u,m)}else o===null?g=new c(r.count*l):g=new c(o,d,r.count*l),f=new vt(g,l,m);if(r.sparse!==void 0){let y=bu.SCALAR,v=jr[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,R=new v(s[1],_,r.sparse.count*y),M=new c(s[2],x,r.sparse.count*l);o!==null&&(f=new vt(f.array.slice(),f.itemSize,f.normalized));for(let A=0,O=R.length;A<O;A++){let I=R[A];if(f.setX(I,M[A*l]),l>=2&&f.setY(I,M[A*l+1]),l>=3&&f.setZ(I,M[A*l+2]),l>=4&&f.setW(I,M[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return f})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return u.magFilter=cf[d.magFilter]||Bt,u.minFilter=cf[d.minFilter]||Wi,u.wrapS=uf[d.wrapS]||ji,u.wrapT=uf[d.wrapT]||ji,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(g){let f=new It(g);f.needsUpdate=!0,d(f)}),t.load(Mi.resolveURL(h,a.path),m,void 0,p)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),h.userData.mimeType=s.mimeType||gv(s.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Na,Zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ia,Zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){let h=r[Ge.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],_t),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,nt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Op);let u=a.alphaMode||Su.OPAQUE;if(u===Su.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Su.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Kt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new oe(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==Kt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Kt){let h=a.emissiveFactor;o.emissive=new Te().setRGB(h[0],h[1],h[2],_t)}return a.emissiveTexture!==void 0&&s!==Kt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,nt)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),Ai(h,a),t.associations.set(h,{materials:e}),a.extensions&&Ji(r,h,a),h})}createUniqueName(e){let t=Qe.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return hf(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=mv(c),h=r[u];if(h)s.push(h.promise);else{let d;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=hf(new it,c,t),r[u]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?dv(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let g=u[p],f=s[p],y,v=c[p];if(f.mode===un.TRIANGLES||f.mode===un.TRIANGLE_STRIP||f.mode===un.TRIANGLE_FAN||f.mode===void 0)y=a.isSkinnedMesh===!0?new yo(g,v):new pt(g,v),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),f.mode===un.TRIANGLE_STRIP?y.geometry=xu(y.geometry,Go):f.mode===un.TRIANGLE_FAN&&(y.geometry=xu(y.geometry,ja));else if(f.mode===un.LINES)y=new So(g,v);else if(f.mode===un.LINE_STRIP)y=new Fr(g,v);else if(f.mode===un.LINE_LOOP)y=new Mo(g,v);else if(f.mode===un.POINTS)y=new Eo(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(y.geometry.morphAttributes).length>0&&fv(y,a),y.name=t.createUniqueName(a.name||"mesh_"+e),Ai(y,a),f.extensions&&Ji(r,y,f),t.assignFinalMaterial(y),h.push(y)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return a.extensions&&Ji(r,h[0],a),h[0];let d=new an;a.extensions&&Ji(r,d,a),t.associations.set(d,{meshes:e});for(let p=0,m=h.length;p<m;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gt(jo.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new zr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let d=new we;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let p=r.channels[h],m=r.samplers[p.sampler],g=p.target,f=g.node,y=r.parameters!==void 0?r.parameters[m.input]:m.input,v=r.parameters!==void 0?r.parameters[m.output]:m.output;g.node!==void 0&&(s.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",y)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(g))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],m=h[2],g=h[3],f=h[4],y=[];for(let v=0,_=d.length;v<_;v++){let x=d[v],R=p[v],M=m[v],A=g[v],O=f[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let I=n._createAnimationTracks(x,R,M,A,O);if(I)for(let U=0;U<I.length;U++)y.push(I[U])}return new Oo(a,void 0,y)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,vv)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new Pa:c.length>1?u=new an:c.length===1?u=c[0]:u=new ot,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Ai(u,a),a.extensions&&Ji(n,u,a),a.matrix!==void 0){let h=new we;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new an;n.name&&(a.name=r.createUniqueName(n.name)),Ai(a,n),n.extensions&&Ji(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)a.add(l[u]);let c=u=>{let h=new Map;for(let[d,p]of r.associations)(d instanceof Zt||d instanceof It)&&h.set(d,p);return u.traverse(d=>{let p=r.associations.get(d);p!=null&&h.set(d,p)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];Ei[a.path]===Ei.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ei[a.path]){case Ei.weights:c=ri;break;case Ei.rotation:c=Pn;break;case Ei.position:case Ei.scale:c=ai;break;default:switch(n.itemSize){case 1:c=ri;break;case 2:case 3:default:c=ai;break}break}let u=r.interpolation!==void 0?hv[r.interpolation]:$i,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let m=new c(l[d]+"."+Ei[a.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),s.push(m)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qu(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Pn?Wu:Zo;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _v(i,e,t){let n=e.attributes,r=new Ot;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),o.normalized){let u=qu(jr[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new S,l=new S;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let g=qu(jr[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new Ht;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function hf(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=$u[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return Ye.workingColorSpace!==_t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),Ai(i,e),_v(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?pv(i,e.targets,t):i})}var K=(i,e,t)=>({nombre:i,zona:e,tipo:t}),Jt=(i,e,t,n,r="")=>({[`${i}_izq`]:K(`${e} izquierd${r||"o"}`,t?"lateral_izq":null,n),[`${i}_der`]:K(`${e} derech${r||"o"}`,t?"lateral_der":null,n)}),Ko={paragolpes_del:K("Paragolpes delantero","frontal","plastico"),parrilla:K("Parrilla / rejilla frontal","frontal","plastico"),capot:K("Capot","frontal","chapa"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),paragolpes_tras:K("Paragolpes trasero","posterior","plastico"),panel_trasero:K("Panel trasero / portapatente","posterior","chapa"),tapa_baul:K("Tapa de ba\xFAl","posterior","chapa"),luneta:K("Luneta","posterior","vidrio_templado"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),techo:K("Techo","superior","chapa"),...Jt("guardabarros_del","Guardabarros delantero",!0,"chapa"),...Jt("puerta_del","Puerta delantera",!0,"chapa","a"),...Jt("puerta_tras","Puerta trasera",!0,"chapa","a"),...Jt("guardabarros_tras","Guardabarros trasero",!0,"chapa"),...Jt("zocalo","Z\xF3calo",!0,"chapa"),...Jt("parante_a",'Parante "A"',!0,"chapa"),...Jt("parante_b",'Parante "B"',!0,"chapa"),...Jt("parante_c",'Parante "C"',!0,"chapa"),...Jt("ventanilla_del","Ventanilla delantera",!0,"vidrio_templado","a"),...Jt("ventanilla_tras","Ventanilla trasera",!0,"vidrio_templado","a"),...Jt("espejo","Espejo retrovisor",!0,"espejo"),...Jt("rueda_del","Rueda delantera",!0,"rueda","a"),...Jt("rueda_tras","Rueda trasera",!0,"rueda","a")},{tapa_baul:cy,panel_trasero:uy,...yv}=Ko,Yu={...yv,porton_trasero:K("Port\xF3n trasero","posterior","chapa")},{puerta_tras_izq:hy,puerta_tras_der:dy,...xv}=Yu,pf={...xv,puerta_del_izq:K("Puerta izquierda","lateral_izq","chapa"),puerta_del_der:K("Puerta derecha","lateral_der","chapa"),ventanilla_del_izq:K("Ventanilla de puerta izquierda","lateral_izq","vidrio_templado"),ventanilla_del_der:K("Ventanilla de puerta derecha","lateral_der","vidrio_templado"),ventanilla_tras_izq:K("Ventanilla lateral trasera izquierda (fija)","lateral_izq","vidrio_templado"),ventanilla_tras_der:K("Ventanilla lateral trasera derecha (fija)","lateral_der","vidrio_templado")},{tapa_baul:py,panel_trasero:fy,guardabarros_tras_izq:my,guardabarros_tras_der:gy,...bv}=Ko,ff={...bv,luneta:K("Luneta (cabina)","posterior","vidrio_templado"),paragolpes_tras:K("Paragolpes trasero (estribo)","posterior","chapa"),porton_caja:K("Port\xF3n de caja (compuerta trasera)","posterior","chapa"),zocalo_izq:K("Estribo / z\xF3calo izquierdo","lateral_izq","chapa"),zocalo_der:K("Estribo / z\xF3calo derecho","lateral_der","chapa"),caja_lateral_izq:K("Lateral izquierdo de caja de carga","lateral_izq","chapa"),caja_lateral_der:K("Lateral derecho de caja de carga","lateral_der","chapa")},Zu={optica_del:K("\xD3ptica delantera (faro)","frontal","optica"),guardabarros_del:K("Guardabarros delantero","auto","plastico"),horquilla:K("Horquilla / suspensi\xF3n delantera","auto","mecanico"),rueda_del:K("Rueda delantera (neum\xE1tico y llanta)","auto","rueda"),manubrio:K("Manubrio","auto","mecanico"),manija_izq:K("Manija de embrague (izquierda)","lateral_izq","mecanico"),manija_der:K("Manija de freno (derecha)","lateral_der","mecanico"),espejo_izq:K("Espejo retrovisor izquierdo","lateral_izq","espejo"),espejo_der:K("Espejo retrovisor derecho","lateral_der","espejo"),tablero:K("Tablero / instrumental","auto","plastico"),tanque:K("Tanque de combustible","auto","chapa"),asiento:K("Asiento","auto","tapizado"),cacha_izq:K("Cacha lateral izquierda","lateral_izq","plastico"),cacha_der:K("Cacha lateral derecha","lateral_der","plastico"),cuadro:K("Cuadro / chasis","auto","mecanico"),motor:K("Motor (block y tapas)","auto","mecanico"),escape:K("Ca\xF1o de escape","lateral_der","mecanico"),posapie_izq:K("Posapi\xE9 izquierdo","lateral_izq","mecanico"),posapie_der:K("Posapi\xE9 derecho","lateral_der","mecanico"),basculante:K("Basculante / suspensi\xF3n trasera","auto","mecanico"),colin:K("Col\xEDn / cola","auto","plastico"),guardabarros_tras:K("Guardabarros trasero","auto","plastico"),optica_tras:K("\xD3ptica trasera","posterior","optica"),rueda_tras:K("Rueda trasera (neum\xE1tico y llanta)","auto","rueda")},{tanque:vy,tablero:_y,colin:yy,...Sv}=Zu,mf={...Sv,carenado_del:K("Carenado delantero (cubre manubrio)","auto","plastico"),escudo:K("Escudo frontal (cubre piernas)","auto","plastico"),cubierta_central:K("Cubierta central del cuadro","auto","plastico"),parrilla_tras:K("Parrilla portaequipaje","auto","mecanico")},Tt=(i,e,t,n="o")=>({[`${i}_izq`]:K(`${e} izquierd${n}`,"lateral_izq",t),[`${i}_der`]:K(`${e} derech${n}`,"lateral_der",t)}),Ku={paragolpes_del:K("Paragolpes delantero","frontal","plastico"),parrilla:K("Parrilla / rejilla frontal","frontal","plastico"),capot:K("Capot","frontal","chapa"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),techo:K("Techo","superior","chapa"),...Tt("guardabarros_del","Guardabarros delantero","chapa"),...Tt("puerta_del","Puerta delantera","chapa","a"),...Tt("parante_a",'Parante "A"',"chapa"),...Tt("parante_b",'Parante "B"',"chapa"),...Tt("ventanilla_del","Ventanilla delantera","vidrio_templado","a"),...Tt("espejo","Espejo retrovisor","espejo"),...Tt("lateral_trasero","Lateral de carga","chapa"),puerta_corrediza:K("Puerta lateral corrediza derecha","lateral_der","chapa"),parante_b_carga:K("Panel lateral derecho (entre puertas)","lateral_der","chapa"),puerta_trasera_izq:K("Puerta trasera izquierda (hoja)","posterior","chapa"),puerta_trasera_der:K("Puerta trasera derecha (hoja)","posterior","chapa"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),paragolpes_tras:K("Paragolpes trasero","posterior","plastico"),...Tt("rueda_del","Rueda delantera","rueda","a"),...Tt("rueda_tras","Rueda trasera","rueda","a")},gf={paragolpes_del:K("Paragolpes delantero","frontal","plastico"),frente:K("Frente (panel frontal)","frontal","chapa"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),...Tt("espejo","Espejo retrovisor","espejo"),techo:K("Techo","superior","chapa"),lateral_izq:K("Lateral izquierdo (carrocer\xEDa)","lateral_izq","chapa"),lateral_der:K("Lateral derecho (carrocer\xEDa)","lateral_der","chapa"),ventanillas_izq:K("Ventanillas laterales izquierdas","lateral_izq","vidrio_templado"),ventanillas_der:K("Ventanillas laterales derechas","lateral_der","vidrio_templado"),puerta_delantera:K("Puerta delantera (ascenso)","lateral_der","vidrio_templado"),puerta_central:K("Puerta central (descenso)","lateral_der","vidrio_templado"),panel_trasero:K("Panel trasero","posterior","chapa"),luneta:K("Luneta","posterior","vidrio_templado"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),paragolpes_tras:K("Paragolpes trasero","posterior","plastico"),...Tt("rueda_del","Rueda delantera","rueda","a"),rueda_tras_izq:K("Rueda trasera izquierda (dual)","lateral_izq","rueda"),rueda_tras_der:K("Rueda trasera derecha (dual)","lateral_der","rueda")},vf={paragolpes_del:K("Paragolpes delantero","frontal","chapa"),frente:K("Frente de cabina","frontal","chapa"),parrilla:K("Parrilla","frontal","plastico"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),techo_cabina:K("Techo de cabina","superior","chapa"),...Tt("lateral_cabina","Lateral de cabina","chapa"),...Tt("puerta","Puerta de cabina","chapa","a"),...Tt("ventanilla","Ventanilla de puerta","vidrio_templado","a"),...Tt("estribo","Estribo","chapa"),...Tt("espejo","Espejo retrovisor","espejo"),chasis:K("Chasis (largueros)","auto","mecanico"),tanque_combustible:K("Tanque de combustible","lateral_izq","chapa"),defensa_lateral_izq:K("Defensa lateral izquierda","lateral_izq","mecanico"),defensa_lateral_der:K("Defensa lateral derecha","lateral_der","mecanico"),caja_lateral_izq:K("Lateral izquierdo de caja","lateral_izq","chapa"),caja_lateral_der:K("Lateral derecho de caja","lateral_der","chapa"),techo_caja:K("Techo de caja","superior","chapa"),frente_caja:K("Frente de caja (sobre cabina)","frontal","chapa"),puerta_caja_izq:K("Puerta de caja izquierda (hoja)","posterior","chapa"),puerta_caja_der:K("Puerta de caja derecha (hoja)","posterior","chapa"),paragolpes_tras:K("Paragolpes trasero (barra antiempotramiento)","posterior","mecanico"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),...Tt("rueda_del","Rueda delantera","rueda","a"),rueda_tras_izq:K("Rueda trasera izquierda (dual)","lateral_izq","rueda"),rueda_tras_der:K("Rueda trasera derecha (dual)","lateral_der","rueda")},_f={cuadro:K("Cuadro","auto","mecanico"),horquilla:K("Horquilla","auto","mecanico"),manubrio:K("Manubrio","auto","mecanico"),manija_izq:K("Manija de freno izquierda","lateral_izq","mecanico"),manija_der:K("Manija de freno derecha","lateral_der","mecanico"),asiento:K("Asiento y ca\xF1o de asiento","auto","tapizado"),rueda_del:K("Rueda delantera","auto","rueda"),rueda_tras:K("Rueda trasera","auto","rueda"),transmision:K("Transmisi\xF3n (plato, cadena y pi\xF1\xF3n)","lateral_der","mecanico"),pedal_izq:K("Pedal y palanca izquierda","lateral_izq","mecanico"),pedal_der:K("Pedal y palanca derecha","lateral_der","mecanico"),luz_del:K("Luz delantera / reflectivo","frontal","optica"),luz_tras:K("Luz trasera / reflectivo rojo","posterior","optica")};function yf(i){if(!i)return"lateral_izq";let e=Math.abs(i.x),t=Math.abs(i.y),n=Math.abs(i.z);return i.y>.85?"superior":n>e&&n>=t?i.z>0?"frontal":"posterior":e>=t?i.x>0?"lateral_izq":"lateral_der":i.z>=0?"frontal":"posterior"}function Ju(i,e){let t=i;for(;t;){if(e[t.name])return t;t=t.parent}return null}var xf={seleccion:15022389,principal:15965202,otro:16243823},bf={"3/4":[5.2,2.8,5.8],frente:[0,1.4,7.2],izquierda:[7.4,1.4,0],derecha:[-7.4,1.4,0],cola:[0,1.4,-7.2],arriba:[.01,8.5,.6]},Jo=class{constructor(e,{onPieza:t}={}){this.contenedor=e,this.onPieza=t,this.cache=new Map,this.modelo=null,this.catalogo={},this.seleccion=new Set,this.danadas=new Map;let n=this.renderer=new Ra({antialias:!0,alpha:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.outputColorSpace=nt,e.appendChild(n.domElement),this.scene=new _o,this.scene.add(new Uo(16777215,3819090,2.3));let r=new Gr(16777215,2.1);r.position.set(4,8,6),this.scene.add(r);let a=new pt(new Ua(4.2,48),new bi({color:2765886,roughness:1}));a.rotation.x=-Math.PI/2,a.position.y=-.001,this.piso=a,this.scene.add(a),this.flecha=this._flechaFrente(),this.scene.add(this.flecha),this.escala=1,this.marcadores=new an,this.scene.add(this.marcadores),this.geoMarcador=new kr(.045,12,8),this.matMarcador=new Kt({color:16777215,depthTest:!1}),this.camera=new gt(35,1,.1,100),this.controls=new Xo(this.camera,n.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.minDistance=3,this.controls.maxDistance=14,this.controls.enablePan=!1,this.vista("3/4"),this._escucharToques(),new ResizeObserver(()=>this._ajustar()).observe(e),this._ajustar(),this._loop()}_flechaFrente(){let e=new Br;e.moveTo(0,.35),e.lineTo(.22,0),e.lineTo(.08,0),e.lineTo(.08,-.2),e.lineTo(-.08,-.2),e.lineTo(-.08,0),e.lineTo(-.22,0),e.closePath();let t=new pt(new ka(e),new Kt({color:6139362}));return t.rotation.x=-Math.PI/2,t.position.set(0,.002,2.75),t.name="_frente",t}async cargar(e,t){var s;let n=this.pedido=(this.pedido||0)+1,r=this.cache.get(e);if(!r){let o=await new Yo().loadAsync(e);if(n!==this.pedido)return!1;r=o.scene,r.traverse(l=>{l.isMesh&&(l.userData.materialOriginal=l.material)}),this.cache.set(e,r)}if(n!==this.pedido)return!1;this.modelo&&this.scene.remove(this.modelo),this.catalogo=t,this.modelo=r,this.scene.add(r),this.limites=new Ot().setFromObject(r);let a=this.limites.getSize(new S);return this.escala=Math.max(a.x,a.z)/4.6,this.altoCentro=a.y*.45,this.controls.minDistance=3*this.escala,this.controls.maxDistance=14*this.escala,this.flecha.scale.setScalar(this.escala),this.piso.scale.setScalar(Math.max(this.escala,.5)),this.flecha.position.z=this.limites.max.z+.45*this.escala,(s=this.geoMarcador)==null||s.dispose(),this.geoMarcador=new kr(.045*Math.max(this.escala,.6),12,8),this.vista(this.ultimaVista||"3/4"),this.seleccionar([]),this.marcarDanadas(new Map),!0}vista(e){this.ultimaVista=e;let t=this.escala||1,[n,r,a]=bf[e]||bf["3/4"];this.camera.position.set(n*t,r*t,a*t),this.controls.target.set(0,this.altoCentro??.6,0),this.controls.update()}seleccionar(e){this.seleccion=new Set(e.map(t=>t.id)),this.marcadores.clear();for(let{punto:t}of e){if(!t)continue;let n=new pt(this.geoMarcador,this.matMarcador);n.renderOrder=10,n.position.set(t.x,t.y,t.z),this.marcadores.add(n)}this._pintar()}marcarDanadas(e){this.danadas=e,this._pintar()}_pintar(){this.modelo&&this.modelo.traverse(e=>{if(!e.isMesh)return;let t=Ju(e,this.catalogo),n=t==null?void 0:t.name,r=e.userData.materialOriginal;e.material!==r&&e.material.dispose();let a=null;n&&this.seleccion.has(n)?a=xf.seleccion:n&&this.danadas.has(n)&&(a=xf[this.danadas.get(n)]),a===null?e.material=r:(e.material=r.clone(),e.material.color.setHex(a),e.material.emissive=new Te(a).multiplyScalar(.25))})}_escucharToques(){let e=this.renderer.domElement,t=new Set,n=null,r=!1;e.addEventListener("pointerdown",s=>{t.add(s.pointerId),t.size>1&&(r=!0),n={x:s.clientX,y:s.clientY,t:performance.now()}});let a=(s,o)=>{t.delete(s.pointerId);let l=n,c=r;if(t.size===0&&(n=null,r=!1),o||!l||c)return;let u=Math.hypot(s.clientX-l.x,s.clientY-l.y),h=performance.now()-l.t;u>8||h>600||this._elegir(s)};e.addEventListener("pointerup",s=>a(s,!1)),e.addEventListener("pointercancel",s=>a(s,!0))}_elegir(e){var s;if(!this.modelo)return;let t=this.renderer.domElement.getBoundingClientRect(),n=new oe((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),r=new ko;r.setFromCamera(n,this.camera);let a=r.intersectObject(this.modelo,!0);for(let o of a){let l=Ju(o.object,this.catalogo);if(l){let c=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld):null,u=r.ray.direction.clone().negate();c&&c.dot(u)<0&&c.negate(),(!c||c.dot(u)<.5)&&(c=u),(s=this.onPieza)==null||s.call(this,{id:l.name,punto:o.point.clone(),normal:c});return}if(/^_(estructura|habitaculo|piso)/.test(o.object.name))break}}_ajustar(){let{clientWidth:e,clientHeight:t}=this.contenedor;!e||!t||(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e/t<.9?48:35,this.camera.updateProjectionMatrix())}_loop(){requestAnimationFrame(()=>this._loop()),this.controls.update(),this.renderer.render(this.scene,this.camera)}};var Mn=(i,e,t,n,r,a)=>({nombre:i,tipoActa:e,icono:t,modelo:`modelos/${n}.glb`,piezas:r,categoria:a,disponible:!0,dosRuedas:a==="moto"||a==="bici"}),wt={sedan:Mn("Autom\xF3vil sed\xE1n (4 puertas)","AUTOM\xD3VIL SED\xC1N","\u{1F697}","sedan",Ko,"auto"),hatch5:Mn("Autom\xF3vil hatchback 5 puertas","AUTOM\xD3VIL HATCHBACK 5 PUERTAS","\u{1F697}","hatch5",Yu,"auto"),hatch3:Mn("Autom\xF3vil hatchback 3 puertas","AUTOM\xD3VIL HATCHBACK 3 PUERTAS","\u{1F697}","hatch3",pf,"auto"),camioneta:Mn("Camioneta pick-up (doble cabina)","CAMIONETA PICK-UP DOBLE CABINA","\u{1F6FB}","camioneta",ff,"auto"),furgoneta:Mn("Furgoneta (tipo Kangoo / Partner / Qubo)","FURGONETA","\u{1F690}","furgoneta",Ku,"auto"),utilitario:Mn("Utilitario (tipo Trafic)","UTILITARIO TIPO FURG\xD3N","\u{1F690}","utilitario",Ku,"auto"),camion:Mn("Cami\xF3n r\xEDgido (sin acoplado)","CAMI\xD3N","\u{1F69A}","camion",vf,"pesado"),colectivo:Mn("Colectivo / \xF3mnibus","\xD3MNIBUS (COLECTIVO)","\u{1F68C}","colectivo",gf,"pesado"),moto:Mn("Motocicleta (calle)","MOTOCICLETA","\u{1F3CD}\uFE0F","moto",Zu,"moto"),moto110:Mn("Motocicleta 110 cc (tipo Wave / Blitz)","MOTOCICLETA 110 CC (CUADRO BAJO)","\u{1F6F5}","moto110",mf,"moto"),bici:Mn("Bicicleta","BICICLETA","\u{1F6B2}","bici",_f,"bici")},Wr=[{id:"frenos",nombre:"Sistema de frenos",opciones:["funciona","no funciona"],cats:["auto","pesado","moto","bici"]},{id:"direccion",nombre:"Sistema de direcci\xF3n",opciones:["funciona","no funciona"],cats:["auto","pesado","moto"]},{id:"electricos",nombre:"Sistemas el\xE9ctricos",opciones:["funciona","no funciona"],cats:["auto","pesado","moto"]},{id:"sonoros",nombre:"Elementos sonoros",opciones:["funciona","no funciona"],cats:["auto","pesado","moto"]},{id:"cinturones",nombre:"Cinturones de seguridad",opciones:["funciona","no funciona"],cats:["auto","pesado"]},{id:"espejos",nombre:"Espejos retrovisores",opciones:["posee","no posee"],cats:["auto","pesado","moto","bici"]},{id:"tacografo",nombre:"Tac\xF3grafo",opciones:["posee","no posee"],cats:["pesado"]},{id:"casco",nombre:"Casco del conductor",opciones:["posee","no posee"],cats:["moto","bici"]},{id:"luz_del",nombre:"Luz y reflectivo delantero",opciones:["posee","no posee"],cats:["bici"]},{id:"luz_tras",nombre:"Luz roja y reflectivo trasero",opciones:["posee","no posee"],cats:["bici"]},{id:"reflectivos",nombre:"Reflectivos en pedales y ruedas",opciones:["posee","no posee"],cats:["bici"]},{id:"timbre",nombre:"Timbre o bocina",opciones:["posee","no posee"],cats:["bici"]}],$r=[{id:"del_izq",nombre:"Delantero izquierdo"},{id:"tras_izq",nombre:"Trasero izquierdo"},{id:"del_der",nombre:"Delantero derecho"},{id:"tras_der",nombre:"Trasero derecho"}],qr=[{id:"del",nombre:"Delantero"},{id:"tras",nombre:"Trasero"}],Sf=["bueno","regular","malo"];var Xr={hundimiento:{nombre:"Hundimiento (deformaci\xF3n pl\xE1stica)",texto:"hundimiento con deformaci\xF3n pl\xE1stica",definicion:"Deformaci\xF3n permanente del material hacia el interior, con p\xE9rdida de su forma original, producida por una fuerza externa que super\xF3 el l\xEDmite el\xE1stico de la pieza.",consejo:'Indicar profundidad aproximada y el sentido hacia el que "empuja" la deformaci\xF3n: es el dato que define el sentido del impacto.'},plegamiento:{nombre:"Plegamiento / arrugamiento",texto:"plegamiento (arrugamiento) del material",definicion:'Deformaci\xF3n en forma de pliegues sucesivos ("acorde\xF3n"), propia de impactos de mayor energ\xEDa en zonas de absorci\xF3n como capot, largueros o techo.',consejo:"Los pliegues suelen ser perpendiculares a la direcci\xF3n de la fuerza."},desgarro:{nombre:"Desgarro / rotura de chapa",texto:"desgarro del material con bordes irregulares",definicion:"Rotura del material con bordes irregulares, producida por tracci\xF3n o corte cuando la deformaci\xF3n supera su resistencia.",consejo:"Diferenciar de cortes rectos y prolijos, que suelen ser da\xF1os por remoci\xF3n (herramientas de rescate)."},impronta:{nombre:"Impronta",texto:"impronta (deformaci\xF3n que reproduce la forma del objeto embestido)",definicion:"Deformaci\xF3n que reproduce la forma del elemento contra el que se produjo el contacto (poste, paragolpes, rueda, \xF3ptica del otro veh\xEDculo, etc.). Permite vincular el da\xF1o con el objeto que lo produjo.",consejo:"Medir ancho, alto y altura desde el suelo; fotografiar con testigo m\xE9trico para compararla con el otro interviniente."},excoriacion:{nombre:"Excoriaci\xF3n / raspadura",texto:"excoriaci\xF3n (p\xE9rdida superficial de pintura por fricci\xF3n)",definicion:"P\xE9rdida superficial de pintura y barniz producida por fricci\xF3n, sin deformaci\xF3n significativa de la pieza.",consejo:"T\xEDpica de roces y de deslizamiento sobre la calzada."},surcos:{nombre:"Estr\xEDas / surcos de rozamiento",texto:"estr\xEDas de rozamiento",definicion:"Marcas lineales y paralelas producidas por el desplazamiento de un objeto duro sobre la superficie. Su orientaci\xF3n indica la direcci\xF3n relativa del movimiento entre ambas superficies.",consejo:'Consignar la orientaci\xF3n (horizontal, oblicua) y hacia d\xF3nde se "afinan" o terminan las estr\xEDas.'},transferencia_pintura:{nombre:"Transferencia de pintura",texto:"transferencia de pintura de color ajeno al veh\xEDculo",definicion:"Dep\xF3sito de pintura de un color distinto al del veh\xEDculo, proveniente del otro interviniente u objeto. Es indicio de contacto directo.",consejo:'Consignar el color transferido en "Observaciones" y evaluar el levantamiento de muestra.'},transferencia_material:{nombre:"Transferencia de material",texto:"transferencia de material (goma, pl\xE1stico, textil u org\xE1nico)",definicion:"Dep\xF3sito de material ajeno al veh\xEDculo: caucho de neum\xE1tico, pl\xE1stico, fibras textiles, restos org\xE1nicos, etc.",consejo:"En atropellos, buscar fibras textiles y filamentos pilosos en la zona de contacto."},desplazamiento:{nombre:"Desplazamiento / descalce",texto:"desplazamiento de su posici\xF3n de montaje (luces entre paneles alteradas)",definicion:"Pieza corrida de su posici\xF3n original, con luces (separaciones) entre paneles alteradas, aunque no presente rotura. Suele indicar deformaci\xF3n inducida por la estructura.",consejo:"Comparar la luz entre paneles con la del lado opuesto, que no sufri\xF3 el impacto."},fisura_plastico:{nombre:"Fisura / rotura de pl\xE1stico",texto:"fisura y rotura del material pl\xE1stico",definicion:"Rotura lineal o fragmentaci\xF3n de piezas pl\xE1sticas (paragolpes, parrillas, carcasas). Los fragmentos pueden hallarse en la escena.",consejo:'Vincular con "Restos de pl\xE1sticos" del Factor Ambiental si se hallan fragmentos en la calzada.'},cristal_laminado:{nombre:'Fractura de cristal laminado ("tela de ara\xF1a")',texto:'fractura del cristal laminado en forma radial y conc\xE9ntrica ("tela de ara\xF1a")',definicion:'Fractura del parabrisas con l\xEDneas radiales y conc\xE9ntricas que permanecen adheridas a la l\xE1mina pl\xE1stica intermedia. El foco del impacto se ubica en el centro de la "estrella".',consejo:"Ubicar el foco del impacto y su altura: en atropellos suele corresponder al contacto de la cabeza o el hombro del peat\xF3n."},cristal_templado:{nombre:"Estallido de cristal templado",texto:"estallido del cristal templado con fragmentaci\xF3n total",definicion:"Fragmentaci\xF3n total del cristal en peque\xF1os trozos de forma c\xFAbica (ventanillas y luneta). Generalmente no queda cristal en el marco.",consejo:'Vincular con "Restos de vidrios" en la calzada: su ubicaci\xF3n ayuda a estimar el punto de impacto.'},rotura_optica:{nombre:"Rotura de \xF3ptica",texto:"rotura del grupo \xF3ptico (lente y/o carcasa)",definicion:"Fractura del lente o de la carcasa del grupo \xF3ptico.",consejo:"Si interesa saber si las luces estaban encendidas al momento del hecho, preservar las l\xE1mparas para su incautaci\xF3n (embalaje en caja con polietileno con burbujas)."},faltante:{nombre:"Faltante / desprendimiento de pieza",texto:"faltante (desprendimiento total o parcial de la pieza)",definicion:"Ausencia total o parcial de la pieza, desprendida por el impacto.",consejo:'Buscar la pieza en la escena y vincularla con "Restos de autopartes".'},neumatico_dano:{nombre:"Da\xF1o en neum\xE1tico",texto:"da\xF1o en el neum\xE1tico (corte, revent\xF3n o destalonado)",definicion:"Corte, revent\xF3n, desgarro de la banda de rodamiento o salida del tal\xF3n de la cubierta respecto de la llanta.",consejo:"Diferenciar un revent\xF3n previo (causa) de uno producido por el impacto (consecuencia). Medir con calibre la profundidad de los surcos si corresponde."},llanta_deformada:{nombre:"Deformaci\xF3n de llanta",texto:"deformaci\xF3n de la llanta",definicion:"Deformaci\xF3n o rotura del aro de la llanta, generalmente por impacto directo o por choque contra el cord\xF3n.",consejo:'Vincular con "Ascenso al cord\xF3n" si hay improntas en el cord\xF3n.'},tren_desplazado:{nombre:"Desplazamiento de rueda / tren rodante",texto:"desplazamiento de la rueda de su posici\xF3n normal (tren rodante afectado)",definicion:"Rueda corrida de su posici\xF3n normal (alineaci\xF3n alterada, eje o parrilla de suspensi\xF3n deformados). Indica un impacto severo en la zona del tren rodante.",consejo:"Puede trabar la direcci\xF3n: verificar antes de la prueba de direcci\xF3n."},doblado:{nombre:"Doblado / torcedura",texto:"doblado (torcedura) de la pieza",definicion:"Deformaci\xF3n permanente de piezas tubulares o alargadas (manubrio, horquilla, manijas, posapi\xE9s, cuadro), que quedan curvadas o fuera de su eje.",consejo:"Indicar hacia d\xF3nde qued\xF3 doblada la pieza: se\xF1ala el sentido de la fuerza (en motos, suele indicar el lado de la ca\xEDda)."},fractura:{nombre:"Fractura / rotura de pieza",texto:"fractura de la pieza",definicion:"Rotura de piezas met\xE1licas o r\xEDgidas (manijas, soportes, tapas de motor, posapi\xE9s). Puede presentar bordes irregulares o desprendimiento de fragmentos.",consejo:"Diferenciar una fractura reciente (superficie limpia y brillante) de una antigua (oxidada o sucia)."},desgarro_tapizado:{nombre:"Desgarro de tapizado",texto:"desgarro del tapizado",definicion:"Rotura o corte de la cubierta del asiento, generalmente por roce contra la calzada o por la acci\xF3n de un objeto.",consejo:'Vincular con "Arrastre textil" o "Arrastres" si la moto se desliz\xF3.'}},Qu={chapa:["hundimiento","plegamiento","desgarro","impronta","excoriacion","surcos","transferencia_pintura","transferencia_material","desplazamiento","faltante"],plastico:["hundimiento","fisura_plastico","impronta","excoriacion","surcos","transferencia_pintura","transferencia_material","desplazamiento","faltante"],vidrio_laminado:["cristal_laminado","transferencia_material","faltante"],vidrio_templado:["cristal_templado","faltante"],optica:["rotura_optica","desplazamiento","faltante"],espejo:["desplazamiento","fisura_plastico","excoriacion","transferencia_pintura","faltante"],rueda:["neumatico_dano","llanta_deformada","tren_desplazado","excoriacion","transferencia_material"],mecanico:["doblado","fractura","excoriacion","surcos","transferencia_pintura","transferencia_material","desplazamiento","faltante"],tapizado:["desgarro_tapizado","excoriacion","transferencia_material"]},On={principal:{nombre:"Impacto principal",titulo:"DA\xD1OS DEL IMPACTO PRINCIPAL",definicion:"Producidos por el primer contacto directo entre los intervinientes."},secundario:{nombre:"Secundario",titulo:"DA\xD1OS SECUNDARIOS",definicion:"Producidos por contactos posteriores al primero: segundo impacto, choque contra objetos fijos, vuelco, deslizamiento."},inducido:{nombre:"Inducido",titulo:"DA\xD1OS INDUCIDOS",definicion:"Deformaciones en zonas sin contacto directo, transmitidas por la estructura del veh\xEDculo (ej.: techo ondulado o puertas descalzadas por un impacto frontal)."},remocion:{nombre:"Por remoci\xF3n",titulo:"DA\xD1OS POR REMOCI\xD3N",definicion:"Producidos al retirar a los ocupantes o al mover el veh\xEDculo (cortes de herramientas de rescate, palancas)."},acarreo:{nombre:"Por acarreo",titulo:"DA\xD1OS POR ACARREO",definicion:"Producidos durante el traslado del veh\xEDculo (gr\xFAa, arrastre, carga)."},preexistente:{nombre:"Preexistente",titulo:"DA\xD1OS PREEXISTENTES (NO VINCULADOS AL HECHO)",definicion:"Da\xF1os anteriores al hecho: presentan \xF3xido, suciedad acumulada o reparaciones previas."}},Mf={leve:"leve",moderada:"moderada",grave:"grave"},Yr={adelante_atras:"de adelante hacia atr\xE1s",atras_adelante:"de atr\xE1s hacia adelante",izq_der:"de izquierda a derecha",der_izq:"de derecha a izquierda",arriba_abajo:"de arriba hacia abajo"},eh={adelante_atras:"atras_adelante",atras_adelante:"adelante_atras",izq_der:"der_izq",der_izq:"izq_der"},th={fundamento:'El Instructivo de Actuaci\xF3n no define niveles de magnitud. El Anexo III pide describir la deformaci\xF3n "en las tres dimensiones" y "tomar medidas de las deformaciones", por eso este criterio usa datos medibles (profundidad del hundimiento) y el compromiso de la estructura. Los valores son ORIENTATIVOS: prevalece el criterio del perito.',niveles:{leve:{titulo:"Leve",criterio:"Deformaci\xF3n superficial (hasta ~3 cm). La pieza conserva su forma general y puede repararse. No afecta piezas vecinas ni luces entre paneles.",ejemplos:"Abolladura chica en puerta; rasp\xF3n con leve hundimiento en paragolpes."},moderada:{titulo:"Moderada",criterio:"La pieza pierde su forma (~3 a 10 cm) o se rompe, y afecta piezas vecinas (luces entre paneles alteradas). No compromete la estructura ni el habit\xE1culo.",ejemplos:"Paragolpes hundido con \xF3ptica rota; puerta hundida que cierra con dificultad."},grave:{titulo:"Grave",criterio:"Hundimiento de m\xE1s de ~10 cm o compromiso de la estructura: largueros, parantes, piso, techo, habit\xE1culo o tren rodante. Pieza inutilizada.",ejemplos:'Frente "acordeonado" hasta el parabrisas; parante B hundido hacia el habit\xE1culo; rueda desplazada.'}}},Qo={intro:"En la mayor\xEDa de los hechos el da\xF1o a describir es el del IMPACTO PRINCIPAL. Los dem\xE1s or\xEDgenes sirven para separar lo que no corresponde al primer contacto.",claves:[["principal","Zona de PRIMER CONTACTO. Suele tener la deformaci\xF3n m\xE1s profunda, transferencia de pintura o material del otro interviniente, impronta y restos del otro veh\xEDculo. Por lo general coincide con la zona donde hay restos de vidrios y pl\xE1sticos en la calzada."],["secundario","Contacto POSTERIOR al primero: segundo choque, golpe contra un poste, cord\xF3n o \xE1rbol, vuelco o deslizamiento. Tiene sus propias marcas de contacto, en otra zona."],["inducido","Deformaci\xF3n SIN contacto directo, transmitida por la estructura: techo ondulado, puertas que no cierran o est\xE1n descalzadas, parabrisas fisurado por torsi\xF3n. No hay transferencia de pintura."],["remocion","Producido por bomberos, rescate o personal al mover el veh\xEDculo: cortes RECTOS y prolijos en parantes o techo, marcas de palanca o de herramientas."],["acarreo","Producido por la gr\xFAa o el traslado: raspones en bajos y paragolpes, marcas de cadenas o eslingas, da\xF1os en puntos de enganche."],["preexistente","Da\xF1o ANTERIOR al hecho: \xF3xido, suciedad o polvo dentro de la deformaci\xF3n, pintura vieja, masilla o reparaciones previas."]]},el={intro:"El sentido indica HACIA D\xD3NDE fue empujado el material, tomando como referencia la posici\xF3n del conductor. Mir\xE1 hacia d\xF3nde qued\xF3 hundida la chapa o corridas las piezas: esa es la direcci\xF3n en la que actu\xF3 la fuerza.",casos:[["adelante_atras","Frente hundido hacia el motor o el habit\xE1culo. T\xEDpico de la unidad que embiste o de un choque contra un objeto fijo."],["atras_adelante","Cola hundida hacia adelante. T\xEDpico de la unidad alcanzada desde atr\xE1s."],["izq_der","Lateral izquierdo hundido hacia adentro. T\xEDpico de la unidad embestida por su izquierda."],["der_izq","Lateral derecho hundido hacia adentro. T\xEDpico de la unidad embestida por su derecha."],["oblicuo","Si la deformaci\xF3n va en diagonal (por ejemplo un \xE1ngulo delantero hundido hacia atr\xE1s y hacia adentro), marc\xE1 los DOS sentidos."],["arriba_abajo","Techo o parantes aplastados hacia abajo: vuelco o ca\xEDda de un objeto."]]};var tl=[{id:"HF",nombre:"Huella de frenado",def:"Huella que se plasma sobre la calzada producto de una acci\xF3n frenante, en la cual part\xEDculas de las cubiertas se desprenden y se funden sobre el plano de la v\xEDa. Tienden a ser lineales y se caracterizan por un color m\xE1s tenue a su inicio y m\xE1s oscuro a su fin."},{id:"HB",nombre:"Huella de bloqueo",def:"Huella producida por la fricci\xF3n y temperatura a que se somete una cubierta cuando, por alg\xFAn motivo, el neum\xE1tico deja de girar sobre su eje debido a encontrarse desplazado de su posici\xF3n."},{id:"HD",nombre:"Huella de derrape",def:"Huellas que se plasman sobre la calzada producto de una acci\xF3n frenante, en la cual part\xEDculas de las cubiertas se desprenden y se funden sobre el plano de la v\xEDa; se producen por la lateralizaci\xF3n del frente de avance del veh\xEDculo."},{id:"HR",nombre:"Huella de rodadura",def:"Huella producida por una rueda sin bloqueo, apreciable en superficies blandas (tierra, barro) o que se deforman al sobrepaso de un veh\xEDculo, dejando marcado el dibujo de la banda de rodadura."},{id:"HN",nombre:"Huella de neum\xE1tico",def:"Se consigna cuando no sea posible identificar el tipo de huella (frenado, derrape, bloqueo)."},{id:"HDual",nombre:"Huella dual",def:"(*) Huellas paralelas y pr\xF3ximas producidas por un rodado dual (dos ruedas en un mismo extremo de eje), propio de veh\xEDculos de carga y transporte."},{id:"QH",nombre:"Quiebre de huella",def:"Cambio abrupto y angulado en la direcci\xF3n de una huella de frenado, producido por el aporte de una energ\xEDa externa a un veh\xEDculo en momentos en que realiza una acci\xF3n frenante. Suele indicar el punto de impacto."},{id:"AM",nombre:"Arrastre met\xE1lico",def:"Huella plasmada sobre la calzada cuando una superficie met\xE1lica fricciona sobre la v\xEDa."},{id:"Arr",nombre:"Arrastres",def:"Limaduras de poca profundidad y generalmente estrechas, provocadas por la fricci\xF3n con un elemento r\xEDgido y duro."},{id:"Hen",nombre:"Hendidura",def:"Marca sobre la calzada producto del roce con un material de mayor dureza, en la cual se desprenden part\xEDculas de la v\xEDa. De mayor profundidad que el arrastre met\xE1lico."},{id:"Acu",nombre:"Acu\xF1amiento",def:"Traba de una parte o secci\xF3n del veh\xEDculo producida por un sector de la calzada."},{id:"ACo",nombre:"Ascenso al cord\xF3n",def:"Impronta sobre cord\xF3n de hormig\xF3n que indique el paso de por lo menos uno de los neum\xE1ticos."},{id:"ATex",nombre:"Arrastre textil",def:"(*) Marcas o restos de fibras textiles sobre la calzada producidos por el arrastre de prendas de vestir."},{id:"RT",nombre:"Restos de tierra",def:"Part\xEDculas t\xE9rreas que se desprenden de los veh\xEDculos intervinientes producto del intercambio de fuerzas en una colisi\xF3n. Suelen caer en el punto de impacto."},{id:"RPi",nombre:"Restos de pintura",def:"Part\xEDculas desprendidas de la carrocer\xEDa de los veh\xEDculos intervinientes, producto de un intercambio de fuerzas."},{id:"RV",nombre:"Restos de vidrios",def:"Part\xEDculas v\xEDtreas desprendidas de los veh\xEDculos intervinientes, producidas por la fractura de autopartes como ventanas y \xF3pticas."},{id:"RAc",nombre:"Restos de acr\xEDlicos",def:"Fragmentos pl\xE1sticos desprendidos de los veh\xEDculos intervinientes al momento de la colisi\xF3n."},{id:"RPL",nombre:"Restos de pl\xE1sticos",def:"Partes o fragmentos del veh\xEDculo que se desprenden de \xE9l al romperse en la colisi\xF3n."},{id:"RAu",nombre:"Restos de autopartes",def:"Partes o fragmentos del veh\xEDculo que se desprenden de \xE9l al romperse en la colisi\xF3n."},{id:"RL",nombre:"Reguero l\xEDquido",def:"Part\xEDculas l\xEDquidas desprendidas de los veh\xEDculos intervinientes que empapan la calzada, producidas por la rotura de sus dep\xF3sitos."},{id:"MPR",nombre:"Mancha pardo rojiza",def:"Manchas con caracter\xEDsticas pardas de color rojizo, de las m\xE1s frecuentes en hechos de tr\xE1nsito."},{id:"FP",nombre:"Filamentos pilosos",def:"En atropellos y proyecciones pueden quedar cabellos unidos al punto en que el veh\xEDculo tom\xF3 contacto con la persona, o en el punto en que la v\xEDctima fue arrojada. Permite identificar a la v\xEDctima y el punto del hecho."},{id:"PRB",nombre:"Presuntos restos biol\xF3gicos",def:"Cuando se recolecten restos que tengan relaci\xF3n con restos biol\xF3gicos."},{id:"Otros",nombre:"Otros",def:"Evidencia que no se encuentre mencionada en el listado."}];var Q={fondo:"#f4f6f8",chapa:"#d3d9df",chapa2:"#b9c3cc",linea:"#4b5a68",dano:"#c62828",azul:"#1f5fa8",texto:"#1d2a36",suave:"#6b7b8a",asfalto:"#4d535a",raya:"#e9edf0",goma:"#141414",tierra:"#9a7b55"},Mv=`<defs>
<marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${Q.azul}"/></marker>
<radialGradient id="hund"><stop offset="0" stop-color="#76838f"/><stop offset=".65" stop-color="#aab5bf"/><stop offset="1" stop-color="${Q.chapa}"/></radialGradient>
<linearGradient id="frena" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></linearGradient>
<linearGradient id="vidrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d7a90"/><stop offset="1" stop-color="#3a5568"/></linearGradient>
</defs>`,Re=(i,e=Q.fondo)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" font-family="system-ui,Segoe UI,Roboto,sans-serif" role="img">${Mv}<rect width="300" height="200" fill="${e}"/>${i}</svg>`,_e=(i,e,t,{s:n=11,a:r="middle",c:a=Q.texto,w:s=600}={})=>`<text x="${i}" y="${e}" font-size="${n}" text-anchor="${r}" fill="${a}" font-weight="${s}">${t}</text>`,Ti=(i,e,t,n,r=Q.azul,a=3)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${a}" marker-end="url(#fl)"/>`,Qi=(i,e,t,n,r="")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="10" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2" ${r}/>`,$e=(i,e=Q.linea,t=2,n="")=>`<polyline points="${i}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linejoin="round" stroke-linecap="round" ${n}/>`,Gt=(i,e,t="none",n=1.5)=>`<polygon points="${i}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round"/>`,ft=()=>`<rect width="300" height="200" fill="${Q.asfalto}"/>
  <line x1="0" y1="100" x2="300" y2="100" stroke="${Q.raya}" stroke-width="3" stroke-dasharray="22 16" opacity=".8"/>`,nh=(i=186)=>`${Ti(30,i,110,i,"#9fd0ff",3)}${_e(118,i+4,"sentido de marcha",{s:10,a:"start",c:"#dfe9f2",w:500})}`,et=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="6" fill="#fff" opacity=".9"/>${_e(i+t/2,e+n/2+4,r,{s:10.5})}`;function hn(i,e,t,n,r,a=4,s=1){let o=s,l=()=>(o=(o*9301+49297)%233280)/233280,c="";for(let u=0;u<n;u++){let h=l()*Math.PI*2,d=Math.sqrt(l())*t,p=i+Math.cos(h)*d*1.6,m=e+Math.sin(h)*d,g=a*(.5+l());c+=`<rect x="${p.toFixed(1)}" y="${m.toFixed(1)}" width="${g.toFixed(1)}" height="${(g*(.6+l()*.6)).toFixed(1)}" fill="${r}" transform="rotate(${(l()*90).toFixed(0)} ${p.toFixed(1)} ${m.toFixed(1)})"/>`}return c}var ih={hundimiento:()=>Re(`
    ${_e(80,20,"Vista de frente")}${_e(225,20,"Corte (de perfil)")}
    ${Qi(20,32,120,130)}
    <ellipse cx="80" cy="98" rx="38" ry="30" fill="url(#hund)"/>
    ${$e("200,40 200,80 218,98 200,116 200,160",Q.linea,4)}
    ${$e("200,80 218,98 200,116",Q.dano,4)}
    ${Ti(270,98,228,98)}${_e(272,90,"fuerza",{s:10,a:"end",c:Q.azul})}
    ${_e(150,185,"P\xE9rdida de forma PERMANENTE de la pieza",{s:11.5})}`),plegamiento:()=>Re(`
    ${_e(150,20,'Pliegues sucesivos tipo "acorde\xF3n"')}
    ${Gt("30,60 270,60 270,120 30,120",Q.chapa,Q.linea,2)}
    ${$e("110,60 125,90 110,120",Q.dano,3)}${$e("135,60 150,90 135,120",Q.dano,3)}${$e("160,60 175,90 160,120",Q.dano,3)}
    ${$e("30,150 90,150 105,140 120,160 135,140 150,160 165,140 180,160 195,150 270,150",Q.linea,3)}
    ${_e(150,178,"corte: el material se pliega sobre s\xED mismo",{s:10,c:Q.suave,w:500})}
    ${Ti(20,90,60,90)}${_e(150,46,"los pliegues quedan perpendiculares a la fuerza",{s:10,c:Q.azul,w:500})}`),desgarro:()=>Re(`
    ${Qi(30,25,240,140)}
    ${Gt("120,60 140,72 150,58 165,80 185,74 178,100 196,118 170,116 160,138 146,118 124,126 132,102 112,92 128,82","#2a3138",Q.dano,2.5)}
    ${$e("150,58 156,50",Q.dano,2)}${$e("196,118 206,124",Q.dano,2)}${$e("112,92 100,90",Q.dano,2)}
    ${_e(150,185,"Rotura con BORDES IRREGULARES (\u2260 corte recto)",{s:11})}`),impronta:()=>Re(`
    ${Qi(20,25,170,140)}
    <rect x="88" y="25" width="34" height="140" rx="16" fill="url(#hund)"/>
    <rect x="235" y="10" width="34" height="170" rx="5" fill="#8a949c" stroke="${Q.linea}" stroke-width="2"/>
    ${_e(252,196,"poste",{s:10,c:Q.suave})}
    ${Ti(228,95,130,95)}
    ${_e(105,185,"La deformaci\xF3n copia la forma del objeto",{s:10.5})}
    ${et(30,32,110,20,"medir ancho y altura")}`),excoriacion:()=>Re(`
    ${Qi(30,25,240,140)}
    <path d="M70 80 Q110 62 170 74 T240 86 L236 118 Q190 110 150 118 T72 112 Z" fill="#e3e6e8" stroke="#9aa5ae" stroke-dasharray="3 3"/>
    <path d="M95 88 Q140 80 200 90 L198 104 Q150 98 98 104 Z" fill="#cdb38a"/>
    ${_e(150,150,"pintura y barniz removidos \xB7 se ve la base",{s:10.5,c:Q.suave,w:500})}
    ${_e(150,185,"Da\xF1o SUPERFICIAL, sin deformaci\xF3n de la chapa",{s:11.5})}`),surcos:()=>Re(`
    ${Qi(20,25,260,130)}
    ${[60,72,84,96,108,120].map((i,e)=>$e(`${50+e*4},${i} ${250-e*10},${i+4}`,"#7a8692",2.2)).join("")}
    ${Ti(70,140,230,140)}${_e(150,172,"direcci\xF3n relativa del movimiento",{s:10.5,c:Q.azul})}
    ${_e(150,190,"L\xEDneas PARALELAS \xB7 se afinan hacia donde terminan",{s:10.5})}`),transferencia_pintura:()=>Re(`
    ${Qi(30,25,240,140,'fill="#eef1f3"')}
    <path d="M60 90 Q120 70 230 84 L232 96 Q140 90 62 106 Z" fill="#c0392b" opacity=".85"/>
    <path d="M80 112 Q150 100 220 110 L218 116 Q150 110 82 118 Z" fill="#c0392b" opacity=".6"/>
    ${et(70,130,160,22,"pintura ROJA sobre auto blanco")}
    ${_e(150,186,"Color AJENO al veh\xEDculo = contacto directo",{s:11.5})}`),transferencia_material:()=>Re(`
    ${Qi(30,25,240,140)}
    <path d="M60 70 Q140 58 240 74 L240 92 Q140 78 60 92 Z" fill="${Q.goma}" opacity=".75"/>
    ${[0,1,2,3,4,5].map(i=>$e(`${90+i*22},110 ${100+i*22},132`,"#2e6fd8",1.5)).join("")}
    ${_e(150,54,"caucho de neum\xE1tico",{s:10,c:Q.suave,w:500})}
    ${_e(150,150,"fibras textiles",{s:10,c:"#2e6fd8",w:500})}
    ${_e(150,186,"Restos de goma, pl\xE1stico, tela u org\xE1nicos",{s:11.5})}`),desplazamiento:()=>Re(`
    ${_e(80,20,"Lado da\xF1ado")}${_e(225,20,"Lado opuesto (normal)")}
    ${Gt("20,35 86,35 86,165 20,165",Q.chapa,Q.linea,2)}${Gt("104,35 140,35 140,165 94,165",Q.chapa,Q.linea,2)}
    ${_e(95,60,"\u2194",{s:16,c:Q.dano})}
    ${Gt("170,35 230,35 230,165 170,165",Q.chapa,Q.linea,2)}${Gt("236,35 280,35 280,165 236,165",Q.chapa,Q.linea,2)}
    ${_e(150,186,"LUZ ENTRE PANELES alterada (m\xE1s ancha o despareja)",{s:11})}`),fisura_plastico:()=>Re(`
    <path d="M25 70 Q150 50 275 70 L275 130 Q150 150 25 130 Z" fill="#3a4047" stroke="${Q.linea}" stroke-width="2"/>
    ${$e("150,62 145,85 158,100 148,120 154,140","#ff8a80",2.5)}${$e("158,100 182,96","#ff8a80",2)}${$e("145,85 122,90","#ff8a80",2)}
    ${Gt("205,128 228,130 232,112 215,118",Q.fondo,"#ff8a80",1.5)}
    ${hn(220,172,8,6,"#3a4047",6,3)}
    ${_e(150,30,"Paragolpes / carcasa pl\xE1stica",{s:11,c:Q.suave})}
    ${_e(150,196,"Fisuras lineales y fragmentos desprendidos",{s:11})}`),cristal_laminado:()=>Re(`
    ${Gt("40,165 260,165 230,30 70,30","url(#vidrio)",Q.linea,3)}
    ${Array.from({length:12},(i,e)=>{let t=e/12*Math.PI*2;return $e(`170,90 ${(170+Math.cos(t)*55).toFixed(0)},${(90+Math.sin(t)*45).toFixed(0)}`,"#e8f1f8",1.4)}).join("")}
    <ellipse cx="170" cy="90" rx="18" ry="14" fill="none" stroke="#e8f1f8" stroke-width="1.4"/><ellipse cx="170" cy="90" rx="34" ry="27" fill="none" stroke="#e8f1f8" stroke-width="1.2"/>
    <circle cx="170" cy="90" r="4" fill="${Q.dano}"/>${_e(106,88,"foco del",{s:10,c:"#fff"})}${_e(106,100,"impacto \u2192",{s:10,c:"#fff"})}
    ${_e(150,188,'"Tela de ara\xF1a": radial + conc\xE9ntrica \xB7 queda adherido',{s:10.5})}`),cristal_templado:()=>Re(`
    <rect x="50" y="20" width="200" height="120" rx="8" fill="none" stroke="${Q.linea}" stroke-width="6"/>
    ${hn(150,65,24,40,"#7f9cb2",6,7)}
    ${hn(150,160,14,70,"#8fb0c8",4,11)}
    ${_e(150,196,"Estalla en trozos peque\xF1os y c\xFAbicos \xB7 marco casi vac\xEDo",{s:10.5})}`),rotura_optica:()=>Re(`
    <path d="M40 60 L230 50 Q270 52 270 90 L262 130 Q255 148 225 150 L50 150 Q34 150 34 130 Z" fill="#f2efd9" stroke="${Q.linea}" stroke-width="2.5"/>
    ${$e("150,98 120,62 ",Q.dano,2)}${$e("150,98 196,60",Q.dano,2)}${$e("150,98 214,128",Q.dano,2)}${$e("150,98 96,140",Q.dano,2)}${$e("150,98 70,96",Q.dano,2)}
    ${Gt("150,98 196,60 214,128","#2d3339",Q.dano,2)}
    ${hn(240,180,10,8,"#f2efd9",6,5)}
    ${_e(150,32,"Grupo \xF3ptico (lente / carcasa)",{s:11,c:Q.suave})}
    ${et(30,160,170,22,"preservar l\xE1mparas si interesa")}`),faltante:()=>Re(`
    <path d="M20 150 L20 90 L70 80 L110 40 L230 40 L270 85 L280 150 Z" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <rect x="62" y="64" width="38" height="24" rx="5" fill="none" stroke="${Q.dano}" stroke-width="2.5" stroke-dasharray="5 4"/>
    ${_e(81,58,"?",{s:16,c:Q.dano})}
    <circle cx="70" cy="155" r="22" fill="${Q.goma}"/><circle cx="230" cy="155" r="22" fill="${Q.goma}"/>
    ${_e(180,110,"espejo ausente",{s:11,c:Q.dano})}
    ${_e(150,196,"Buscar la pieza en la escena (Restos de autopartes)",{s:10.5})}`),neumatico_dano:()=>Re(`
    <circle cx="110" cy="100" r="78" fill="${Q.goma}"/><circle cx="110" cy="100" r="44" fill="#a8b1b9"/><circle cx="110" cy="100" r="10" fill="#6d767e"/>
    ${Gt("52,52 66,40 72,60 62,64","#b0b8bf",Q.dano,2.5)}
    <path d="M60 172 Q110 190 160 172" fill="none" stroke="${Q.goma}" stroke-width="16"/>
    ${_e(245,60,"corte /",{s:11,c:Q.dano})}${_e(245,74,"desgarro",{s:11,c:Q.dano})}${Ti(214,64,82,52,Q.dano,2)}
    ${_e(245,150,"destalonado /",{s:11})}${_e(245,164,"desinflado",{s:11})}`),llanta_deformada:()=>Re(`
    <circle cx="150" cy="100" r="80" fill="${Q.goma}"/>
    <circle cx="150" cy="100" r="50" fill="#a8b1b9"/>
    <path d="M108 73 A50 50 0 0 1 133 53 Z" fill="${Q.goma}"/>
    <line x1="108" y1="73" x2="133" y2="53" stroke="${Q.dano}" stroke-width="4"/>
    <circle cx="150" cy="100" r="12" fill="#6d767e"/>
    ${Ti(66,34,106,62,Q.azul)}${_e(232,60,"aro",{s:11,c:Q.dano})}${_e(232,74,"aplastado",{s:11,c:Q.dano})}
    ${_e(150,196,"Aro deformado (frecuente al golpear el cord\xF3n)",{s:11})}`),doblado:()=>Re(`
    ${_e(150,20,"Pieza tubular fuera de su eje (ej.: manubrio)")}
    ${$e("30,90 270,90",Q.suave,10,'stroke-dasharray="10 8" opacity=".5"')}
    <path d="M30 90 L150 90 Q205 92 262 140" fill="none" stroke="${Q.linea}" stroke-width="10" stroke-linecap="round"/>
    <path d="M168 91 Q210 96 262 140" fill="none" stroke="${Q.dano}" stroke-width="10" stroke-linecap="round"/>
    ${Ti(250,56,250,110)}${_e(248,48,"fuerza",{s:10,c:Q.azul})}
    ${_e(150,186,"Indicar hacia d\xF3nde qued\xF3 doblada",{s:11.5})}`),fractura:()=>Re(`
    ${_e(150,20,"Ej.: manija de freno / embrague")}
    <rect x="30" y="80" width="80" height="26" rx="8" fill="#8e989f" stroke="${Q.linea}" stroke-width="2"/>
    ${Gt("110,80 150,80 140,88 152,96 138,106 110,106","#8e989f",Q.linea,2)}
    ${Gt("170,86 182,94 170,102 184,110 260,128 268,112 192,84","#8e989f",Q.linea,2)}
    ${$e("150,80 140,88 152,96 138,106",Q.dano,3)}${$e("170,86 182,94 170,102 184,110",Q.dano,3)}
    ${_e(150,160,"superficie limpia y brillante = rotura reciente",{s:10.5,c:Q.suave,w:500})}
    ${_e(150,186,"Pieza rota en dos o m\xE1s partes",{s:11.5})}`),desgarro_tapizado:()=>Re(`
    <path d="M30 120 Q40 70 120 64 L250 60 Q275 62 272 90 L268 120 Z" fill="#20262b" stroke="${Q.linea}" stroke-width="2"/>
    ${Gt("120,80 150,74 190,82 176,90 200,98 150,100 126,94","#c9b28c",Q.dano,2)}
    ${[0,1,2,3,4].map(i=>$e(`${60+i*40},140 ${80+i*40},146`,"#9aa5ae",2)).join("")}
    ${_e(150,186,"Corte o rotura de la cubierta del asiento",{s:11.5})}`),tren_desplazado:()=>Re(`
    ${_e(150,18,"Vista desde arriba (eje delantero)")}
    <rect x="70" y="92" width="160" height="10" fill="#6d767e"/>
    <rect x="40" y="62" width="26" height="70" rx="6" fill="none" stroke="${Q.suave}" stroke-width="2" stroke-dasharray="5 4"/>
    <rect x="30" y="70" width="26" height="70" rx="6" fill="${Q.goma}" transform="rotate(-18 43 105)"/>
    <rect x="234" y="62" width="26" height="70" rx="6" fill="${Q.goma}"/>
    ${_e(60,160,"rueda corrida",{s:10.5,c:Q.dano})}${_e(247,152,"normal",{s:10.5,c:Q.suave})}
    ${_e(150,190,"Alineaci\xF3n alterada \xB7 posible traba de direcci\xF3n",{s:11})}`)},er=(i,e,t,n,r="")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="3" fill="url(#frena)" ${r}/>`,Ef={HF:()=>Re(`${ft()}${er(30,55,200,12)}${er(30,125,200,12)}
    ${_e(40,46,"inicio tenue",{s:10,a:"start",c:"#fff"})}${_e(232,46,"final oscuro",{s:10,a:"end",c:"#fff"})}
    <rect x="234" y="40" width="50" height="110" rx="8" fill="#9aa5ae" opacity=".55"/>${_e(259,100,"auto",{s:10,c:"#fff"})}${nh()}`),HB:()=>Re(`${ft()}<ellipse cx="150" cy="70" rx="40" ry="10" fill="#0b0b0b" opacity=".85"/>
    ${et(70,120,160,22,"rueda que dej\xF3 de girar")}${_e(150,96,"mancha corta e intensa",{s:10.5,c:"#fff"})}`),HD:()=>Re(`${ft()}
    <path d="M20 150 Q150 140 250 40" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="12"/>
    <path d="M50 175 Q170 165 280 70" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="12"/>
    ${[0,1,2,3,4,5].map(i=>$e(`${120+i*22},${150-i*18} ${132+i*22},${140-i*18}`,"#8b9096",1.5)).join("")}
    ${et(20,20,170,22,'curva: el veh\xEDculo se "cruza"')}`),HR:()=>Re(`<rect width="300" height="200" fill="${Q.tierra}"/>
    ${Array.from({length:11},(i,e)=>`<path d="M${20+e*24} 70 l12 -10 l12 10" fill="none" stroke="#5b4630" stroke-width="5"/><path d="M${20+e*24} 130 l12 -10 l12 10" fill="none" stroke="#5b4630" stroke-width="5"/>`).join("")}
    ${et(50,160,200,22,"se ve el DIBUJO de la banda")}`),HN:()=>Re(`${ft()}${er(40,80,180,14)}${_e(240,96,"?",{s:34,c:"#fff"})}
    ${et(30,130,240,22,"huella cuyo tipo no se puede determinar")}`),HDual:()=>Re(`${ft()}${er(30,50,210,9)}${er(30,63,210,9)}${er(30,125,210,9)}${er(30,138,210,9)}
    ${_e(150,40,"pares paralelos (rueda doble)",{s:10.5,c:"#fff"})}${et(70,160,160,20,"camiones / colectivos")}`),QH:()=>Re(`${ft()}
    <path d="M20 120 L170 120 L270 60" fill="none" stroke="url(#frena)" stroke-width="12" stroke-linejoin="round"/>
    <circle cx="170" cy="120" r="10" fill="none" stroke="#ffd54f" stroke-width="3"/>
    ${et(110,145,140,22,"probable punto de impacto")}${_e(80,108,"frenando\u2026",{s:10.5,c:"#fff"})}`),AM:()=>Re(`${ft()}
    ${[0,1,2,3].map(i=>$e(`${30+i*5},${80+i*8} 150,${84+i*6} ${260-i*12},${76+i*9}`,"#dfe5ea",2)).join("")}
    ${et(30,140,240,22,"rayas claras: metal que friccion\xF3 la calzada")}${nh(190)}`),Arr:()=>Re(`${ft()}
    ${[0,1,2,3,4,5,6].map(i=>$e(`${60+i*25},${70+i%3*14} ${95+i*25},${74+i%3*14}`,"#c9d1d8",1.5)).join("")}
    ${et(20,140,260,22,"limaduras cortas, estrechas y poco profundas")}`),Hen:()=>Re(`${ft()}
    ${Gt("90,70 140,62 210,74 220,92 160,100 100,96","#2a2d31","#7b828a",2)}${hn(240,88,8,10,"#6d747c",5,9)}
    ${et(30,130,240,22,"surco PROFUNDO, se desprende la v\xEDa")}`),Acu:()=>Re(`
    <rect x="0" y="130" width="300" height="70" fill="${Q.asfalto}"/><rect x="170" y="110" width="130" height="90" fill="#9aa1a8"/>
    <path d="M10 60 L190 60 L205 112 L10 112 Z" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <circle cx="190" cy="112" r="6" fill="${Q.dano}"/>
    ${_e(150,30,"Vista lateral",{s:11})}${et(20,160,260,22,"parte del veh\xEDculo TRABADA contra la calzada")}`),ACo:()=>Re(`
    <rect x="0" y="120" width="300" height="80" fill="${Q.asfalto}"/><rect x="0" y="70" width="300" height="50" fill="#b9bfc5"/><rect x="0" y="60" width="300" height="12" fill="#cfd4d8"/>
    <path d="M110 62 Q150 58 190 62 L188 110 Q150 104 112 110 Z" fill="#111" opacity=".55"/>
    ${_e(150,40,"Cord\xF3n de hormig\xF3n",{s:11})}${et(40,150,220,22,"marca de neum\xE1tico sobre el cord\xF3n")}`),ATex:()=>Re(`${ft()}
    ${Array.from({length:16},(i,e)=>$e(`${60+e*11},${90+e%4*4} ${70+e*11},${84+e%3*6}`,"#5c8fe0",1.5)).join("")}
    ${et(40,140,220,22,"fibras de tela arrastradas")}`),RT:()=>Re(`${ft()}${hn(150,85,30,120,Q.tierra,4,4)}${et(40,150,220,22,"suele caer en el punto de impacto")}`),RPi:()=>Re(`${ft()}${hn(150,85,26,30,"#c0392b",5,6)}${hn(150,85,26,15,"#ecf0f1",4,8)}${et(40,150,220,22,"escamas de pintura de la carrocer\xEDa")}`),RV:()=>Re(`${ft()}${hn(150,85,34,90,"#a9d1ec",4,2)}${et(40,150,220,22,"vidrios de ventanillas u \xF3pticas")}`),RAc:()=>Re(`${ft()}${hn(150,85,26,25,"#e74c3c",7,3)}${hn(150,85,26,15,"#f5b041",6,12)}${et(40,150,220,22,"acr\xEDlicos rojos/\xE1mbar de las \xF3pticas")}`),RPL:()=>Re(`${ft()}${hn(150,85,30,18,"#22262a",12,5)}${et(40,150,220,22,"fragmentos pl\xE1sticos (paragolpes, rejillas)")}`),RAu:()=>Re(`${ft()}<rect x="110" y="60" width="70" height="40" rx="8" fill="#30363c" transform="rotate(-12 145 80)"/>
    ${_e(150,125,"espejo, moldura, parte del paragolpes\u2026",{s:10.5,c:"#fff"})}${et(40,150,220,22,"piezas desprendidas del veh\xEDculo")}`),RL:()=>Re(`${ft()}
    ${Array.from({length:9},(i,e)=>`<circle cx="${30+e*20}" cy="${92+e%2*4}" r="${2+e*.4}" fill="#1d3b2a"/>`).join("")}
    <ellipse cx="235" cy="95" rx="40" ry="22" fill="#1d3b2a" opacity=".9"/>${et(30,140,240,22,"goteo + charco (aceite, agua, refrigerante)")}${nh(190)}`),MPR:()=>Re(`${ft()}<path d="M120 70 Q150 50 180 72 Q200 96 170 112 Q140 124 118 104 Q104 88 120 70 Z" fill="#7b2d26" opacity=".85"/>
    ${et(40,150,220,22,"mancha de color pardo rojizo")}`),FP:()=>Re(`<rect width="300" height="200" fill="${Q.chapa}"/>
    ${Array.from({length:7},(i,e)=>`<path d="M${110+e*8} 60 Q${130+e*6} 100 ${115+e*9} 140" fill="none" stroke="#3b2a1e" stroke-width="1.2"/>`).join("")}
    ${et(40,160,220,22,"cabellos en el punto de contacto")}`),PRB:()=>Re(`${ft()}<path d="M140 50 L160 50 L176 130 L124 130 Z" fill="#f5b041" stroke="#fff" stroke-width="2"/>
    ${et(30,150,240,22,"levantar con cadena de custodia")}`),Otros:()=>Re(`${ft()}${_e(150,110,"?",{s:60,c:"#fff"})}${et(30,150,240,22,"evidencia no listada: describir")}`)},Af={leve:()=>Re(`${$e("40,100 120,100 150,110 180,100 260,100",Q.linea,5)}
    ${$e("120,100 150,110 180,100",Q.dano,5)}${_e(150,140,"hasta ~3 cm \xB7 la pieza conserva su forma",{s:11})}`),moderada:()=>Re(`${$e("30,80 100,80 150,118 200,80 270,80",Q.linea,5)}
    ${$e("100,80 150,118 200,80",Q.dano,5)}<line x1="210" y1="60" x2="216" y2="100" stroke="${Q.dano}" stroke-width="2" stroke-dasharray="4 3"/>
    ${_e(150,150,"~3 a 10 cm \xB7 pierde la forma \xB7 afecta piezas vecinas",{s:11})}`),grave:()=>Re(`${$e("30,60 90,60 130,130 150,150 170,130 210,60 270,60",Q.linea,5)}
    ${$e("90,60 130,130 150,150 170,130 210,60",Q.dano,5)}
    <rect x="140" y="20" width="20" height="40" fill="#8a949c" transform="rotate(14 150 40)"/>${_e(190,30,"estructura",{s:10,c:Q.dano})}
    ${_e(150,185,"m\xE1s de 10 cm \xB7 compromete estructura o habit\xE1culo",{s:11})}`)};function $a({dano:i="",flechas:e="",titulo:t=""}={}){return Re(`
    ${_e(150,16,t,{s:12})}
    <text x="62" y="52" font-size="10" text-anchor="middle" fill="${Q.suave}" font-weight="700">\u25B2 FRENTE</text>
    <line x1="62" y1="58" x2="62" y2="160" stroke="${Q.suave}" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="104" y="194" font-size="10" text-anchor="middle" fill="${Q.suave}" font-weight="700">\u25C0 IZQ.</text>
    <text x="196" y="194" font-size="10" text-anchor="middle" fill="${Q.suave}" font-weight="700">DER. \u25B6</text>
    <rect x="112" y="46" width="8" height="22" rx="3" fill="${Q.goma}"/><rect x="180" y="46" width="8" height="22" rx="3" fill="${Q.goma}"/>
    <rect x="112" y="146" width="8" height="22" rx="3" fill="${Q.goma}"/><rect x="180" y="146" width="8" height="22" rx="3" fill="${Q.goma}"/>
    <rect x="118" y="40" width="64" height="136" rx="16" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <path d="M124 76 L176 76 L170 92 L130 92 Z" fill="#5d7a90"/>
    <path d="M130 146 L170 146 L176 158 L124 158 Z" fill="#5d7a90"/>
    <rect x="128" y="96" width="44" height="46" rx="5" fill="#c3ccd4"/>
    <circle cx="138" cy="106" r="6" fill="none" stroke="${Q.linea}" stroke-width="2"/>
    <text x="138" y="124" font-size="7" text-anchor="middle" fill="${Q.linea}">conductor</text>
    ${i}${e}`)}var Zr=(i,e,t,n)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${Q.azul}" stroke-width="7" stroke-linecap="round" marker-end="url(#fl)"/>`,rh={adelante_atras:()=>$a({titulo:"De adelante hacia atr\xE1s",dano:'<path d="M118 56 Q150 72 182 56 L182 40 L118 40 Z" fill="#c62828" opacity=".85"/>',flechas:Zr(150,28,150,58)}),atras_adelante:()=>$a({titulo:"De atr\xE1s hacia adelante",dano:'<path d="M118 160 Q150 146 182 160 L182 176 L118 176 Z" fill="#c62828" opacity=".85"/>',flechas:Zr(150,200,150,162)}),izq_der:()=>$a({titulo:"De izquierda a derecha",dano:'<path d="M118 92 Q138 112 118 140 Z" fill="#c62828" opacity=".85"/>',flechas:Zr(46,116,124,116)}),der_izq:()=>$a({titulo:"De derecha a izquierda",dano:'<path d="M182 92 Q162 112 182 140 Z" fill="#c62828" opacity=".85"/>',flechas:Zr(254,116,176,116)}),oblicuo:()=>$a({titulo:"Oblicuo: adelante\u2192atr\xE1s + izquierda\u2192derecha",dano:'<path d="M118 76 L118 52 Q120 42 132 40 L156 40 Q136 58 118 76 Z" fill="#c62828" opacity=".85"/>',flechas:Zr(84,26,128,58)}),arriba_abajo:()=>Re(`
    ${_e(150,18,"De arriba hacia abajo (vista lateral)",{s:12})}
    <path d="M30 150 L30 112 L80 104 L112 70 L208 70 L246 104 L272 112 L272 150 Z" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <path d="M128 70 Q160 92 192 70 Z" fill="#c62828" opacity=".85"/>
    <circle cx="82" cy="152" r="18" fill="${Q.goma}"/><circle cx="222" cy="152" r="18" fill="${Q.goma}"/>
    ${Zr(160,28,160,78)}
    ${_e(150,192,"T\xEDpico de vuelcos o de objetos que caen sobre el techo",{s:10.5,c:Q.suave,w:500})}`)};var Vt={frontal:{nombre:"Parte frontal",acta:"PARTE FRONTAL",tipoSector:"lado"},posterior:{nombre:"Parte posterior",acta:"PARTE POSTERIOR",tipoSector:"lado"},lateral_izq:{nombre:"Lateral izquierdo",acta:"LATERAL IZQUIERDO",tipoSector:"tramo"},lateral_der:{nombre:"Lateral derecho",acta:"LATERAL DERECHO",tipoSector:"tramo"},superior:{nombre:"Superior (techo)",acta:"PARTE SUPERIOR (TECHO)",tipoSector:"tramo"}},qa={lado:{izquierdo:"Exc\xE9ntrico izquierdo",central:"Conc\xE9ntrico",derecho:"Exc\xE9ntrico derecho"},tramo:{inicial:"Sector inicial",medio:"Sector medio",terminal:"Sector terminal"}};function wf(i,e,t){var s;let n=(s=Vt[i])==null?void 0:s.tipoSector;if(!n||!e)return null;if(n==="lado"){let o=t.max.x-t.min.x,l=(t.max.x+t.min.x)/2,c=e.x-l;return Math.abs(c)<=o/6?"central":c>0?"izquierdo":"derecho"}let r=t.max.z-t.min.z,a=(t.max.z-e.z)/r;return a<1/3?"inicial":a<2/3?"medio":"terminal"}function sh(i){return{frontal:["adelante_atras"],posterior:["atras_adelante"],lateral_izq:["izq_der"],lateral_der:["der_izq"],superior:["arriba_abajo"]}[i]||[]}function Qr(i,e){var r;let t=i.filter(a=>a.origen==="principal"),n={};for(let a of t){let s=a.zona||((r=e[a.pieza])==null?void 0:r.zona);s&&(n[s]??(n[s]={sentidos:new Set,sectores:new Set}),a.sentidos.forEach(o=>n[s].sentidos.add(o)),a.sector&&n[s].sectores.add(a.sector))}return Object.entries(n).map(([a,s])=>{let o=Vt[a].tipoSector,l=null,c=[...s.sectores];if(o==="lado"){let u=c.filter(h=>h!=="central");s.sectores.has("central")||u.length===2?(l="CONC\xC9NTRICO",c=[]):u.length===1&&(l="EXC\xC9NTRICO")}else c=["inicial","medio","terminal"].filter(u=>s.sectores.has(u));return{zona:a,sentidosClave:[...s.sentidos],sentidos:[...s.sentidos].map(u=>Yr[u]),centricidad:l,sectores:c}})}function Rf(i){let e=new Set(i.map(l=>l.zona)),t=i.find(l=>l.zona==="frontal"),n=i.find(l=>l.zona==="posterior"),r=(t==null?void 0:t.centricidad)==="EXC\xC9NTRICO"?t.sectores[0]:null,a=(n==null?void 0:n.centricidad)==="EXC\xC9NTRICO"?n.sectores[0]:null,s=i.find(l=>l.zona==="lateral_izq"),o=i.find(l=>l.zona==="lateral_der");return{zonas:e,fr:t,po:n,li:s,ld:o,ladoFr:r,ladoPo:a}}function nl(i,e){var o;let t=Qr(i,e);if(!t.length)return[];let n=Rf(t),r=[];if(n.fr&&n.li&&(n.ladoFr==="izquierdo"||n.li.sectores.includes("inicial"))?r.push("Impacto angular sobre el \xE1ngulo delantero izquierdo."):n.fr&&n.ld&&(n.ladoFr==="derecho"||n.ld.sectores.includes("inicial"))?r.push("Impacto angular sobre el \xE1ngulo delantero derecho."):n.po&&n.li?r.push("Impacto angular sobre el \xE1ngulo trasero izquierdo."):n.po&&n.ld?r.push("Impacto angular sobre el \xE1ngulo trasero derecho."):n.fr?r.push(`Da\xF1o principal frontal ${((o=n.fr.centricidad)==null?void 0:o.toLowerCase())||""}${n.ladoFr?" "+n.ladoFr:""}: compatible con unidad EMBISTENTE.`.replace(/\s+/g," ")):n.po?r.push("Da\xF1o principal posterior: compatible con unidad EMBESTIDA desde atr\xE1s (colisi\xF3n por alcance)."):(n.li||n.ld)&&r.push(`Da\xF1o principal en el lateral ${n.li?"izquierdo":"derecho"}: compatible con unidad EMBESTIDA lateralmente.`),"manubrio"in e){let l=["excoriacion","surcos","doblado"],c={lateral_izq:0,lateral_der:0};i.forEach(u=>{u.zona in c&&u.tipos.some(h=>l.includes(h))&&c[u.zona]++}),c.lateral_izq&&!c.lateral_der&&r.push('Raspones/doblados solo del lado izquierdo: compatible con CA\xCDDA sobre el lateral izquierdo. Verificar "Arrastre met\xE1lico" en la calzada.'),c.lateral_der&&!c.lateral_izq&&r.push('Raspones/doblados solo del lado derecho: compatible con CA\xCDDA sobre el lateral derecho. Verificar "Arrastre met\xE1lico" en la calzada.')}return i.filter(l=>l.origen==="principal").every(l=>l.tipos.every(c=>["excoriacion","surcos","transferencia_pintura","transferencia_material"].includes(c)))&&(n.li||n.ld)&&r.push("Solo hay da\xF1os superficiales en el lateral: evaluar un RASPADO."),i.some(l=>{var c;return(l.zona||((c=e[l.pieza])==null?void 0:c.zona))==="superior"&&["principal","secundario"].includes(l.origen)})&&r.push("Da\xF1os en el techo por contacto directo: evaluar VUELCO (tonel o vuelta de campana); verificar parantes y ambos laterales."),r}function Kr(i,e){let t=i.filter(n=>n.origen==="principal"&&e.includes(n.zona)&&n.altura!==""&&n.altura!=null).map(n=>Number(n.altura)).filter(n=>Number.isFinite(n));return t.length?{min:Math.min(...t),max:Math.max(...t)}:null}var Tf=10;function ah(i,e){return!i||!e?null:{compatibles:i.min-Tf<=e.max&&e.min-Tf<=i.max,a:i,b:e}}var Jr=i=>i.min===i.max?`${i.min} cm`:`${i.min}\u2013${i.max} cm`;function ea(i){let t=i.map(a=>({area:a.area,danos:a.danos,c:Rf(Qr(a.danos,a.catalogo))})).filter(a=>a.c.zonas.size),n=[],r=[];if(i.length===1&&t.length===1){let{c:a,area:s}=t[0];a.fr&&n.push(`Veh\xEDculo ${s}: da\xF1o frontal sin otro veh\xEDculo registrado \u2014 evaluar CHOQUE contra obst\xE1culo fijo o ATROPELLO.`);let o="manubrio"in i[0].catalogo;(a.li||a.ld)&&!a.fr&&!a.po&&n.push(o?`Veh\xEDculo ${s}: evaluar CA\xCDDA (veh\xEDculo de dos ruedas).`:`Veh\xEDculo ${s}: evaluar RASPADO contra obst\xE1culo fijo.`)}for(let a=0;a<t.length;a++)for(let s=a+1;s<t.length;s++){let o=t[a],l=t[s],c=!1;for(let[h,d]of[[o,l],[l,o]]){let p=d.c.li?"izquierdo":d.c.ld?"derecho":null,m=d.c.li?"lateral_izq":"lateral_der";if(h.c.fr&&!d.c.fr&&!d.c.po&&p){let g=h.c.fr.centricidad==="EXC\xC9NTRICO"||(d.c.li||d.c.ld).sectores.some(y=>y!=="medio");n.push(`EMBESTIDA (colisi\xF3n lateral${g?" angular":""}): el veh\xEDculo ${h.area} embiste con su parte frontal el lateral ${p} del veh\xEDculo ${d.area}.`);let f=ah(Kr(h.danos,["frontal"]),Kr(d.danos,[m]));f&&r.push(`${h.area} frente (${Jr(f.a)}) vs ${d.area} lateral ${p} (${Jr(f.b)}): ${f.compatibles?"alturas COMPATIBLES":"alturas NO compatibles \u2014 revisar"}.`),c=!0}if(h.c.fr&&d.c.po&&!d.c.fr){let g=d.c.po.centricidad==="CONC\xC9NTRICO"?"central":"exc\xE9ntrico";n.push(`ALCANCE ${g}: el veh\xEDculo ${h.area} alcanza con su parte frontal la parte posterior del veh\xEDculo ${d.area}.`);let f=ah(Kr(h.danos,["frontal"]),Kr(d.danos,["posterior"]));f&&r.push(`${h.area} frente (${Jr(f.a)}) vs ${d.area} cola (${Jr(f.b)}): ${f.compatibles?"alturas COMPATIBLES":"alturas NO compatibles \u2014 revisar"}.`),c=!0}}if(o.c.fr&&l.c.fr){let h=o.c.fr.centricidad==="EXC\xC9NTRICO",d=l.c.fr.centricidad==="EXC\xC9NTRICO",p=o.c.li||o.c.ld||l.c.li||l.c.ld,m="central";p?m="angular":(h||d)&&(m=`exc\xE9ntrico${h&&o.c.ladoFr?` sobre el lado ${o.c.ladoFr} del veh\xEDculo ${o.area}`:""}`),n.push(`TOPETAZO (colisi\xF3n frontal) ${m} entre los veh\xEDculos ${o.area} y ${l.area}.`);let g=ah(Kr(o.danos,["frontal"]),Kr(l.danos,["frontal"]));g&&r.push(`${o.area} frente (${Jr(g.a)}) vs ${l.area} frente (${Jr(g.b)}): ${g.compatibles?"alturas COMPATIBLES":"alturas NO compatibles \u2014 revisar"}.`),c=!0}let u=h=>!h.c.fr&&!h.c.po&&(h.c.li||h.c.ld);if(!c&&u(o)&&u(l)){let h=[o,l].map(g=>(g.c.li||g.c.ld).sentidosClave),d=h.some(g=>g.includes("atras_adelante")),p=h.every(g=>g.includes("adelante_atras")),m="\u2014 positivo si circulaban en sentidos opuestos, negativo si en el mismo sentido";p?m="POSITIVO (compatible con circulaci\xF3n en sentidos opuestos)":d&&(m="NEGATIVO (compatible con circulaci\xF3n en el mismo sentido, sobrepaso)"),n.push(`RASPADO entre los veh\xEDculos ${o.area} y ${l.area} ${m}.`)}}return{tipos:[...new Set(n)],alturas:[...new Set(r)]}}var Xa={publica:{nombre:"V\xEDa p\xFAblica",acta:"V\xEDa p\xFAblica"},privada:{nombre:"\xC1mbito privado",acta:"\xC1mbito privado (no es v\xEDa p\xFAblica)",ayuda:"Playa de estacionamiento, predio, garaje, barrio cerrado\u2026"}},Ya={calle:{nombre:"Calle",icono:"\u{1F3D8}\uFE0F"},avenida:{nombre:"Avenida",icono:"\u{1F3D9}\uFE0F"},autopista:{nombre:"Autopista",icono:"\u{1F6E3}\uFE0F"},ruta:{nombre:"Ruta",icono:"\u{1F6E4}\uFE0F"},otros:{nombre:"Otros",icono:"\u{1F4CD}",ayuda:"Camino rural, colectora, acceso, autov\xEDa\u2026"}},Za={nacional:"Nacional",provincial:"Provincial",municipal:"Municipal"},Ka={despejado:"\u2600\uFE0F Despejado",nublado:"\u2601\uFE0F Nublado",llovizna:"\u{1F326}\uFE0F Llovizna",lluvioso:"\u{1F327}\uFE0F Lluvioso",tormenta:"\u26C8\uFE0F Tormenta",niebla:"\u{1F32B}\uFE0F Niebla",neblina:"\u{1F301} Neblina",viento:"\u{1F4A8} Viento fuerte",granizo:"\u{1F9CA} Granizo",humo:"\u{1F525} Humo"},Ja={natural:"\u2600\uFE0F Natural",artificial:"\u{1F4A1} Artificial"},Qa={buena:"Buena",regular:"Regular",mala:"Mala",nula:"Nula"},es={completa:{nombre:"Completa",ayuda:"El lugar est\xE1 resguardado y sin alteraciones."},incompleta:{nombre:"Incompleta",ayuda:"Se movieron veh\xEDculos, pas\xF3 tr\xE1nsito, hubo rescate\u2026 (explicalo en observaciones)."},nula:{nombre:"Nula",ayuda:"Sin ning\xFAn resguardo al arribo."}},ts={bueno:{nombre:"Bueno",ayuda:"Superficie pareja, sin defectos que afecten el tr\xE1nsito."},regular:{nombre:"Regular",ayuda:"Desgaste, fisuras o baches aislados."},malo:{nombre:"Malo",ayuda:"Baches frecuentes, deformaciones o material suelto que dificultan el tr\xE1nsito."}},ns={asfalto:{nombre:"Asfalto",acta:"asfalto (concreto asf\xE1ltico)",desc:"Carpeta negra, lisa, de material bituminoso."},hormigon:{nombre:"Hormig\xF3n",acta:"hormig\xF3n",desc:"Losas grises con juntas de dilataci\xF3n."},adoquin:{nombre:"Adoquinado",acta:"adoquinado",desc:"Bloques rectangulares regulares (granito o intertrabados)."},empedrado:{nombre:"Empedrado",acta:"empedrado (piedra)",desc:"Piedras irregulares o redondeadas, superficie despareja."},ripio:{nombre:"Ripio",acta:"ripio",desc:"Piedra partida o canto rodado suelto sobre la base."},mejorado:{nombre:"Mejorado / tosca",acta:"mejorado (tosca / broza)",desc:"Tierra compactada con tosca, conchilla o broza."},tierra:{nombre:"Tierra",acta:"tierra",desc:"Camino natural sin tratamiento; huellas y desniveles."},otro:{nombre:"Otro",acta:"",desc:"Describilo (p. ej. carpeta asf\xE1ltica sobre empedrado)."}},is={seca:{nombre:"Seca",acta:"calzada seca",desc:"Sin humedad visible."},humeda:{nombre:"H\xFAmeda",acta:"calzada h\xFAmeda",desc:"Oscurecida por humedad, sin pel\xEDcula de agua."},mojada:{nombre:"Mojada",acta:"calzada mojada",desc:"Pel\xEDcula de agua que refleja; menor adherencia."},agua:{nombre:"Acumulaci\xF3n de agua",acta:"con acumulaciones de agua (posible hidroplaneo)",desc:"Charcos o agua estancada: riesgo de hidroplaneo (aquaplaning)."}},rs={barro:{nombre:"Barro",acta:"barro"},aceite:{nombre:"Aceite / combustible",acta:"manchas de aceite o combustible",desc:"Ajenas al hecho. Si salieron de los veh\xEDculos, marcalo en Evidencias (derrame de fluidos)."},arena:{nombre:"Arena / grava suelta",acta:"arena o grava suelta"},hielo:{nombre:"Hielo / escarcha",acta:"hielo o escarcha"},hojas:{nombre:"Hojas / pasto",acta:"hojas o vegetaci\xF3n"}},as={baches:"Baches",ahuellamiento:"Ahuellamiento / deformaciones",obras:"Obras en la calzada",reducida:"Calzada reducida",transitoria:"Se\xF1alizaci\xF3n transitoria",obstaculo:"Obst\xE1culos en la calzada",banquina:"Banquina con desnivel o en mal estado",sin_demarcacion:"Sin demarcaci\xF3n horizontal",tapa:"Tapa / rejilla desnivelada",curva:"Curva",pendiente:"Pendiente / lomada",vision:"Visi\xF3n obstruida (\xE1rboles, veh\xEDculos\u2026)"},ss={loma:{nombre:"Loma de burro",acta:"loma de burro"},bandas:{nombre:"Bandas reductoras",acta:"bandas reductoras transversales"},tachas:{nombre:"Tachas / tachones",acta:"tachas o tachones"},baden:{nombre:"Bad\xE9n",acta:"bad\xE9n"},senda:{nombre:"Senda peatonal elevada",acta:"senda peatonal elevada"}},os={funciona:"Funcionando",intermitente:"Intermitente",apagado:"Apagado / sin funcionar"},ls={pare:"PARE",ceda:"Ceda el paso",velocidad:"Velocidad m\xE1xima",no_girar:"Prohibido girar",contramano:"Contramano / sentido de circulaci\xF3n",no_adelantar:"Prohibido adelantarse",senda:"Senda peatonal",demarcacion:"Demarcaci\xF3n horizontal (l\xEDneas)",escuela:"Zona escolar",ferrocarril:"Paso a nivel"};function oh(){return{ambito:"",localidad:"",via:"",viaNombre:"",jurisdiccion:"",altura:"",interseccion:"",geo:"",clima:[],iluminacion:"",iluminacionCond:"",preservacion:"",preservacionObs:"",estadoCalzada:"",tipoCalzada:"",tipoCalzadaOtro:"",condicion:"",sustancias:[],particularidades:[],reductor:"",reductorTipos:[],reductorOtro:"",semaforos:"",semaforosEstado:"",senalizacion:"",senales:[],velocidadMax:"",obs:""}}function Lf(i){let e={...oh(),...i&&typeof i=="object"?i:{}},t={ambito:Xa,via:Ya,jurisdiccion:Za,iluminacion:Ja,iluminacionCond:Qa,preservacion:es,estadoCalzada:ts,tipoCalzada:ns,condicion:is,semaforosEstado:os};for(let[r,a]of Object.entries(t))Object.prototype.hasOwnProperty.call(a,e[r])||(e[r]="");for(let r of["reductor","semaforos","senalizacion"])e[r]!=="si"&&e[r]!=="no"&&(e[r]="");let n={clima:Ka,sustancias:rs,particularidades:as,reductorTipos:ss,senales:ls};for(let[r,a]of Object.entries(n))e[r]=Array.isArray(e[r])?e[r].filter(s=>Object.prototype.hasOwnProperty.call(a,s)):[];for(let r of Object.keys(e))typeof e[r]!="string"&&!Array.isArray(e[r])&&(e[r]="");return e}function oi(i){return i?!Object.values(i).some(e=>Array.isArray(e)?e.length:!!e):!0}var En=160,Un=100,ct=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${En} ${Un}" role="img" preserveAspectRatio="xMidYMid slice">${i}</svg>`,Dn=(i,e="")=>`<rect width="${En}" height="${Un}" fill="${i}" ${e}/>`;function rl(i){let e=i;return()=>(e=(e*9301+49297)%233280)/233280}function ta(i,e,t,n,r=[0,0,En,Un]){let a=rl(n),s="";for(let o=0;o<i;o++){let l=r[0]+a()*r[2],c=r[1]+a()*r[3],u=t*(.4+a()*.9);s+=`<ellipse cx="${l.toFixed(1)}" cy="${c.toFixed(1)}" rx="${u.toFixed(1)}" ry="${(u*(.6+a()*.4)).toFixed(1)}" fill="${e[o%e.length]}"/>`}return s}var jt=(i,e,t,n="")=>`<path d="${i}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" ${n}/>`,dn=(i="#4a4f55",e=!0)=>Dn(i)+ta(140,["#5d636a","#3c4046","#6c7279"],1.3,7)+(e?`<line x1="0" y1="50" x2="${En}" y2="50" stroke="#e9edf0" stroke-width="3" stroke-dasharray="18 12" opacity=".85"/>`:""),Ev=(i,e)=>`<circle cx="${i}" cy="${e}" r="7" fill="#f7c948"/>${[0,45,90,135,180,225,270,315].map(t=>{let n=Math.cos(t*Math.PI/180),r=Math.sin(t*Math.PI/180);return`<line x1="${(i+n*10).toFixed(1)}" y1="${(e+r*10).toFixed(1)}" x2="${(i+n*13).toFixed(1)}" y2="${(e+r*13).toFixed(1)}" stroke="#f7c948" stroke-width="2" stroke-linecap="round"/>`}).join("")}`,il=(i,e,t=1)=>`<path d="M${i} ${e-7*t} C ${i+5*t} ${e-1*t}, ${i+5*t} ${e+4*t}, ${i} ${e+4*t} C ${i-5*t} ${e+4*t}, ${i-5*t} ${e-1*t}, ${i} ${e-7*t} Z" fill="#7fb6ea" stroke="#fff" stroke-width="1"/>`,Pf={asfalto:()=>ct(dn()),hormigon:()=>{let i="";for(let e=40;e<En;e+=40)i+=`<line x1="${e}" y1="0" x2="${e}" y2="${Un}" stroke="#8f8b83" stroke-width="2"/>`;return ct(Dn("#cfcbc3")+ta(70,["#bdb9b1","#dcd8d0"],1.2,3)+i+`<line x1="0" y1="50" x2="${En}" y2="50" stroke="#8f8b83" stroke-width="2"/>`+jt("M92 8 L98 20 L95 31 L101 44","#9d9990",1))},adoquin:()=>{let i="",e=rl(5);for(let t=0,n=0;n<Un;t++,n+=14)for(let r=t%2?-15:0;r<En;r+=30){let a=["#8e8a85","#9b9792","#83807b","#a29e98"][Math.floor(e()*4)];i+=`<rect x="${r+1}" y="${n+1}" width="28" height="12" rx="2" fill="${a}"/>`}return ct(Dn("#55524e")+i)},empedrado:()=>{let i=rl(11),e="";for(let t=4;t<Un+6;t+=11)for(let n=t/11%2?2:8;n<En+6;n+=13+i()*4){let r=5+i()*3,a=4+i()*2,s=["#8c8880","#7a766f","#9a958c","#6d6a64","#a5a097"][Math.floor(i()*5)];e+=`<ellipse cx="${(n+i()*3).toFixed(1)}" cy="${(t+i()*3).toFixed(1)}" rx="${r.toFixed(1)}" ry="${a.toFixed(1)}" fill="${s}" transform="rotate(${Math.round(i()*60-30)} ${n.toFixed(1)} ${t.toFixed(1)})"/>`}return ct(Dn("#4f4a43")+e)},ripio:()=>ct(Dn("#b8a585")+ta(260,["#8f8f8c","#6f6a62","#d8d2c4","#a39176","#5f5b55"],2.2,13)),mejorado:()=>ct(Dn("#cfb27a")+ta(90,["#e6dcc6","#b39761","#f1ece0"],1.6,17)+jt("M0 30 C 50 26, 110 34, 160 30","#b8995e",7,'opacity=".6"')+jt("M0 72 C 50 68, 110 76, 160 72","#b8995e",7,'opacity=".6"')),tierra:()=>ct(Dn("#8a6a45")+ta(50,["#6f5235","#a1825a"],2,19)+jt("M0 28 C 40 22, 80 36, 160 26","#5e4329",8,'opacity=".75"')+jt("M0 74 C 40 68, 90 82, 160 72","#5e4329",8,'opacity=".75"')+jt("M60 45 L68 52 L64 60","#5e4329",1.2)+jt("M120 40 L126 50","#5e4329",1.2)),otro:()=>ct(Dn("#e3e8ed")+'<text x="80" y="62" font-size="38" text-anchor="middle" fill="#9aa8b5" font-family="system-ui,sans-serif" font-weight="700">?</text>')},If={seca:()=>ct(dn()+Ev(140,18)),humeda:()=>ct(dn("#3d4147")+'<ellipse cx="45" cy="25" rx="40" ry="16" fill="#2a2d31" opacity=".55"/><ellipse cx="115" cy="78" rx="48" ry="17" fill="#2a2d31" opacity=".5"/><ellipse cx="130" cy="22" rx="22" ry="9" fill="#2a2d31" opacity=".45"/>'+il(148,82,.8)),mojada:()=>ct(dn("#33373c")+`<rect width="${En}" height="${Un}" fill="#7fa8cc" opacity=".12"/>`+jt("M10 20 L60 14","#dfe9f2",2,'opacity=".55"')+jt("M80 82 L150 74","#dfe9f2",2,'opacity=".5"')+jt("M30 70 L58 67","#dfe9f2",1.5,'opacity=".45"')+jt("M100 30 L140 26","#dfe9f2",1.5,'opacity=".45"')+il(20,88,.8)+il(140,14,.8)+il(150,34,.6)),agua:()=>ct(dn("#3a3e44")+'<ellipse cx="62" cy="68" rx="48" ry="18" fill="#4f86c0" opacity=".9"/><ellipse cx="58" cy="66" rx="30" ry="9" fill="none" stroke="#a9cdf0" stroke-width="1.5" opacity=".8"/><ellipse cx="128" cy="26" rx="26" ry="10" fill="#4f86c0" opacity=".85"/><ellipse cx="126" cy="25" rx="14" ry="5" fill="none" stroke="#a9cdf0" stroke-width="1.2" opacity=".8"/><rect x="8" y="6" width="62" height="16" rx="4" fill="#fff" opacity=".92"/><text x="39" y="18" font-size="9.5" text-anchor="middle" fill="#b71c1c" font-family="system-ui,sans-serif" font-weight="700">\u26A0 hidroplaneo</text>')},Nf={barro:()=>ct(dn("#4a4f55",!1)+'<path d="M0 40 C 30 30, 60 52, 100 40 S 150 46, 160 38 L160 66 C 120 74, 80 58, 40 70 S 10 64, 0 68 Z" fill="#6b4f2e" opacity=".9"/>'+jt("M0 48 L160 46","#4e3820",4,'stroke-dasharray="6 4" opacity=".8"')+jt("M0 60 L160 58","#4e3820",4,'stroke-dasharray="6 4" opacity=".8"')),aceite:()=>ct(dn("#4a4f55",!1)+'<defs><radialGradient id="irisLugar"><stop offset="0" stop-color="#15181b"/><stop offset=".55" stop-color="#1d2226"/><stop offset=".72" stop-color="#5b3f86"/><stop offset=".84" stop-color="#2f7d6d"/><stop offset=".95" stop-color="#9c8a2e"/><stop offset="1" stop-color="#1d2226" stop-opacity="0"/></radialGradient></defs><ellipse cx="72" cy="52" rx="52" ry="28" fill="url(#irisLugar)" opacity=".95"/><ellipse cx="130" cy="30" rx="14" ry="8" fill="#15181b" opacity=".85"/>'),arena:()=>ct(dn("#4a4f55",!1)+ta(220,["#d9c79f","#c4ae80","#efe3c4","#9b9b98"],1.4,23,[10,20,140,60])),hielo:()=>ct(dn("#4a4f55",!1)+`<rect width="${En}" height="${Un}" fill="#dbeefe" opacity=".55"/>`+[[30,28],[78,62],[124,30],[140,76],[50,80]].map(([i,e])=>jt(`M${i-8} ${e} L${i+8} ${e} M${i} ${e-8} L${i} ${e+8} M${i-6} ${e-6} L${i+6} ${e+6} M${i-6} ${e+6} L${i+6} ${e-6}`,"#ffffff",1.6)).join("")),hojas:()=>{let i=rl(29),e="";for(let t=0;t<26;t++){let n=i()*En,r=i()*Un;e+=`<ellipse cx="${n.toFixed(1)}" cy="${r.toFixed(1)}" rx="6" ry="3" fill="${["#8a6d1f","#5f7d2a","#a35a1f","#6f8f32"][t%4]}" transform="rotate(${Math.round(i()*180)} ${n.toFixed(1)} ${r.toFixed(1)})"/>`}return ct(dn("#4a4f55",!1)+e)}},Cf=i=>ct(Dn("#eaf1f7")+`<path d="${i} L160 100 L0 100 Z" fill="#4a4f55"/><text x="6" y="14" font-size="9" fill="#6b7b8a" font-family="system-ui,sans-serif">perfil</text>`),Of={loma:()=>Cf("M0 72 L55 72 C 68 72, 70 52, 80 52 C 90 52, 92 72, 105 72 L160 72"),baden:()=>Cf("M0 60 L45 60 C 60 60, 65 82, 80 82 C 95 82, 100 60, 115 60 L160 60"),senda:()=>ct(Dn("#eaf1f7")+'<path d="M0 74 L45 74 L58 56 L102 56 L115 74 L160 74 L160 100 L0 100 Z" fill="#4a4f55"/>'+[62,72,82,92].map(i=>`<rect x="${i}" y="52" width="6" height="4" fill="#fff"/>`).join("")+'<text x="6" y="14" font-size="9" fill="#6b7b8a" font-family="system-ui,sans-serif">perfil</text>'),bandas:()=>ct(dn("#4a4f55",!1)+[44,56,68,80,92,104].map(i=>`<rect x="${i}" y="0" width="6" height="${Un}" fill="#f2c94c"/>`).join("")),tachas:()=>ct(dn("#4a4f55",!1)+[12,30,48,66,84].map(i=>`<circle cx="80" cy="${i+4}" r="5" fill="#f2c94c" stroke="#222" stroke-width="1"/>`).join(""))};var Fn=i=>i.length<=1?i.join(""):`${i.slice(0,-1).join(", ")} y ${i[i.length-1]}`;function Av(i,e){var n;let t=(n=Vt[i])==null?void 0:n.tipoSector;return!t||!e?"":t==="lado"?{izquierdo:"sector izquierdo",central:"sector central",derecho:"sector derecho"}[e]:{inicial:"sector inicial",medio:"sector medio",terminal:"sector terminal"}[e]}function lh(i,e){var n;let t=(n=Vt[i])==null?void 0:n.tipoSector;return t&&e?qa[t][e]:""}function ch(i,e){var s,o,l;let t=((s=e[i.pieza])==null?void 0:s.nombre)||i.pieza,n=Av(i.zona,i.sector);/izquierd|derech/i.test(t)&&/izquierdo|derecho/.test(n)&&(n="");let r=Fn(i.tipos.map(c=>{var u;return((u=Xr[c])==null?void 0:u.texto)||c})),a=`${t}${n?`, ${n}`:""}: presenta ${r}`;return i.magnitud&&(a+=`, de magnitud ${i.magnitud}`),(o=i.sentidos)!=null&&o.length&&(a+=`; sentido de la deformaci\xF3n ${Fn(i.sentidos.map(c=>Yr[c]))}`),i.altura&&(a+=`; a una altura aproximada de ${i.altura} cm desde el nivel del suelo`),a+=".",(l=i.obs)!=null&&l.trim()&&(a+=` ${i.obs.trim().replace(/\.?$/,".")}`),a}var Df=i=>i.replace(/^[^\p{L}\d]+/u,""),zn=i=>i.trim().replace(/\.?$/,".");function Tv(i){var a,s,o,l,c,u,h,d,p,m,g,f,y;if(oi(i))return[];let e=["LUGAR DEL HECHO:"];if((a=i.localidad)!=null&&a.trim()&&e.push(`Lugar: ${zn(i.localidad)}`),i.via||(s=i.viaNombre)!=null&&s.trim()){let v=i.via?Ya[i.via].nombre.toUpperCase():"";(o=i.viaNombre)!=null&&o.trim()&&(v+=`${v?": ":""}${i.viaNombre.trim()}`),i.jurisdiccion&&(i.via==="ruta"||i.via==="autopista")&&(v+=` (${Za[i.jurisdiccion].toLowerCase()})`),e.push(`Calle \u2013 Avenida \u2013 Autopista \u2013 Ruta \u2013 Otros: ${zn(v)}`)}if((l=i.altura)!=null&&l.trim()&&e.push(`Altura: ${zn(i.altura)}`),(c=i.geo)!=null&&c.trim()&&e.push(`Geolocalizaci\xF3n: ${zn(i.geo)}`),(u=i.interseccion)!=null&&u.trim()&&e.push(`Intersecci\xF3n: ${zn(i.interseccion)}`),(h=i.clima)!=null&&h.length&&e.push(`Clima: ${Fn(i.clima.map(v=>Df(Ka[v]).toLowerCase()))}.`),(i.iluminacion||i.iluminacionCond)&&e.push(`Iluminaci\xF3n: ${[i.iluminacion&&Df(Ja[i.iluminacion]).toUpperCase(),i.iluminacionCond&&Qa[i.iluminacionCond].toUpperCase()].filter(Boolean).join(" \u2014 ")}.`),i.preservacion&&e.push(`Preservaci\xF3n: ${es[i.preservacion].nombre.toUpperCase()}.${(d=i.preservacionObs)!=null&&d.trim()?` Observaciones: ${zn(i.preservacionObs)}`:""}`),i.estadoCalzada||i.tipoCalzada){let v=i.tipoCalzada==="otro"?(p=i.tipoCalzadaOtro)==null?void 0:p.trim():(m=ns[i.tipoCalzada])==null?void 0:m.acta;e.push(`Estado de la calzada: ${[i.estadoCalzada&&ts[i.estadoCalzada].nombre.toUpperCase(),v&&`Tipo: ${v}`].filter(Boolean).join(" \u2014 ")}.`)}if(i.reductor){let v=[...(i.reductorTipos||[]).map(_=>{var x;return(x=ss[_])==null?void 0:x.acta}).filter(Boolean),(g=i.reductorOtro)==null?void 0:g.trim()].filter(Boolean);e.push(`Reductor de velocidad: ${i.reductor==="si"?"S\xCD":"NO"}${i.reductor==="si"&&v.length?`. Tipo: ${Fn(v)}`:""}.`)}let t=[];if(i.semaforos&&t.push(`Sem\xE1foros: ${i.semaforos==="si"?`S\xCD${i.semaforosEstado?` (${os[i.semaforosEstado].toLowerCase()})`:""}`:"NO"}`),i.senalizacion){let v=(i.senales||[]).map(_=>{var x;return _==="velocidad"&&((x=i.velocidadMax)!=null&&x.trim())?`velocidad m\xE1xima ${i.velocidadMax.trim()} km/h`:ls[_]});t.push(`Se\xF1alizaci\xF3n: ${i.senalizacion==="si"?`S\xCD${v.length?` (${Fn(v)})`:""}`:"NO"}`)}t.length&&e.push(`${t.join(" \xB7 ")}.`);let n=[];i.ambito&&n.push(zn(Xa[i.ambito].acta));let r=[i.condicion&&is[i.condicion].acta,...(i.sustancias||[]).map(v=>`con ${rs[v].acta}`)].filter(Boolean);return r.length&&n.push(zn(`Calzada: ${Fn(r).replace(/^calzada /,"")}`)),(f=i.particularidades)!=null&&f.length&&n.push(zn(`Particularidades: ${Fn(i.particularidades.map(v=>as[v].toLowerCase()))}`)),(y=i.obs)!=null&&y.trim()&&n.push(zn(i.obs)),n.length&&e.push(`Observaciones: ${n.join(" ")}`),e.push(""),e}function wv(i){var u,h,d;let e=wt[i.tipo],t=e.piezas,n=[],r=[e.tipoActa,i.datos.marca&&`MARCA ${i.datos.marca}`,i.datos.modelo&&`MODELO ${i.datos.modelo}`,i.datos.patente&&`PATENTE ${i.datos.patente}`,i.datos.color&&`COLOR ${i.datos.color}`].filter(Boolean);n.push(`\xC1REA ${i.area} \u2014 ${r.join(" \xB7 ")}`);let a=[];i.datos.vtv&&a.push(`VTV: ${i.datos.vtv.toUpperCase()}`),i.datos.rto&&a.push(`RTO: ${i.datos.rto.toUpperCase()}`),i.datos.vto&&a.push(`FECHA DE VTO: ${i.datos.vto}`),a.length&&n.push(a.join(" \xB7 ")),n.push("");let s=Qr(i.danos,t);if(n.push("UBICACI\xD3N Y SENTIDO DEL IMPACTO PRINCIPAL:"),!s.length)n.push('- Sin da\xF1os registrados como "impacto principal".');else for(let p of s){let m=[];p.sentidos.length&&m.push(Fn(p.sentidos)),p.centricidad&&m.push(p.centricidad.toLowerCase()),p.sectores.length&&m.push(`sector ${Fn(p.sectores)}`),n.push(`- ${Vt[p.zona].acta}: ${m.join(", ")}.`)}if(n.push(""),i.danos.length){n.push("DESCRIPCI\xD3N DE DA\xD1OS (tomando como referencia la posici\xF3n del conductor):");let p=1;for(let[m,g]of Object.entries(On)){let f=i.danos.filter(y=>y.origen===m);if(f.length){n.push(`${g.titulo}:`);for(let y of f)n.push(`${p++}. ${ch(y,t)}`)}}n.push("")}let o=Wr.filter(p=>{var m;return(m=i.verif)==null?void 0:m[p.id]}).map(p=>`${p.nombre}: ${i.verif[p.id]}`),l=[...$r,...qr].filter(p=>{var m;return(m=i.neumaticos)==null?void 0:m[p.id]}).map(p=>`${p.nombre.toLowerCase()}: ${i.neumaticos[p.id]}`);(o.length||l.length)&&(n.push("VERIFICACIONES:"),o.forEach(p=>n.push(`- ${p}.`)),l.length&&n.push(`- Estado de neum\xE1ticos: ${l.join("; ")}.`),n.push("")),(u=i.observaciones)!=null&&u.trim()&&(n.push(`OBSERVACIONES: ${i.observaciones.trim()}`),n.push(""));let c=tl.filter(p=>{var m;return(m=i.evidencias)==null?void 0:m[p.id]});return(c.length||(h=i.evidenciasObs)!=null&&h.trim())&&(n.push("FACTOR AMBIENTAL \u2014 EVIDENCIAS:"),c.length&&n.push(`${Fn(c.map(p=>p.nombre))}.`),(d=i.evidenciasObs)!=null&&d.trim()&&n.push(`Observaciones: ${i.evidenciasObs.trim()}`),n.push("")),n}function cs(i,{incluirSugerencias:e=!0}={}){var l,c;let t=[];t.push(`BORRADOR PARA ACTA A.R.A.${i.numeroActa?` N\xB0 ${i.numeroActa}`:""}`),t.push("(Ayuda memoria: verificar y transcribir seg\xFAn criterio pericial)"),t.push("");let n=Tv(i.lugar);n.length&&(t.push("Hoja: Datos generales \u2014 Del lugar del hecho"),t.push(...n)),t.push("Hoja: Individualizaci\xF3n de los veh\xEDculos intervinientes (una por \xE1rea) \u2014 Factor Vehicular y Factor Ambiental"),t.push("");for(let u of i.vehiculos)t.push(...wv(u));let r=i.vehiculos.map(u=>({area:u.area,danos:u.danos,catalogo:wt[u.tipo].piezas})),a=ea(r),s=((l=i.prefs)==null?void 0:l.tipoColision)||"determinar";s!=="no"&&(t.push("CONSIDERACIONES ACCIDENTOL\xD3GICAS:"),t.push("Tipo de colisi\xF3n: a determinar (art. 247 del C.P.P.)."),s==="compatible"&&a.tipos.length&&(t.push("De acuerdo a los da\xF1os relevados, compatible con:"),a.tipos.forEach(u=>t.push(`- ${u}`))),t.push(""));let o=t.join(`
`).trim();if((c=i.prefs)!=null&&c.mayusculas&&(o=o.toLocaleUpperCase("es-AR")),e){let u=[...i.vehiculos.flatMap(h=>nl(h.danos,wt[h.tipo].piezas).map(d=>`Veh\xEDculo ${h.area}: ${d}`)),...a.tipos,...a.alturas];return{texto:o,sugerencias:u}}return{texto:o,sugerencias:[]}}var Rv={principal:"#f39c12",otro:"#f7dc6f",vacio:"#e9edf1"},al={frontal:{izquierdo:[12,12,32,38],central:[44,12,32,38],derecho:[76,12,32,38]},posterior:{izquierdo:[12,170,32,38],central:[44,170,32,38],derecho:[76,170,32,38]},lateral_izq:{inicial:[12,52,18,38],medio:[12,91,18,38],terminal:[12,130,18,38]},lateral_der:{inicial:[90,52,18,38],medio:[90,91,18,38],terminal:[90,130,18,38]},superior:{inicial:[34,70,52,26],medio:[34,97,52,26],terminal:[34,124,52,26]}};function Cv(i){let e={},t=(n,r,a)=>{let s=`${n}.${r}`;e[s]!=="principal"&&(e[s]=a)};for(let n of i){if(!al[n.zona]||n.origen==="preexistente")continue;let r=n.origen==="principal"?"principal":"otro";(n.sector&&al[n.zona][n.sector]?[n.sector]:Object.keys(al[n.zona])).forEach(s=>t(n.zona,s,r))}return e}function Uf(i){let e=Cv(i),t="";for(let[n,r]of Object.entries(al))for(let[a,[s,o,l,c]]of Object.entries(r)){let u=e[`${n}.${a}`];t+=`<rect x="${s}" y="${o}" width="${l}" height="${c}" rx="3" fill="${Rv[u||"vacio"]}" stroke="#9aa7b3" stroke-width="1"><title>${Vt[n].nombre} \xB7 ${a}</title></rect>`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -14 120 252" class="diagrama" role="img" aria-label="Zonas da\xF1adas vistas desde arriba">
    <rect x="8" y="8" width="104" height="204" rx="22" fill="#fff" stroke="#4b5a68" stroke-width="2"/>
    ${t}
    <text x="60" y="-3" font-size="9" text-anchor="middle" fill="#4b5a68" font-weight="700">\u25B2 FRENTE</text>
    <text x="60" y="226" font-size="9" text-anchor="middle" fill="#4b5a68" font-weight="700">COLA</text>
    <text x="60" y="113" font-size="7" text-anchor="middle" fill="#4b5a68">TECHO</text>
    <text x="21" y="236" font-size="8" text-anchor="middle" fill="#4b5a68">IZQ</text>
    <text x="99" y="236" font-size="8" text-anchor="middle" fill="#4b5a68">DER</text>
  </svg>`}function uh(i,e){return Qr(i,e).map(t=>{var r;let n=[...t.sentidos,(r=t.centricidad)==null?void 0:r.toLowerCase(),t.sectores.length?`sector ${t.sectores.join(" y ")}`:null].filter(Boolean);return`${Vt[t.zona].nombre}: ${n.join(", ")}`})}function hh(i){var a,s,o;let e=[],t=l=>e.push({nivel:"falta",texto:l}),n=l=>e.push({nivel:"revisar",texto:l});i.numeroActa||t("Sin N\xB0 de Acta A.R.A. (\u{1F4C1} Hechos).");let r=i.lugar;if(oi(r))n("Lugar del hecho: sin datos (\u{1F4CD} Lugar): v\xEDa, clima, iluminaci\xF3n, preservaci\xF3n y calzada.");else{let l=[!r.via&&"tipo de v\xEDa",!((a=r.altura)!=null&&a.trim())&&!((s=r.interseccion)!=null&&s.trim())&&"altura o intersecci\xF3n",!((o=r.clima)!=null&&o.length)&&"clima",!r.iluminacion&&"iluminaci\xF3n",!r.preservacion&&"preservaci\xF3n",!r.estadoCalzada&&"estado de la calzada",!r.tipoCalzada&&"tipo de calzada",!r.condicion&&"calzada seca / h\xFAmeda / mojada",!r.reductor&&"reductor de velocidad",!r.semaforos&&"sem\xE1foros",!r.senalizacion&&"se\xF1alizaci\xF3n"].filter(Boolean);l.length&&n(`Lugar del hecho: sin dato de ${l.join(", ")}.`),r.condicion==="agua"&&n("Lugar del hecho: acumulaci\xF3n de agua \u2014 evaluar hidroplaneo (aquaplaning) y el estado de los neum\xE1ticos.")}for(let l of i.vehiculos){let c=wt[l.tipo],u=`\xC1rea ${l.area}`,h=l.danos.filter(g=>g.origen==="principal");if(!l.danos.length){t(`${u}: no tiene da\xF1os registrados.`);continue}h.length||t(`${u}: ning\xFAn da\xF1o marcado como "Impacto principal" (la grilla de ubicaci\xF3n y sentido queda vac\xEDa).`),!l.datos.patente&&c.categoria!=="bici"&&t(`${u}: sin patente.`),h.some(g=>g.altura===""||g.altura==null)&&n(`${u}: hay da\xF1os del impacto principal sin altura desde el piso (sirve para el cotejo).`),l.danos.some(g=>!g.magnitud&&g.origen!=="preexistente")&&n(`${u}: hay da\xF1os sin magnitud (leve / moderada / grave).`),h.some(g=>{var f;return!((f=g.sentidos)!=null&&f.length)})&&n(`${u}: hay da\xF1os del impacto principal sin sentido de la deformaci\xF3n.`),c.categoria!=="bici"&&(!l.datos.vtv||!l.datos.rto)&&n(`${u}: VTV / RTO sin dato.`);let p=Wr.filter(g=>g.cats.includes(c.categoria)).filter(g=>{var f;return!((f=l.verif)!=null&&f[g.id])});p.length&&n(`${u}: sin verificar: ${p.map(g=>g.nombre.toLowerCase()).join(", ")}.`),(c.dosRuedas?qr:$r).some(g=>{var f;return!((f=l.neumaticos)!=null&&f[g.id])})&&n(`${u}: estado de neum\xE1ticos incompleto.`),c.categoria==="pesado"&&n(`${u}: veh\xEDculo pesado \u2014 verificar TAC\xD3GRAFO e incautar disco diagrama o ticket (llave de apertura de tac\xF3grafo).`),l.danos.some(g=>g.tipos.includes("rotura_optica"))&&n(`${u}: \xF3pticas rotas \u2014 evaluar incautaci\xF3n de l\xE1mparas (embalar en caja con polietileno con burbujas).`),l.danos.some(g=>g.tipos.includes("transferencia_pintura"))&&n(`${u}: transferencia de pintura \u2014 consignar el color y evaluar levantar muestra.`),l.danos.some(g=>g.tipos.includes("cristal_laminado")&&g.origen==="principal")&&n(`${u}: parabrisas con impacto principal \u2014 \xBFatropello? Buscar filamentos pilosos y fibras textiles.`)}if(i.vehiculos.some(l=>Object.keys(l.evidencias||{}).length)||n("Factor Ambiental: no se marc\xF3 ninguna evidencia. Revisar huellas de frenado, arrastres, restos de vidrios y de autopartes."),i.vehiculos.length>1){let{tipos:l}=ea(i.vehiculos.map(c=>({area:c.area,danos:c.danos,catalogo:wt[c.tipo].piezas})));l.length||n("No se pudo sugerir el tipo de colisi\xF3n: falta el impacto principal de alg\xFAn veh\xEDculo.")}return e}function zf(i){return i.length?i.map(e=>`${e.nivel==="falta"?"[FALTA]":"[REVISAR]"} ${e.texto}`).join(`
`):"Sin pendientes."}var Ff="apv.hecho.v1";function Bf(i){i.prefs={mayusculas:!0,refAuto:!0,...i.prefs},i.prefs.tipoColision||(i.prefs.tipoColision=i.prefs.incluirTipo?"compatible":"determinar"),delete i.prefs.incluirTipo,i.id??(i.id=dh()),i.numeroActa??(i.numeroActa=""),i.lugar=Lf(i.lugar),i.evidencias&&i.vehiculos[0]&&!i.vehiculos[0].evidencias&&(i.vehiculos[0].evidencias=i.evidencias,i.vehiculos[0].evidenciasObs=i.evidenciasObs||""),delete i.evidencias,delete i.evidenciasObs;for(let e of i.vehiculos)e.evidencias??(e.evidencias={}),e.evidenciasObs??(e.evidenciasObs=""),wt[e.tipo]||(e.tipo="sedan"),e.datos??(e.datos={}),e.verif??(e.verif={}),e.neumaticos??(e.neumaticos={}),e.danos=Array.isArray(e.danos)?e.danos.filter(t=>t&&Array.isArray(t.tipos)&&Lv.has(t.origen)):[],e.danos.forEach(t=>{t.sentidos??(t.sentidos=[])});return i.activo>=0&&i.activo<i.vehiculos.length||(i.activo=0),i}var Lv=new Set(["principal","secundario","inducido","remocion","acarreo","preexistente"]),kf="apv.historial.v1",dh=()=>{var i;return((i=crypto.randomUUID)==null?void 0:i.call(crypto))||`${Date.now()}-${Math.random().toString(36).slice(2)}`};function ph(){return{version:1,id:dh(),numeroActa:"",creado:new Date().toISOString(),lugar:oh(),vehiculos:[fh("A")],activo:0,prefs:{mayusculas:!0,refAuto:!0,tipoColision:"determinar"}}}function fh(i,e="sedan"){return{id:dh(),area:i,tipo:e,datos:{},verif:{},neumaticos:{},danos:[],observaciones:"",evidencias:{},evidenciasObs:""}}function Hf(){try{let i=localStorage.getItem(Ff);if(i){let e=JSON.parse(i);if((e==null?void 0:e.version)===1&&Array.isArray(e.vehiculos)&&e.vehiculos.length)return Bf(e)}}catch{}return ph()}function Gf(i){try{return localStorage.setItem(Ff,JSON.stringify(i)),!0}catch{return!1}}function us(){try{return JSON.parse(localStorage.getItem(kf)||"[]")}catch{return[]}}function Vf(i){try{return localStorage.setItem(kf,JSON.stringify(i)),!0}catch{return!1}}function mh(i){let e=us().filter(t=>t.id!==i.id);return e.unshift({id:i.id,numeroActa:i.numeroActa,guardado:new Date().toISOString(),vehiculos:i.vehiculos.map(t=>`${t.area}${t.datos.patente?" "+t.datos.patente:""}`).join(", "),danos:i.vehiculos.reduce((t,n)=>t+n.danos.length,0),hecho:JSON.parse(JSON.stringify(i))}),Vf(e.slice(0,100))}function jf(i){return Vf(us().filter(e=>e.id!==i))}function gh(i){return(i==null?void 0:i.version)!==1||!Array.isArray(i.vehiculos)||!i.vehiculos.length?null:(i.activo=0,Bf(i))}var Pv="sgvial-fotos";var sl=null;function Iv(){return sl||(sl=new Promise((i,e)=>{let t=indexedDB.open(Pv,1);t.onupgradeneeded=()=>{let n=t.result;n.objectStoreNames.contains("fotos")||n.createObjectStore("fotos",{keyPath:"id"}).createIndex("hecho","hechoId"),n.objectStoreNames.contains("referencias")||n.createObjectStore("referencias",{keyPath:"tipo"})},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)}),sl)}async function tr(i,e,t){let n=await Iv();return new Promise((r,a)=>{let s=n.transaction(i,e),o=s.objectStore(i),l;Promise.resolve(t(o)).then(c=>{l=c}),s.oncomplete=()=>r(l),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error)})}var vh=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});async function Wf(i,e=1600,t=.75){var l;let n;try{n=await createImageBitmap(i,{imageOrientation:"from-image"})}catch{n=await new Promise((c,u)=>{let h=new Image;h.onload=()=>c(h),h.onerror=u,h.src=URL.createObjectURL(i)})}let r=n.width,a=n.height,s=Math.min(1,e/Math.max(r,a)),o=document.createElement("canvas");return o.width=Math.round(r*s),o.height=Math.round(a*s),o.getContext("2d").drawImage(n,0,0,o.width,o.height),(l=n.close)==null||l.call(n),new Promise(c=>o.toBlob(u=>c(u||i),"image/jpeg",t))}var Nv=()=>{var i;return((i=crypto.randomUUID)==null?void 0:i.call(crypto))||`${Date.now()}-${Math.random().toString(36).slice(2)}`};async function $f(i,{hechoId:e,area:t,pieza:n}){let r=await Wf(i),a=Nv();return await tr("fotos","readwrite",s=>s.put({id:a,hechoId:e,area:t,pieza:n,blob:r,fecha:new Date().toISOString()})),a}async function _h(i){return tr("fotos","readonly",e=>vh(e.get(i)))}async function nr(i){i!=null&&i.length&&await tr("fotos","readwrite",e=>{i.forEach(t=>e.delete(t))})}async function qf(i){let e=await tr("fotos","readonly",t=>vh(t.index("hecho").getAllKeys(i)));await nr(e)}async function Xf(i,e){let t=await Wf(e,1200,.75);await tr("referencias","readwrite",n=>n.put({tipo:i,blob:t,fecha:new Date().toISOString()}))}async function Yf(i){return tr("referencias","readonly",e=>vh(e.get(i)))}async function Zf(i){await tr("referencias","readwrite",e=>e.delete(i))}function yh(){var i,e;(e=(i=navigator.storage)==null?void 0:i.persist)==null||e.call(i).catch(()=>{})}var li="1.3.0",hs="https://prismaseguridarg-beep.github.io/asistente-pericial-vial/",na=[{icono:"\u{1F6E1}\uFE0F",titulo:"Bienvenido a SGVial",texto:"Sistema Gu\xEDa Vial: una ayuda memoria para describir los da\xF1os de los veh\xEDculos en un hecho de tr\xE1nsito, con la terminolog\xEDa y la sectorizaci\xF3n del Acta A.R.A. (Instructivo de Actuaci\xF3n \u2014 Accidentolog\xEDa Vial).",nota:"Es una herramienta de apoyo: no reemplaza el criterio del perito."},{icono:"\u{1F4CD}",titulo:"Lugar del hecho",texto:"Cada hecho empieza por el LUGAR (hoja de datos generales del acta): tipo de v\xEDa, altura o intersecci\xF3n, ubicaci\xF3n por GPS, clima, iluminaci\xF3n, preservaci\xF3n y la calzada \u2014tipo, estado y si est\xE1 seca, h\xFAmeda o mojada\u2014 con dibujos para elegir. Lo encontr\xE1s siempre en el bot\xF3n \u{1F4CD} Lugar."},{icono:"\u{1F697}",titulo:"1 \xB7 \xC1reas y veh\xEDculo",texto:'Cada veh\xEDculo es un \xC1REA (A, B, C\u2026), como en el acta. El hecho empieza con el \xC1rea A; con "\uFF0B Veh\xEDculo" sum\xE1s otra. En "1 \xB7 Veh\xEDculo" eleg\xEDs el tipo (auto, camioneta, moto, cami\xF3n, colectivo, bici\u2026) y carg\xE1s marca, patente, VTV y los recordatorios del Factor Vehicular.'},{icono:"\u{1F446}",titulo:"2 \xB7 Da\xF1os",texto:"Toc\xE1 la pieza da\xF1ada en el modelo 3D: la app calcula sola la zona y el sector del A.R.A. (conc\xE9ntrico / exc\xE9ntrico, inicial / medio / terminal). Pod\xE9s tocar varias piezas: cada una abre su solapa para elegir el tipo de da\xF1o, la magnitud y sacar la foto \u{1F4F7}. Las gu\xEDas \u24D8 muestran ilustraciones de cada da\xF1o y del sentido de la deformaci\xF3n."},{icono:"\u{1F50D}",titulo:"3 \xB7 Evidencias",texto:"Opcional: el Factor Ambiental del \xE1rea con las 24 evidencias del acta (huella de frenado, arrastre met\xE1lico, restos de vidrios\u2026), cada una con su ilustraci\xF3n y la definici\xF3n del Instructivo."},{icono:"\u{1F4CB}",titulo:"Cierre del hecho",texto:"Revisa lo que falta, compara los veh\xEDculos (zonas, alturas y tipo de colisi\xF3n compatible), arma el texto para transcribir al acta y lo exporta: copiar, compartir por WhatsApp, archivo .txt, PDF y fotos."},{icono:"\u{1F512}",titulo:"Privado y sin se\xF1al",texto:"Funciona sin internet una vez instalada. Todo lo que carg\xE1s (datos, da\xF1os y fotos) queda SOLO en este tel\xE9fono: no se env\xEDa a ning\xFAn servidor. Se guarda solo, en cada cambio.",nota:'Para instalarla: men\xFA del navegador \u2192 "Instalar app" o "Agregar a pantalla de inicio".'}],Kf=[["\xBFQu\xE9 hoja del Acta A.R.A. estoy completando?",'La hoja "Individualizaci\xF3n de los veh\xEDculos intervinientes, ocupantes e indicios relacionados" (una por \xE1rea): el Factor Vehicular \u2014con la grilla "Ubicaci\xF3n y sentido del impacto" y las observaciones de da\xF1os\u2014 y el Factor Ambiental. Al final, "Consideraciones accidentol\xF3gicas" con el tipo de colisi\xF3n.'],['\xBFQu\xE9 cargo en "\u{1F4CD} Lugar"?','Los datos de "Del lugar del hecho" del acta: v\xEDa (calle, avenida, autopista, ruta u otros), altura o km, intersecci\xF3n, geolocalizaci\xF3n (bot\xF3n GPS), clima, iluminaci\xF3n, preservaci\xF3n, estado y tipo de calzada, reductor de velocidad, sem\xE1foros y se\xF1alizaci\xF3n. Si la calzada est\xE1 seca, h\xFAmeda o con agua y sus particularidades (baches, obras\u2026) van a "Observaciones", como pide el Instructivo.'],["\xBFC\xF3mo s\xE9 qu\xE9 sector marcar?","No hace falta: lo calcula la app seg\xFAn el punto que toc\xE1s. En el frente y la cola divide el ancho en tercios (exc\xE9ntrico izquierdo \xB7 conc\xE9ntrico \xB7 exc\xE9ntrico derecho); en los laterales y el techo, el largo en tercios (sector inicial \xB7 medio \xB7 terminal). Si no coincide con lo que ves, lo correg\xEDs en la solapa de la pieza."],["\xBFC\xF3mo determino el sentido de la deformaci\xF3n?",'Mir\xE1 hacia d\xF3nde qued\xF3 empujado el material, tomando como referencia la posici\xF3n del conductor. La app lo sugiere seg\xFAn la zona y ten\xE9s la gu\xEDa ilustrada "\xBFC\xF3mo lo determino?". Si la deformaci\xF3n es diagonal, marc\xE1 dos sentidos.'],["\xBFQu\xE9 origen le pongo al da\xF1o?",'Casi siempre "Impacto principal" (el primer contacto). "Otros or\xEDgenes" sirve para separar lo que no corresponde: secundario, inducido, por remoci\xF3n (rescate), por acarreo (gr\xFAa) o preexistente (\xF3xido, suciedad). La gu\xEDa "\xBFC\xF3mo lo determino?" explica qu\xE9 indicios mirar.'],["\xBFC\xF3mo elijo la magnitud?",'Con la gu\xEDa "\xBFC\xF3mo la elijo?": leve (hasta ~3 cm, la pieza conserva su forma), moderada (~3 a 10 cm, afecta piezas vecinas) y grave (m\xE1s de 10 cm o compromete la estructura). Es un criterio orientativo: el Instructivo no fija umbrales.'],['\xBFQu\xE9 pongo en "Tipo de colisi\xF3n"?','Por defecto: "a determinar (art. 247 del C.P.P.)". Los da\xF1os solos permiten decir con qu\xE9 tipo de colisi\xF3n son COMPATIBLES (embestida, alcance, topetazo, raspado), no determinarlo. En el Cierre pod\xE9s agregar esa compatibilidad o no incluir nada.'],["\xBFPara qu\xE9 sirve la altura desde el piso?","Es opcional. Cargada en los da\xF1os del impacto principal de dos veh\xEDculos, el cotejo te dice si las alturas son compatibles (por ejemplo, el frente de A a 50 cm con la puerta de B a 45 cm)."],["\xBFD\xF3nde quedan mis datos y fotos? \xBFSe pueden perder?","Quedan solo en este tel\xE9fono, dentro de la app. No se pierden al cerrarla ni con las actualizaciones. S\xED se pierden si se borran los datos del navegador o se desinstala la app: para pasar un hecho a otro tel\xE9fono us\xE1 \u{1F4C1} Hechos \u2192 Respaldo."],["\xBFFunciona sin se\xF1al?","S\xED. Una vez que la abriste con internet (o la instalaste), funciona sin conexi\xF3n. Las actualizaciones llegan solas la pr\xF3xima vez que la abr\xEDs con se\xF1al."],["\xBFC\xF3mo paso el texto al acta?",'En "\u{1F4CB} Cierre": Copiar, Compartir (WhatsApp, mail), Archivo .txt o PDF. El texto puede salir en MAY\xDASCULAS como se transcribe al acta. Las sugerencias y los pendientes van aparte y no se transcriben.'],["\xBFLas fotos van en el texto del acta?","No. Se guardan con cada da\xF1o para certificarlo y se exportan aparte desde el Cierre (\u{1F4F7} Exportar fotos), con nombres por \xE1rea y pieza."],["\xBFPuedo usar mis propias fotos de referencia?",'S\xED. En el \u24D8 de cada tipo de da\xF1o toc\xE1 "\u{1F4F7} Usar mi foto como referencia": reemplaza la ilustraci\xF3n en tu tel\xE9fono. Pod\xE9s volver a la ilustraci\xF3n cuando quieras.'],["\xBFPor qu\xE9 me pide registrarme?","Para que el administrador sepa qui\xE9nes usan SGVial. Se env\xEDan solo tus datos (jerarqu\xEDa, nombre, legajo, dependencia y contacto) y un aviso por d\xEDa de uso. Nunca se env\xEDan datos de los hechos, da\xF1os ni fotos: esos quedan solo en tu tel\xE9fono."],["\xBFFunciona en iPhone?",'S\xED, desde Safari (iOS 15 o posterior): abr\xED el link y toc\xE1 Compartir \u2192 "Agregar a inicio". Si al abrirla aparece un recuadro rojo de error, mand\xE1 una captura de ese mensaje para revisarlo.'],["\xBFC\xF3mo comparto la app con otro perito?",'Desde \u2753 Ayuda \u2192 "Compartir la app": muestra el QR y el link. El otro perito lo abre y la instala.']],Jf=[{version:"1.3.0",fecha:"03/12/2026",cambios:['\u{1F4CD} Nueva solapa "Lugar del hecho", antes de los veh\xEDculos: tipo de v\xEDa, altura, intersecci\xF3n, ubicaci\xF3n por GPS, clima, iluminaci\xF3n y preservaci\xF3n.',"Calzada con dibujos: tipo (asfalto, hormig\xF3n, adoquinado, empedrado, ripio, mejorado, tierra), seca / h\xFAmeda / mojada / con agua, y lo que haya sobre ella (barro, aceite, arena, hielo).",'Reductores de velocidad, sem\xE1foros y se\xF1alizaci\xF3n (Anexo L, Ley 24.449). Todo sale en el texto del acta como "LUGAR DEL HECHO".']},{version:"1.2.0",fecha:"03/12/2026",cambios:["iPhone / Safari: la app ahora se carga como un solo archivo, m\xE1s r\xE1pido y sin quedar a medio abrir con se\xF1al d\xE9bil.","Si algo no llega a cargar, la app se repara sola y vuelve a abrir (sin borrar tus datos)."]},{version:"1.1.0",fecha:"30/11/2026",cambios:["Registro de usuario la primera vez (jerarqu\xEDa, nombre, legajo, dependencia y contacto). Se edita en \u2753 Ayuda \u2192 Mis datos.","Si el navegador no permite 3D o bloquea datos de sitios, la app ya no se traba: avisa y sigue funcionando."]},{version:"1.0.2",fecha:"30/11/2026",cambios:['Safari: la app ya no se queda "cargando" por copias viejas guardadas en el navegador.','Si tarda en abrir, aparece el bot\xF3n "\u{1F527} Reparar y recargar" (tambi\xE9n en \u2753 Ayuda). No borra tus datos.']},{version:"1.0.1",fecha:"30/11/2026",cambios:["Compatibilidad con iPhone y Safari de versiones anteriores (antes la app pod\xEDa quedar trabada al abrir).","Si algo falla al arrancar, la app muestra el error en pantalla para poder reportarlo."]},{version:"1.0.0",fecha:"30/11/2026",cambios:["Nuevo nombre e \xEDcono: SGVial \xB7 Sistema Gu\xEDa Vial.","\u{1F4F7} Fotos de cada da\xF1o y fotos de referencia propias para cada tipo de da\xF1o.","Bienvenida, ayuda con preguntas frecuentes y esta pantalla de novedades.","Compartir la app con QR.","N\xB0 de acta sugerido con el formato del Instructivo (44 + dependencia + n\xFAmero + a\xF1o)."]},{version:"0.7",fecha:"29/11/2026",cambios:["Flujo por \xE1reas: 1 \xB7 Veh\xEDculo \u2192 2 \xB7 Da\xF1os \u2192 3 \xB7 Evidencias, y solapa de Cierre.","Una solapa por pieza con su propio tipo de da\xF1o y magnitud.","Gu\xEDas ilustradas del sentido de la deformaci\xF3n y del origen del da\xF1o.",'Tipo de colisi\xF3n "a determinar (art. 247 C.P.P.)".',"12 tipos de veh\xEDculo: autos, pick-up, furgoneta, utilitario, cami\xF3n, colectivo, motos y bicicleta."]}];var Qf="https://script.google.com/macros/s/AKfycby8oxzNK3RZpBN1eZ6YP3r6RAO4GPFKmIM_7XyMU0EFtqZLBFd_y0AAJxRw_UyjUrjn/exec",em="el administrador de SGVial";var xh="sgvial.usuario",tm="sgvial.ultimoIngreso",bh=i=>{try{return localStorage.getItem(i)}catch{return null}},Sh=(i,e)=>{try{return localStorage.setItem(i,e),!0}catch{return!1}},nm=()=>new Date().toISOString().slice(0,10),Ov=()=>bh("sgvial.urlRegistroPrueba")||Qf;function ia(){try{return JSON.parse(bh(xh)||"null")}catch{return null}}function im(i){var n;let e=ia(),t={id:(e==null?void 0:e.id)||((n=crypto.randomUUID)==null?void 0:n.call(crypto))||`${Date.now()}-${Math.random().toString(36).slice(2)}`,registrado:(e==null?void 0:e.registrado)||new Date().toISOString(),...i,enviado:!1};return Sh(xh,JSON.stringify(t)),t}function rm(){var r;let i=navigator.userAgent,e=/iPhone|iPad/.test(i)?"iPhone/iPad":/Android/.test(i)?"Android":/Windows/.test(i)?"Windows":/Mac/.test(i)?"Mac":"Otro",t=/CriOS|Chrome/.test(i)?"Chrome":/FxiOS|Firefox/.test(i)?"Firefox":/Safari/.test(i)?"Safari":"Otro",n=(r=window.matchMedia)!=null&&r.call(window,"(display-mode: standalone)").matches||navigator.standalone?"instalada":"navegador";return`${e} \xB7 ${t} \xB7 ${n}`}async function am(i){let e=Ov();if(!e||!navigator.onLine)return!1;try{let t=await fetch(e,{method:"POST",body:JSON.stringify(i),headers:{"Content-Type":"text/plain;charset=utf-8"}});return t.type==="opaque"?!0:!!(await t.json().catch(()=>({ok:t.ok}))).ok}catch{return!1}}async function ol(){let i=ia();if(!i||i.enviado)return!!i;let e=await am({tipo:"registro",...i,version:li,plataforma:rm()});return e&&Sh(xh,JSON.stringify({...i,enviado:!0})),e}async function ll(){let i=ia();if(!i||bh(tm)===nm())return!1;let e=await am({tipo:"ingreso",id:i.id,legajo:i.legajo,nombre:i.nombre,version:li,plataforma:rm()});return e&&Sh(tm,nm()),e}var $=i=>document.querySelector(i),z=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},fl=(i,e)=>{let t=z("div",{className:i});return t.innerHTML=e,t},hl=i=>i[0].toUpperCase()+i.slice(1),cm=["principal","preexistente"];$h();var Ee=Hf(),ye=null,An=!1,ar=!1,ps=!1,lt=()=>Ee.vehiculos[Ee.activo],Ah=(i=lt())=>wt[i.tipo],kn=(i=lt())=>wt[i.tipo].piezas,bt=()=>{Gf(Ee)||Ke("\u26A0 No se pudo guardar en el tel\xE9fono")},pn;try{pn=new Jo($("#visor"),{onPieza:hm})}catch(i){console.error(i),pn={cargar:async()=>!1,seleccionar(){},marcarDanadas(){},vista(){},limites:null,seleccion:new Set,danadas:new Map},setTimeout(()=>{let e=document.getElementById("cargando");e&&(e.textContent="\u26A0 Este navegador no permite mostrar el modelo 3D (WebGL desactivado). Prob\xE1 con otro navegador.")})}document.querySelectorAll("[data-vista]").forEach(i=>i.addEventListener("click",()=>pn.vista(i.dataset.vista)));function Ch(){let i=new Map;for(let e of lt().danos)e.origen!=="preexistente"&&(e.origen==="principal"?i.set(e.pieza,"principal"):i.has(e.pieza)||i.set(e.pieza,"otro"));pn.marcarDanadas(i)}var sm=0;async function ms(){let i=++sm,e=$("#cargando");e.textContent="Cargando modelo\u2026",e.classList.remove("oculto");try{if(!await pn.cargar(Ah().modelo,Ah().piezas)||i!==sm)return;e.classList.add("oculto")}catch(t){console.error(t),e.textContent="No se pudo cargar el modelo 3D."}Ch(),ye&&pn.seleccionar(ye.piezas)}function Gn(){let i=$("#tabsVehiculos");i.replaceChildren();let e=z("button",{className:"btn-lugar"+(ar?" activa":""),title:"Lugar del hecho: v\xEDa, clima, iluminaci\xF3n y calzada"},"\u{1F4CD} Lugar");oi(Ee.lugar)||e.append(z("span",{className:"cuenta ok"},"\u2713")),e.addEventListener("click",gl),i.append(e),Ee.vehiculos.forEach((r,a)=>{let s=z("button",{className:!An&&!ar&&a===Ee.activo?"activa":""},`${wt[r.tipo].icono} \xC1rea ${r.area}${r.datos.patente?" \xB7 "+r.datos.patente:""}`);r.danos.length&&s.append(z("span",{className:"cuenta"},String(r.danos.length))),s.addEventListener("click",()=>ra(a)),i.append(s)});let t=z("button",{className:"mas",title:"Agregar otro veh\xEDculo (nueva \xE1rea)"},"\uFF0B",z("span",{className:"texto-largo"}," Veh\xEDculo"));t.addEventListener("click",Dv),i.append(t);let n=z("button",{className:"btn-cierre"+(An?" activa":""),title:"Cierre del hecho: cotejo, acta y exportaci\xF3n"},"\u{1F4CB} Cierre");n.addEventListener("click",Lh),i.append(n),$("#areaActual").textContent=`\xC1rea ${lt().area}`,$("#subtituloHecho").textContent=Ee.numeroActa?`Acta N\xB0 ${Ee.numeroActa}`:"Sistema Gu\xEDa Vial \xB7 Acta A.R.A."}function ra(i,e){let t=i!==Ee.activo,n=An||ar;An=!1,ar=!1,document.body.classList.remove("modo-cierre","modo-lugar"),Ee.activo=i,bt(),t&&Vn(),gs(),jn(e||(t||n?ml():"danos")),t&&ms()}var ml=()=>lt().danos.length||Object.values(lt().datos).some(Boolean)?"danos":"vehiculo";function Lh(){Vn(),An=!0,ar=!1,document.body.classList.remove("modo-lugar"),document.body.classList.add("modo-cierre"),Gn(),jn("cierre")}function gl(){Vn(),ar=!0,An=!1,document.body.classList.remove("modo-cierre"),document.body.classList.add("modo-lugar"),Gn(),jn("lugar")}var um=()=>!ym(Ee)&&oi(Ee.lugar);function Dv(){let i=new Set(Ee.vehiculos.map(t=>t.area)),e="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").find(t=>!i.has(t));Ee.vehiculos.push(fh(e)),ra(Ee.vehiculos.length-1,"vehiculo"),Ke(`\xC1rea ${e} agregada: carg\xE1 el veh\xEDculo y sus da\xF1os`)}function Mh(i,e,t){let n=kn()[i].zona;return n==="auto"&&(n=yf(t)),{id:i,zona:n,sector:wf(n,e,pn.limites),punto:e?{x:e.x,y:e.y,z:e.z}:null,tipos:new Set,magnitud:null,fotos:[],abierta:!0}}function Th(i){let e=[];for(let t of i)for(let n of sh(t.zona))e.includes(n)||e.includes(eh[n])||e.push(n);return e.slice(0,2)}function hm({id:i,punto:e,normal:t}){if(!(An||!kn()[i])){if(ye&&!ye.editId){let n=ye.piezas.find(r=>r.id===i);n?ye.piezas.forEach(r=>{r.abierta=r===n}):(ye.piezas.forEach(r=>{r.abierta=!1}),ye.piezas.push(Mh(i,e,t)),ye.sentidosAuto&&(ye.sentidos=Th(ye.piezas)))}else if(ye!=null&&ye.editId){let n=ye.piezas[0],r=Mh(i,e,t);r.tipos=new Set([...n.tipos].filter(a=>Qu[kn()[i].tipo].includes(a))),r.magnitud=n.magnitud,r.fotos=n.fotos,ye.piezas=[r]}else{let n=Mh(i,e,t);ye={editId:null,piezas:[n],origen:"principal",sentidos:sh(n.zona),sentidosAuto:!0,altura:"",obs:"",fotosOriginales:new Set,fotosTomadas:new Set}}pn.seleccionar(ye.piezas),jn("danos"),zt()}}function dm(i){ye={editId:i.id,piezas:[{id:i.pieza,zona:i.zona,sector:i.sector,punto:i.punto?{x:i.punto[0],y:i.punto[1],z:i.punto[2]}:null,tipos:new Set(i.tipos),magnitud:i.magnitud,fotos:[...i.fotos||[]],abierta:!0}],fotosOriginales:new Set(i.fotos||[]),fotosTomadas:new Set,origen:i.origen,sentidos:[...i.sentidos],sentidosAuto:!1,altura:i.altura||"",obs:i.obs||""},cm.includes(i.origen)||(ps=!0),pn.seleccionar(ye.piezas),jn("danos"),zt(),$("#formDano").scrollIntoView({block:"start"})}function Vn(i=!0){var e;i&&((e=ye==null?void 0:ye.fotosTomadas)!=null&&e.size)&&nr([...ye.fotosTomadas].filter(t=>!ye.fotosOriginales.has(t))).catch(()=>{}),ye=null,pn.seleccionar([]),$("#formDano").classList.add("oculto"),$("#sinPieza").classList.remove("oculto"),document.body.classList.remove("editando")}function fs(i,e,t,n){let r=z("span",{className:"chip"+(e?" activo":"")}),a=z("button",{type:"button"},i);if(a.addEventListener("click",t),r.append(a),n){let s=z("button",{type:"button",className:"info",title:"Ver referencia"},"\u24D8");s.addEventListener("click",n),r.append(s)}return r}function Uv(i,e){let t=e[i.id],n=z("details",{className:"solapa"+(i.tipos.size?" completa":""),open:i.abierta});n.addEventListener("toggle",()=>{i.abierta=n.open});let r=i.tipos.size?[...i.tipos].map(c=>Xr[c].nombre.split(" (")[0]).join(", ")+(i.magnitud?` \xB7 ${i.magnitud}`:""):"Falta elegir el tipo de da\xF1o",a=z("button",{type:"button",title:"Quitar pieza",className:"quitar"},"\u2715");a.addEventListener("click",c=>{if(c.preventDefault(),ye.piezas=ye.piezas.filter(u=>u!==i),!ye.piezas.length)return Vn();ye.sentidosAuto&&(ye.sentidos=Th(ye.piezas)),pn.seleccionar(ye.piezas),zt()}),n.append(z("summary",{},z("span",{className:"solapa-nombre"},z("strong",{},t.nombre),z("small",{},`${Vt[i.zona].nombre} \xB7 ${lh(i.zona,i.sector)}`),z("em",{},r)),ye.editId?"":a));let s=z("div",{className:"solapa-cuerpo"});if(t.zona==="auto"){let c=z("select",{},...Object.entries(Vt).map(([u,h])=>z("option",{value:u,selected:u===i.zona},h.nombre)));c.addEventListener("change",()=>{i.zona=c.value,i.sector=Object.keys(qa[Vt[i.zona].tipoSector])[1],ye.sentidosAuto&&(ye.sentidos=Th(ye.piezas)),zt()}),s.append(z("label",{className:"campo"},"Zona A.R.A.",c))}let o=z("select",{},...Object.entries(qa[Vt[i.zona].tipoSector]).map(([c,u])=>z("option",{value:c,selected:c===i.sector},u)));o.addEventListener("change",()=>{i.sector=o.value,zt()}),s.append(z("label",{className:"campo"},"Sector A.R.A.",o)),s.append(z("div",{className:"campo"},z("div",{className:"leyenda-campo"},"Tipo de da\xF1o ",z("small",{},"(pod\xE9s marcar varios \xB7 \u24D8 = ilustraci\xF3n)")),z("div",{className:"chips"},...Qu[t.tipo].map(c=>fs(Xr[c].nombre,i.tipos.has(c),()=>zv(i,c),()=>xm(c,!1))))));let l=z("button",{type:"button",className:"enlace"},"\xBFC\xF3mo la elijo?");return l.addEventListener("click",Vv),s.append(z("div",{className:"campo"},z("div",{className:"leyenda-campo"},"Magnitud ",l),z("div",{className:"chips unico"},...Object.keys(Mf).map(c=>fs(hl(c),i.magnitud===c,()=>{i.magnitud=i.magnitud===c?null:c,zt()}))))),s.append(qv(i)),n.append(s),n}function zt(){if(!ye)return Vn();let i=kn();$("#sinPieza").classList.add("oculto"),$("#formDano").classList.remove("oculto"),document.body.classList.add("editando");let e=ye.piezas.length;$("#piezaTitulo").textContent=ye.editId?"Editando da\xF1o":e===1?"1 pieza seleccionada":`${e} piezas seleccionadas`,$("#piezaAyuda").textContent=ye.editId?"Toc\xE1 otra pieza en el visor para cambiarla.":"Toc\xE1 otra pieza en el visor para sumarla. Cada pieza tiene su solapa con su tipo de da\xF1o.",$("#btnAgregar").textContent=ye.editId?"\u{1F4BE} Guardar cambios":e>1?`\u2795 Agregar los ${e} da\xF1os`:"\u2795 Agregar da\xF1o",$("#piezasSel").replaceChildren(...ye.piezas.map(a=>Uv(a,i)));let n=(ps?Object.keys(On):cm).map(a=>fs(On[a].nombre,ye.origen===a,()=>{ye.origen=a,zt()},()=>{var s;return Hn({titulo:On[a].nombre,definicion:((s=Qo.claves.find(([o])=>o===a))==null?void 0:s[1])||On[a].definicion})})),r=z("button",{type:"button",className:"enlace"},ps?"Menos opciones":"Otros or\xEDgenes (secundario, inducido\u2026)");r.addEventListener("click",()=>{ps=!ps,zt()}),$("#chipsOrigen").replaceChildren(...n,r),$("#chipsSentido").replaceChildren(...Object.entries(Yr).map(([a,s])=>fs(hl(s),ye.sentidos.includes(a),()=>Fv(a),()=>{var o,l,c;return Hn({titulo:hl(s),svg:(l=(o=rh)[a])==null?void 0:l.call(o),definicion:(c=el.casos.find(([u])=>u===a))==null?void 0:c[1]})}))),$("#inAltura").value=ye.altura||"",$("#inObs").value=ye.obs||""}async function zv(i,e){if(i.tipos.has(e))return i.tipos.delete(e),zt();i.tipos.add(e),zt(),Ee.prefs.refAuto&&!await xm(e,!0)&&ye&&(i.tipos.delete(e),zt())}function Fv(i){let e=ye.sentidos;e.includes(i)?e=e.filter(t=>t!==i):e=[...e.filter(t=>t!==eh[i]),i].slice(-2),ye.sentidos=e,ye.sentidosAuto=!1,zt()}$("#inAltura").addEventListener("input",i=>{ye.altura=i.target.value});$("#inObs").addEventListener("input",i=>{ye.obs=i.target.value});$("#btnCancelarPieza").addEventListener("click",Vn);$("#btnGuiaOrigen").addEventListener("click",Wv);$("#btnGuiaSentido").addEventListener("click",jv);$("#formDano").addEventListener("submit",i=>{var a;i.preventDefault();let e=ye.piezas.filter(s=>!s.tipos.size);if(e.length)return e.forEach(s=>{s.abierta=!0}),zt(),Ke(`Falta el tipo de da\xF1o de: ${e.map(s=>kn()[s.id].nombre).join(", ")}`);if(!ye.origen)return Ke("Indic\xE1 el origen del da\xF1o");let t=lt().danos,n=0;for(let s of ye.piezas){let o={id:ye.editId||((a=crypto.randomUUID)==null?void 0:a.call(crypto))||`${Date.now()}-${n}`,pieza:s.id,zona:s.zona,sector:s.sector,tipos:[...s.tipos],origen:ye.origen,magnitud:s.magnitud,sentidos:[...ye.sentidos],altura:ye.altura,obs:ye.obs.trim(),punto:s.punto?[s.punto.x,s.punto.y,s.punto.z].map(c=>+c.toFixed(3)):null,fotos:[...s.fotos]},l=t.findIndex(c=>c.id===o.id);l>=0?t[l]=o:t.push(o),n++}bt();let r=new Set(ye.piezas.flatMap(s=>s.fotos));nr([...ye.fotosOriginales,...ye.fotosTomadas].filter(s=>!r.has(s))).catch(()=>{}),Ke(ye.editId?"Cambios guardados":n>1?`${n} da\xF1os agregados`:"Da\xF1o agregado"),Vn(!1),Ph(),Gn(),Ch()});function pm(i,e,t){var l;let n=kn(e),r=z("li",{className:i.origen==="principal"?"principal":i.origen==="preexistente"?"preexistente":""}),a=z("div",{className:"txt"},z("span",{className:"etq"},`${On[i.origen].nombre} \xB7 ${lh(i.zona,i.sector)}`),z("br"),ch(i,n));if((l=i.fotos)!=null&&l.length){let c=z("button",{type:"button",className:"enlace"},`\u{1F4F7} ${i.fotos.length} foto${i.fotos.length>1?"s":""}`);c.addEventListener("click",()=>Xv(i,n)),a.append(z("br"),c)}let s=z("button",{type:"button",title:"Editar"},"\u270F\uFE0F");s.addEventListener("click",()=>t(i));let o=z("button",{type:"button",title:"Eliminar"},"\u{1F5D1}");return o.addEventListener("click",()=>{var c;confirm((c=i.fotos)!=null&&c.length?"\xBFEliminar este da\xF1o y sus fotos?":"\xBFEliminar este da\xF1o?")&&(nr(i.fotos).catch(()=>{}),e.danos=e.danos.filter(u=>u.id!==i.id),bt(),Gn(),An?aa():(Ph(),Ch()))}),r.append(a,s,o),r}var om=Object.keys(On),fm=i=>[...i].sort((e,t)=>om.indexOf(e.origen)-om.indexOf(t.origen));function Ph(){let i=$("#listaDanos"),e=lt();i.replaceChildren(),e.danos.length||i.append(z("li",{className:"vacia"},"Todav\xEDa no hay da\xF1os registrados en esta \xE1rea.")),fm(e.danos).forEach(a=>i.append(pm(a,e,dm)));let t=$("#sugerencias"),n=uh(e.danos,kn()),r=nl(e.danos,kn());if(!n.length&&!r.length)return t.classList.add("oculto");t.classList.remove("oculto"),t.replaceChildren(z("strong",{},"\u{1F4A1} Sugerencia (a verificar por el perito)"),z("ul",{},...[...n,...r].map(a=>z("li",{},a))))}function cl(i,e,t,n){return z("div",{className:"verif-fila"},z("span",{},i),z("div",{className:"chips"},...e.map(r=>fs(hl(r),t===r,()=>n(t===r?"":r)))))}function mm(){let i=lt();$("#selTipo").replaceChildren(...Object.entries(wt).map(([a,s])=>z("option",{value:a,selected:a===i.tipo,disabled:!s.disponible},`${s.icono} ${s.nombre}`))),document.querySelectorAll("[data-dato]").forEach(a=>{a.value=i.datos[a.dataset.dato]||""}),$("#inObsVehiculo").value=i.observaciones||"",$("#btnQuitarVehiculo").classList.toggle("oculto",Ee.vehiculos.length<2);let e=a=>s=>{a(s),bt(),mm()},{dosRuedas:t,categoria:n}=Ah(i),r=z("input",{type:"text",value:i.datos.vto||"",placeholder:"MM/AAAA"});r.addEventListener("input",()=>{i.datos.vto=r.value.trim(),bt()}),$("#verifDocs").classList.toggle("oculto",n==="bici"),$("#verifDocs").replaceChildren(cl("VTV",["s\xED","no"],i.datos.vtv,e(a=>{i.datos.vtv=a})),cl("RTO",["s\xED","no"],i.datos.rto,e(a=>{i.datos.rto=a})),z("label",{className:"verif-fila"},z("span",{},"Fecha de vto."),r)),$("#verifSistemas").replaceChildren(...Wr.filter(a=>a.cats.includes(n)).map(a=>cl(a.nombre,a.opciones,i.verif[a.id],e(s=>{s?i.verif[a.id]=s:delete i.verif[a.id]})))),$("#verifNeumaticos").replaceChildren(...(t?qr:$r).map(a=>cl(a.nombre,Sf,i.neumaticos[a.id],e(s=>{s?i.neumaticos[a.id]=s:delete i.neumaticos[a.id]}))))}$("#selTipo").addEventListener("change",i=>{let e=wt[i.target.value].piezas,t=lt().danos.filter(n=>!e[n.pieza]);if(t.length&&!confirm(`El nuevo tipo de veh\xEDculo no tiene ${t.length===lt().danos.length?"las piezas":"algunas piezas"} con da\xF1os registrados: se borrar\xE1n ${t.length} da\xF1o(s). \xBFContinuar?`)){i.target.value=lt().tipo;return}lt().tipo=i.target.value,nr(t.flatMap(n=>n.fotos||[])).catch(()=>{}),lt().danos=lt().danos.filter(n=>e[n.pieza]),bt(),Vn(),gs(),ms()});document.querySelectorAll("[data-dato]").forEach(i=>i.addEventListener("input",()=>{let e=i.value.trim();i.dataset.dato==="patente"&&(e=e.toUpperCase()),lt().datos[i.dataset.dato]=e,bt(),Gn()}));$("#inObsVehiculo").addEventListener("input",i=>{lt().observaciones=i.target.value,bt()});$("#btnIrDanos").addEventListener("click",()=>jn("danos"));$("#btnQuitarVehiculo").addEventListener("click",()=>{confirm(`\xBFQuitar el \xC1rea ${lt().area} con su veh\xEDculo y todos sus da\xF1os?`)&&(nr(lt().danos.flatMap(i=>i.fotos||[])).catch(()=>{}),Ee.vehiculos.splice(Ee.activo,1),Ee.activo=0,bt(),Vn(),gs(),jn(ml()),ms())});function Bv(){let i=lt();$("#listaEvidencias").replaceChildren(...tl.map(e=>{let t=z("input",{type:"checkbox",checked:!!i.evidencias[e.id]});t.addEventListener("change",()=>{t.checked?i.evidencias[e.id]=!0:delete i.evidencias[e.id],bt()});let n=z("button",{type:"button",title:"Ilustraci\xF3n y definici\xF3n"},"\u24D8");return n.addEventListener("click",()=>{var r,a;return Hn({titulo:`${e.nombre} (${e.id})`,definicion:e.def,svg:(a=(r=Ef)[e.id])==null?void 0:a.call(r)})}),z("li",{},z("label",{},t,z("span",{className:"cod"},e.id),e.nombre),n)})),$("#inObsEvidencias").value=i.evidenciasObs||""}$("#inObsEvidencias").addEventListener("input",i=>{lt().evidenciasObs=i.target.value,bt()});var Tn=()=>Ee.lugar,dl=[];function Wt(i,e,{multi:t=!1}={}){let n=z("div",{className:"chips"}),r=()=>n.querySelectorAll(".chip").forEach(a=>{let s=Tn()[i];a.classList.toggle("activo",t?s.includes(a.dataset.valor):s===a.dataset.valor)});for(let[a,s]of Object.entries(e)){let o=z("button",{type:"button",title:s.ayuda||""},typeof s=="string"?s:`${s.icono?s.icono+" ":""}${s.nombre}`),l=z("span",{className:"chip"},o);l.dataset.valor=a,o.addEventListener("click",()=>{let c=Tn();t?c[i]=c[i].includes(a)?c[i].filter(u=>u!==a):[...c[i],a]:c[i]=c[i]===a?"":a,r(),vl()}),n.append(l)}return r(),n}function ul(i,e,t,{multi:n=!1,chicas:r=!1}={}){let a=z("div",{className:"tarjetas"+(r?" chicas":"")}),s=()=>a.querySelectorAll(".tarjeta").forEach(o=>{let l=Tn()[i],c=n?l.includes(o.dataset.valor):l===o.dataset.valor;o.classList.toggle("activa",c),o.setAttribute("aria-pressed",String(c))});for(let[o,l]of Object.entries(e)){let c=z("button",{type:"button",className:"tarjeta"},fl("tarjeta-ilu",t[o]()),z("strong",{},l.nombre));l.desc&&!r&&c.append(z("small",{},l.desc)),c.dataset.valor=o,c.addEventListener("click",()=>{let u=Tn();n?u[i]=u[i].includes(o)?u[i].filter(h=>h!==o):[...u[i],o]:u[i]=u[i]===o?"":o,s(),vl()}),a.append(c)}return s(),a}function Bn(i,e,{placeholder:t="",area:n=!1,extra:r}={}){let a=z(n?"textarea":"input",{placeholder:t});return n?a.rows=3:a.type="text",a.value=Tn()[i]||"",a.dataset.lugar=i,a.addEventListener("input",()=>{Tn()[i]=a.value,vl(!1)}),z("label",{className:"campo"},e,r?z("span",{className:"con-boton"},a,r):a)}var Rt=(i,e,t)=>z("div",{className:"campo"},z("span",{className:"rotulo"},i,t?z("small",{},` ${t}`):""),e),ds=(i,...e)=>z("section",{className:"bloque-lugar"},z("h4",{},i),...e);function ir(i,e){return dl.push({nodo:i,visible:e}),i}function vl(i=!0){bt();for(let e of dl)e.nodo.hidden=!e.visible(Tn());(i||oi(Tn())!==!$("#tabsVehiculos .btn-lugar .cuenta"))&&Gn()}function kv(){let i=z("button",{type:"button",className:"btn-sec chico"},"\u{1F4CD} GPS");return i.addEventListener("click",()=>{if(!navigator.geolocation)return Ke("Este navegador no permite obtener la ubicaci\xF3n");i.disabled=!0,i.textContent="\u23F3";let e=()=>{i.disabled=!1,i.textContent="\u{1F4CD} GPS"};navigator.geolocation.getCurrentPosition(t=>{let{latitude:n,longitude:r,accuracy:a}=t.coords;Tn().geo=`${n.toFixed(6)}, ${r.toFixed(6)} (\xB1${Math.round(a)} m)`;let s=$('#formLugar [data-lugar="geo"]');s&&(s.value=Tn().geo),vl(),e(),Ke("Ubicaci\xF3n cargada (queda solo en este tel\xE9fono)")},t=>{e(),Ke(t.code===1?"Permiso de ubicaci\xF3n denegado: habilitalo en el navegador":"No se pudo obtener la ubicaci\xF3n: prob\xE1 al aire libre o cargala a mano")},{enableHighAccuracy:!0,timeout:2e4,maximumAge:6e4})}),i}function Hv(){dl=[];let i=e=>e.via==="ruta"||e.via==="autopista";$("#formLugar").replaceChildren(ds("\u{1F6E3}\uFE0F Ubicaci\xF3n",Rt("\xC1mbito",Wt("ambito",Xa)),Bn("localidad","Lugar",{placeholder:"Ej.: Quilmes \u2014 Bernal"}),Rt("Calle \u2013 Avenida \u2013 Autopista \u2013 Ruta \u2013 Otros",Wt("via",Ya)),Bn("viaNombre","Nombre de la v\xEDa",{placeholder:"Ej.: Av. Calchaqu\xED \xB7 Ruta Prov. 36"}),ir(Rt("Jurisdicci\xF3n de la ruta",Wt("jurisdiccion",Za)),i),z("div",{className:"grid-2"},Bn("altura","Altura / km",{placeholder:"Ej.: 3500 \xB7 km 42,5"}),Bn("interseccion","Intersecci\xF3n",{placeholder:"Ej.: y Jos\xE9 Hern\xE1ndez"})),Bn("geo","Geolocalizaci\xF3n",{placeholder:"Latitud, longitud",extra:kv()})),ds("\u{1F324}\uFE0F Clima, iluminaci\xF3n y preservaci\xF3n",Rt("Clima",Wt("clima",Ka,{multi:!0}),"(al momento del relevamiento)"),Rt("Iluminaci\xF3n",z("div",{className:"chips-dobles"},Wt("iluminacion",Ja),Wt("iluminacionCond",Qa))),Rt("Preservaci\xF3n",Wt("preservacion",es),"(al arribo del grupo pericial)"),ir(Bn("preservacionObs","Observaciones de la preservaci\xF3n",{placeholder:"Ej.: veh\xEDculos removidos antes del arribo"}),e=>e.preservacion&&e.preservacion!=="completa")),ds("\u{1F6E4}\uFE0F Calzada",Rt("Estado de la calzada",Wt("estadoCalzada",ts),"(para el tr\xE1nsito de veh\xEDculos)"),Rt("Tipo",ul("tipoCalzada",ns,Pf)),ir(Bn("tipoCalzadaOtro","Otro tipo de calzada",{placeholder:"Ej.: carpeta asf\xE1ltica sobre empedrado"}),e=>e.tipoCalzada==="otro"),Rt("\xBFSeca, h\xFAmeda o mojada?",ul("condicion",is,If)),Rt("Sobre la calzada",ul("sustancias",rs,Nf,{multi:!0,chicas:!0}),"(opcional, varias)"),Rt("Particularidades de inter\xE9s pericial",Wt("particularidades",as,{multi:!0}),"(van a observaciones)")),ds("\u{1F6A6} Reductores, sem\xE1foros y se\xF1alizaci\xF3n",Rt("Reductor de velocidad",Wt("reductor",{si:"S\xED",no:"No"})),ir(z("div",{},Rt("Tipo de reductor",ul("reductorTipos",ss,Of,{multi:!0,chicas:!0})),Bn("reductorOtro","Otro tipo",{placeholder:"Opcional"})),e=>e.reductor==="si"),Rt("Sem\xE1foros",Wt("semaforos",{si:"S\xED",no:"No"}),"(vehiculares y peatonales)"),ir(Rt("Funcionamiento",Wt("semaforosEstado",os)),e=>e.semaforos==="si"),Rt("Se\xF1alizaci\xF3n",Wt("senalizacion",{si:"S\xED",no:"No"}),"(Anexo L, Ley 24.449)"),ir(Rt("\xBFCu\xE1l?",Wt("senales",ls,{multi:!0}),"(opcional)"),e=>e.senalizacion==="si"),ir(Bn("velocidadMax","Velocidad m\xE1xima se\xF1alizada (km/h)",{placeholder:"Ej.: 40"}),e=>e.senalizacion==="si"&&e.senales.includes("velocidad"))),ds("\u{1F4DD} Observaciones del lugar",Bn("obs","Observaciones",{area:!0,placeholder:"Otras circunstancias del lugar de inter\xE9s pericial"}))),$('#formLugar [data-lugar="velocidadMax"]').inputMode="numeric";for(let e of dl)e.nodo.hidden=!e.visible(Tn())}$("#btnLugarSiguiente").addEventListener("click",()=>ra(0));function aa(){$("#inNumeroActaCierre").value=Ee.numeroActa||"";let i=hh(Ee),e=$("#pendientesActa");e.classList.remove("oculto"),e.classList.toggle("ok",!i.length),e.replaceChildren(z("strong",{},i.length?`\u2705 Control antes de exportar (${i.length})`:"\u2705 Control antes de exportar: sin pendientes")),i.length&&e.append(z("ul",{},...i.map(l=>z("li",{className:l.nivel},`${l.nivel==="falta"?"Falta: ":""}${l.texto}`)))),$("#cierreDanos").replaceChildren(...Ee.vehiculos.map((l,c)=>{let u=z("ul",{className:"lista"});l.danos.length||u.append(z("li",{className:"vacia"},"Sin da\xF1os registrados.")),fm(l.danos).forEach(d=>u.append(pm(d,l,p=>{ra(c,"danos"),dm(p)})));let h=z("button",{type:"button",className:"enlace"},"ir al \xE1rea");return h.addEventListener("click",()=>ra(c,"danos")),z("div",{className:"cierre-area"},z("div",{className:"cierre-area-tit"},z("strong",{},`\xC1rea ${l.area} \xB7 ${wt[l.tipo].nombre}${l.datos.patente?" \xB7 "+l.datos.patente:""}`),h),u)}));let t=Ee.vehiculos.length>1;$("#bloqueCotejo").classList.toggle("oculto",!t),t&&Gv();let n=Yv();$("#btnExportarFotos").textContent=n?`\u{1F4F7} Exportar fotos (${n})`:"\u{1F4F7} Exportar fotos (sin fotos)",$("#btnExportarFotos").disabled=!n;let r=Ee.prefs.tipoColision||"determinar";document.querySelectorAll('input[name="tipoColision"]').forEach(l=>{l.checked=l.value===r}),$("#chkMayus").checked=!!Ee.prefs.mayusculas;let{texto:a,sugerencias:s}=cs(Ee);$("#textoActa").textContent=a;let o=$("#sugerenciasActa");if(!s.length)return o.classList.add("oculto");o.classList.remove("oculto"),o.replaceChildren(z("strong",{},"\u{1F4A1} Din\xE1mica sugerida (no se copia al acta salvo que lo elijas arriba)"),z("ul",{},...s.map(l=>z("li",{},l))))}function Gv(){$("#cotejoFichas").replaceChildren(...Ee.vehiculos.map(t=>{let n=wt[t.tipo],r=uh(t.danos,kn(t));return z("article",{className:"ficha"},z("h4",{},`\xC1rea ${t.area}`),z("div",{className:"ficha-sub"},[n.nombre,t.datos.marca,t.datos.modelo,t.datos.patente].filter(Boolean).join(" \xB7 ")),fl("ficha-diagrama",Uf(t.danos)),r.length?z("ul",{},...r.map(a=>z("li",{},a))):z("p",{className:"nota"},"Sin impacto principal cargado."))}));let{tipos:i,alturas:e}=ea(Ee.vehiculos.map(t=>({area:t.area,danos:t.danos,catalogo:kn(t)})));$("#cotejoAnalisis").replaceChildren(z("div",{className:"sugerencias"},z("strong",{},"\u{1F697}\u{1F4A5} Tipo de colisi\xF3n compatible con los da\xF1os (Instructivo \u2014 L\xF3pez-Mu\xF1iz Go\xF1i)"),i.length?z("ul",{},...i.map(t=>z("li",{},t))):z("p",{className:"nota"},"Sin datos suficientes: marc\xE1 el impacto principal de cada veh\xEDculo.")),z("div",{className:"sugerencias"},z("strong",{},"\u{1F4CF} Compatibilidad de alturas (\xB1 10 cm)"),e.length?z("ul",{},...e.map(t=>z("li",{},t))):z("p",{className:"nota"},'Carg\xE1 la "altura desde el piso" en los da\xF1os del impacto principal de ambos veh\xEDculos.')))}document.querySelectorAll('input[name="tipoColision"]').forEach(i=>i.addEventListener("change",()=>{Ee.prefs.tipoColision=i.value,bt(),aa()}));$("#chkMayus").addEventListener("change",i=>{Ee.prefs.mayusculas=i.target.checked,bt(),aa()});$("#inNumeroActaCierre").addEventListener("input",i=>{Ee.numeroActa=i.target.value.trim(),bt(),Gn()});async function Ih(i){try{await navigator.clipboard.writeText(i)}catch{let e=z("textarea",{value:i});document.body.append(e),e.select(),document.execCommand("copy"),e.remove()}}$("#btnCopiar").addEventListener("click",async()=>{await Ih(cs(Ee).texto),Ke("Texto copiado al portapapeles")});$("#btnCompartir").addEventListener("click",async()=>{let i=cs(Ee).texto;if(navigator.share)try{await navigator.share({title:"Borrador Acta A.R.A.",text:i})}catch{}else await Ih(i),Ke("Tu navegador no permite compartir: el texto se copi\xF3")});$("#btnPdf").addEventListener("click",()=>{An||Lh(),aa(),window.print()});var gm=i=>`${(Ee.numeroActa?`ARA_${Ee.numeroActa}`:`ARA_${new Date().toISOString().slice(0,10)}`).replace(/[^\w.-]+/g,"_")}.${i}`;async function vm(i,e,t){var a;let n=new File([i],e,{type:t});if((a=navigator.canShare)!=null&&a.call(navigator,{files:[n]}))try{await navigator.share({files:[n],title:e});return}catch(s){if(s.name==="AbortError")return}let r=z("a",{href:URL.createObjectURL(n),download:e});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3),Ke(`Archivo ${e} descargado`)}function _m(){let{texto:i,sugerencias:e}=cs(Ee),t=i;e.length&&(t+=`

---
SUGERENCIAS DE LA APP (NO TRANSCRIBIR, SOLO REFERENCIA):
${e.map(r=>`- ${r}`).join(`
`)}`);let n=hh(Ee);n.length&&(t+=`

---
RECORDATORIOS / PENDIENTES (NO TRANSCRIBIR):
${zf(n)}`),vm(t.replace(/\n/g,`\r
`),gm("txt"),"text/plain")}$("#btnExportarTxt").addEventListener("click",_m);$("#btnExportarTxtCierre").addEventListener("click",_m);$("#btnExportarJson").addEventListener("click",()=>{vm(JSON.stringify(Ee,null,1),gm("json"),"application/json")});$("#inImportar").addEventListener("change",async i=>{let e=i.target.files[0];if(i.target.value="",!!e)try{let t=gh(JSON.parse(await e.text()));if(!t)throw new Error("formato");if(!confirm(`\xBFAbrir el hecho importado${t.numeroActa?` (Acta ${t.numeroActa})`:""}? El hecho actual se guarda en el historial.`))return;Nh(t),$("#modalHechos").close(),Ke("Respaldo importado")}catch{Ke("El archivo no es un respaldo v\xE1lido de la app")}});var ym=i=>!oi(i.lugar)||i.vehiculos.some(e=>e.danos.length||Object.values(e.datos).some(Boolean)||Object.keys(e.evidencias||{}).length);function Nh(i){ym(Ee)&&mh(Ee),Ee=i,An=!1,ar=!1,document.body.classList.remove("modo-cierre","modo-lugar"),bt(),Vn(),gs(),_l(),ms(),um()?gl():jn(ml())}function _l(){$("#inNumeroActa").value=Ee.numeroActa||"";let i=us(),e=$("#listaHistorial");if(!i.length)return e.replaceChildren(z("li",{className:"vacia"},"Todav\xEDa no hay hechos guardados."));e.replaceChildren(...i.map(t=>{let n=new Date(t.guardado).toLocaleString("es-AR",{dateStyle:"short",timeStyle:"short"}),r=t.id===Ee.id,a=z("button",{type:"button",title:"Abrir"},r?"\u25CF":"\u{1F4C2}");a.disabled=r,a.addEventListener("click",()=>{if(!confirm(`\xBFAbrir el hecho ${t.numeroActa||"sin n\xFAmero"}? El actual se guarda en el historial.`))return;let o=gh(JSON.parse(JSON.stringify(t.hecho)));if(!o)return Ke("Ese hecho del historial est\xE1 da\xF1ado y no se puede abrir");Nh(o),$("#modalHechos").close(),Ke("Hecho abierto")});let s=z("button",{type:"button",title:"Eliminar"},"\u{1F5D1}");return s.addEventListener("click",()=>{confirm(r?"\xBFQuitar este hecho del historial? (sigue abierto en la app)":"\xBFEliminar este hecho del historial y sus fotos?")&&(jf(t.id),r||qf(t.id).catch(()=>{}),_l())}),z("li",{},z("div",{className:"txt"},z("strong",{},t.numeroActa?`Acta ${t.numeroActa}`:"Sin N\xB0 de acta"),r?" (abierto)":"",z("br"),z("small",{},`${n} \xB7 \xC1reas ${t.vehiculos} \xB7 ${t.danos} da\xF1os`)),a,s)}))}$("#btnHechos").addEventListener("click",()=>{_l(),$("#modalHechos").showModal()});$("#inNumeroActa").addEventListener("input",i=>{Ee.numeroActa=i.target.value.trim(),bt(),Gn()});$("#btnGuardarHist").addEventListener("click",()=>{Ke(mh(Ee)?"Hecho guardado en el historial":"\u26A0 No se pudo guardar"),_l()});$("#btnNuevoHecho").addEventListener("click",()=>{if(!confirm("\xBFEmpezar un hecho nuevo? El actual queda guardado en el historial."))return;let i=Ee.prefs,e=ph();e.prefs=i,Nh(e),$("#modalHechos").close(),Ke("Hecho nuevo: empez\xE1 por el Lugar del hecho")});function Hn({titulo:i,definicion:e,consejo:t,svg:n,extra:r,confirmar:a=!1}){let s=$("#modalRef");s.open&&s.close(),$("#refTitulo").textContent=i,$("#refDefinicion").textContent=e||"",$("#refConsejo").textContent=t?`\u{1F4A1} ${t}`:"",$("#refConsejo").classList.toggle("oculto",!t);let o=$("#refIlustracion");return o.classList.toggle("oculto",!n),o.innerHTML=n||"",$("#refExtra").replaceChildren(...r||[]),$("#refNoMostrarWrap").classList.toggle("oculto",!a),$("#refNoMostrar").checked=!1,$("#refCancelar").classList.toggle("oculto",!a),$("#refAceptar").textContent=a?"Coincide \xB7 Aceptar":"Cerrar",s.returnValue="",s.showModal(),s.scrollTop=0,new Promise(l=>{s.addEventListener("close",()=>{a&&$("#refNoMostrar").checked&&(Ee.prefs.refAuto=!1,bt()),l(s.returnValue==="aceptar")},{once:!0})})}function xm(i,e){var r,a;let t=Xr[i],n=Hn({titulo:t.nombre,definicion:t.definicion,consejo:t.consejo,svg:(a=(r=ih)[i])==null?void 0:a.call(r),confirmar:e,extra:[z("div",{id:"refPropia",className:"ref-propia"})]});return wh(i),n}async function wh(i){let e=$("#refPropia");if(!e)return;let t=await Yf(i).catch(()=>null),n=$("#refIlustracion"),r=z("input",{type:"file",accept:"image/*",hidden:!0});r.addEventListener("change",async()=>{let s=r.files[0];s&&(await Xf(i,s),yh(),Ke("Tu foto qued\xF3 como referencia de este da\xF1o"),wh(i))});let a=z("label",{className:"btn-sec chico archivo"},t?"\u{1F4F7} Cambiar mi foto":"\u{1F4F7} Usar mi foto como referencia",r);if(t){let s=URL.createObjectURL(t.blob);n.classList.remove("oculto"),n.replaceChildren(z("img",{src:s,alt:"Referencia propia"}));let o=z("button",{type:"button",className:"btn-sec chico"},"\u21A9 Volver a la ilustraci\xF3n");o.addEventListener("click",async()=>{var l,c;await Zf(i),n.innerHTML=((c=(l=ih)[i])==null?void 0:c.call(l))||"",wh(i)}),e.replaceChildren(z("p",{className:"nota"},"\u{1F4CC} Mostrando tu foto de referencia (solo en este tel\xE9fono)."),z("div",{className:"acciones"},a,o))}else e.replaceChildren(z("div",{className:"acciones"},a))}function Vv(){let i=Object.entries(th.niveles).map(([e,t])=>z("div",{className:"nivel"},z("h4",{},t.titulo),fl("ilustracion chica",Af[e]()),z("p",{},t.criterio),z("p",{className:"nota"},`Ej.: ${t.ejemplos}`)));Hn({titulo:"Gu\xEDa de magnitud (orientativa)",extra:i,definicion:th.fundamento})}function jv(){let i=el.casos.map(([e,t])=>z("div",{className:"nivel"},fl("ilustracion",rh[e]()),z("p",{},t)));Hn({titulo:"\xBFC\xF3mo determino el sentido?",extra:[z("p",{className:"consejo"},`\u{1F4A1} ${el.intro}`),...i]})}function Wv(){let i=Qo.claves.map(([e,t])=>z("div",{className:"nivel"},z("h4",{},On[e].nombre),z("p",{},t)));Hn({titulo:"\xBFC\xF3mo determino el origen?",extra:[z("p",{className:"consejo"},`\u{1F4A1} ${Qo.intro}`),...i]})}var Eh=new Map;async function $v(i){if(Eh.has(i))return Eh.get(i);let e=await _h(i).catch(()=>null),t=e?URL.createObjectURL(e.blob):null;return Eh.set(i,t),t}function bm(i,e){let t=z("div",{className:"mini-foto"});if($v(i).then(n=>{t.prepend(n?z("img",{src:n,alt:"Foto del da\xF1o",loading:"lazy"}):z("span",{},"Foto no disponible en este tel\xE9fono"))}),e){let n=z("button",{type:"button",title:"Quitar foto"},"\u2715");n.addEventListener("click",e),t.append(n)}return t}function qv(i){let e=z("input",{type:"file",accept:"image/*",multiple:!0,hidden:!0});e.setAttribute("capture","environment"),e.addEventListener("change",async()=>{let n=[...e.files];if(e.value="",!(!n.length||!ye)){Ke(n.length>1?`Guardando ${n.length} fotos\u2026`:"Guardando foto\u2026");for(let r of n)try{let a=await $f(r,{hechoId:Ee.id,area:lt().area,pieza:i.id});i.fotos.push(a),ye==null||ye.fotosTomadas.add(a)}catch(a){console.error(a),Ke("\u26A0 No se pudo guardar la foto (\xBFfalta espacio en el tel\xE9fono?)")}yh(),zt()}});let t=z("label",{className:"btn-sec chico archivo"},`\u{1F4F7} Foto del da\xF1o${i.fotos.length?` (${i.fotos.length})`:""}`,e);return z("div",{className:"campo"},z("div",{className:"leyenda-campo"},"Fotos ",z("small",{},"(certifican el da\xF1o \xB7 quedan solo en el tel\xE9fono)")),z("div",{className:"fotos"},...i.fotos.map(n=>bm(n,()=>{i.fotos=i.fotos.filter(r=>r!==n),zt()})),t))}function Xv(i,e){var t;Hn({titulo:`\u{1F4F7} ${((t=e[i.pieza])==null?void 0:t.nombre)||i.pieza}`,extra:[z("div",{className:"fotos grandes"},...i.fotos.map(n=>bm(n)))]})}function Yv(){return Ee.vehiculos.reduce((i,e)=>i+e.danos.reduce((t,n)=>{var r;return t+(((r=n.fotos)==null?void 0:r.length)||0)},0),0)}$("#btnExportarFotos").addEventListener("click",async()=>{var t;let i=[],e=(Ee.numeroActa?`ARA_${Ee.numeroActa}`:"ARA").replace(/[^\w.-]+/g,"_");for(let n of Ee.vehiculos)for(let r of n.danos)for(let[a,s]of(r.fotos||[]).entries()){let o=await _h(s).catch(()=>null);o&&i.push(new File([o.blob],`${e}_Area${n.area}_${r.pieza}_${a+1}.jpg`,{type:"image/jpeg"}))}if(!i.length)return Ke("No hay fotos de da\xF1os en este hecho");if((t=navigator.canShare)!=null&&t.call(navigator,{files:i}))try{await navigator.share({files:i,title:`Fotos ${e}`});return}catch(n){if(n.name==="AbortError")return}for(let n of i){let r=z("a",{href:URL.createObjectURL(n),download:n.name});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3)}Ke(`${i.length} foto(s) descargada(s)`)});var Sm="sgvial.perfil",Oh=()=>{try{return JSON.parse(localStorage.getItem(Sm)||"{}")}catch{return{}}},Zv=i=>{try{localStorage.setItem(Sm,JSON.stringify(i))}catch{}};function Kv(){let i=(Oh().dependencia||"").replace(/\D/g,"");if(!i)return $("#modalHechos").open||$("#btnHechos").click(),$("#inDependencia").focus(),Ke("Carg\xE1 primero el c\xF3digo de dependencia (ej.: 08 para La Plata)");let e=new Date().getFullYear(),t=`44${i.padStart(2,"0")}`,n=[Ee,...us().map(a=>a.hecho)].map(a=>((a==null?void 0:a.numeroActa)||"").match(new RegExp(`^${t}-(\\d+)-${e}$`))).filter(Boolean).map(a=>Number(a[1])),r=(n.length?Math.max(...n):0)+1;Ee.numeroActa=`${t}-${String(r).padStart(5,"0")}-${e}`,bt(),$("#inNumeroActa").value=Ee.numeroActa,$("#inNumeroActaCierre").value=Ee.numeroActa,Gn(),An&&aa(),Ke(`N\xB0 sugerido: ${Ee.numeroActa} (verific\xE1 el correlativo de tu dependencia)`)}document.querySelectorAll("[data-sugerir-acta]").forEach(i=>i.addEventListener("click",Kv));$("#inDependencia").value=Oh().dependencia||"";$("#inDependencia").addEventListener("input",i=>Zv({...Oh(),dependencia:i.target.value.replace(/\D/g,"")}));var yl="sgvial.bienvenida",Dh="sgvial.version",Rh=i=>{try{return localStorage.getItem(i)}catch{return null}},pl=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},rr=0;function xl(){rr=0,Mm();let i=$("#modalBienvenida");i.open||i.showModal()}function Mm(){let i=na[rr];$("#bvIcono").textContent=i.icono,$("#bvTitulo").textContent=i.titulo,$("#bvTexto").textContent=i.texto,$("#bvNota").textContent=i.nota||"",$("#bvNota").classList.toggle("oculto",!i.nota),$("#bvPuntos").replaceChildren(...na.map((e,t)=>z("i",{className:t===rr?"activo":""}))),$("#bvSiguiente").textContent=rr===na.length-1?"Empezar \u2713":"Siguiente \u2192",$("#bvSaltar").classList.toggle("oculto",rr===na.length-1)}function Em(){pl(yl,"1"),pl(Dh,li),$("#modalBienvenida").close()}$("#bvSiguiente").addEventListener("click",()=>{rr<na.length-1?(rr++,Mm()):Em()});$("#bvSaltar").addEventListener("click",Em);$("#modalBienvenida").addEventListener("cancel",()=>pl(yl,"1"));function Am(){pl(Dh,li),Hn({titulo:`\u{1F195} Novedades \u2014 versi\xF3n ${li}`,extra:Jf.map(i=>z("div",{className:"nivel"},z("h4",{},`Versi\xF3n ${i.version} \xB7 ${i.fecha}`),z("ul",{},...i.cambios.map(e=>z("li",{},e)))))})}function Jv(){let i=z("a",{href:hs,target:"_blank",rel:"noopener"},hs),e=z("button",{type:"button",className:"btn-pri"},"\u2197 Enviar el link");e.addEventListener("click",async()=>{let t={title:"SGVial \xB7 Sistema Gu\xEDa Vial",text:"Ayuda memoria para el Acta A.R.A. Abrilo e instalalo:",url:hs};if(navigator.share)try{await navigator.share(t)}catch{}else await Ih(hs),Ke("Link copiado")}),Hn({titulo:"\u{1F4F2} Compartir la app",definicion:'El otro perito escanea el QR (o abre el link) y elige "Instalar app" o "Agregar a pantalla de inicio".',extra:[z("div",{className:"qr"},z("img",{src:"img/qr-app.svg",alt:"C\xF3digo QR de SGVial"})),z("p",{className:"link-app"},i),e]})}$("#btnAyuda").addEventListener("click",()=>{$("#listaFaq").replaceChildren(...Kf.map(([i,e])=>z("details",{},z("summary",{},i),z("p",{},e)))),$("#acercaDe").textContent=`SGVial \xB7 Sistema Gu\xEDa Vial \u2014 versi\xF3n ${li}. Herramienta de apoyo basada en el Instructivo de Actuaci\xF3n de Accidentolog\xEDa Vial (2023), la clasificaci\xF3n de colisiones de L\xF3pez-Mu\xF1iz Go\xF1i y la Ley Nacional de Tr\xE1nsito 24.449. No reemplaza el criterio del perito. Los datos quedan solo en este tel\xE9fono.`,$("#modalAyuda").showModal()});$("#btnVerBienvenida").addEventListener("click",()=>{$("#modalAyuda").close(),xl()});$("#btnMisDatos").addEventListener("click",()=>{$("#modalAyuda").close(),wm(!1)});var Tm={jerarquia:"#regJerarquia",nombre:"#regNombre",legajo:"#regLegajo",dependencia:"#regDependencia",contacto:"#regContacto"},Uh=!1;function wm(i){Uh=i;let e=ia()||{};Object.entries(Tm).forEach(([n,r])=>{$(r).value=e[n]||""}),$("#regAcepto").checked=!i,$("#regAviso").textContent=`Acepto que estos datos se env\xEDen a ${em} solo para el registro de usuarios de SGVial. No se env\xEDa ning\xFAn dato de los hechos, da\xF1os ni fotos.`,$("#regTitulo").textContent=i?"Registro de usuario":"\u{1F464} Mis datos de usuario",$("#regIntro").textContent=i?"Para usar SGVial registrate una sola vez. Si no ten\xE9s se\xF1al, se env\xEDa despu\xE9s autom\xE1ticamente.":"Pod\xE9s corregir tus datos: se vuelven a enviar.",$("#regCancelar").classList.toggle("oculto",i),$("#btnRegistrar").textContent=i?"Registrarme y empezar":"Guardar mis datos";let t=$("#modalRegistro");t.open||t.showModal()}$("#modalRegistro").addEventListener("cancel",i=>{Uh&&i.preventDefault()});$("#regCancelar").addEventListener("click",()=>$("#modalRegistro").close());$("#formRegistro").addEventListener("submit",async i=>{i.preventDefault();let e=Object.fromEntries(Object.entries(Tm).map(([r,a])=>[r,$(a).value.trim()]));if(Object.entries(e).find(([,r])=>!r))return Ke("Complet\xE1 todos los datos");if(!$("#regAcepto").checked)return Ke("Ten\xE9s que aceptar el aviso para registrarte");im(e),$("#modalRegistro").close();let n=await ol();Ke(n?"\u2705 Registro enviado":"Registro guardado: se enviar\xE1 cuando haya se\xF1al"),ll().catch(()=>{}),Uh&&!Rh(yl)&&xl()});$("#btnVerNovedades").addEventListener("click",()=>{$("#modalAyuda").close(),Am()});$("#btnCompartirApp").addEventListener("click",()=>{$("#modalAyuda").close(),Jv()});function jn(i){document.querySelectorAll("#pestanasArea button").forEach(e=>e.classList.toggle("activa",e.dataset.tab===i)),document.querySelectorAll(".tab").forEach(e=>e.classList.toggle("oculto",e.id!==`tab-${i}`)),i==="cierre"&&aa(),i==="lugar"&&Hv()}document.querySelectorAll("#pestanasArea button").forEach(i=>i.addEventListener("click",()=>jn(i.dataset.tab)));var lm;function Ke(i){let e=$("#toast");e.textContent=i,e.classList.add("visible"),clearTimeout(lm),lm=setTimeout(()=>e.classList.remove("visible"),2800)}function gs(){Gn(),Ph(),mm(),Bv()}gs();um()?gl():jn(ml());ms();ia()?Rh(yl)?Rh(Dh)!==li&&Am():xl():wm(!0);ol().then(()=>ll()).catch(()=>{});addEventListener("online",()=>{ol().then(()=>ll()).catch(()=>{})});try{"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(i=>console.warn("Service worker:",i))}catch(i){console.warn("Service worker no disponible:",i)}window.__apv={get hecho(){return Ee},elegirPieza:hm,visor:pn,irCierre:Lh,irArea:ra,irLugar:gl,mostrarBienvenida:xl};window.__sgvialLista=!0;(()=>{let i=document.getElementById("errorApp");i&&i.classList.contains("suave")&&(i.hidden=!0);try{sessionStorage.removeItem("sgvialAutoReparacion")}catch{}})();})();
