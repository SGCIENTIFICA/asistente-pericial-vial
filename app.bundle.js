(()=>{function lh(){typeof HTMLDialogElement=="function"&&HTMLDialogElement.prototype.showModal||(document.documentElement.classList.add("sin-dialog"),document.querySelectorAll("dialog").forEach(r=>{let e=null;Object.defineProperty(r,"open",{get:()=>r.hasAttribute("open"),configurable:!0}),r.returnValue="",r.showModal=()=>{r.setAttribute("open","")},r.show=r.showModal,r.close=t=>{r.hasAttribute("open")&&(t!==void 0&&(r.returnValue=t),r.removeAttribute("open"),r.dispatchEvent(new Event("close")))},r.addEventListener("click",t=>{e=t.target.closest("button")}),r.addEventListener("submit",t=>{if((t.target.getAttribute("method")||"").toLowerCase()!=="dialog")return;t.preventDefault();let n=t.submitter||e;r.close(n&&n.value||"")})}))}var Tl="160",zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Yd=1,Wf=2,Fn=3,En=0,Ft=1,Zd=2;var Ti=100;var Al=204,wl=205;var Kd=0,jf=1,qf=2,ai=0,Xf=1,$f=2,Yf=3,Zf=4,Kf=5,Jf=6,ch="attached",Qf="detached",Jd=300,pr=301,fr=302,Rl=303,Cl=304,co=306,Pi=1e3,gn=1001,sa=1002,Et=1003,Es=1004;var ea=1005;var zt=1006,Cc=1007;var Ii=1008;var wi=1009;var Lc=1012,Qd=1013,ii=1014,Bn=1015,oa=1016,ep=1017,tp=1018,Ri=1020;var vn=1023;var Ci=1026,mr=1027;var np=1029;var ip=1031,rp=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,uh=35840,hh=35841,dh=35842,ph=35843,ap=36196,fh=37492,mh=37496,gh=37808,vh=37809,_h=37810,yh=37811,xh=37812,bh=37813,Mh=37814,Sh=37815,Eh=37816,Th=37817,Ah=37818,wh=37819,Rh=37820,Ch=37821,jo=36492,Lh=36494,Ph=36495;var Ih=36284,Nh=36285,Oh=36286;var gr=2300,Ni=2301,qo=2302,Dh=2400,Uh=2401,zh=2402;var sp=0,uo=1,wa=2,op=3e3,Li=3001;var bn="",tt="srgb",vt="srgb-linear",Pc="display-p3",ho="display-p3-linear",Ts="linear",et="srgb",As="rec709",ws="p3";var qi=7680;var Ll=35044;var Fh="300 es",Pl=1035,vr=2e3,Rs=2001,Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,a=n.length;i<a;i++)n[i].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,ur=Math.PI/180,_r=180/Math.PI;function tn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Rt[255&r]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[255&e]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[63&t|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[255&n]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function Il(r,e){return(r%e+e)%e}function ta(r,e,t){return(1-t)*r+t*e}function Nl(r){return(r&r-1)==0&&r!==0}function Cs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Mn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ze(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var po={DEG2RAD:ur,RAD2DEG:_r,generateUUID:tn,clamp:ht,euclideanModulo:Il,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:ta,damp:function(r,e,t,n){return ta(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Il(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Bh=r);let e=Bh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ur},radToDeg:function(r){return r*_r},isPowerOfTwo:Nl,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:Cs,setQuaternionFromProperEuler:function(r,e,t,n,i){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),d=s((e-n)/2),p=a((n-e)/2),m=s((n-e)/2);switch(i){case"XYX":r.set(o*u,c*h,c*d,o*l);break;case"YZY":r.set(c*d,o*u,c*h,o*l);break;case"ZXZ":r.set(c*h,c*d,o*u,o*l);break;case"XZX":r.set(o*u,c*m,c*p,o*l);break;case"YXY":r.set(c*p,o*u,c*m,o*l);break;case"ZYZ":r.set(c*m,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ze,denormalize:Mn},oe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*i+e.x,this.y=a*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class r{constructor(e,t,n,i,a,s,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,c,l)}set(e,t,n,i,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],g=i[0],f=i[3],y=i[6],v=i[1],_=i[4],x=i[7],R=i[2],S=i[5],T=i[8];return a[0]=s*g+o*v+c*R,a[3]=s*f+o*_+c*S,a[6]=s*y+o*x+c*T,a[1]=l*g+u*v+h*R,a[4]=l*f+u*_+h*S,a[7]=l*y+u*x+h*T,a[2]=d*g+p*v+m*R,a[5]=d*f+p*_+m*S,a[8]=d*y+p*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-n*a*u+n*o*c+i*a*l-i*s*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*s-o*l,d=o*c-u*a,p=l*a-s*c,m=t*h+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(o*n-i*s)*g,e[3]=d*g,e[4]=(u*t-i*c)*g,e[5]=(i*a-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(s*t-n*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-i*l,i*c,-i*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new Fe;function lp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function la(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function em(){let r=la("canvas");return r.style.display="block",r}var kh={};function na(r){r in kh||(kh[r]=!0,console.warn(r))}var Hh=new Fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gh=new Fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wa={[vt]:{transfer:Ts,primaries:As,toReference:r=>r,fromReference:r=>r},[tt]:{transfer:et,primaries:As,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ho]:{transfer:Ts,primaries:ws,toReference:r=>r.applyMatrix3(Gh),fromReference:r=>r.applyMatrix3(Hh)},[Pc]:{transfer:et,primaries:ws,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Gh),fromReference:r=>r.applyMatrix3(Hh).convertLinearToSRGB()}},tm=new Set([vt,ho]),Ye={enabled:!0,_workingColorSpace:vt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!tm.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Wa[e].toReference;return(0,Wa[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Wa[r].primaries},getTransfer:function(r){return r===bn?Ts:Wa[r].transfer}};function hr(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function $o(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Xi,Ls=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=la("canvas")),Xi.width=e.width,Xi.height=e.height;let n=Xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=255*hr(a[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*hr(t[n]/255)):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,Ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=tn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(Yo(i[s].image)):a.push(Yo(i[s]))}else a=Yo(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function Yo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ls.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,Lt=class r extends Tn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,a=1006,s=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=tn(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Li?tt:bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tt?Li:op}set encoding(e){na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Li?tt:bn}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=Jd,Lt.DEFAULT_ANISOTROPY=1;var Ke=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],m=c[9],g=c[2],f=c[6],y=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(p+1)/2,R=(y+1)/2,S=(u+d)/4,T=(h+g)/4,O=(m+f)/4;return _>x&&_>R?_<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(_),i=S/n,a=T/n):x>R?x<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),n=S/i,a=O/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=T/a,i=O/a),this.set(n,i,a,t),this}let v=Math.sqrt((f-m)*(f-m)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((l+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Tn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(na("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Li?tt:bn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Lt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ps(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Is=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dl=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,s,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=a[s+0],p=a[s+1],m=a[s+2],g=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=u,void(e[t+3]=h);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(h!==g||c!==d||l!==p||u!==m){let f=1-o,y=c*d+l*p+u*m+h*g,v=y>=0?1:-1,_=1-y*y;if(_>Number.EPSILON){let R=Math.sqrt(_),S=Math.atan2(R,y*v);f=Math.sin(f*S)/R,o=Math.sin(o*S)/R}let x=o*v;if(c=c*f+d*x,l=l*f+p*x,u=u*f+m*x,h=h*f+g*x,f===1-o){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,a,s){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+u*h+c*p-l*d,e[t+1]=c*m+u*d+l*h-o*p,e[t+2]=l*m+u*p+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(a/2),d=c(n/2),p=c(i/2),m=c(a/2);switch(s){case"XYZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"YZX":this._x=d*u*h+l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h-d*p*m;break;case"XZY":this._x=d*u*h-l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(a-l)*p,this._z=(s-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(a+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(a-l)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(s-i)/p,this._x=(a+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+s*o+i*l-a*c,this._y=i*u+s*c+a*o-n*l,this._z=a*u+s*l+n*c-i*o,this._w=s*u-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=s*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(a),n*Math.cos(a),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*i-o*n),u=2*(o*t-a*i),h=2*(a*n-s*t);return this.x=t+c*l+s*h-o*u,this.y=n+c*u+o*l-a*h,this.z=i+c*h+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=i*c-a*o,this.y=a*s-n*c,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zo.copy(this).projectOnVector(e),this.sub(Zo)}reflect(e){return this.sub(Zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zo=new M,Vh=new Pt,It=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,dn):dn.fromBufferAttribute(a,s),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let i=e.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),qa.subVectors(this.max,qr),$i.subVectors(e.a,qr),Yi.subVectors(e.b,qr),Zi.subVectors(e.c,qr),Zn.subVectors(Yi,$i),Kn.subVectors(Zi,Yi),xi.subVectors($i,Zi);let t=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-xi.z,xi.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,xi.z,0,-xi.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-xi.y,xi.x,0];return!!Ko(t,$i,Yi,Zi,qa)&&(t=[1,0,0,0,1,0,0,0,1],!!Ko(t,$i,Yi,Zi,qa)&&(Xa.crossVectors(Zn,Kn),t=[Xa.x,Xa.y,Xa.z],Ko(t,$i,Yi,Zi,qa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(dn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new M,new M,new M,new M,new M,new M,new M,new M],dn=new M,ja=new It,$i=new M,Yi=new M,Zi=new M,Zn=new M,Kn=new M,xi=new M,qr=new M,qa=new M,Xa=new M,bi=new M;function Ko(r,e,t,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){bi.fromArray(r,a);let o=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),u=n.dot(bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var rm=new It,Xr=new M,Jo=new M,Bt=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rm.setFromPoints(e).getCenter(n);let i=0;for(let a=0,s=e.length;a<s;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Jo)),this.expandByPoint(Xr.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new M,Qo=new M,$a=new M,Jn=new M,el=new M,Ya=new M,tl=new M,Hn=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qo.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(Qo);let a=.5*e.distanceTo(t),s=-this.direction.dot($a),o=Jn.dot(this.direction),c=-Jn.dot($a),l=Jn.lengthSq(),u=Math.abs(1-s*s),h,d,p,m;if(u>0)if(h=s*c-o,d=s*o-c,m=a*u,h>=0)if(d>=-m)if(d<=m){let g=1/u;h*=g,d*=g,p=h*(h+s*d+2*o)+d*(s*h+d+2*c)+l}else d=a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*c)+l;else d=-a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-s*a+o)),d=h>0?-a:Math.min(Math.max(-a,-c),a),p=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(h=Math.max(0,-(s*a+o)),d=h>0?a:Math.min(Math.max(-a,-c),a),p=-h*h+d*(d+2*c)+l);else d=s>0?-a:a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Qo).addScaledVector($a,d),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,a=e.radius*e.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),n>s||a>i?null:((a>n||isNaN(n))&&(n=a),(s<i||isNaN(i))&&(i=s),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,i,a){el.subVectors(t,e),Ya.subVectors(n,e),tl.crossVectors(el,Ya);let s,o=this.direction.dot(tl);if(o>0){if(i)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Jn.subVectors(this.origin,e);let c=s*this.direction.dot(Ya.crossVectors(Jn,Ya));if(c<0)return null;let l=s*this.direction.dot(el.cross(Jn));if(l<0||c+l>o)return null;let u=-s*Jn.dot(tl);return u<0?null:this.at(u/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class r{constructor(e,t,n,i,a,s,o,c,l,u,h,d,p,m,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,c,l,u,h,d,p,m,g,f)}set(e,t,n,i,a,s,o,c,l,u,h,d,p,m,g,f){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=a,y[5]=s,y[9]=o,y[13]=c,y[2]=l,y[6]=u,y[10]=h,y[14]=d,y[3]=p,y[7]=m,y[11]=g,y[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ki.setFromMatrixColumn(e,0).length(),a=1/Ki.setFromMatrixColumn(e,1).length(),s=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=s*u,p=s*h,m=o*u,g=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,m=l*u,g=l*h;t[0]=d+g*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,m=l*u,g=l*h;t[0]=d-g*o,t[4]=-s*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*u,t[9]=g-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*u,p=s*h,m=o*u,g=o*h;t[0]=c*u,t[4]=m*l-p,t[8]=d*l+g,t[1]=c*h,t[5]=g*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,m=o*c,g=o*l;t[0]=c*u,t[4]=g-d*h,t[8]=m*h+p,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+m,t[10]=d-g*h}else if(e.order==="XZY"){let d=s*c,p=s*l,m=o*c,g=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+g,t[5]=s*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,sm)}lookAt(e,t,n){let i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Qn.crossVectors(n,Wt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Qn.crossVectors(n,Wt)),Qn.normalize(),Za.crossVectors(Wt,Qn),i[0]=Qn.x,i[4]=Za.x,i[8]=Wt.x,i[1]=Qn.y,i[5]=Za.y,i[9]=Wt.y,i[2]=Qn.z,i[6]=Za.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],g=n[6],f=n[10],y=n[14],v=n[3],_=n[7],x=n[11],R=n[15],S=i[0],T=i[4],O=i[8],I=i[12],U=i[1],Z=i[5],C=i[9],j=i[13],V=i[2],ue=i[6],ve=i[10],se=i[14],Y=i[3],ie=i[7],B=i[11],ee=i[15];return a[0]=s*S+o*U+c*V+l*Y,a[4]=s*T+o*Z+c*ue+l*ie,a[8]=s*O+o*C+c*ve+l*B,a[12]=s*I+o*j+c*se+l*ee,a[1]=u*S+h*U+d*V+p*Y,a[5]=u*T+h*Z+d*ue+p*ie,a[9]=u*O+h*C+d*ve+p*B,a[13]=u*I+h*j+d*se+p*ee,a[2]=m*S+g*U+f*V+y*Y,a[6]=m*T+g*Z+f*ue+y*ie,a[10]=m*O+g*C+f*ve+y*B,a[14]=m*I+g*j+f*se+y*ee,a[3]=v*S+_*U+x*V+R*Y,a[7]=v*T+_*Z+x*ue+R*ie,a[11]=v*O+_*C+x*ve+R*B,a[15]=v*I+_*j+x*se+R*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14];return e[3]*(+a*c*h-i*l*h-a*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+a*s*d-i*s*p+i*l*u-a*c*u)+e[11]*(+t*l*h-t*o*p-a*s*h+n*s*p+a*o*u-n*l*u)+e[15]*(-i*o*u-t*c*h+t*o*d+i*s*h-n*s*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],y=e[15],v=h*f*l-g*d*l+g*c*p-o*f*p-h*c*y+o*d*y,_=m*d*l-u*f*l-m*c*p+s*f*p+u*c*y-s*d*y,x=u*g*l-m*h*l+m*o*p-s*g*p-u*o*y+s*h*y,R=m*h*c-u*g*c-m*o*d+s*g*d+u*o*f-s*h*f,S=t*v+n*_+i*x+a*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=v*T,e[1]=(g*d*a-h*f*a-g*i*p+n*f*p+h*i*y-n*d*y)*T,e[2]=(o*f*a-g*c*a+g*i*l-n*f*l-o*i*y+n*c*y)*T,e[3]=(h*c*a-o*d*a-h*i*l+n*d*l+o*i*p-n*c*p)*T,e[4]=_*T,e[5]=(u*f*a-m*d*a+m*i*p-t*f*p-u*i*y+t*d*y)*T,e[6]=(m*c*a-s*f*a-m*i*l+t*f*l+s*i*y-t*c*y)*T,e[7]=(s*d*a-u*c*a+u*i*l-t*d*l-s*i*p+t*c*p)*T,e[8]=x*T,e[9]=(m*h*a-u*g*a-m*n*p+t*g*p+u*n*y-t*h*y)*T,e[10]=(s*g*a-m*o*a+m*n*l-t*g*l-s*n*y+t*o*y)*T,e[11]=(u*o*a-s*h*a-u*n*l+t*h*l+s*n*p-t*o*p)*T,e[12]=R*T,e[13]=(u*g*i-m*h*i+m*n*d-t*g*d-u*n*f+t*h*f)*T,e[14]=(m*o*i-s*g*i-m*n*c+t*g*c+s*n*f-t*o*f)*T,e[15]=(s*h*i-u*o*i+u*n*c-t*h*c-s*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*s,0,l*c-i*o,u*c+i*s,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,s){return this.set(1,n,a,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,h=o+o,d=a*l,p=a*u,m=a*h,g=s*u,f=s*h,y=o*h,v=c*l,_=c*u,x=c*h,R=n.x,S=n.y,T=n.z;return i[0]=(1-(g+y))*R,i[1]=(p+x)*R,i[2]=(m-_)*R,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(d+y))*S,i[6]=(f+v)*S,i[7]=0,i[8]=(m+_)*T,i[9]=(f-v)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,a=Ki.set(i[0],i[1],i[2]).length(),s=Ki.set(i[4],i[5],i[6]).length(),o=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],pn.copy(this);let c=1/a,l=1/s,u=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=l,pn.elements[5]*=l,pn.elements[6]*=l,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,i,a,s,o=2e3){let c=this.elements,l=2*a/(t-e),u=2*a/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(o===vr)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Rs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,s,o=2e3){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(s-a),d=(t+e)*l,p=(n+i)*u,m,g;if(o===vr)m=(s+a)*h,g=-2*h;else{if(o!==Rs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*h,g=-1*h}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new M,pn=new we,am=new M(0,0,0),sm=new M(1,1,1),Qn=new M,Za=new M,Wt=new M,Wh=new we,jh=new Pt,Ns=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],s=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},om=0,qh=new M,Ji=new Pt,On=new we,Ka=new M,$r=new M,lm=new M,cm=new Pt,Xh=new M(1,0,0),$h=new M(0,1,0),Yh=new M(0,0,1),um={type:"added"},hm={type:"removed"},ot=class r extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new M,t=new Ns,n=new Pt,i=new M(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new Fe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis($h,e)}rotateZ(e){return this.rotateOnAxis(Yh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis($h,e)}translateZ(e){return this.translateOnAxis(Yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt($r,Ka,this.up):On.lookAt(Ka,$r,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(On),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(um)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let a=t[n];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let a=0,s=i.length;a<s;a++){let o=i[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ot.DEFAULT_UP=new M(0,1,0),ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new M,Dn=new M,nl=new M,Un=new M,Qi=new M,er=new M,Zh=new M,il=new M,rl=new M,al=new M,Ja=!1,Ai=class r{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){fn.subVectors(i,t),Dn.subVectors(n,t),nl.subVectors(e,t);let s=fn.dot(fn),o=fn.dot(Dn),c=fn.dot(nl),l=Dn.dot(Dn),u=Dn.dot(nl),h=s*l-o*o;if(h===0)return a.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,m=(s*u-o*c)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)!==null&&Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getUV(e,t,n,i,a,s,o,c){return Ja===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ja=!0),this.getInterpolation(e,t,n,i,a,s,o,c)}static getInterpolation(e,t,n,i,a,s,o,c){return this.getBarycoord(e,t,n,i,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Un.x),c.addScaledVector(s,Un.y),c.addScaledVector(o,Un.z),c)}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Dn.subVectors(e,t),fn.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),.5*fn.cross(Dn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,a){return Ja===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ja=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}getInterpolation(e,t,n,i,a){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,s,o;Qi.subVectors(i,n),er.subVectors(a,n),il.subVectors(e,n);let c=Qi.dot(il),l=er.dot(il);if(c<=0&&l<=0)return t.copy(n);rl.subVectors(e,i);let u=Qi.dot(rl),h=er.dot(rl);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(n).addScaledVector(Qi,s);al.subVectors(e,a);let p=Qi.dot(al),m=er.dot(al);if(m>=0&&p<=m)return t.copy(a);let g=p*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(er,o);let f=u*m-p*h;if(f<=0&&h-u>=0&&p-m>=0)return Zh.subVectors(a,i),o=(h-u)/(h-u+(p-m)),t.copy(i).addScaledVector(Zh,o);let y=1/(f+g+d);return s=g*y,o=d*y,t.copy(n).addScaledVector(Qi,s).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function sl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Il(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=sl(s,a,e+1/3),this.g=sl(s,a,e),this.b=sl(s,a,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=tt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return Ye.fromWorkingColorSpace(Ct.copy(this),e),65536*Math.round(ht(255*Ct.r,0,255))+256*Math.round(ht(255*Ct.g,0,255))+Math.round(ht(255*Ct.b,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Ct.copy(this),t);let n=Ct.r,i=Ct.g,a=Ct.b,s=Math.max(n,i,a),o=Math.min(n,i,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let h=s-o;switch(l=u<=.5?h/(s+o):h/(2-s-o),s){case n:c=(i-a)/h+(i<a?6:0);break;case i:c=(a-n)/h+2;break;case a:c=(n-i)/h+4}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=tt){Ye.fromWorkingColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,i=Ct.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Qa);let n=ta(ei.h,Qa.h,t),i=ta(ei.s,Qa.s,t),a=ta(ei.l,Qa.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Ae;Ae.NAMES=cp;var dm=0,qt=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=1,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=wl,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=i(e.textures),s=i(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rv=pm();function pm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;!(8388608&l);)l<<=1,u-=8388608;l&=-8388609,u+=947912704,a[c]=l|u}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}var ut=new M,es=new oe,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix3(e),this.setXY(t,es.x,es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ze(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array),a=Ze(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}};var Os=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ds=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var fm=0,Qt=new we,ol=new ot,tr=new M,jt=new It,Yr=new It,bt=new M,nt=class r extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lp(e)?Ds:Os)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Fe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Pe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];jt.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new M,1/0);if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(jt.min,Yr.min),jt.expandByPoint(bt),bt.addVectors(jt.max,Yr.max),jt.expandByPoint(bt)):(jt.expandByPoint(Yr.min),jt.expandByPoint(Yr.max))}jt.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)bt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(bt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)bt.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(e,l),bt.add(tr)),i=Math.max(i,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,a=t.normal.array,s=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let U=0;U<o;U++)l[U]=new M,u[U]=new M;let h=new M,d=new M,p=new M,m=new oe,g=new oe,f=new oe,y=new M,v=new M;function _(U,Z,C){h.fromArray(i,3*U),d.fromArray(i,3*Z),p.fromArray(i,3*C),m.fromArray(s,2*U),g.fromArray(s,2*Z),f.fromArray(s,2*C),d.sub(h),p.sub(h),g.sub(m),f.sub(m);let j=1/(g.x*f.y-f.x*g.y);isFinite(j)&&(y.copy(d).multiplyScalar(f.y).addScaledVector(p,-g.y).multiplyScalar(j),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-f.x).multiplyScalar(j),l[U].add(y),l[Z].add(y),l[C].add(y),u[U].add(v),u[Z].add(v),u[C].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let U=0,Z=x.length;U<Z;++U){let C=x[U],j=C.start;for(let V=j,ue=j+C.count;V<ue;V+=3)_(n[V+0],n[V+1],n[V+2])}let R=new M,S=new M,T=new M,O=new M;function I(U){T.fromArray(a,3*U),O.copy(T);let Z=l[U];R.copy(Z),R.sub(T.multiplyScalar(T.dot(Z))).normalize(),S.crossVectors(O,Z);let C=S.dot(u[U])<0?-1:1;c[4*U]=R.x,c[4*U+1]=R.y,c[4*U+2]=R.z,c[4*U+3]=C}for(let U=0,Z=x.length;U<Z;++U){let C=x[U],j=C.start;for(let V=j,ue=j+C.count;V<ue;V+=3)I(n[V+0]),I(n[V+1]),I(n[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new M,a=new M,s=new M,o=new M,c=new M,l=new M,u=new M,h=new M;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),u.subVectors(s,a),h.subVectors(i,a),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),h.subVectors(i,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,m=0;for(let g=0,f=c.length;g<f;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*u;for(let y=0;y<u;y++)d[m++]=l[p++]}return new gt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,h=l.length;u<h;u++){let d=e(l[u],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],h=a[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new we,Mi=new Hn,ts=new Bt,Jh=new M,nr=new M,ir=new M,rr=new M,ll=new M,ns=new M,is=new oe,rs=new oe,as=new oe,Qh=new M,ed=new M,td=new M,ss=new M,os=new M,dt=class extends ot{constructor(e=new nt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){ns.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let u=o[c],h=a[c];u!==0&&(ll.fromBufferAttribute(h,e),s?ns.addScaledVector(ll,u):ns.addScaledVector(ll.sub(t),u))}t.add(ns)}return t}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(a),Mi.copy(e.ray).recast(e.near),ts.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(ts,Jh)===null||Mi.origin.distanceToSquared(Jh)>(e.far-e.near)**2))return;Kh.copy(a).invert(),Mi.copy(e.ray).applyMatrix4(Kh),n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Mi)}}_computeIntersections(e,t,n){let i,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],y=s[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)i=ls(this,y,e,n,l,u,h,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)i=ls(this,s,e,n,l,u,h,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],y=s[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)i=ls(this,y,e,n,l,u,h,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);m<g;m+=3)i=ls(this,s,e,n,l,u,h,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function ls(r,e,t,n,i,a,s,o,c,l){r.getVertexPosition(o,nr),r.getVertexPosition(c,ir),r.getVertexPosition(l,rr);let u=function(h,d,p,m,g,f,y,v){let _;if(_=d.side===Ft?m.intersectTriangle(y,f,g,!0,v):m.intersectTriangle(g,f,y,d.side===En,v),_===null)return null;os.copy(v),os.applyMatrix4(h.matrixWorld);let x=p.ray.origin.distanceTo(os);return x<p.near||x>p.far?null:{distance:x,point:os.clone(),object:h}}(r,e,t,n,nr,ir,rr,ss);if(u){i&&(is.fromBufferAttribute(i,o),rs.fromBufferAttribute(i,c),as.fromBufferAttribute(i,l),u.uv=Ai.getInterpolation(ss,nr,ir,rr,is,rs,as,new oe)),a&&(is.fromBufferAttribute(a,o),rs.fromBufferAttribute(a,c),as.fromBufferAttribute(a,l),u.uv1=Ai.getInterpolation(ss,nr,ir,rr,is,rs,as,new oe),u.uv2=u.uv1),s&&(Qh.fromBufferAttribute(s,o),ed.fromBufferAttribute(s,c),td.fromBufferAttribute(s,l),u.normal=Ai.getInterpolation(ss,nr,ir,rr,Qh,ed,td,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new M,materialIndex:0};Ai.getNormal(nr,ir,rr,h.normal),u.face=h}return u}var yr=class r extends nt{constructor(e=1,t=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=0,p=0;function m(g,f,y,v,_,x,R,S,T,O,I){let U=x/T,Z=R/O,C=x/2,j=R/2,V=S/2,ue=T+1,ve=O+1,se=0,Y=0,ie=new M;for(let B=0;B<ve;B++){let ee=B*Z-j;for(let fe=0;fe<ue;fe++){let A=fe*U-C;ie[g]=A*v,ie[f]=ee*_,ie[y]=V,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[f]=0,ie[y]=S>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(fe/T),h.push(1-B/O),se+=1}}for(let B=0;B<O;B++)for(let ee=0;ee<T;ee++){let fe=d+ee+ue*B,A=d+ee+ue*(B+1),E=d+(ee+1)+ue*(B+1),z=d+(ee+1)+ue*B;c.push(fe,A,z),c.push(A,E,z),Y+=6}o.addGroup(p,Y,I),p+=Y,d+=se}m("z","y","x",-1,-1,n,t,e,s,a,0),m("z","y","x",1,-1,n,t,-e,s,a,1),m("x","z","y",1,1,e,n,t,i,s,2),m("x","z","y",1,-1,e,n,-t,i,s,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(r){let e={};for(let t=0;t<r.length;t++){let n=xr(r[t]);for(let i in n)e[i]=n[i]}return e}function up(r){return r.getRenderTarget()===null?r.outputColorSpace:Ye.workingColorSpace}var mm={clone:xr,merge:Ot},Gn=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ua=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=vr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mt=class extends ua{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*_r*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ur*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*_r*Math.atan(Math.tan(.5*ur*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ur*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*i/c,t-=s.offsetY*n/l,i*=s.width/c,n*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ar=-90,Ul=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(ar,1,e,t);i.layers=this.layers,this.add(i);let a=new mt(ar,1,e,t);a.layers=this.layers,this.add(a);let s=new mt(ar,1,e,t);s.layers=this.layers,this.add(s);let o=new mt(ar,1,e,t);o.layers=this.layers,this.add(o);let c=new mt(ar,1,e,t);c.layers=this.layers,this.add(c);let l=new mt(ar,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===vr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Rs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Us=class extends Lt{constructor(e,t,n,i,a,s,o,c,l,u){super(e=e!==void 0?e:[],t=t!==void 0?t:pr,n,i,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(na("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Li?tt:bn),this.texture=new Us(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yr(5,5,5),a=new Gn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:0});a.uniforms.tEquirect.value=t;let s=new dt(i,a),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=zt),new Ul(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(a)}},cl=new M,gm=new M,vm=new Fe,mn=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cl.subVectors(n,t).cross(gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),i=this.coplanarPoint(cl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Bt,cs=new M,br=class{constructor(e=new mn,t=new mn,n=new mn,i=new mn,a=new mn,s=new mn){this.planes=[e,t,n,i,a,s]}set(e,t,n,i,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,a=i[0],s=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],p=i[8],m=i[9],g=i[10],f=i[11],y=i[12],v=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-a,d-l,f-p,x-y).normalize(),n[1].setComponents(c+a,d+l,f+p,x+y).normalize(),n[2].setComponents(c+s,d+u,f+m,x+v).normalize(),n[3].setComponents(c-s,d-u,f-m,x-v).normalize(),n[4].setComponents(c-o,d-h,f-g,x-_).normalize(),t===vr)n[5].setComponents(c+o,d+h,f+g,x+_).normalize();else{if(t!==Rs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,h,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(cs.x=i.normal.x>0?e.max.x:e.min.x,cs.y=i.normal.y>0?e.max.y:e.min.y,cs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hp(){let r=null,e=!1,t=null,n=null;function i(a,s){t(a,s),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function _m(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);a&&(r.deleteBuffer(a.buffer),n.delete(i))},update:function(i,a){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);if(s===void 0)n.set(i,function(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(c,d),r.bufferData(c,l,u),o.onUploadCallback(),l instanceof Float32Array)p=r.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}(i,a));else if(s.version<i.version){if(s.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let u=c.array,h=c._updateRange,d=c.updateRanges;if(r.bindBuffer(l,o),h.count===-1&&d.length===0&&r.bufferSubData(l,0,u),d.length!==0){for(let p=0,m=d.length;p<m;p++){let g=d[p];t?r.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count):r.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u.subarray(g.start,g.start+g.count))}c.clearUpdateRanges()}h.count!==-1&&(t?r.bufferSubData(l,h.offset*u.BYTES_PER_ELEMENT,u,h.offset,h.count):r.bufferSubData(l,h.offset*u.BYTES_PER_ELEMENT,u.subarray(h.offset,h.offset+h.count)),h.count=-1),c.onUploadCallback()})(s.buffer,i,a),s.version=i.version}}}}var zs=class r extends nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,s=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,p=[],m=[],g=[],f=[];for(let y=0;y<u;y++){let v=y*d-s;for(let _=0;_<l;_++){let x=_*h-a;m.push(x,-v,0),g.push(0,0,1),f.push(_/o),f.push(1-y/c)}}for(let y=0;y<c;y++)for(let v=0;v<o;v++){let _=v+l*y,x=v+l*(y+1),R=v+1+l*(y+1),S=v+1+l*y;p.push(_,x,S),p.push(x,R,S)}this.setIndex(p),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},De={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},de={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},xn={basic:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ae(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Ot([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Ot([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ae(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Ot([de.points,de.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Ot([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Ot([de.common,de.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Ot([de.sprite,de.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Ot([de.common,de.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Ot([de.lights,de.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};xn.physical={uniforms:Ot([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var us={r:0,b:0,g:0};function ym(r,e,t,n,i,a,s){let o=new Ae(0),c,l,u=a===!0?0:1,h=null,d=0,p=null;function m(g,f){g.getRGB(us,up(r)),n.buffers.color.setClear(us.r,us.g,us.b,f,s)}return{getClearColor:function(){return o},setClearColor:function(g,f=1){o.set(g),u=f,m(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(g){u=g,m(o,u)},render:function(g,f){let y=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?m(o,u):v&&v.isColor&&(m(v,1),y=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),v&&(v.isCubeTexture||v.mapping===co)?(l===void 0&&(l=new dt(new yr(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:xr(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(v.colorSpace)!==et,h===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,h=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new dt(new zs(2,2),new Gn({name:"BackgroundMaterial",uniforms:xr(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),h===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,h=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}}}function xm(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||a!==null,o={},c=p(null),l=c,u=!1;function h(R){return n.isWebGL2?r.bindVertexArray(R):a.bindVertexArrayOES(R)}function d(R){return n.isWebGL2?r.deleteVertexArray(R):a.deleteVertexArrayOES(R)}function p(R){let S=[],T=[],O=[];for(let I=0;I<i;I++)S[I]=0,T[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:T,attributeDivisors:O,object:R,attributes:{},index:null}}function m(){let R=l.newAttributes;for(let S=0,T=R.length;S<T;S++)R[S]=0}function g(R){f(R,0)}function f(R,S){let T=l.newAttributes,O=l.enabledAttributes,I=l.attributeDivisors;T[R]=1,O[R]===0&&(r.enableVertexAttribArray(R),O[R]=1),I[R]!==S&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,S),I[R]=S)}function y(){let R=l.newAttributes,S=l.enabledAttributes;for(let T=0,O=S.length;T<O;T++)S[T]!==R[T]&&(r.disableVertexAttribArray(T),S[T]=0)}function v(R,S,T,O,I,U,Z){Z===!0?r.vertexAttribIPointer(R,S,T,I,U):r.vertexAttribPointer(R,S,T,O,I,U)}function _(){x(),u=!0,l!==c&&(l=c,h(l.object))}function x(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(R,S,T,O,I){let U=!1;if(s){let Z=function(C,j,V){let ue=V.wireframe===!0,ve=o[C.id];ve===void 0&&(ve={},o[C.id]=ve);let se=ve[j.id];se===void 0&&(se={},ve[j.id]=se);let Y=se[ue];return Y===void 0&&(Y=p(n.isWebGL2?r.createVertexArray():a.createVertexArrayOES()),se[ue]=Y),Y}(O,T,S);l!==Z&&(l=Z,h(l.object)),U=function(C,j,V,ue){let ve=l.attributes,se=j.attributes,Y=0,ie=V.getAttributes();for(let B in ie)if(ie[B].location>=0){let ee=ve[B],fe=se[B];if(fe===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),ee===void 0||ee.attribute!==fe||fe&&ee.data!==fe.data)return!0;Y++}return l.attributesNum!==Y||l.index!==ue}(R,O,T,I),U&&function(C,j,V,ue){let ve={},se=j.attributes,Y=0,ie=V.getAttributes();for(let B in ie)if(ie[B].location>=0){let ee=se[B];ee===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor));let fe={};fe.attribute=ee,ee&&ee.data&&(fe.data=ee.data),ve[B]=fe,Y++}l.attributes=ve,l.attributesNum=Y,l.index=ue}(R,O,T,I)}else{let Z=S.wireframe===!0;l.geometry===O.id&&l.program===T.id&&l.wireframe===Z||(l.geometry=O.id,l.program=T.id,l.wireframe=Z,U=!0)}I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(U||u)&&(u=!1,function(Z,C,j,V){if(n.isWebGL2===!1&&(Z.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let ue=V.attributes,ve=j.getAttributes(),se=C.defaultAttributeValues;for(let Y in ve){let ie=ve[Y];if(ie.location>=0){let B=ue[Y];if(B===void 0&&(Y==="instanceMatrix"&&Z.instanceMatrix&&(B=Z.instanceMatrix),Y==="instanceColor"&&Z.instanceColor&&(B=Z.instanceColor)),B!==void 0){let ee=B.normalized,fe=B.itemSize,A=t.get(B);if(A===void 0)continue;let E=A.buffer,z=A.type,J=A.bytesPerElement,P=n.isWebGL2===!0&&(z===r.INT||z===r.UNSIGNED_INT||B.gpuType===Qd);if(B.isInterleavedBufferAttribute){let X=B.data,N=X.stride,D=B.offset;if(X.isInstancedInterleavedBuffer){for(let k=0;k<ie.locationSize;k++)f(ie.location+k,X.meshPerAttribute);Z.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let k=0;k<ie.locationSize;k++)g(ie.location+k);r.bindBuffer(r.ARRAY_BUFFER,E);for(let k=0;k<ie.locationSize;k++)v(ie.location+k,fe/ie.locationSize,z,ee,N*J,(D+fe/ie.locationSize*k)*J,P)}else{if(B.isInstancedBufferAttribute){for(let X=0;X<ie.locationSize;X++)f(ie.location+X,B.meshPerAttribute);Z.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let X=0;X<ie.locationSize;X++)g(ie.location+X);r.bindBuffer(r.ARRAY_BUFFER,E);for(let X=0;X<ie.locationSize;X++)v(ie.location+X,fe/ie.locationSize,z,ee,fe*J,fe/ie.locationSize*X*J,P)}}else if(se!==void 0){let ee=se[Y];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(ie.location,ee);break;case 3:r.vertexAttrib3fv(ie.location,ee);break;case 4:r.vertexAttrib4fv(ie.location,ee);break;default:r.vertexAttrib1fv(ie.location,ee)}}}}y()}(R,S,T,O),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:_,resetDefaultState:x,dispose:function(){_();for(let R in o){let S=o[R];for(let T in S){let O=S[T];for(let I in O)d(O[I].object),delete O[I];delete S[T]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let S=o[R.id];for(let T in S){let O=S[T];for(let I in O)d(O[I].object),delete O[I];delete S[T]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let S in o){let T=o[S];if(T[R.id]===void 0)continue;let O=T[R.id];for(let I in O)d(O[I].object),delete O[I];delete T[R.id]}},initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function bm(r,e,t,n){let i=n.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){r.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,c){if(c===0)return;let l,u;if(i)l=r,u="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[u](a,s,o,c),t.update(o,a,c)},this.renderMultiDraw=function(s,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let u=0;u<c;u++)this.render(s[u],o[u]);else{l.multiDrawArraysWEBGL(a,s,0,o,0,c);let u=0;for(let h=0;h<c;h++)u+=o[h];t.update(u,a,1)}}}function Mm(r,e,t){let n;function i(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=i(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=a||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),h=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=h>0,_=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:s,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:v&&_,maxSamples:a?r.getParameter(r.MAX_SAMPLES):0}}function Sm(r){let e=this,t=null,n=0,i=!1,a=!1,s=new mn,o=new Fe,c={value:null,needsUpdate:!1};function l(u,h,d,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=c.value,p!==!0||g===null){let f=d+4*m,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=d;v!==m;++v,_+=4)s.copy(u[v]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||i;return i=h,n=u.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=l(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,f=r.get(u);if(!i||p===null||p.length===0||a&&!g)a?l(null):function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let y=a?0:n,v=4*y,_=f.clippingState||null;c.value=_,_=l(p,h,v,d);for(let x=0;x!==v;++x)_[x]=t[x];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}}}function Em(r){let e=new WeakMap;function t(i,a){return a===Rl?i.mapping=pr:a===Cl&&(i.mapping=fr),i}function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===Rl||a===Cl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let s=i.image;if(s&&s.height>0){let o=new zl(s.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Mr=class extends ua{constructor(e=-1,t=1,n=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,s=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=[.125,.215,.35,.446,.526,.582],Zr=20,ul=new Mr,id=new Ae,hl=null,dl=0,pl=0,Ei=(1+Math.sqrt(5))/2,sr=1/Ei,rd=[new M(1,1,1),new M(-1,1,1),new M(1,1,-1),new M(-1,1,-1),new M(0,Ei,sr),new M(0,Ei,-sr),new M(sr,0,Ei),new M(-sr,0,Ei),new M(Ei,sr,0),new M(-Ei,sr,0)],Fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){hl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,dl,pl),e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:oa,format:vn,colorSpace:vt,depthBuffer:!1},i=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(s){let o=[],c=[],l=[],u=s,h=s-4+1+nd.length;for(let d=0;d<h;d++){let p=Math.pow(2,u);c.push(p);let m=1/p;d>s-4?m=nd[d-s+4-1]:d===0&&(m=0),l.push(m);let g=1/(p-2),f=-g,y=1+g,v=[f,f,y,f,y,y,f,f,y,y,f,y],_=6,x=6,R=3,S=2,T=1,O=new Float32Array(R*x*_),I=new Float32Array(S*x*_),U=new Float32Array(T*x*_);for(let C=0;C<_;C++){let j=C%3*2/3-1,V=C>2?0:-1,ue=[j,V,0,j+2/3,V,0,j+2/3,V+1,0,j,V,0,j+2/3,V+1,0,j,V+1,0];O.set(ue,R*x*C),I.set(v,S*x*C);let ve=[C,C,C,C,C,C];U.set(ve,T*x*C)}let Z=new nt;Z.setAttribute("position",new gt(O,R)),Z.setAttribute("uv",new gt(I,S)),Z.setAttribute("faceIndex",new gt(U,T)),o.push(Z),u>4&&u--}return{lodPlanes:o,sizeLods:c,sigmas:l}}(a)),this._blurMaterial=function(s,o,c){let l=new Float32Array(Zr),u=new M(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(a,e,t)}return i}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,ul)}_sceneToCubeUV(e,t,n,i){let a=new mt(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(id),c.toneMapping=ai,c.autoClear=!1;let h=new Xt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),d=new dt(new yr,h),p=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,p=!0):(h.color.copy(id),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(a.up.set(0,s[g],0),a.lookAt(o[g],0,0)):f===1?(a.up.set(0,0,s[g]),a.lookAt(0,o[g],0)):(a.up.set(0,s[g],0),a.lookAt(0,0,o[g]));let y=this._cubeSize;hs(i,f*y,g>2?y:0,y,y),c.setRenderTarget(i),p&&c.render(d,a),c.render(e,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===pr||e.mapping===fr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let a=i?this._cubemapMaterial:this._equirectMaterial,s=new dt(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;hs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let a=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),s=rd[(i-1)%rd.length];this._blur(e,i-1,i,a,s)}t.autoClear=n}_blur(e,t,n,i,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",a),this._halfBlur(s,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new dt(this._lodPlanes[i],l),h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,g=isFinite(a)?1+Math.floor(3*m):Zr;g>Zr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],y=0;for(let x=0;x<Zr;++x){let R=x/m,S=Math.exp(-R*R/2);f.push(S),x===0?y+=S:x<g&&(y+=2*S)}for(let x=0;x<f.length;x++)f[x]=f[x]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let _=this._sizeLods[i];hs(t,3*_*(i>v-4?i-v+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(u,ul)}};function ad(r,e,t){let n=new kn(r,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function sd(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function od(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function Tm(r){let e=new WeakMap,t=null;function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,s=a===Rl||a===Cl,o=a===pr||a===fr;if(s||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new Fs(r)),c=s?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(s&&c&&c.height>0||o&&c&&function(l){let u=0,h=6;for(let d=0;d<h;d++)l[d]!==void 0&&u++;return u===h}(c)){t===null&&(t=new Fs(r));let l=s?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,l),i.addEventListener("dispose",n),l.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Am(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wm(r,e,t,n){let i={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let h in l.attributes)e.remove(l.attributes[h]);for(let h in l.morphAttributes){let d=l.morphAttributes[h];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}l.removeEventListener("dispose",s),delete i[l.id];let u=a.get(l);u&&(e.remove(u),a.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],u=c.index,h=c.attributes.position,d=0;if(u!==null){let g=u.array;d=u.version;for(let f=0,y=g.length;f<y;f+=3){let v=g[f+0],_=g[f+1],x=g[f+2];l.push(v,_,_,x,x,v)}}else{if(h===void 0)return;{let g=h.array;d=h.version;for(let f=0,y=g.length/3-1;f<y;f+=3){let v=f+0,_=f+1,x=f+2;l.push(v,_,_,x,x,v)}}}let p=new(lp(l)?Ds:Os)(l,1);p.version=d;let m=a.get(c);m&&e.remove(m),a.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",s),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER);let u=c.morphAttributes;for(let h in u){let d=u[h];for(let p=0,m=d.length;p<m;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=a.get(c);if(l){let u=c.index;u!==null&&l.version<u.version&&o(c)}else o(c);return a.get(c)}}}function Rm(r,e,t,n){let i=n.isWebGL2,a,s,o;this.setMode=function(c){a=c},this.setIndex=function(c){s=c.type,o=c.bytesPerElement},this.render=function(c,l){r.drawElements(a,l,s,c*o),t.update(l,a,1)},this.renderInstances=function(c,l,u){if(u===0)return;let h,d;if(i)h=r,d="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",h===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](a,l,s,c*o,u),t.update(l,a,u)},this.renderMultiDraw=function(c,l,u){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<u;d++)this.render(c[d]/o,l[d]);else{h.multiDrawElementsWEBGL(a,l,0,s,c,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,a,1)}}}function Cm(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Lm(r,e){return r[0]-e[0]}function Pm(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Im(r,e,t){let n={},i=new Float32Array(8),a=new WeakMap,s=new Ke,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,u){let h=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,m=a.get(l);if(m===void 0||m.count!==p){let j=function(){Z.dispose(),a.delete(l),l.removeEventListener("dispose",j)};m!==void 0&&m.texture.dispose();let y=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],T=0;y===!0&&(T=1),v===!0&&(T=2),_===!0&&(T=3);let O=l.attributes.position.count*T,I=1;O>e.maxTextureSize&&(I=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let U=new Float32Array(O*I*4*p),Z=new Is(U,O,I,p);Z.type=Bn,Z.needsUpdate=!0;let C=4*T;for(let V=0;V<p;V++){let ue=x[V],ve=R[V],se=S[V],Y=O*I*4*V;for(let ie=0;ie<ue.count;ie++){let B=ie*C;y===!0&&(s.fromBufferAttribute(ue,ie),U[Y+B+0]=s.x,U[Y+B+1]=s.y,U[Y+B+2]=s.z,U[Y+B+3]=0),v===!0&&(s.fromBufferAttribute(ve,ie),U[Y+B+4]=s.x,U[Y+B+5]=s.y,U[Y+B+6]=s.z,U[Y+B+7]=0),_===!0&&(s.fromBufferAttribute(se,ie),U[Y+B+8]=s.x,U[Y+B+9]=s.y,U[Y+B+10]=s.z,U[Y+B+11]=se.itemSize===4?s.w:1)}}m={count:p,texture:Z,size:new oe(O,I)},a.set(l,m),l.addEventListener("dispose",j)}let g=0;for(let y=0;y<h.length;y++)g+=h[y];let f=l.morphTargetsRelative?1:1-g;u.getUniforms().setValue(r,"morphTargetBaseInfluence",f),u.getUniforms().setValue(r,"morphTargetInfluences",h),u.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let d=h===void 0?0:h.length,p=n[l.id];if(p===void 0||p.length!==d){p=[];for(let v=0;v<d;v++)p[v]=[v,0];n[l.id]=p}for(let v=0;v<d;v++){let _=p[v];_[0]=v,_[1]=h[v]}p.sort(Pm);for(let v=0;v<8;v++)v<d&&p[v][1]?(o[v][0]=p[v][0],o[v][1]=p[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Lm);let m=l.morphAttributes.position,g=l.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let _=o[v],x=_[0],R=_[1];x!==Number.MAX_SAFE_INTEGER&&R?(m&&l.getAttribute("morphTarget"+v)!==m[x]&&l.setAttribute("morphTarget"+v,m[x]),g&&l.getAttribute("morphNormal"+v)!==g[x]&&l.setAttribute("morphNormal"+v,g[x]),i[v]=R,f+=R):(m&&l.hasAttribute("morphTarget"+v)===!0&&l.deleteAttribute("morphTarget"+v),g&&l.hasAttribute("morphNormal"+v)===!0&&l.deleteAttribute("morphNormal"+v),i[v]=0)}let y=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(r,"morphTargetBaseInfluence",y),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Nm(r,e,t,n){let i=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,c=s.geometry,l=e.get(s,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),i.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),i.set(s,o))),s.isSkinnedMesh){let u=s.skeleton;i.get(u)!==o&&(u.update(),i.set(u,o))}return l},dispose:function(){i=new WeakMap}}}var Bs=class extends Lt{constructor(e,t,n,i,a,s,o,c,l,u){if((u=u!==void 0?u:Ci)!==Ci&&u!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ci&&(n=ii),n===void 0&&u===mr&&(n=Ri),super(null,i,a,s,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Et,this.minFilter=c!==void 0?c:Et,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dp=new Lt,pp=new Bs(1,1);pp.compareFunction=515;var fp=new Is,mp=new Dl,gp=new Us,ld=[],cd=[],ud=new Float32Array(16),hd=new Float32Array(9),dd=new Float32Array(4);function Rr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,a=ld[i];if(a===void 0&&(a=new Float32Array(i),ld[i]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function _t(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function fo(r,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Om(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Dm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2fv(this.addr,e),yt(t,e)}}function Um(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;r.uniform3fv(this.addr,e),yt(t,e)}}function zm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4fv(this.addr,e),yt(t,e)}}function Fm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;dd.set(n),r.uniformMatrix2fv(this.addr,!1,dd),yt(t,n)}}function Bm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;hd.set(n),r.uniformMatrix3fv(this.addr,!1,hd),yt(t,n)}}function km(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,n))return;ud.set(n),r.uniformMatrix4fv(this.addr,!1,ud),yt(t,n)}}function Hm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2iv(this.addr,e),yt(t,e)}}function Vm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;r.uniform3iv(this.addr,e),yt(t,e)}}function Wm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4iv(this.addr,e),yt(t,e)}}function jm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2uiv(this.addr,e),yt(t,e)}}function Xm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;r.uniform3uiv(this.addr,e),yt(t,e)}}function $m(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4uiv(this.addr,e),yt(t,e)}}function Ym(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let a=this.type===r.SAMPLER_2D_SHADOW?pp:dp;t.setTexture2D(e||a,i)}function Zm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mp,i)}function Km(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||gp,i)}function Jm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fp,i)}function Qm(r,e){r.uniform1fv(this.addr,e)}function eg(r,e){let t=Rr(e,this.size,2);r.uniform2fv(this.addr,t)}function tg(r,e){let t=Rr(e,this.size,3);r.uniform3fv(this.addr,t)}function ng(r,e){let t=Rr(e,this.size,4);r.uniform4fv(this.addr,t)}function ig(r,e){let t=Rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function rg(r,e){let t=Rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ag(r,e){let t=Rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function sg(r,e){r.uniform1iv(this.addr,e)}function og(r,e){r.uniform2iv(this.addr,e)}function lg(r,e){r.uniform3iv(this.addr,e)}function cg(r,e){r.uniform4iv(this.addr,e)}function ug(r,e){r.uniform1uiv(this.addr,e)}function hg(r,e){r.uniform2uiv(this.addr,e)}function dg(r,e){r.uniform3uiv(this.addr,e)}function pg(r,e){r.uniform4uiv(this.addr,e)}function fg(r,e,t){let n=this.cache,i=e.length,a=fo(t,i);_t(n,a)||(r.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||dp,a[s])}function mg(r,e,t){let n=this.cache,i=e.length,a=fo(t,i);_t(n,a)||(r.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||mp,a[s])}function gg(r,e,t){let n=this.cache,i=e.length,a=fo(t,i);_t(n,a)||(r.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||gp,a[s])}function vg(r,e,t){let n=this.cache,i=e.length,a=fo(t,i);_t(n,a)||(r.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||fp,a[s])}var Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return Om;case 35664:return Dm;case 35665:return Um;case 35666:return zm;case 35674:return Fm;case 35675:return Bm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return jm;case 36294:return qm;case 36295:return Xm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Jm}}(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Qm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return sg;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(e,t[o.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function pd(r,e){r.seq.push(e),r.map[e.id]=e}function _g(r,e,t){let n=r.name,i=n.length;for(fl.lastIndex=0;;){let a=fl.exec(n),s=fl.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===i){pd(t,l===void 0?new Fl(o,r,e):new Bl(o,r,e));break}{let u=t.map[o];u===void 0&&(u=new kl(o),pd(t,u)),t=u}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let a=e.getActiveUniform(t,i);_g(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function fd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var yg=37297,xg=0;function md(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+function(o,c){let l=o.split(`
`),u=[],h=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=h;p<d;p++){let m=p+1;u.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return u.join(`
`)}(r.getShaderSource(e),s)}return i}function bg(r,e){let t=function(n){let i=Ye.getPrimaries(Ye.workingColorSpace),a=Ye.getPrimaries(n),s;switch(i===a?s="":i===ws&&a===As?s="LinearDisplayP3ToLinearSRGB":i===As&&a===ws&&(s="LinearSRGBToLinearDisplayP3"),n){case vt:case ho:return[s,"LinearTransferOETF"];case tt:case Pc:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[s,"LinearTransferOETF"]}}(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Mg(r,e){let t;switch(e){case Xf:t="Linear";break;case $f:t="Reinhard";break;case Yf:t="OptimizedCineon";break;case Zf:t="ACESFilmic";break;case Jf:t="AgX";break;case Kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function or(r){return r!==""}function gd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(r){return r.replace(Sg,Tg)}var Eg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Tg(r,e){let t=De[e];if(t===void 0){let n=Eg.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Hl(t)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(r){return r.replace(Ag,wg)}function wg(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function yd(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rg(r,e,t,n){let i=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=function(C){let j="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Yd?j="SHADOWMAP_TYPE_PCF":C.shadowMapType===Wf?j="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===Fn&&(j="SHADOWMAP_TYPE_VSM"),j}(t),l=function(C){let j="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case pr:case fr:j="ENVMAP_TYPE_CUBE";break;case co:j="ENVMAP_TYPE_CUBE_UV"}return j}(t),u=function(C){let j="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===fr&&(j="ENVMAP_MODE_REFRACTION"),j}(t),h=function(C){let j="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Kd:j="ENVMAP_BLENDING_MULTIPLY";break;case jf:j="ENVMAP_BLENDING_MIX";break;case qf:j="ENVMAP_BLENDING_ADD"}return j}(t),d=function(C){let j=C.envMapCubeUVHeight;if(j===null)return null;let V=Math.log2(j)-2,ue=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:ue,maxMip:V}}(t),p=t.isWebGL2?"":function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(or).join(`
`)}(t),m=function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(or).join(`
`)}(t),g=function(C){let j=[];for(let V in C){let ue=C[V];ue!==!1&&j.push("#define "+V+" "+ue)}return j.join(`
`)}(a),f=i.createProgram(),y,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),y.length>0&&(y+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),v.length>0&&(v+=`
`)):(y=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),v=[p,yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?De.tonemapping_pars_fragment:"",t.toneMapping!==ai?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,bg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),s=Hl(s),s=gd(s,t),s=vd(s,t),o=Hl(o),o=gd(o,t),o=vd(o,t),s=_d(s),o=_d(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+y+s,R=_+v+o,S=fd(i,i.VERTEX_SHADER,x),T=fd(i,i.FRAGMENT_SHADER,R);function O(C){if(r.debug.checkShaderErrors){let j=i.getProgramInfoLog(f).trim(),V=i.getShaderInfoLog(S).trim(),ue=i.getShaderInfoLog(T).trim(),ve=!0,se=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(ve=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,S,T);else{let Y=md(i,S,"vertex"),ie=md(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+Y+`
`+ie)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):V!==""&&ue!==""||(se=!1);se&&(C.diagnostics={runnable:ve,programLog:j,vertexShader:{log:V,prefix:y},fragmentShader:{log:ue,prefix:v}})}i.deleteShader(S),i.deleteShader(T),I=new dr(i,f),U=function(j,V){let ue={},ve=j.getProgramParameter(V,j.ACTIVE_ATTRIBUTES);for(let se=0;se<ve;se++){let Y=j.getActiveAttrib(V,se),ie=Y.name,B=1;Y.type===j.FLOAT_MAT2&&(B=2),Y.type===j.FLOAT_MAT3&&(B=3),Y.type===j.FLOAT_MAT4&&(B=4),ue[ie]={type:Y.type,location:j.getAttribLocation(V,ie),locationSize:B}}return ue}(i,f)}let I,U;i.attachShader(f,S),i.attachShader(f,T),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return I===void 0&&O(this),I},this.getAttributes=function(){return U===void 0&&O(this),U};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=i.getProgramParameter(f,yg)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=T,this}var Cg=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vl(e),t.set(e,n)),n}},Vl=class{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}};function Lg(r,e,t,n,i,a,s){let o=new ca,c=new Gl,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,y,v,_,x){let R=_.fog,S=x.geometry,T=f.isMeshStandardMaterial?_.environment:null,O=(f.isMeshStandardMaterial?t:e).get(f.envMap||T),I=O&&O.mapping===co?O.image.height:null,U=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let Z=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,C=Z!==void 0?Z.length:0,j,V,ue,ve,se=0;if(S.morphAttributes.position!==void 0&&(se=1),S.morphAttributes.normal!==void 0&&(se=2),S.morphAttributes.color!==void 0&&(se=3),U){let St=xn[U];j=St.vertexShader,V=St.fragmentShader}else j=f.vertexShader,V=f.fragmentShader,c.update(f),ue=c.getVertexShaderID(f),ve=c.getFragmentShaderID(f);let Y=r.getRenderTarget(),ie=x.isInstancedMesh===!0,B=x.isBatchedMesh===!0,ee=!!f.map,fe=!!f.matcap,A=!!O,E=!!f.aoMap,z=!!f.lightMap,J=!!f.bumpMap,P=!!f.normalMap,X=!!f.displacementMap,N=!!f.emissiveMap,D=!!f.metalnessMap,k=!!f.roughnessMap,re=f.anisotropy>0,ne=f.clearcoat>0,b=f.iridescence>0,le=f.sheen>0,H=f.transmission>0,G=re&&!!f.anisotropyMap,ce=ne&&!!f.clearcoatMap,pe=ne&&!!f.clearcoatNormalMap,me=ne&&!!f.clearcoatRoughnessMap,Me=b&&!!f.iridescenceMap,Le=b&&!!f.iridescenceThicknessMap,be=le&&!!f.sheenColorMap,Se=le&&!!f.sheenRoughnessMap,Oe=!!f.specularMap,ct=!!f.specularColorMap,Te=!!f.specularIntensityMap,ke=H&&!!f.transmissionMap,Ue=H&&!!f.thicknessMap,fi=!!f.gradientMap,Gt=!!f.alphaMap,L=f.alphaTest>0,xe=!!f.alphaHash,Ne=!!f.extensions,Xe=!!S.attributes.uv1,F=!!S.attributes.uv2,Vt=!!S.attributes.uv3,xt=ai;return f.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(xt=r.toneMapping)),{isWebGL2:u,shaderID:U,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:V,defines:f.defines,customVertexShaderID:ue,customFragmentShaderID:ve,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:B,instancing:ie,instancingColor:ie&&x.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:vt,map:ee,matcap:fe,envMap:A,envMapMode:A&&O.mapping,envMapCubeUVHeight:I,aoMap:E,lightMap:z,bumpMap:J,normalMap:P,displacementMap:d&&X,emissiveMap:N,normalMapObjectSpace:P&&f.normalMapType===1,normalMapTangentSpace:P&&f.normalMapType===0,metalnessMap:D,roughnessMap:k,anisotropy:re,anisotropyMap:G,clearcoat:ne,clearcoatMap:ce,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,iridescence:b,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:le,sheenColorMap:be,sheenRoughnessMap:Se,specularMap:Oe,specularColorMap:ct,specularIntensityMap:Te,transmission:H,transmissionMap:ke,thicknessMap:Ue,gradientMap:fi,opaque:f.transparent===!1&&f.blending===1,alphaMap:Gt,alphaTest:L,alphaHash:xe,combine:f.combine,mapUv:ee&&g(f.map.channel),aoMapUv:E&&g(f.aoMap.channel),lightMapUv:z&&g(f.lightMap.channel),bumpMapUv:J&&g(f.bumpMap.channel),normalMapUv:P&&g(f.normalMap.channel),displacementMapUv:X&&g(f.displacementMap.channel),emissiveMapUv:N&&g(f.emissiveMap.channel),metalnessMapUv:D&&g(f.metalnessMap.channel),roughnessMapUv:k&&g(f.roughnessMap.channel),anisotropyMapUv:G&&g(f.anisotropyMap.channel),clearcoatMapUv:ce&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(f.sheenRoughnessMap.channel),specularMapUv:Oe&&g(f.specularMap.channel),specularColorMapUv:ct&&g(f.specularColorMap.channel),specularIntensityMapUv:Te&&g(f.specularIntensityMap.channel),transmissionMapUv:ke&&g(f.transmissionMap.channel),thicknessMapUv:Ue&&g(f.thicknessMap.channel),alphaMapUv:Gt&&g(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(P||re),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,vertexUv1s:Xe,vertexUv2s:F,vertexUv3s:Vt,pointsUvs:x.isPoints===!0&&!!S.attributes.uv&&(ee||Gt),fog:!!R,useFog:f.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:x.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:xt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ee&&f.map.isVideoTexture===!0&&Ye.getTransfer(f.map.colorSpace)===et,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Ft,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Ne&&f.extensions.derivatives===!0,extensionFragDepth:Ne&&f.extensions.fragDepth===!0,extensionDrawBuffers:Ne&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ne&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ne&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)y.push(v),y.push(f.defines[v]);return f.isRawShaderMaterial===!1&&(function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}(y,f),function(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),v.push(o.mask)}(y,f),y.push(r.outputColorSpace)),y.push(f.customProgramCacheKey),y.join()},getUniforms:function(f){let y=m[f.type],v;if(y){let _=xn[y];v=mm.clone(_.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,y){let v;for(let _=0,x=l.length;_<x;_++){let R=l[_];if(R.cacheKey===y){v=R,++v.usedTimes;break}}return v===void 0&&(v=new Rg(r,y,f,a),l.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let y=l.indexOf(f);l[y]=l[l.length-1],l.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:l,dispose:function(){c.dispose()}}}function Pg(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Ig(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function xd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bd(){let r=[],e=0,t=[],n=[],i=[];function a(s,o,c,l,u,h){let d=r[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:u,group:h},r[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=s.renderOrder,d.z=u,d.group=h),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(s,o,c,l,u,h){let d=a(s,o,c,l,u,h);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(s,o,c,l,u,h){let d=a(s,o,c,l,u,h);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=r.length;s<o;s++){let c=r[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Ig),n.length>1&&n.sort(o||xd),i.length>1&&i.sort(o||xd)}}}function Ng(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new bd,r.set(e,[i])):t>=n.length?(i=new bd,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Og(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new Ae};break;case"SpotLight":t={position:new M,direction:new M,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new M,halfWidth:new M,halfHeight:new M}}return r[e.id]=t,t}}}var Dg=0;function Ug(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function zg(r,e){let t=new Og,n=function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let u;switch(l.type){case"DirectionalLight":case"SpotLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=u,u}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new M);let a=new M,s=new we,o=new we;return{setup:function(c,l){let u=0,h=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,m=0,g=0,f=0,y=0,v=0,_=0,x=0,R=0,S=0,T=0;c.sort(Ug);let O=l===!0?Math.PI:1;for(let U=0,Z=c.length;U<Z;U++){let C=c[U],j=C.color,V=C.intensity,ue=C.distance,ve=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=j.r*V*O,h+=j.g*V*O,d+=j.b*V*O;else if(C.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(C.sh.coefficients[se],V);T++}else if(C.isDirectionalLight){let se=t.get(C);if(se.color.copy(C.color).multiplyScalar(C.intensity*O),C.castShadow){let Y=C.shadow,ie=n.get(C);ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=ve,i.directionalShadowMatrix[p]=C.shadow.matrix,v++}i.directional[p]=se,p++}else if(C.isSpotLight){let se=t.get(C);se.position.setFromMatrixPosition(C.matrixWorld),se.color.copy(j).multiplyScalar(V*O),se.distance=ue,se.coneCos=Math.cos(C.angle),se.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),se.decay=C.decay,i.spot[g]=se;let Y=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,Y.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[g]=Y.matrix,C.castShadow){let ie=n.get(C);ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.spotShadow[g]=ie,i.spotShadowMap[g]=ve,x++}g++}else if(C.isRectAreaLight){let se=t.get(C);se.color.copy(j).multiplyScalar(V),se.halfWidth.set(.5*C.width,0,0),se.halfHeight.set(0,.5*C.height,0),i.rectArea[f]=se,f++}else if(C.isPointLight){let se=t.get(C);if(se.color.copy(C.color).multiplyScalar(C.intensity*O),se.distance=C.distance,se.decay=C.decay,C.castShadow){let Y=C.shadow,ie=n.get(C);ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=ve,i.pointShadowMatrix[m]=C.shadow.matrix,_++}i.point[m]=se,m++}else if(C.isHemisphereLight){let se=t.get(C);se.skyColor.copy(C.color).multiplyScalar(V*O),se.groundColor.copy(C.groundColor).multiplyScalar(V*O),i.hemi[y]=se,y++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;I.directionalLength===p&&I.pointLength===m&&I.spotLength===g&&I.rectAreaLength===f&&I.hemiLength===y&&I.numDirectionalShadows===v&&I.numPointShadows===_&&I.numSpotShadows===x&&I.numSpotMaps===R&&I.numLightProbes===T||(i.directional.length=p,i.spot.length=g,i.rectArea.length=f,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,I.directionalLength=p,I.pointLength=m,I.spotLength=g,I.rectAreaLength=f,I.hemiLength=y,I.numDirectionalShadows=v,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=T,i.version=Dg++)},setupView:function(c,l){let u=0,h=0,d=0,p=0,m=0,g=l.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),m++}}},state:i}}function Md(r,e){let t=new zg(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(a){t.setup(n,a)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){i.push(a)}}}function Fg(r,e){let t=new WeakMap;return{get:function(n,i=0){let a=t.get(n),s;return a===void 0?(s=new Md(r,e),t.set(n,[s])):i>=a.length?(s=new Md(r,e),a.push(s)):s=a[i],s},dispose:function(){t=new WeakMap}}}var Wl=class extends qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bg(r,e,t){let n=new br,i=new oe,a=new oe,s=new Ke,o=new Wl({depthPacking:3201}),c=new jl,l={},u=t.maxTextureSize,h={[En]:Ft,[Ft]:En,2:2},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new nt;m.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new dt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let y=this.type;function v(S,T){let O=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,O,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,O,p,g,null)}function _(S,T,O,I){let U=null,Z=O.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(Z!==void 0)U=Z;else if(U=O.isPointLight===!0?c:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=U.uuid,j=T.uuid,V=l[C];V===void 0&&(V={},l[C]=V);let ue=V[j];ue===void 0&&(ue=U.clone(),V[j]=ue,T.addEventListener("dispose",R)),U=ue}return U.visible=T.visible,U.wireframe=T.wireframe,U.side=I===Fn?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:h[T.side],U.alphaMap=T.alphaMap,U.alphaTest=T.alphaTest,U.map=T.map,U.clipShadows=T.clipShadows,U.clippingPlanes=T.clippingPlanes,U.clipIntersection=T.clipIntersection,U.displacementMap=T.displacementMap,U.displacementScale=T.displacementScale,U.displacementBias=T.displacementBias,U.wireframeLinewidth=T.wireframeLinewidth,U.linewidth=T.linewidth,O.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=O),U}function x(S,T,O,I,U){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Fn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld);let C=e.update(S),j=S.material;if(Array.isArray(j)){let V=C.groups;for(let ue=0,ve=V.length;ue<ve;ue++){let se=V[ue],Y=j[se.materialIndex];if(Y&&Y.visible){let ie=_(S,Y,I,U);S.onBeforeShadow(r,S,T,O,C,ie,se),r.renderBufferDirect(O,null,C,ie,S,se),S.onAfterShadow(r,S,T,O,C,ie,se)}}}else if(j.visible){let V=_(S,j,I,U);S.onBeforeShadow(r,S,T,O,C,V,null),r.renderBufferDirect(O,null,C,V,S,null),S.onAfterShadow(r,S,T,O,C,V,null)}}let Z=S.children;for(let C=0,j=Z.length;C<j;C++)x(Z[C],T,O,I,U)}function R(S){S.target.removeEventListener("dispose",R);for(let T in l){let O=l[T],I=S.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}this.render=function(S,T,O){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let I=r.getRenderTarget(),U=r.getActiveCubeFace(),Z=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let j=y!==Fn&&this.type===Fn,V=y===Fn&&this.type!==Fn;for(let ue=0,ve=S.length;ue<ve;ue++){let se=S[ue],Y=se.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let ie=Y.getFrameExtents();if(i.multiply(ie),a.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/ie.x),i.x=a.x*ie.x,Y.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/ie.y),i.y=a.y*ie.y,Y.mapSize.y=a.y)),Y.map===null||j===!0||V===!0){let ee=this.type!==Fn?{minFilter:Et,magFilter:Et}:{};Y.map!==null&&Y.map.dispose(),Y.map=new kn(i.x,i.y,ee),Y.map.texture.name=se.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let B=Y.getViewportCount();for(let ee=0;ee<B;ee++){let fe=Y.getViewport(ee);s.set(a.x*fe.x,a.y*fe.y,a.x*fe.z,a.y*fe.w),C.viewport(s),Y.updateMatrices(se,ee),n=Y.getFrustum(),x(T,O,Y.camera,se,this.type)}Y.isPointLightShadow!==!0&&this.type===Fn&&v(Y,O),Y.needsUpdate=!1}y=this.type,f.needsUpdate=!1,r.setRenderTarget(I,U,Z)}}function kg(r,e,t){let n=t.isWebGL2,i=new function(){let b=!1,le=new Ke,H=null,G=new Ke(0,0,0,0);return{setMask:function(ce){H===ce||b||(r.colorMask(ce,ce,ce,ce),H=ce)},setLocked:function(ce){b=ce},setClear:function(ce,pe,me,Me,Le){Le===!0&&(ce*=Me,pe*=Me,me*=Me),le.set(ce,pe,me,Me),G.equals(le)===!1&&(r.clearColor(ce,pe,me,Me),G.copy(le))},reset:function(){b=!1,H=null,G.set(-1,0,0,0)}}},a=new function(){let b=!1,le=null,H=null,G=null;return{setTest:function(ce){ce?J(r.DEPTH_TEST):P(r.DEPTH_TEST)},setMask:function(ce){le===ce||b||(r.depthMask(ce),le=ce)},setFunc:function(ce){if(H!==ce){switch(ce){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}H=ce}},setLocked:function(ce){b=ce},setClear:function(ce){G!==ce&&(r.clearDepth(ce),G=ce)},reset:function(){b=!1,le=null,H=null,G=null}}},s=new function(){let b=!1,le=null,H=null,G=null,ce=null,pe=null,me=null,Me=null,Le=null;return{setTest:function(be){b||(be?J(r.STENCIL_TEST):P(r.STENCIL_TEST))},setMask:function(be){le===be||b||(r.stencilMask(be),le=be)},setFunc:function(be,Se,Oe){H===be&&G===Se&&ce===Oe||(r.stencilFunc(be,Se,Oe),H=be,G=Se,ce=Oe)},setOp:function(be,Se,Oe){pe===be&&me===Se&&Me===Oe||(r.stencilOp(be,Se,Oe),pe=be,me=Se,Me=Oe)},setLocked:function(be){b=be},setClear:function(be){Le!==be&&(r.clearStencil(be),Le=be)},reset:function(){b=!1,le=null,H=null,G=null,ce=null,pe=null,me=null,Me=null,Le=null}}},o=new WeakMap,c=new WeakMap,l={},u={},h=new WeakMap,d=[],p=null,m=!1,g=null,f=null,y=null,v=null,_=null,x=null,R=null,S=new Ae(0,0,0),T=0,O=!1,I=null,U=null,Z=null,C=null,j=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,ve=0,se=r.getParameter(r.VERSION);se.indexOf("WebGL")!==-1?(ve=parseFloat(/^WebGL (\d)/.exec(se)[1]),ue=ve>=1):se.indexOf("OpenGL ES")!==-1&&(ve=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),ue=ve>=2);let Y=null,ie={},B=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),fe=new Ke().fromArray(B),A=new Ke().fromArray(ee);function E(b,le,H,G){let ce=new Uint8Array(4),pe=r.createTexture();r.bindTexture(b,pe),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let me=0;me<H;me++)!n||b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY?r.texImage2D(le+me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ce):r.texImage3D(le,0,r.RGBA,1,1,G,0,r.RGBA,r.UNSIGNED_BYTE,ce);return pe}let z={};function J(b){l[b]!==!0&&(r.enable(b),l[b]=!0)}function P(b){l[b]!==!1&&(r.disable(b),l[b]=!1)}z[r.TEXTURE_2D]=E(r.TEXTURE_2D,r.TEXTURE_2D,1),z[r.TEXTURE_CUBE_MAP]=E(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(z[r.TEXTURE_2D_ARRAY]=E(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),z[r.TEXTURE_3D]=E(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),a.setClear(1),s.setClear(0),J(r.DEPTH_TEST),a.setFunc(3),k(!1),re(1),J(r.CULL_FACE),D(0);let X={[Ti]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)X[103]=r.MIN,X[104]=r.MAX;else{let b=e.get("EXT_blend_minmax");b!==null&&(X[103]=b.MIN_EXT,X[104]=b.MAX_EXT)}let N={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Al]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[wl]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function D(b,le,H,G,ce,pe,me,Me,Le,be){if(b!==0){if(m===!1&&(J(r.BLEND),m=!0),b===5)ce=ce||le,pe=pe||H,me=me||G,le===f&&ce===_||(r.blendEquationSeparate(X[le],X[ce]),f=le,_=ce),H===y&&G===v&&pe===x&&me===R||(r.blendFuncSeparate(N[H],N[G],N[pe],N[me]),y=H,v=G,x=pe,R=me),Me.equals(S)!==!1&&Le===T||(r.blendColor(Me.r,Me.g,Me.b,Le),S.copy(Me),T=Le),g=b,O=!1;else if(b!==g||be!==O){if(f===Ti&&_===Ti||(r.blendEquation(r.FUNC_ADD),f=Ti,_=Ti),be)switch(b){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}y=null,v=null,x=null,R=null,S.set(0,0,0),T=0,g=b,O=be}}else m===!0&&(P(r.BLEND),m=!1)}function k(b){I!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),I=b)}function re(b){b!==0?(J(r.CULL_FACE),b!==U&&(b===1?r.cullFace(r.BACK):b===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):P(r.CULL_FACE),U=b}function ne(b,le,H){b?(J(r.POLYGON_OFFSET_FILL),C===le&&j===H||(r.polygonOffset(le,H),C=le,j=H)):P(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:a,stencil:s},enable:J,disable:P,bindFramebuffer:function(b,le){return u[b]!==le&&(r.bindFramebuffer(b,le),u[b]=le,n&&(b===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=le),b===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(b,le){let H=d,G=!1;if(b)if(H=h.get(le),H===void 0&&(H=[],h.set(le,H)),b.isWebGLMultipleRenderTargets){let ce=b.texture;if(H.length!==ce.length||H[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,me=ce.length;pe<me;pe++)H[pe]=r.COLOR_ATTACHMENT0+pe;H.length=ce.length,G=!0}}else H[0]!==r.COLOR_ATTACHMENT0&&(H[0]=r.COLOR_ATTACHMENT0,G=!0);else H[0]!==r.BACK&&(H[0]=r.BACK,G=!0);G&&(t.isWebGL2?r.drawBuffers(H):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(H))},useProgram:function(b){return p!==b&&(r.useProgram(b),p=b,!0)},setBlending:D,setMaterial:function(b,le){b.side===2?P(r.CULL_FACE):J(r.CULL_FACE);let H=b.side===Ft;le&&(H=!H),k(H),b.blending===1&&b.transparent===!1?D(0):D(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),i.setMask(b.colorWrite);let G=b.stencilWrite;s.setTest(G),G&&(s.setMask(b.stencilWriteMask),s.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),s.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ne(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):P(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:re,setLineWidth:function(b){b!==Z&&(ue&&r.lineWidth(b),Z=b)},setPolygonOffset:ne,setScissorTest:function(b){b?J(r.SCISSOR_TEST):P(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+V-1),Y!==b&&(r.activeTexture(b),Y=b)},bindTexture:function(b,le,H){H===void 0&&(H=Y===null?r.TEXTURE0+V-1:Y);let G=ie[H];G===void 0&&(G={type:void 0,texture:void 0},ie[H]=G),G.type===b&&G.texture===le||(Y!==H&&(r.activeTexture(H),Y=H),r.bindTexture(b,le||z[b]),G.type=b,G.texture=le)},unbindTexture:function(){let b=ie[Y];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,le){let H=c.get(le);H===void 0&&(H=new WeakMap,c.set(le,H));let G=H.get(b);G===void 0&&(G=r.getUniformBlockIndex(le,b.name),H.set(b,G))},uniformBlockBinding:function(b,le){let H=c.get(le).get(b);o.get(le)!==H&&(r.uniformBlockBinding(le,H,b.__bindingPointIndex),o.set(le,H))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){fe.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),fe.copy(b))},viewport:function(b){A.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),A.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},Y=null,ie={},u={},h=new WeakMap,d=[],p=null,m=!1,g=null,f=null,y=null,v=null,_=null,x=null,R=null,S=new Ae(0,0,0),T=0,O=!1,I=null,U=null,Z=null,C=null,j=null,fe.set(0,0,r.canvas.width,r.canvas.height),A.set(0,0,r.canvas.width,r.canvas.height),i.reset(),a.reset(),s.reset()}}}function Hg(r,e,t,n,i,a,s){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,E){return p?new OffscreenCanvas(A,E):la("canvas")}function g(A,E,z,J){let P=1;if((A.width>J||A.height>J)&&(P=J/Math.max(A.width,A.height)),P<1||E===!0){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let X=E?Cs:Math.floor,N=X(P*A.width),D=X(P*A.height);h===void 0&&(h=m(N,D));let k=z?m(N,D):h;return k.width=N,k.height=D,k.getContext("2d").drawImage(A,0,0,N,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+N+"x"+D+")."),k}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A}return A}function f(A){return Nl(A.width)&&Nl(A.height)}function y(A,E){return A.generateMipmaps&&E&&A.minFilter!==Et&&A.minFilter!==zt}function v(A){r.generateMipmap(A)}function _(A,E,z,J,P=!1){if(o===!1)return E;if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=E;if(E===r.RED&&(z===r.FLOAT&&(X=r.R32F),z===r.HALF_FLOAT&&(X=r.R16F),z===r.UNSIGNED_BYTE&&(X=r.R8)),E===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(X=r.R8UI),z===r.UNSIGNED_SHORT&&(X=r.R16UI),z===r.UNSIGNED_INT&&(X=r.R32UI),z===r.BYTE&&(X=r.R8I),z===r.SHORT&&(X=r.R16I),z===r.INT&&(X=r.R32I)),E===r.RG&&(z===r.FLOAT&&(X=r.RG32F),z===r.HALF_FLOAT&&(X=r.RG16F),z===r.UNSIGNED_BYTE&&(X=r.RG8)),E===r.RGBA){let N=P?Ts:Ye.getTransfer(J);z===r.FLOAT&&(X=r.RGBA32F),z===r.HALF_FLOAT&&(X=r.RGBA16F),z===r.UNSIGNED_BYTE&&(X=N===et?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return X!==r.R16F&&X!==r.R32F&&X!==r.RG16F&&X!==r.RG32F&&X!==r.RGBA16F&&X!==r.RGBA32F||e.get("EXT_color_buffer_float"),X}function x(A,E,z){return y(A,z)===!0||A.isFramebufferTexture&&A.minFilter!==Et&&A.minFilter!==zt?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function R(A){return A===Et||A===Es||A===ea?r.NEAREST:r.LINEAR}function S(A){let E=A.target;E.removeEventListener("dispose",S),function(z){let J=n.get(z);if(J.__webglInit===void 0)return;let P=z.source,X=d.get(P);if(X){let N=X[J.__cacheKey];N.usedTimes--,N.usedTimes===0&&O(z),Object.keys(X).length===0&&d.delete(P)}n.remove(z)}(E),E.isVideoTexture&&u.delete(E)}function T(A){let E=A.target;E.removeEventListener("dispose",T),function(z){let J=z.texture,P=n.get(z),X=n.get(J);if(X.__webglTexture!==void 0&&(r.deleteTexture(X.__webglTexture),s.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(P.__webglFramebuffer[N]))for(let D=0;D<P.__webglFramebuffer[N].length;D++)r.deleteFramebuffer(P.__webglFramebuffer[N][D]);else r.deleteFramebuffer(P.__webglFramebuffer[N]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[N])}else{if(Array.isArray(P.__webglFramebuffer))for(let N=0;N<P.__webglFramebuffer.length;N++)r.deleteFramebuffer(P.__webglFramebuffer[N]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let N=0;N<P.__webglColorRenderbuffer.length;N++)P.__webglColorRenderbuffer[N]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[N]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let N=0,D=J.length;N<D;N++){let k=n.get(J[N]);k.__webglTexture&&(r.deleteTexture(k.__webglTexture),s.memory.textures--),n.remove(J[N])}n.remove(J),n.remove(z)}(E)}function O(A){let E=n.get(A);r.deleteTexture(E.__webglTexture);let z=A.source;delete d.get(z)[E.__cacheKey],s.memory.textures--}let I=0;function U(A,E){let z=n.get(A);if(A.isVideoTexture&&function(J){let P=s.render.frame;u.get(J)!==P&&(u.set(J,P),J.update())}(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(J.complete!==!1)return void ve(z,A,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+E)}let Z={[Pi]:r.REPEAT,[gn]:r.CLAMP_TO_EDGE,[sa]:r.MIRRORED_REPEAT},C={[Et]:r.NEAREST,[Es]:r.NEAREST_MIPMAP_NEAREST,[ea]:r.NEAREST_MIPMAP_LINEAR,[zt]:r.LINEAR,[Cc]:r.LINEAR_MIPMAP_NEAREST,[Ii]:r.LINEAR_MIPMAP_LINEAR},j={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function V(A,E,z){if(z?(r.texParameteri(A,r.TEXTURE_WRAP_S,Z[E.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Z[E.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,Z[E.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,C[E.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,C[E.minFilter])):(r.texParameteri(A,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(A,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),E.wrapS===gn&&E.wrapT===gn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(A,r.TEXTURE_MAG_FILTER,R(E.magFilter)),r.texParameteri(A,r.TEXTURE_MIN_FILTER,R(E.minFilter)),E.minFilter!==Et&&E.minFilter!==zt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Et||E.minFilter!==ea&&E.minFilter!==Ii||E.type===Bn&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===oa&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(r.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function ue(A,E){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",S));let J=E.source,P=d.get(J);P===void 0&&(P={},d.set(J,P));let X=function(N){let D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}(E);if(X!==A.__cacheKey){P[X]===void 0&&(P[X]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,z=!0),P[X].usedTimes++;let N=P[A.__cacheKey];N!==void 0&&(P[A.__cacheKey].usedTimes--,N.usedTimes===0&&O(E)),A.__cacheKey=X,A.__webglTexture=P[X].texture}return z}function ve(A,E,z){let J=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=r.TEXTURE_3D);let P=ue(A,E),X=E.source;t.bindTexture(J,A.__webglTexture,r.TEXTURE0+z);let N=n.get(X);if(X.version!==N.__version||P===!0){t.activeTexture(r.TEXTURE0+z);let D=Ye.getPrimaries(Ye.workingColorSpace),k=E.colorSpace===bn?null:Ye.getPrimaries(E.colorSpace),re=E.colorSpace===bn||D===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ne=function(Se){return!o&&(Se.wrapS!==gn||Se.wrapT!==gn||Se.minFilter!==Et&&Se.minFilter!==zt)}(E)&&f(E.image)===!1,b=g(E.image,ne,!1,i.maxTextureSize);b=fe(E,b);let le=f(b)||o,H=a.convert(E.format,E.colorSpace),G,ce=a.convert(E.type),pe=_(E.internalFormat,H,ce,E.colorSpace,E.isVideoTexture);V(J,E,le);let me=E.mipmaps,Me=o&&E.isVideoTexture!==!0&&pe!==ap,Le=N.__version===void 0||P===!0,be=x(E,b,le);if(E.isDepthTexture)pe=r.DEPTH_COMPONENT,o?pe=E.type===Bn?r.DEPTH_COMPONENT32F:E.type===ii?r.DEPTH_COMPONENT24:E.type===Ri?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:E.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ci&&pe===r.DEPTH_COMPONENT&&E.type!==Lc&&E.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=ii,ce=a.convert(E.type)),E.format===mr&&pe===r.DEPTH_COMPONENT&&(pe=r.DEPTH_STENCIL,E.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ri,ce=a.convert(E.type))),Le&&(Me?t.texStorage2D(r.TEXTURE_2D,1,pe,b.width,b.height):t.texImage2D(r.TEXTURE_2D,0,pe,b.width,b.height,0,H,ce,null));else if(E.isDataTexture)if(me.length>0&&le){Me&&Le&&t.texStorage2D(r.TEXTURE_2D,be,pe,me[0].width,me[0].height);for(let Se=0,Oe=me.length;Se<Oe;Se++)G=me[Se],Me?t.texSubImage2D(r.TEXTURE_2D,Se,0,0,G.width,G.height,H,ce,G.data):t.texImage2D(r.TEXTURE_2D,Se,pe,G.width,G.height,0,H,ce,G.data);E.generateMipmaps=!1}else Me?(Le&&t.texStorage2D(r.TEXTURE_2D,be,pe,b.width,b.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,H,ce,b.data)):t.texImage2D(r.TEXTURE_2D,0,pe,b.width,b.height,0,H,ce,b.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Me&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,pe,me[0].width,me[0].height,b.depth);for(let Se=0,Oe=me.length;Se<Oe;Se++)G=me[Se],E.format!==vn?H!==null?Me?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,G.width,G.height,b.depth,H,G.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Se,pe,G.width,G.height,b.depth,0,G.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,G.width,G.height,b.depth,H,ce,G.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Se,pe,G.width,G.height,b.depth,0,H,ce,G.data)}else{Me&&Le&&t.texStorage2D(r.TEXTURE_2D,be,pe,me[0].width,me[0].height);for(let Se=0,Oe=me.length;Se<Oe;Se++)G=me[Se],E.format!==vn?H!==null?Me?t.compressedTexSubImage2D(r.TEXTURE_2D,Se,0,0,G.width,G.height,H,G.data):t.compressedTexImage2D(r.TEXTURE_2D,Se,pe,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?t.texSubImage2D(r.TEXTURE_2D,Se,0,0,G.width,G.height,H,ce,G.data):t.texImage2D(r.TEXTURE_2D,Se,pe,G.width,G.height,0,H,ce,G.data)}else if(E.isDataArrayTexture)Me?(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,pe,b.width,b.height,b.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,b.width,b.height,b.depth,H,ce,b.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,pe,b.width,b.height,b.depth,0,H,ce,b.data);else if(E.isData3DTexture)Me?(Le&&t.texStorage3D(r.TEXTURE_3D,be,pe,b.width,b.height,b.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,b.width,b.height,b.depth,H,ce,b.data)):t.texImage3D(r.TEXTURE_3D,0,pe,b.width,b.height,b.depth,0,H,ce,b.data);else if(E.isFramebufferTexture){if(Le)if(Me)t.texStorage2D(r.TEXTURE_2D,be,pe,b.width,b.height);else{let Se=b.width,Oe=b.height;for(let ct=0;ct<be;ct++)t.texImage2D(r.TEXTURE_2D,ct,pe,Se,Oe,0,H,ce,null),Se>>=1,Oe>>=1}}else if(me.length>0&&le){Me&&Le&&t.texStorage2D(r.TEXTURE_2D,be,pe,me[0].width,me[0].height);for(let Se=0,Oe=me.length;Se<Oe;Se++)G=me[Se],Me?t.texSubImage2D(r.TEXTURE_2D,Se,0,0,H,ce,G):t.texImage2D(r.TEXTURE_2D,Se,pe,H,ce,G);E.generateMipmaps=!1}else Me?(Le&&t.texStorage2D(r.TEXTURE_2D,be,pe,b.width,b.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,H,ce,b)):t.texImage2D(r.TEXTURE_2D,0,pe,H,ce,b);y(E,le)&&v(J),N.__version=X.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function se(A,E,z,J,P,X){let N=a.convert(z.format,z.colorSpace),D=a.convert(z.type),k=_(z.internalFormat,N,D,z.colorSpace);if(!n.get(E).__hasExternalTextures){let re=Math.max(1,E.width>>X),ne=Math.max(1,E.height>>X);P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?t.texImage3D(P,X,k,re,ne,E.depth,0,N,D,null):t.texImage2D(P,X,k,re,ne,0,N,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),ee(E)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,P,n.get(z).__webglTexture,0,B(E)):(P===r.TEXTURE_2D||P>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,P,n.get(z).__webglTexture,X),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Y(A,E,z){if(r.bindRenderbuffer(r.RENDERBUFFER,A),E.depthBuffer&&!E.stencilBuffer){let J=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(z||ee(E)){let P=E.depthTexture;P&&P.isDepthTexture&&(P.type===Bn?J=r.DEPTH_COMPONENT32F:P.type===ii&&(J=r.DEPTH_COMPONENT24));let X=B(E);ee(E)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,X,J,E.width,E.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,X,J,E.width,E.height)}else r.renderbufferStorage(r.RENDERBUFFER,J,E.width,E.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,A)}else if(E.depthBuffer&&E.stencilBuffer){let J=B(E);z&&ee(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,r.DEPTH24_STENCIL8,E.width,E.height):ee(E)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,r.DEPTH24_STENCIL8,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,A)}else{let J=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let P=0;P<J.length;P++){let X=J[P],N=a.convert(X.format,X.colorSpace),D=a.convert(X.type),k=_(X.internalFormat,N,D,X.colorSpace),re=B(E);z&&ee(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,k,E.width,E.height):ee(E)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,k,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,k,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ie(A){let E=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(J,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,J),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(P.depthTexture).__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);let X=n.get(P.depthTexture).__webglTexture,N=B(P);if(P.depthTexture.format===Ci)ee(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,X,0,N):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,X,0);else{if(P.depthTexture.format!==mr)throw new Error("Unknown depthTexture format");ee(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,X,0,N):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,X,0)}})(E.__webglFramebuffer,A)}else if(z){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]=r.createRenderbuffer(),Y(E.__webglDepthbuffer[J],A,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),Y(E.__webglDepthbuffer,A,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function B(A){return Math.min(i.maxSamples,A.samples)}function ee(A){let E=n.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(A,E){let z=A.colorSpace,J=A.format,P=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Pl||z!==vt&&z!==bn&&(Ye.getTransfer(z)===et?o===!1?e.has("EXT_sRGB")===!0&&J===vn?(A.format=Pl,A.minFilter=zt,A.generateMipmaps=!1):E=Ls.sRGBToLinear(E):J===vn&&P===wi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}this.allocateTextureUnit=function(){let A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A},this.resetTextureUnits=function(){I=0},this.setTexture2D=U,this.setTexture2DArray=function(A,E){let z=n.get(A);A.version>0&&z.__version!==A.version?ve(z,A,E):t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(A,E){let z=n.get(A);A.version>0&&z.__version!==A.version?ve(z,A,E):t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(A,E){let z=n.get(A);A.version>0&&z.__version!==A.version?function(J,P,X){if(P.image.length!==6)return;let N=ue(J,P),D=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+X);let k=n.get(D);if(D.version!==k.__version||N===!0){t.activeTexture(r.TEXTURE0+X);let re=Ye.getPrimaries(Ye.workingColorSpace),ne=P.colorSpace===bn?null:Ye.getPrimaries(P.colorSpace),b=P.colorSpace===bn||re===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let le=P.isCompressedTexture||P.image[0].isCompressedTexture,H=P.image[0]&&P.image[0].isDataTexture,G=[];for(let Te=0;Te<6;Te++)G[Te]=le||H?H?P.image[Te].image:P.image[Te]:g(P.image[Te],!1,!0,i.maxCubemapSize),G[Te]=fe(P,G[Te]);let ce=G[0],pe=f(ce)||o,me=a.convert(P.format,P.colorSpace),Me=a.convert(P.type),Le=_(P.internalFormat,me,Me,P.colorSpace),be=o&&P.isVideoTexture!==!0,Se=k.__version===void 0||N===!0,Oe,ct=x(P,ce,pe);if(V(r.TEXTURE_CUBE_MAP,P,pe),le){be&&Se&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Le,ce.width,ce.height);for(let Te=0;Te<6;Te++){Oe=G[Te].mipmaps;for(let ke=0;ke<Oe.length;ke++){let Ue=Oe[ke];P.format!==vn?me!==null?be?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke,0,0,Ue.width,Ue.height,me,Ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke,Le,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke,0,0,Ue.width,Ue.height,me,Me,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke,Le,Ue.width,Ue.height,0,me,Me,Ue.data)}}}else{Oe=P.mipmaps,be&&Se&&(Oe.length>0&&ct++,t.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Le,G[0].width,G[0].height));for(let Te=0;Te<6;Te++)if(H){be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,G[Te].width,G[Te].height,me,Me,G[Te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Le,G[Te].width,G[Te].height,0,me,Me,G[Te].data);for(let ke=0;ke<Oe.length;ke++){let Ue=Oe[ke].image[Te].image;be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke+1,0,0,Ue.width,Ue.height,me,Me,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke+1,Le,Ue.width,Ue.height,0,me,Me,Ue.data)}}else{be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,me,Me,G[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Le,me,Me,G[Te]);for(let ke=0;ke<Oe.length;ke++){let Ue=Oe[ke];be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke+1,0,0,me,Me,Ue.image[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke+1,Le,me,Me,Ue.image[Te])}}}y(P,pe)&&v(r.TEXTURE_CUBE_MAP),k.__version=D.version,P.onUpdate&&P.onUpdate(P)}J.__version=P.version}(z,A,E):t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(A,E,z){let J=n.get(A);E!==void 0&&se(J.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&ie(A)},this.setupRenderTarget=function(A){let E=A.texture,z=n.get(A),J=n.get(E);A.addEventListener("dispose",T),A.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=E.version,s.memory.textures++);let P=A.isWebGLCubeRenderTarget===!0,X=A.isWebGLMultipleRenderTargets===!0,N=f(A)||o;if(P){z.__webglFramebuffer=[];for(let D=0;D<6;D++)if(o&&E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[D]=[];for(let k=0;k<E.mipmaps.length;k++)z.__webglFramebuffer[D][k]=r.createFramebuffer()}else z.__webglFramebuffer[D]=r.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let D=0;D<E.mipmaps.length;D++)z.__webglFramebuffer[D]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(X)if(i.drawBuffers){let D=A.texture;for(let k=0,re=D.length;k<re;k++){let ne=n.get(D[k]);ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&ee(A)===!1){let D=X?E:[E];z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let k=0;k<D.length;k++){let re=D[k];z.__webglColorRenderbuffer[k]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[k]);let ne=a.convert(re.format,re.colorSpace),b=a.convert(re.type),le=_(re.internalFormat,ne,b,re.colorSpace,A.isXRRenderTarget===!0),H=B(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,H,le,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,z.__webglColorRenderbuffer[k])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),Y(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(P){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),V(r.TEXTURE_CUBE_MAP,E,N);for(let D=0;D<6;D++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let k=0;k<E.mipmaps.length;k++)se(z.__webglFramebuffer[D][k],A,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,k);else se(z.__webglFramebuffer[D],A,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(E,N)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){let D=A.texture;for(let k=0,re=D.length;k<re;k++){let ne=D[k],b=n.get(ne);t.bindTexture(r.TEXTURE_2D,b.__webglTexture),V(r.TEXTURE_2D,ne,N),se(z.__webglFramebuffer,A,ne,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,0),y(ne,N)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?D=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(D,J.__webglTexture),V(D,E,N),o&&E.mipmaps&&E.mipmaps.length>0)for(let k=0;k<E.mipmaps.length;k++)se(z.__webglFramebuffer[k],A,E,r.COLOR_ATTACHMENT0,D,k);else se(z.__webglFramebuffer,A,E,r.COLOR_ATTACHMENT0,D,0);y(E,N)&&v(D),t.unbindTexture()}A.depthBuffer&&ie(A)},this.updateRenderTargetMipmap=function(A){let E=f(A)||o,z=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let J=0,P=z.length;J<P;J++){let X=z[J];if(y(X,E)){let N=A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,D=n.get(X).__webglTexture;t.bindTexture(N,D),v(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(o&&A.samples>0&&ee(A)===!1){let E=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],z=A.width,J=A.height,P=r.COLOR_BUFFER_BIT,X=[],N=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=n.get(A),k=A.isWebGLMultipleRenderTargets===!0;if(k)for(let re=0;re<E.length;re++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let re=0;re<E.length;re++){X.push(r.COLOR_ATTACHMENT0+re),A.depthBuffer&&X.push(N);let ne=D.__ignoreDepthValues!==void 0&&D.__ignoreDepthValues;if(ne===!1&&(A.depthBuffer&&(P|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&(P|=r.STENCIL_BUFFER_BIT)),k&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,D.__webglColorRenderbuffer[re]),ne===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[N]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[N])),k){let b=n.get(E[re]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,b,0)}r.blitFramebuffer(0,0,z,J,0,0,z,J,P,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,X)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),k)for(let re=0;re<E.length;re++){t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,D.__webglColorRenderbuffer[re]);let ne=n.get(E[re]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,ne,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ee}function Gg(r,e,t){let n=t.isWebGL2;return{convert:function(i,a=""){let s,o=Ye.getTransfer(a);if(i===wi)return r.UNSIGNED_BYTE;if(i===ep)return r.UNSIGNED_SHORT_4_4_4_4;if(i===tp)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Lc)return r.UNSIGNED_SHORT;if(i===Qd)return r.INT;if(i===ii)return r.UNSIGNED_INT;if(i===Bn)return r.FLOAT;if(i===oa)return n?r.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===vn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===Ci)return r.DEPTH_COMPONENT;if(i===mr)return r.DEPTH_STENCIL;if(i===Pl)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===np)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===ip)return r.RG_INTEGER;if(i===rp)return r.RGBA_INTEGER;if(i===Ho||i===Go||i===Vo||i===Wo)if(o===et){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(i===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(i===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===uh||i===hh||i===dh||i===ph){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(i===uh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===ap)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===fh||i===mh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(i===fh)return o===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(i===gh||i===vh||i===_h||i===yh||i===xh||i===bh||i===Mh||i===Sh||i===Eh||i===Th||i===Ah||i===wh||i===Rh||i===Ch){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(i===gh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Th)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ah)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===jo||i===Lh||i===Ph){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(i===jo)return o===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Ih||i===Nh||i===Oh){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(i===jo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Ri?n?r.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var ql=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},en=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),y=this._getHandJoint(l,g);f!==null&&(y.matrix.fromArray(f.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=f.radius),y.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xl=class extends Tn{constructor(e,t){super();let n=this,i=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,m=null,g=t.getContextAttributes(),f=null,y=null,v=[],_=[],x=new oe,R=null,S=new mt;S.layers.enable(1),S.viewport=new Ke;let T=new mt;T.layers.enable(2),T.viewport=new Ke;let O=[S,T],I=new ql;I.layers.enable(1),I.layers.enable(2);let U=null,Z=null;function C(B){let ee=_.indexOf(B.inputSource);if(ee===-1)return;let fe=v[ee];fe!==void 0&&(fe.update(B.inputSource,B.frame,l||s),fe.dispatchEvent({type:B.type,data:B.inputSource}))}function j(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",V);for(let B=0;B<v.length;B++){let ee=_[B];ee!==null&&(_[B]=null,v[B].disconnect(ee))}U=null,Z=null,e.setRenderTarget(f),p=null,d=null,h=null,i=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function V(B){for(let ee=0;ee<B.removed.length;ee++){let fe=B.removed[ee],A=_.indexOf(fe);A>=0&&(_[A]=null,v[A].disconnect(fe))}for(let ee=0;ee<B.added.length;ee++){let fe=B.added[ee],A=_.indexOf(fe);if(A===-1){for(let z=0;z<v.length;z++){if(z>=_.length){_.push(fe),A=z;break}if(_[z]===null){_[z]=fe,A=z;break}}if(A===-1)break}let E=v[A];E&&E.connect(fe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ee=v[B];return ee===void 0&&(ee=new ia,v[B]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(B){let ee=v[B];return ee===void 0&&(ee=new ia,v[B]=ee),ee.getGripSpace()},this.getHand=function(B){let ee=v[B];return ee===void 0&&(ee=new ia,v[B]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",j),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:i.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new kn(p.framebufferWidth,p.framebufferHeight,{format:vn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,fe=null,A=null;g.depth&&(A=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?mr:Ci,fe=g.stencil?Ri:ii);let E={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:a};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(E),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:vn,type:wi,depthTexture:new Bs(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let ue=new M,ve=new M;function se(B,ee){ee===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ee.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;I.near=T.near=S.near=B.near,I.far=T.far=S.far=B.far,U===I.near&&Z===I.far||(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,Z=I.far);let ee=B.parent,fe=I.cameras;se(I,ee);for(let A=0;A<fe.length;A++)se(fe[A],ee);fe.length===2?function(A,E,z){ue.setFromMatrixPosition(E.matrixWorld),ve.setFromMatrixPosition(z.matrixWorld);let J=ue.distanceTo(ve),P=E.projectionMatrix.elements,X=z.projectionMatrix.elements,N=P[14]/(P[10]-1),D=P[14]/(P[10]+1),k=(P[9]+1)/P[5],re=(P[9]-1)/P[5],ne=(P[8]-1)/P[0],b=(X[8]+1)/X[0],le=N*ne,H=N*b,G=J/(-ne+b),ce=G*-ne;E.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(ce),A.translateZ(G),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert();let pe=N+G,me=D+G,Me=le-ce,Le=H+(J-ce),be=k*D/me*pe,Se=re*D/me*pe;A.projectionMatrix.makePerspective(Me,Le,be,Se,pe,me),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}(I,S,T):I.projectionMatrix.copy(S.projectionMatrix),function(A,E,z){z===null?A.matrix.copy(E.matrixWorld):(A.matrix.copy(z.matrixWorld),A.matrix.invert(),A.matrix.multiply(E.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*_r*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}(B,I,ee)},this.getCamera=function(){return I},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)};let Y=null,ie=new hp;ie.setAnimationLoop(function(B,ee){if(u=ee.getViewerPose(l||s),m=ee,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let A=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,A=!0);for(let E=0;E<fe.length;E++){let z=fe[E],J=null;if(p!==null)J=p.getViewport(z);else{let X=h.getViewSubImage(d,z);J=X.viewport,E===0&&(e.setRenderTargetTextures(y,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(y))}let P=O[E];P===void 0&&(P=new mt,P.layers.enable(E),P.viewport=new Ke,O[E]=P),P.matrix.fromArray(z.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(z.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(J.x,J.y,J.width,J.height),E===0&&(I.matrix.copy(P.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),A===!0&&I.cameras.push(P)}}for(let fe=0;fe<v.length;fe++){let A=_[fe],E=v[fe];A!==null&&E!==void 0&&E.update(A,ee,l||s)}Y&&Y(B,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}),this.setAnimationLoop=function(B){Y=B},this.dispose=function(){}}};function Wg(r,e){function t(i,a){i.matrixAutoUpdate===!0&&i.updateMatrix(),a.value.copy(i.matrix)}function n(i,a){i.opacity.value=a.opacity,a.color&&i.diffuse.value.copy(a.color),a.emissive&&i.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(i.map.value=a.map,t(a.map,i.mapTransform)),a.alphaMap&&(i.alphaMap.value=a.alphaMap,t(a.alphaMap,i.alphaMapTransform)),a.bumpMap&&(i.bumpMap.value=a.bumpMap,t(a.bumpMap,i.bumpMapTransform),i.bumpScale.value=a.bumpScale,a.side===Ft&&(i.bumpScale.value*=-1)),a.normalMap&&(i.normalMap.value=a.normalMap,t(a.normalMap,i.normalMapTransform),i.normalScale.value.copy(a.normalScale),a.side===Ft&&i.normalScale.value.negate()),a.displacementMap&&(i.displacementMap.value=a.displacementMap,t(a.displacementMap,i.displacementMapTransform),i.displacementScale.value=a.displacementScale,i.displacementBias.value=a.displacementBias),a.emissiveMap&&(i.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,i.emissiveMapTransform)),a.specularMap&&(i.specularMap.value=a.specularMap,t(a.specularMap,i.specularMapTransform)),a.alphaTest>0&&(i.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(i.envMap.value=s,i.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=a.reflectivity,i.ior.value=a.ior,i.refractionRatio.value=a.refractionRatio),a.lightMap){i.lightMap.value=a.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,i.lightMapTransform)}a.aoMap&&(i.aoMap.value=a.aoMap,i.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,a){a.color.getRGB(i.fogColor.value,up(r)),a.isFog?(i.fogNear.value=a.near,i.fogFar.value=a.far):a.isFogExp2&&(i.fogDensity.value=a.density)},refreshMaterialUniforms:function(i,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(i,a):a.isMeshToonMaterial?(n(i,a),function(l,u){u.gradientMap&&(l.gradientMap.value=u.gradientMap)}(i,a)):a.isMeshPhongMaterial?(n(i,a),function(l,u){l.specular.value.copy(u.specular),l.shininess.value=Math.max(u.shininess,1e-4)}(i,a)):a.isMeshStandardMaterial?(n(i,a),function(l,u){l.metalness.value=u.metalness,u.metalnessMap&&(l.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,l.metalnessMapTransform)),l.roughness.value=u.roughness,u.roughnessMap&&(l.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,l.roughnessMapTransform)),e.get(u).envMap&&(l.envMapIntensity.value=u.envMapIntensity)}(i,a),a.isMeshPhysicalMaterial&&function(l,u,h){l.ior.value=u.ior,u.sheen>0&&(l.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),l.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(l.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,l.sheenColorMapTransform)),u.sheenRoughnessMap&&(l.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,l.sheenRoughnessMapTransform))),u.clearcoat>0&&(l.clearcoat.value=u.clearcoat,l.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(l.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,l.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(l.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ft&&l.clearcoatNormalScale.value.negate())),u.iridescence>0&&(l.iridescence.value=u.iridescence,l.iridescenceIOR.value=u.iridescenceIOR,l.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(l.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,l.iridescenceMapTransform)),u.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),u.transmission>0&&(l.transmission.value=u.transmission,l.transmissionSamplerMap.value=h.texture,l.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(l.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,l.transmissionMapTransform)),l.thickness.value=u.thickness,u.thicknessMap&&(l.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=u.attenuationDistance,l.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(l.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(l.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=u.specularIntensity,l.specularColor.value.copy(u.specularColor),u.specularColorMap&&(l.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,l.specularColorMapTransform)),u.specularIntensityMap&&(l.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,l.specularIntensityMapTransform))}(i,a,c)):a.isMeshMatcapMaterial?(n(i,a),function(l,u){u.matcap&&(l.matcap.value=u.matcap)}(i,a)):a.isMeshDepthMaterial?n(i,a):a.isMeshDistanceMaterial?(n(i,a),function(l,u){let h=e.get(u).light;l.referencePosition.value.setFromMatrixPosition(h.matrixWorld),l.nearDistance.value=h.shadow.camera.near,l.farDistance.value=h.shadow.camera.far}(i,a)):a.isMeshNormalMaterial?n(i,a):a.isLineBasicMaterial?(function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,u.map&&(l.map.value=u.map,t(u.map,l.mapTransform))}(i,a),a.isLineDashedMaterial&&function(l,u){l.dashSize.value=u.dashSize,l.totalSize.value=u.dashSize+u.gapSize,l.scale.value=u.scale}(i,a)):a.isPointsMaterial?function(l,u,h,d){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.size.value=u.size*h,l.scale.value=.5*d,u.map&&(l.map.value=u.map,t(u.map,l.uvTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,t(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)}(i,a,s,o):a.isSpriteMaterial?function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.rotation.value=u.rotation,u.map&&(l.map.value=u.map,t(u.map,l.mapTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,t(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)}(i,a):a.isShadowMaterial?(i.color.value.copy(a.color),i.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function jg(r,e,t,n){let i={},a={},s=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(h,d,p,m){let g=h.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let y=m[f];if(typeof g=="number"||typeof g=="boolean"){if(y!==g)return m[f]=g,!0}else if(y.equals(g)===!1)return y.copy(g),!0}return!1}function l(h){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),d}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete a[d.id]}return{bind:function(h,d){let p=d.program;n.uniformBlockBinding(h,p)},update:function(h,d){let p=i[h.id];p===void 0&&(function(f){let y=f.uniforms,v=0,_=16;for(let R=0,S=y.length;R<S;R++){let T=Array.isArray(y[R])?y[R]:[y[R]];for(let O=0,I=T.length;O<I;O++){let U=T[O],Z=Array.isArray(U.value)?U.value:[U.value];for(let C=0,j=Z.length;C<j;C++){let V=l(Z[C]),ue=v%_;ue!==0&&_-ue<V.boundary&&(v+=_-ue),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=V.storage}}}let x=v%_;x>0&&(v+=_-x),f.__size=v,f.__cache={}}(h),p=function(f){let y=function(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=y;let v=r.createBuffer(),_=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}(h),i[h.id]=p,h.addEventListener("dispose",u));let m=d.program;n.updateUBOMapping(h,m);let g=e.render.frame;a[h.id]!==g&&(function(f){let y=i[f.id],v=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let x=0,R=v.length;x<R;x++){let S=Array.isArray(v[x])?v[x]:[v[x]];for(let T=0,O=S.length;T<O;T++){let I=S[T];if(c(I,x,T,_)===!0){let U=I.__offset,Z=Array.isArray(I.value)?I.value:[I.value],C=0;for(let j=0;j<Z.length;j++){let V=Z[j],ue=l(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,U+C,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,C),C+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(h),a[h.id]=g)},dispose:function(){for(let h in i)r.deleteBuffer(i[h]);s=[],i={},a={}}}}var ha=class{constructor(e={}){let{canvas:t=em(),context:n=null,depth:i=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:s;let p=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tt,this._useLegacyLights=!1,this.toneMapping=ai,this.toneMappingExposure=1;let _=this,x=!1,R=0,S=0,T=null,O=-1,I=null,U=new Ke,Z=new Ke,C=null,j=new Ae(0),V=0,ue=t.width,ve=t.height,se=1,Y=null,ie=null,B=new Ke(0,0,ue,ve),ee=new Ke(0,0,ue,ve),fe=!1,A=new br,E=!1,z=!1,J=null,P=new we,X=new oe,N=new M,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function k(){return T===null?se:1}let re,ne,b,le,H,G,ce,pe,me,Me,Le,be,Se,Oe,ct,Te,ke,Ue,fi,Gt,L,xe,Ne,Xe,F=n;function Vt(w,W){for(let te=0;te<w.length;te++){let he=w[te],ae=t.getContext(he,W);if(ae!==null)return ae}return null}try{let w={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",ka,!1),t.addEventListener("webglcontextrestored",Vr,!1),t.addEventListener("webglcontextcreationerror",Yt,!1),F===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),F=Vt(W,w),F===null)throw Vt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function xt(){re=new Am(F),ne=new Mm(F,re,e),re.init(ne),xe=new Gg(F,re,ne),b=new kg(F,re,ne),le=new Cm(F),H=new Pg,G=new Hg(F,re,b,H,ne,xe,le),ce=new Em(_),pe=new Tm(_),me=new _m(F,ne),Ne=new xm(F,re,me,ne),Me=new wm(F,me,le,Ne),Le=new Nm(F,Me,me,le),fi=new Im(F,ne,G),Te=new Sm(H),be=new Lg(_,ce,pe,re,ne,Ne,Te),Se=new Wg(_,H),Oe=new Ng,ct=new Fg(re,ne),Ue=new ym(_,ce,pe,b,Le,d,c),ke=new Bg(_,Le,ne),Xe=new jg(F,le,ne,b),Gt=new bm(F,re,le,ne),L=new Rm(F,re,le,ne),le.programs=be.programs,_.capabilities=ne,_.extensions=re,_.properties=H,_.renderLists=Oe,_.shadowMap=ke,_.state=b,_.info=le}xt();let St=new Xl(_,F);function ka(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Vr(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let w=le.autoReset,W=ke.enabled,te=ke.autoUpdate,he=ke.needsUpdate,ae=ke.type;xt(),le.autoReset=w,ke.enabled=W,ke.autoUpdate=te,ke.needsUpdate=he,ke.type=ae}function Yt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Zt(w){let W=w.target;W.removeEventListener("dispose",Zt),function(te){(function(he){let ae=H.get(he).programs;ae!==void 0&&(ae.forEach(function(ge){be.releaseProgram(ge)}),he.isShaderMaterial&&be.releaseShaderCache(he))})(te),H.remove(te)}(W)}function ji(w,W,te){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,Ga(w,W,te),w.side=En,w.needsUpdate=!0,Ga(w,W,te),w.side=2):Ga(w,W,te)}this.xr=St,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(w){w!==void 0&&(se=w,this.setSize(ue,ve,!1))},this.getSize=function(w){return w.set(ue,ve)},this.setSize=function(w,W,te=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ue=w,ve=W,t.width=Math.floor(w*se),t.height=Math.floor(W*se),te===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W))},this.getDrawingBufferSize=function(w){return w.set(ue*se,ve*se).floor()},this.setDrawingBufferSize=function(w,W,te){ue=w,ve=W,se=te,t.width=Math.floor(w*te),t.height=Math.floor(W*te),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(B)},this.setViewport=function(w,W,te,he){w.isVector4?B.set(w.x,w.y,w.z,w.w):B.set(w,W,te,he),b.viewport(U.copy(B).multiplyScalar(se).floor())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,W,te,he){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,W,te,he),b.scissor(Z.copy(ee).multiplyScalar(se).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){b.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(w=!0,W=!0,te=!0){let he=0;if(w){let ae=!1;if(T!==null){let ge=T.texture.format;ae=ge===rp||ge===ip||ge===np}if(ae){let ge=T.texture.type,Ce=ge===wi||ge===ii||ge===Lc||ge===Ri||ge===ep||ge===tp,Ie=Ue.getClearColor(),ze=Ue.getClearAlpha(),Be=Ie.r,He=Ie.g,Ve=Ie.b;Ce?(p[0]=Be,p[1]=He,p[2]=Ve,p[3]=ze,F.clearBufferuiv(F.COLOR,0,p)):(m[0]=Be,m[1]=He,m[2]=Ve,m[3]=ze,F.clearBufferiv(F.COLOR,0,m))}else he|=F.COLOR_BUFFER_BIT}W&&(he|=F.DEPTH_BUFFER_BIT),te&&(he|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ka,!1),t.removeEventListener("webglcontextrestored",Vr,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Oe.dispose(),ct.dispose(),H.dispose(),ce.dispose(),pe.dispose(),Le.dispose(),Ne.dispose(),Xe.dispose(),be.dispose(),St.dispose(),St.removeEventListener("sessionstart",Yn),St.removeEventListener("sessionend",mi),J&&(J.dispose(),J=null),gi.stop()},this.renderBufferDirect=function(w,W,te,he,ae,ge){W===null&&(W=D);let Ce=ae.isMesh&&ae.matrixWorld.determinant()<0,Ie=function(ft,Kt,Ut,We,je){Kt.isScene!==!0&&(Kt=D),G.resetTextureUnits();let Wr=Kt.fog,zo=We.isMeshStandardMaterial?Kt.environment:null,Df=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:vt,Va=(We.isMeshStandardMaterial?pe:ce).get(We.envMap||zo),Uf=We.vertexColors===!0&&!!Ut.attributes.color&&Ut.attributes.color.itemSize===4,zf=!!Ut.attributes.tangent&&(!!We.normalMap||We.anisotropy>0),Ff=!!Ut.morphAttributes.position,Bf=!!Ut.morphAttributes.normal,kf=!!Ut.morphAttributes.color,rh=ai;We.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(rh=_.toneMapping));let ah=Ut.morphAttributes.position||Ut.morphAttributes.normal||Ut.morphAttributes.color,Hf=ah!==void 0?ah.length:0,$e=H.get(We),Gf=f.state.lights;if(E===!0&&(z===!0||ft!==I)){let Jt=ft===I&&We.id===O;Te.setState(We,ft,Jt)}let un=!1;We.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Gf.state.version||$e.outputColorSpace!==Df||je.isBatchedMesh&&$e.batching===!1?un=!0:je.isBatchedMesh||$e.batching!==!0?je.isInstancedMesh&&$e.instancing===!1?un=!0:je.isInstancedMesh||$e.instancing!==!0?je.isSkinnedMesh&&$e.skinning===!1?un=!0:je.isSkinnedMesh||$e.skinning!==!0?je.isInstancedMesh&&$e.instancingColor===!0&&je.instanceColor===null||je.isInstancedMesh&&$e.instancingColor===!1&&je.instanceColor!==null||$e.envMap!==Va||We.fog===!0&&$e.fog!==Wr?un=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Te.numPlanes&&$e.numIntersection===Te.numIntersection?($e.vertexAlphas!==Uf||$e.vertexTangents!==zf||$e.morphTargets!==Ff||$e.morphNormals!==Bf||$e.morphColors!==kf||$e.toneMapping!==rh||ne.isWebGL2===!0&&$e.morphTargetsCount!==Hf)&&(un=!0):un=!0:un=!0:un=!0:un=!0:(un=!0,$e.__version=We.version);let _i=$e.currentProgram;un===!0&&(_i=Ga(We,Kt,je));let sh=!1,jr=!1,Fo=!1,wt=_i.getUniforms(),yi=$e.uniforms;if(b.useProgram(_i.program)&&(sh=!0,jr=!0,Fo=!0),We.id!==O&&(O=We.id,jr=!0),sh||I!==ft){wt.setValue(F,"projectionMatrix",ft.projectionMatrix),wt.setValue(F,"viewMatrix",ft.matrixWorldInverse);let Jt=wt.map.cameraPosition;Jt!==void 0&&Jt.setValue(F,N.setFromMatrixPosition(ft.matrixWorld)),ne.logarithmicDepthBuffer&&wt.setValue(F,"logDepthBufFC",2/(Math.log(ft.far+1)/Math.LN2)),(We.isMeshPhongMaterial||We.isMeshToonMaterial||We.isMeshLambertMaterial||We.isMeshBasicMaterial||We.isMeshStandardMaterial||We.isShaderMaterial)&&wt.setValue(F,"isOrthographic",ft.isOrthographicCamera===!0),I!==ft&&(I=ft,jr=!0,Fo=!0)}if(je.isSkinnedMesh){wt.setOptional(F,je,"bindMatrix"),wt.setOptional(F,je,"bindMatrixInverse");let Jt=je.skeleton;Jt&&(ne.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),wt.setValue(F,"boneTexture",Jt.boneTexture,G)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}je.isBatchedMesh&&(wt.setOptional(F,je,"batchingTexture"),wt.setValue(F,"batchingTexture",je._matricesTexture,G));let Bo=Ut.morphAttributes;(Bo.position!==void 0||Bo.normal!==void 0||Bo.color!==void 0&&ne.isWebGL2===!0)&&fi.update(je,Ut,_i),(jr||$e.receiveShadow!==je.receiveShadow)&&($e.receiveShadow=je.receiveShadow,wt.setValue(F,"receiveShadow",je.receiveShadow)),We.isMeshGouraudMaterial&&We.envMap!==null&&(yi.envMap.value=Va,yi.flipEnvMap.value=Va.isCubeTexture&&Va.isRenderTargetTexture===!1?-1:1),jr&&(wt.setValue(F,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&(hn=Fo,(yn=yi).ambientLightColor.needsUpdate=hn,yn.lightProbe.needsUpdate=hn,yn.directionalLights.needsUpdate=hn,yn.directionalLightShadows.needsUpdate=hn,yn.pointLights.needsUpdate=hn,yn.pointLightShadows.needsUpdate=hn,yn.spotLights.needsUpdate=hn,yn.spotLightShadows.needsUpdate=hn,yn.rectAreaLights.needsUpdate=hn,yn.hemisphereLights.needsUpdate=hn),Wr&&We.fog===!0&&Se.refreshFogUniforms(yi,Wr),Se.refreshMaterialUniforms(yi,We,se,ve,J),dr.upload(F,nh($e),yi,G));var yn,hn;if(We.isShaderMaterial&&We.uniformsNeedUpdate===!0&&(dr.upload(F,nh($e),yi,G),We.uniformsNeedUpdate=!1),We.isSpriteMaterial&&wt.setValue(F,"center",je.center),wt.setValue(F,"modelViewMatrix",je.modelViewMatrix),wt.setValue(F,"normalMatrix",je.normalMatrix),wt.setValue(F,"modelMatrix",je.matrixWorld),We.isShaderMaterial||We.isRawShaderMaterial){let Jt=We.uniformsGroups;for(let ko=0,Vf=Jt.length;ko<Vf;ko++)if(ne.isWebGL2){let oh=Jt[ko];Xe.update(oh,_i),Xe.bind(oh,_i)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return _i}(w,W,te,he,ae);b.setMaterial(he,Ce);let ze=te.index,Be=1;if(he.wireframe===!0){if(ze=Me.getWireframeAttribute(te),ze===void 0)return;Be=2}let He=te.drawRange,Ve=te.attributes.position,rt=He.start*Be,cn=(He.start+He.count)*Be;ge!==null&&(rt=Math.max(rt,ge.start*Be),cn=Math.min(cn,(ge.start+ge.count)*Be)),ze!==null?(rt=Math.max(rt,0),cn=Math.min(cn,ze.count)):Ve!=null&&(rt=Math.max(rt,0),cn=Math.min(cn,Ve.count));let Pn=cn-rt;if(Pn<0||Pn===1/0)return;let vi;Ne.setup(ae,he,Ie,te,ze);let at=Gt;if(ze!==null&&(vi=me.get(ze),at=L,at.setIndex(vi)),ae.isMesh)he.wireframe===!0?(b.setLineWidth(he.wireframeLinewidth*k()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(ae.isLine){let ft=he.linewidth;ft===void 0&&(ft=1),b.setLineWidth(ft*k()),ae.isLineSegments?at.setMode(F.LINES):ae.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else ae.isPoints?at.setMode(F.POINTS):ae.isSprite&&at.setMode(F.TRIANGLES);if(ae.isBatchedMesh)at.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)at.renderInstances(rt,Pn,ae.count);else if(te.isInstancedBufferGeometry){let ft=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Kt=Math.min(te.instanceCount,ft);at.renderInstances(rt,Pn,Kt)}else at.render(rt,Pn)},this.compile=function(w,W,te=null){te===null&&(te=w),f=ct.get(te),f.init(),v.push(f),te.traverseVisible(function(ae){ae.isLight&&ae.layers.test(W.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),w!==te&&w.traverseVisible(function(ae){ae.isLight&&ae.layers.test(W.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),f.setupLights(_._useLegacyLights);let he=new Set;return w.traverse(function(ae){let ge=ae.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let Ie=ge[Ce];ji(Ie,te,ae),he.add(Ie)}else ji(ge,te,ae),he.add(ge)}),v.pop(),f=null,he},this.compileAsync=function(w,W,te=null){let he=this.compile(w,W,te);return new Promise(ae=>{function ge(){he.forEach(function(Ce){H.get(Ce).currentProgram.isReady()&&he.delete(Ce)}),he.size!==0?setTimeout(ge,10):ae(w)}re.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ln=null;function Yn(){gi.stop()}function mi(){gi.start()}let gi=new hp;function Qu(w,W,te,he){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||A.intersectsSprite(w)){he&&N.setFromMatrixPosition(w.matrixWorld).applyMatrix4(P);let ge=Le.update(w),Ce=w.material;Ce.visible&&g.push(w,ge,Ce,te,N.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||A.intersectsObject(w))){let ge=Le.update(w),Ce=w.material;if(he&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),N.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),N.copy(ge.boundingSphere.center)),N.applyMatrix4(w.matrixWorld).applyMatrix4(P)),Array.isArray(Ce)){let Ie=ge.groups;for(let ze=0,Be=Ie.length;ze<Be;ze++){let He=Ie[ze],Ve=Ce[He.materialIndex];Ve&&Ve.visible&&g.push(w,ge,Ve,te,N.z,He)}}else Ce.visible&&g.push(w,ge,Ce,te,N.z,null)}}let ae=w.children;for(let ge=0,Ce=ae.length;ge<Ce;ge++)Qu(ae[ge],W,te,he)}function eh(w,W,te,he){let ae=w.opaque,ge=w.transmissive,Ce=w.transparent;f.setupLightsView(te),E===!0&&Te.setGlobalState(_.clippingPlanes,te),ge.length>0&&function(Ie,ze,Be,He){if((Be.isScene===!0?Be.overrideMaterial:null)!==null)return;let rt=ne.isWebGL2;J===null&&(J=new kn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?oa:wi,minFilter:Ii,samples:rt?4:0})),_.getDrawingBufferSize(X),rt?J.setSize(X.x,X.y):J.setSize(Cs(X.x),Cs(X.y));let cn=_.getRenderTarget();_.setRenderTarget(J),_.getClearColor(j),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear();let Pn=_.toneMapping;_.toneMapping=ai,Ha(Ie,Be,He),G.updateMultisampleRenderTarget(J),G.updateRenderTargetMipmap(J);let vi=!1;for(let at=0,ft=ze.length;at<ft;at++){let Kt=ze[at],Ut=Kt.object,We=Kt.geometry,je=Kt.material,Wr=Kt.group;if(je.side===2&&Ut.layers.test(He.layers)){let zo=je.side;je.side=Ft,je.needsUpdate=!0,th(Ut,Be,He,We,je,Wr),je.side=zo,je.needsUpdate=!0,vi=!0}}vi===!0&&(G.updateMultisampleRenderTarget(J),G.updateRenderTargetMipmap(J)),_.setRenderTarget(cn),_.setClearColor(j,V),_.toneMapping=Pn}(ae,ge,W,te),he&&b.viewport(U.copy(he)),ae.length>0&&Ha(ae,W,te),ge.length>0&&Ha(ge,W,te),Ce.length>0&&Ha(Ce,W,te),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Ha(w,W,te){let he=W.isScene===!0?W.overrideMaterial:null;for(let ae=0,ge=w.length;ae<ge;ae++){let Ce=w[ae],Ie=Ce.object,ze=Ce.geometry,Be=he===null?Ce.material:he,He=Ce.group;Ie.layers.test(te.layers)&&th(Ie,W,te,ze,Be,He)}}function th(w,W,te,he,ae,ge){w.onBeforeRender(_,W,te,he,ae,ge),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ae.onBeforeRender(_,W,te,he,w,ge),ae.transparent===!0&&ae.side===2&&ae.forceSinglePass===!1?(ae.side=Ft,ae.needsUpdate=!0,_.renderBufferDirect(te,W,he,ae,w,ge),ae.side=En,ae.needsUpdate=!0,_.renderBufferDirect(te,W,he,ae,w,ge),ae.side=2):_.renderBufferDirect(te,W,he,ae,w,ge),w.onAfterRender(_,W,te,he,ae,ge)}function Ga(w,W,te){W.isScene!==!0&&(W=D);let he=H.get(w),ae=f.state.lights,ge=f.state.shadowsArray,Ce=ae.state.version,Ie=be.getParameters(w,ae.state,ge,W,te),ze=be.getProgramCacheKey(Ie),Be=he.programs;he.environment=w.isMeshStandardMaterial?W.environment:null,he.fog=W.fog,he.envMap=(w.isMeshStandardMaterial?pe:ce).get(w.envMap||he.environment),Be===void 0&&(w.addEventListener("dispose",Zt),Be=new Map,he.programs=Be);let He=Be.get(ze);if(He!==void 0){if(he.currentProgram===He&&he.lightsStateVersion===Ce)return ih(w,Ie),He}else Ie.uniforms=be.getUniforms(w),w.onBuild(te,Ie,_),w.onBeforeCompile(Ie,_),He=be.acquireProgram(Ie,ze),Be.set(ze,He),he.uniforms=Ie.uniforms;let Ve=he.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Ve.clippingPlanes=Te.uniform),ih(w,Ie),he.needsLights=function(rt){return rt.isMeshLambertMaterial||rt.isMeshToonMaterial||rt.isMeshPhongMaterial||rt.isMeshStandardMaterial||rt.isShadowMaterial||rt.isShaderMaterial&&rt.lights===!0}(w),he.lightsStateVersion=Ce,he.needsLights&&(Ve.ambientLightColor.value=ae.state.ambient,Ve.lightProbe.value=ae.state.probe,Ve.directionalLights.value=ae.state.directional,Ve.directionalLightShadows.value=ae.state.directionalShadow,Ve.spotLights.value=ae.state.spot,Ve.spotLightShadows.value=ae.state.spotShadow,Ve.rectAreaLights.value=ae.state.rectArea,Ve.ltc_1.value=ae.state.rectAreaLTC1,Ve.ltc_2.value=ae.state.rectAreaLTC2,Ve.pointLights.value=ae.state.point,Ve.pointLightShadows.value=ae.state.pointShadow,Ve.hemisphereLights.value=ae.state.hemi,Ve.directionalShadowMap.value=ae.state.directionalShadowMap,Ve.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ve.spotShadowMap.value=ae.state.spotShadowMap,Ve.spotLightMatrix.value=ae.state.spotLightMatrix,Ve.spotLightMap.value=ae.state.spotLightMap,Ve.pointShadowMap.value=ae.state.pointShadowMap,Ve.pointShadowMatrix.value=ae.state.pointShadowMatrix),he.currentProgram=He,he.uniformsList=null,He}function nh(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=dr.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function ih(w,W){let te=H.get(w);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}gi.setAnimationLoop(function(w){Ln&&Ln(w)}),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(w){Ln=w,St.setAnimationLoop(w),w===null?gi.stop():gi.start()},St.addEventListener("sessionstart",Yn),St.addEventListener("sessionend",mi),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(W),W=St.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,W,T),f=ct.get(w,v.length),f.init(),v.push(f),P.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),A.setFromProjectionMatrix(P),z=this.localClippingEnabled,E=Te.init(this.clippingPlanes,z),g=Oe.get(w,y.length),g.init(),y.push(g),Qu(w,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,ie),this.info.render.frame++,E===!0&&Te.beginShadows();let te=f.state.shadowsArray;if(ke.render(te,w,W),E===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ue.render(g,w),f.setupLights(_._useLegacyLights),W.isArrayCamera){let he=W.cameras;for(let ae=0,ge=he.length;ae<ge;ae++){let Ce=he[ae];eh(g,w,Ce,Ce.viewport)}}else eh(g,w,W);T!==null&&(G.updateMultisampleRenderTarget(T),G.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,W),Ne.resetDefaultState(),O=-1,I=null,v.pop(),f=v.length>0?v[v.length-1]:null,y.pop(),g=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,W,te){H.get(w.texture).__webglTexture=W,H.get(w.depthTexture).__webglTexture=te;let he=H.get(w);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=te===void 0,he.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,W){let te=H.get(w);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,te=0){T=w,R=W,S=te;let he=!0,ae=null,ge=!1,Ce=!1;if(w){let Ie=H.get(w);Ie.__useDefaultFramebuffer!==void 0?(b.bindFramebuffer(F.FRAMEBUFFER,null),he=!1):Ie.__webglFramebuffer===void 0?G.setupRenderTarget(w):Ie.__hasExternalTextures&&G.rebindTextures(w,H.get(w.texture).__webglTexture,H.get(w.depthTexture).__webglTexture);let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let Be=H.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(ae=Array.isArray(Be[W])?Be[W][te]:Be[W],ge=!0):ae=ne.isWebGL2&&w.samples>0&&G.useMultisampledRTT(w)===!1?H.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[te]:Be,U.copy(w.viewport),Z.copy(w.scissor),C=w.scissorTest}else U.copy(B).multiplyScalar(se).floor(),Z.copy(ee).multiplyScalar(se).floor(),C=fe;if(b.bindFramebuffer(F.FRAMEBUFFER,ae)&&ne.drawBuffers&&he&&b.drawBuffers(w,ae),b.viewport(U),b.scissor(Z),b.setScissorTest(C),ge){let Ie=H.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,te)}else if(Ce){let Ie=H.get(w.texture),ze=W||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.__webglTexture,te||0,ze)}O=-1},this.readRenderTargetPixels=function(w,W,te,he,ae,ge,Ce){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=H.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){b.bindFramebuffer(F.FRAMEBUFFER,Ie);try{let ze=w.texture,Be=ze.format,He=ze.type;if(Be!==vn&&xe.convert(Be)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ve=He===oa&&(re.has("EXT_color_buffer_half_float")||ne.isWebGL2&&re.has("EXT_color_buffer_float"));if(!(He===wi||xe.convert(He)===F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)||He===Bn&&(ne.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float"))||Ve))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=w.width-he&&te>=0&&te<=w.height-ae&&F.readPixels(W,te,he,ae,xe.convert(Be),xe.convert(He),ge)}finally{let ze=T!==null?H.get(T).__webglFramebuffer:null;b.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.copyFramebufferToTexture=function(w,W,te=0){let he=Math.pow(2,-te),ae=Math.floor(W.image.width*he),ge=Math.floor(W.image.height*he);G.setTexture2D(W,0),F.copyTexSubImage2D(F.TEXTURE_2D,te,0,0,w.x,w.y,ae,ge),b.unbindTexture()},this.copyTextureToTexture=function(w,W,te,he=0){let ae=W.image.width,ge=W.image.height,Ce=xe.convert(te.format),Ie=xe.convert(te.type);G.setTexture2D(te,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,te.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,te.unpackAlignment),W.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,w.x,w.y,ae,ge,Ce,Ie,W.image.data):W.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,w.x,w.y,W.mipmaps[0].width,W.mipmaps[0].height,Ce,W.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,he,w.x,w.y,Ce,Ie,W.image),he===0&&te.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),b.unbindTexture()},this.copyTextureToTexture3D=function(w,W,te,he,ae=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ge=w.max.x-w.min.x+1,Ce=w.max.y-w.min.y+1,Ie=w.max.z-w.min.z+1,ze=xe.convert(he.format),Be=xe.convert(he.type),He;if(he.isData3DTexture)G.setTexture3D(he,0),He=F.TEXTURE_3D;else{if(!he.isDataArrayTexture&&!he.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");G.setTexture2DArray(he,0),He=F.TEXTURE_2D_ARRAY}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,he.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,he.unpackAlignment);let Ve=F.getParameter(F.UNPACK_ROW_LENGTH),rt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),cn=F.getParameter(F.UNPACK_SKIP_PIXELS),Pn=F.getParameter(F.UNPACK_SKIP_ROWS),vi=F.getParameter(F.UNPACK_SKIP_IMAGES),at=te.isCompressedTexture?te.mipmaps[ae]:te.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,at.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,w.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,w.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,w.min.z),te.isDataTexture||te.isData3DTexture?F.texSubImage3D(He,ae,W.x,W.y,W.z,ge,Ce,Ie,ze,Be,at.data):te.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(He,ae,W.x,W.y,W.z,ge,Ce,Ie,ze,at.data)):F.texSubImage3D(He,ae,W.x,W.y,W.z,ge,Ce,Ie,ze,Be,at),F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,rt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,cn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vi),ae===0&&he.generateMipmaps&&F.generateMipmap(He),b.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?G.setTextureCube(w,0):w.isData3DTexture?G.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?G.setTexture2DArray(w,0):G.setTexture2D(w,0),b.unbindTexture()},this.resetState=function(){R=0,S=0,T=null,b.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Pc?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===ho?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===tt?Li:op}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Li?tt:vt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},$l=class extends ha{};$l.prototype.isWebGL1Renderer=!0;var ks=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ll,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new M,pa=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),i=Ze(i,this.array),a=Ze(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var av=new M,sv=new M,ov=new M,lv=new oe,cv=new oe,uv=new we,hv=new M,dv=new M,pv=new M,fv=new oe,mv=new oe,gv=new oe;var vv=new M,_v=new M;var Sd=new M,Ed=new Ke,Td=new Ke,qg=new M,Ad=new we,ds=new M,ml=new Bt,wd=new we,gl=new Hn,Hs=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ch,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ds),this.boundingBox.expandByPoint(ds)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ds),this.boundingSphere.expandByPoint(ds)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1&&(wd.copy(i).invert(),gl.copy(e.ray).applyMatrix4(wd),this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ed.fromBufferAttribute(i.attributes.skinIndex,e),Td.fromBufferAttribute(i.attributes.skinWeight,e),Sd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Td.getComponent(a);if(s!==0){let o=Ed.getComponent(a);Ad.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qg.copy(Sd).applyMatrix4(Ad),s)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},fa=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yl=class extends Lt{constructor(e=null,t=1,n=1,i,a,s,o,c,l=1003,u=1003,h,d){super(null,s,o,c,l,u,i,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new we,Xg=new we,Gs=class r{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Xg;Rd.multiplyMatrices(o,t[a]),Rd.toArray(n,16*a)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yl(t,e,e,vn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let a=e.bones[n],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new fa),this.bones.push(s),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){let s=t[i];e.bones.push(s.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Oi=class extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new we,Cd=new we,ps=[],Ld=new It,$g=new we,Kr=new dt,Jr=new Bt,Vs=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Ld.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Jr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,lr),Cd.multiplyMatrices(n,lr),Kr.matrixWorld=Cd,Kr.raycast(e,ps);for(let s=0,o=ps.length;s<o;s++){let c=ps[s];c.instanceId=a,c.object=this,t.push(c)}ps.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let a=n[this.index];i.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var yv=new we,xv=new we,bv=new we,Mv=new we,Sv=new br,Ev=new It,Tv=new Bt,Av=new M,wv=new Zl,Rv=new dt;var ma=class extends qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pd=new M,Id=new M,Nd=new we,vl=new Hn,fs=new Bt,Sr=class extends ot{constructor(e=new nt,t=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Pd.fromBufferAttribute(t,i-1),Id.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Pd.distanceTo(Id);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),fs.radius+=a,e.ray.intersectsSphere(fs)===!1)return;Nd.copy(i).invert(),vl.copy(e.ray).applyMatrix4(Nd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new M,u=new M,h=new M,d=new M,p=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null)for(let f=Math.max(0,s.start),y=Math.min(m.count,s.start+s.count)-1;f<y;f+=p){let v=m.getX(f),_=m.getX(f+1);if(l.fromBufferAttribute(g,v),u.fromBufferAttribute(g,_),vl.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(d);x<e.near||x>e.far||t.push({distance:x,point:h.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,s.start),y=Math.min(g.count,s.start+s.count)-1;f<y;f+=p){if(l.fromBufferAttribute(g,f),u.fromBufferAttribute(g,f+1),vl.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:h.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}},Od=new M,Dd=new M,Ws=class extends Sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Od.fromBufferAttribute(t,i),Dd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Od.distanceTo(Dd);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},js=class extends Sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ga=class extends qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ud=new we,Kl=new Hn,ms=new Bt,gs=new M,qs=class extends ot{constructor(e=new nt,t=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ms.radius+=a,e.ray.intersectsSphere(ms)===!1)return;Ud.copy(i).invert(),Kl.copy(e.ray).applyMatrix4(Ud);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null)for(let h=Math.max(0,s.start),d=Math.min(l.count,s.start+s.count);h<d;h++){let p=l.getX(h);gs.fromBufferAttribute(u,p),zd(gs,p,c,i,e,t,this)}else for(let h=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);h<d;h++)gs.fromBufferAttribute(u,h),zd(gs,h,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function zd(r,e,t,n,i,a,s){let o=Kl.distanceSqToPoint(r);if(o<t){let c=new M;Kl.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:s})}}var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,a=n.length,s;s=t||e*n[a-1];let o,c=0,l=a-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-s,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(a-1);let u=n[i];return(i+(s-u)/(n[i+1]-u))/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let s=this.getPoint(i),o=this.getPoint(a),c=t||(s.isVector2?new oe:new M);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new M,i=[],a=[],s=[],o=new M,c=new we;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new M)}a[0]=new M,s[0]=new M;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ht(i[p-1].dot(i[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,m))}s[p].crossVectors(i[p],a[p])}if(t===!0){let p=Math.acos(ht(a[0].dot(a[e]),-1,1));p/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),s[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},va=class extends rn{constructor(e=0,t=0,n=1,i=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new oe,i=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(a=s?0:i),this.aClockwise!==!0||s||(a===i?a=-i:a-=i);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends va{constructor(e,t,n,i,a,s){super(e,t,n,n,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let r=0,e=0,t=0,n=0;function i(a,s,o,c){r=a,e=o,t=-3*a+3*s-2*o-c,n=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){i(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,u,h){let d=(s-a)/l-(o-a)/(l+u)+(o-s)/u,p=(o-s)/u-(c-s)/(u+h)+(c-o)/h;d*=u,p*=u,i(s,o,d,p)},calc:function(a){let s=a*a;return r+e*a+t*s+n*(s*a)}}}var vs=new M,_l=new Nc,yl=new Nc,xl=new Nc,Ql=class extends rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new M){let n=t,i=this.points,a=i.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),u=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:u===0&&l===a-1&&(l=a-2,u=1),this.closed||l>0?o=i[(l-1)%a]:(vs.subVectors(i[0],i[1]).add(i[0]),o=vs);let h=i[l%a],d=i[(l+1)%a];if(this.closed||l+2<a?c=i[(l+2)%a]:(vs.subVectors(i[a-1],i[a-2]).add(i[a-1]),c=vs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),_l.initNonuniformCatmullRom(o.x,h.x,d.x,c.x,m,g,f),yl.initNonuniformCatmullRom(o.y,h.y,d.y,c.y,m,g,f),xl.initNonuniformCatmullRom(o.z,h.z,d.z,c.z,m,g,f)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(o.x,h.x,d.x,c.x,this.tension),yl.initCatmullRom(o.y,h.y,d.y,c.y,this.tension),xl.initCatmullRom(o.z,h.z,d.z,c.z,this.tension));return n.set(_l.calc(u),yl.calc(u),xl.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new M().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(r,e,t,n,i){let a=.5*(n-e),s=.5*(i-t),o=r*r;return(2*t-2*n+a+s)*(r*o)+(-3*t+3*n-2*a-s)*o+a*r+t}function ra(r,e,t,n){return function(i,a){let s=1-i;return s*s*a}(r,e)+function(i,a){return 2*(1-i)*i*a}(r,t)+function(i,a){return i*i*a}(r,n)}function aa(r,e,t,n,i){return function(a,s){let o=1-a;return o*o*o*s}(r,e)+function(a,s){let o=1-a;return 3*o*o*a*s}(r,t)+function(a,s){return 3*(1-a)*a*a*s}(r,n)+function(a,s){return a*a*a*s}(r,i)}var Xs=class extends rn{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(aa(e,i.x,a.x,s.x,o.x),aa(e,i.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends rn{constructor(e=new M,t=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new M){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(aa(e,i.x,a.x,s.x,o.x),aa(e,i.y,a.y,s.y,o.y),aa(e,i.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends rn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends rn{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends rn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(ra(e,i.x,a.x,s.x),ra(e,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends rn{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(ra(e,i.x,a.x,s.x),ra(e,i.y,a.y,s.y),ra(e,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,a=(i.length-1)*e,s=Math.floor(a),o=a-s,c=i[s===0?s:s-1],l=i[s],u=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(Fd(o,c.x,l.x,u.x,h.x),Fd(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},Js=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Ql,CubicBezierCurve:Xs,CubicBezierCurve3:ec,EllipseCurve:va,LineCurve:$s,LineCurve3:tc,QuadraticBezierCurve:Ys,QuadraticBezierCurve3:Zs,SplineCurve:Ks}),nc=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Js[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let s=i[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let s=a[i],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Js[i.type]().fromJSON(i))}return this}},_a=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $s(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new Ys(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,s){let o=new Xs(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,a,s),this}absarc(e,t,n,i,a,s){return this.absellipse(e,t,n,n,i,a,s),this}ellipse(e,t,n,i,a,s,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,a,s,o,c),this}absellipse(e,t,n,i,a,s,o,c){let l=new va(e,t,n,i,a,s,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qs=class r extends nt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],u=1/t,h=new M,d=new oe,p=new M,m=new M,g=new M,f=0,y=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-f,p.z=0*y,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:f=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-f,p.z=0*y,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(m)}for(let v=0;v<=t;v++){let _=n+v*u*i,x=Math.sin(_),R=Math.cos(_);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*R,s.push(h.x,h.y,h.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let T=c[3*S+0]*x,O=c[3*S+1],I=c[3*S+0]*R;l.push(T,O,I)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,R=x,S=x+e.length,T=x+e.length+1,O=x+1;a.push(R,S,O),a.push(T,O,S)}this.setIndex(a),this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ic=class r extends Qs{constructor(e=1,t=1,n=4,i=8){let a=new _a;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},ya=class r extends nt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new M,u=new oe;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},eo=class r extends nt{constructor(e=1,t=1,n=1,i=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),a=Math.floor(a);let u=[],h=[],d=[],p=[],m=0,g=[],f=n/2,y=0;function v(_){let x=m,R=new oe,S=new M,T=0,O=_===!0?e:t,I=_===!0?1:-1;for(let Z=1;Z<=i;Z++)h.push(0,f*I,0),d.push(0,I,0),p.push(.5,.5),m++;let U=m;for(let Z=0;Z<=i;Z++){let C=Z/i*c+o,j=Math.cos(C),V=Math.sin(C);S.x=O*V,S.y=f*I,S.z=O*j,h.push(S.x,S.y,S.z),d.push(0,I,0),R.x=.5*j+.5,R.y=.5*V*I+.5,p.push(R.x,R.y),m++}for(let Z=0;Z<i;Z++){let C=x+Z,j=U+Z;_===!0?u.push(j,j+1,C):u.push(j+1,j,C),T+=3}l.addGroup(y,T,_===!0?1:2),y+=T}(function(){let _=new M,x=new M,R=0,S=(t-e)/n;for(let T=0;T<=a;T++){let O=[],I=T/a,U=I*(t-e)+e;for(let Z=0;Z<=i;Z++){let C=Z/i,j=C*c+o,V=Math.sin(j),ue=Math.cos(j);x.x=U*V,x.y=-I*n+f,x.z=U*ue,h.push(x.x,x.y,x.z),_.set(V,S,ue).normalize(),d.push(_.x,_.y,_.z),p.push(C,1-I),O.push(m++)}g.push(O)}for(let T=0;T<i;T++)for(let O=0;O<a;O++){let I=g[O][T],U=g[O+1][T],Z=g[O+1][T+1],C=g[O][T+1];u.push(I,U,C),u.push(U,Z,C),R+=6}l.addGroup(y,R,0),y+=R})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rc=class r extends eo{constructor(e=1,t=1,n=32,i=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class r extends nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],s=[];function o(d,p,m,g){let f=g+1,y=[];for(let v=0;v<=f;v++){y[v]=[];let _=d.clone().lerp(m,v/f),x=p.clone().lerp(m,v/f),R=f-v;for(let S=0;S<=R;S++)y[v][S]=S===0&&v===f?_:_.clone().lerp(x,S/R)}for(let v=0;v<f;v++)for(let _=0;_<2*(f-v)-1;_++){let x=Math.floor(_/2);_%2==0?(c(y[v][x+1]),c(y[v+1][x]),c(y[v][x])):(c(y[v][x+1]),c(y[v+1][x+1]),c(y[v+1][x]))}}function c(d){a.push(d.x,d.y,d.z)}function l(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function u(d,p,m,g){g<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new M,m=new M,g=new M;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],g),o(p,m,g,d)})(i),function(d){let p=new M;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z}(n),function(){let d=new M;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let g=h(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(g,1-f)}var p;(function(){let m=new M,g=new M,f=new M,y=new M,v=new oe,_=new oe,x=new oe;for(let R=0,S=0;R<a.length;R+=9,S+=6){m.set(a[R+0],a[R+1],a[R+2]),g.set(a[R+3],a[R+4],a[R+5]),f.set(a[R+6],a[R+7],a[R+8]),v.set(s[S+0],s[S+1]),_.set(s[S+2],s[S+3]),x.set(s[S+4],s[S+5]),y.copy(m).add(g).add(f).divideScalar(3);let T=h(y);u(v,S+0,m,T),u(_,S+2,g,T),u(x,S+4,f,T)}})(),function(){for(let m=0;m<s.length;m+=6){let g=s[m+0],f=s[m+2],y=s[m+4],v=Math.max(g,f,y),_=Math.min(g,f,y);v>.9&&_<.1&&(g<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),y<.2&&(s[m+4]+=1))}}()}(),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(a.slice(),3)),this.setAttribute("uv",new Pe(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},ac=class r extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},_s=new M,ys=new M,bl=new M,xs=new Ai,sc=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(ur*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:g,b:f,c:y}=xs;if(g.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),y.fromBufferAttribute(o,l[2]),xs.getNormal(bl),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let _=(v+1)%3,x=h[v],R=h[_],S=xs[u[v]],T=xs[u[_]],O=`${x}_${R}`,I=`${R}_${x}`;I in d&&d[I]?(bl.dot(d[I].normal)<=a&&(p.push(S.x,S.y,S.z),p.push(T.x,T.y,T.z)),d[I]=null):O in d||(d[O]={index0:l[v],index1:l[_],normal:bl.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];_s.fromBufferAttribute(o,g),ys.fromBufferAttribute(o,f),p.push(_s.x,_s.y,_s.z),p.push(ys.x,ys.y,ys.z)}this.setAttribute("position",new Pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Er=class extends _a{constructor(e){super(e),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _a().fromJSON(i))}return this}},Yg=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,a=Bd(r,0,i,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l,u,h,d,p;if(n&&(a=function(m,g,f,y){let v=[],_,x,R,S,T;for(_=0,x=g.length;_<x;_++)R=g[_]*y,S=_<x-1?g[_+1]*y:m.length,T=Bd(m,R,S,y,!1),T===T.next&&(T.steiner=!0),v.push(i0(T));for(v.sort(e0),_=0;_<v.length;_++)f=t0(v[_],f);return f}(r,e,a,t)),r.length>80*t){o=l=r[0],c=u=r[1];for(let m=t;m<i;m+=t)h=r[m],d=r[m+1],h<o&&(o=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);p=Math.max(l-o,u-c),p=p!==0?32767/p:0}return xa(a,s,t,o,c,p,0),s};function Bd(r,e,t,n,i){let a,s;if(i===function(o,c,l,u){let h=0;for(let d=c,p=l-u;d<l;d+=u)h+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return h}(r,e,t,n)>0)for(a=e;a<t;a+=n)s=kd(a,r[a],r[a+1],s);else for(a=t-n;a>=e;a-=n)s=kd(a,r[a],r[a+1],s);return s&&mo(s,s.next)&&(Ma(s),s=s.next),s}function Ui(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!mo(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(Ma(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function xa(r,e,t,n,i,a,s){if(!r)return;!s&&a&&function(u,h,d,p){let m=u;do m.z===0&&(m.z=oc(m.x,m.y,h,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==u);m.prevZ.nextZ=null,m.prevZ=null,function(g){let f,y,v,_,x,R,S,T,O=1;do{for(y=g,g=null,x=null,R=0;y;){for(R++,v=y,S=0,f=0;f<O&&(S++,v=v.nextZ,v);f++);for(T=O;S>0||T>0&&v;)S!==0&&(T===0||!v||y.z<=v.z)?(_=y,y=y.nextZ,S--):(_=v,v=v.nextZ,T--),x?x.nextZ=_:g=_,_.prevZ=x,x=_;y=v}x.nextZ=null,O*=2}while(R>1)}(m)}(r,n,i,a);let o,c,l=r;for(;r.prev!==r.next;)if(o=r.prev,c=r.next,a?Kg(r,n,i,a):Zg(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Ma(r),r=c.next,l=c.next;else if((r=c)===l){s?s===1?xa(r=Jg(Ui(r),e,t),e,t,n,i,a,2):s===2&&Qg(r,e,t,n,i,a):xa(Ui(r),e,t,n,i,a,1);break}}function Zg(r){let e=r.prev,t=r,n=r.next;if(st(e,t,n)>=0)return!1;let i=e.x,a=t.x,s=n.x,o=e.y,c=t.y,l=n.y,u=i<a?i<s?i:s:a<s?a:s,h=o<c?o<l?o:l:c<l?c:l,d=i>a?i>s?i:s:a>s?a:s,p=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&cr(i,o,a,c,s,l,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kg(r,e,t,n){let i=r.prev,a=r,s=r.next;if(st(i,a,s)>=0)return!1;let o=i.x,c=a.x,l=s.x,u=i.y,h=a.y,d=s.y,p=o<c?o<l?o:l:c<l?c:l,m=u<h?u<d?u:d:h<d?h:d,g=o>c?o>l?o:l:c>l?c:l,f=u>h?u>d?u:d:h>d?h:d,y=oc(p,m,e,t,n),v=oc(g,f,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=y&&x&&x.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==i&&_!==s&&cr(o,u,c,h,l,d,_.x,_.y)&&st(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==i&&x!==s&&cr(o,u,c,h,l,d,x.x,x.y)&&st(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=y;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==i&&_!==s&&cr(o,u,c,h,l,d,_.x,_.y)&&st(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==i&&x!==s&&cr(o,u,c,h,l,d,x.x,x.y)&&st(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Jg(r,e,t){let n=r;do{let i=n.prev,a=n.next.next;!mo(i,a)&&vp(i,n,n.next,a)&&ba(i,a)&&ba(a,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),Ma(n),Ma(n.next),n=r=a),n=n.next}while(n!==r);return Ui(n)}function Qg(r,e,t,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&r0(s,o)){let c=_p(s,o);return s=Ui(s,s.next),c=Ui(c,c.next),xa(s,e,t,n,i,a,0),void xa(c,e,t,n,i,a,0)}o=o.next}s=s.next}while(s!==r)}function e0(r,e){return r.x-e.x}function t0(r,e){let t=function(i,a){let s,o=a,c=-1/0,l=i.x,u=i.y;do{if(u<=o.y&&u>=o.next.y&&o.next.y!==o.y){let f=o.x+(u-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==a);if(!s)return null;let h=s,d=s.x,p=s.y,m,g=1/0;o=s;do l>=o.x&&o.x>=d&&l!==o.x&&cr(u<p?l:c,u,d,p,u<p?c:l,u,o.x,o.y)&&(m=Math.abs(u-o.y)/(l-o.x),ba(o,i)&&(m<g||m===g&&(o.x>s.x||o.x===s.x&&n0(s,o)))&&(s=o,g=m)),o=o.next;while(o!==h);return s}(r,e);if(!t)return e;let n=_p(t,r);return Ui(n,n.next),Ui(t,t.next)}function n0(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function oc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function i0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function cr(r,e,t,n,i,a,s,o){return(i-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(i-s)*(n-o)}function r0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&vp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&(ba(r,e)&&ba(e,r)&&function(t,n){let i=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a}(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||mo(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function mo(r,e){return r.x===e.x&&r.y===e.y}function vp(r,e,t,n){let i=Ms(st(r,e,t)),a=Ms(st(r,e,n)),s=Ms(st(t,n,r)),o=Ms(st(t,n,e));return i!==a&&s!==o||!(i!==0||!bs(r,t,e))||!(a!==0||!bs(r,n,e))||!(s!==0||!bs(t,r,n))||!(o!==0||!bs(t,e,n))}function bs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ms(r){return r>0?1:r<0?-1:0}function ba(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function _p(r,e){let t=new lc(r.i,r.x,r.y),n=new lc(e.i,e.x,e.y),i=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function kd(r,e,t,n){let i=new lc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ma(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function lc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var si=class r{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];Hd(e),Gd(n,e);let s=e.length;t.forEach(Hd);for(let c=0;c<t.length;c++)i.push(s),s+=t[c].length,Gd(n,t[c]);let o=Yg(n,i);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Hd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Gd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var cc=class r extends nt{constructor(e=new Er([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:a0,_,x,R,S,T,O=!1;y&&(_=y.getSpacedPoints(u),O=!0,d=!1,x=y.computeFrenetFrames(u,!1),R=new M,S=new M,T=new M),d||(f=0,p=0,m=0,g=0);let I=o.extractPoints(l),U=I.shape,Z=I.holes;if(!si.isClockWise(U)){U=U.reverse();for(let N=0,D=Z.length;N<D;N++){let k=Z[N];si.isClockWise(k)&&(Z[N]=k.reverse())}}let C=si.triangulateShape(U,Z),j=U;for(let N=0,D=Z.length;N<D;N++){let k=Z[N];U=U.concat(k)}function V(N,D,k){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(D,k)}let ue=U.length,ve=C.length;function se(N,D,k){let re,ne,b,le=N.x-D.x,H=N.y-D.y,G=k.x-N.x,ce=k.y-N.y,pe=le*le+H*H,me=le*ce-H*G;if(Math.abs(me)>Number.EPSILON){let Me=Math.sqrt(pe),Le=Math.sqrt(G*G+ce*ce),be=D.x-H/Me,Se=D.y+le/Me,Oe=((k.x-ce/Le-be)*ce-(k.y+G/Le-Se)*G)/(le*ce-H*G);re=be+le*Oe-N.x,ne=Se+H*Oe-N.y;let ct=re*re+ne*ne;if(ct<=2)return new oe(re,ne);b=Math.sqrt(ct/2)}else{let Me=!1;le>Number.EPSILON?G>Number.EPSILON&&(Me=!0):le<-Number.EPSILON?G<-Number.EPSILON&&(Me=!0):Math.sign(H)===Math.sign(ce)&&(Me=!0),Me?(re=-H,ne=le,b=Math.sqrt(pe)):(re=le,ne=H,b=Math.sqrt(pe/2))}return new oe(re/b,ne/b)}let Y=[];for(let N=0,D=j.length,k=D-1,re=N+1;N<D;N++,k++,re++)k===D&&(k=0),re===D&&(re=0),Y[N]=se(j[N],j[k],j[re]);let ie=[],B,ee=Y.concat();for(let N=0,D=Z.length;N<D;N++){let k=Z[N];B=[];for(let re=0,ne=k.length,b=ne-1,le=re+1;re<ne;re++,b++,le++)b===ne&&(b=0),le===ne&&(le=0),B[re]=se(k[re],k[b],k[le]);ie.push(B),ee=ee.concat(B)}for(let N=0;N<f;N++){let D=N/f,k=p*Math.cos(D*Math.PI/2),re=m*Math.sin(D*Math.PI/2)+g;for(let ne=0,b=j.length;ne<b;ne++){let le=V(j[ne],Y[ne],re);E(le.x,le.y,-k)}for(let ne=0,b=Z.length;ne<b;ne++){let le=Z[ne];B=ie[ne];for(let H=0,G=le.length;H<G;H++){let ce=V(le[H],B[H],re);E(ce.x,ce.y,-k)}}}let fe=m+g;for(let N=0;N<ue;N++){let D=d?V(U[N],ee[N],fe):U[N];O?(S.copy(x.normals[0]).multiplyScalar(D.x),R.copy(x.binormals[0]).multiplyScalar(D.y),T.copy(_[0]).add(S).add(R),E(T.x,T.y,T.z)):E(D.x,D.y,0)}for(let N=1;N<=u;N++)for(let D=0;D<ue;D++){let k=d?V(U[D],ee[D],fe):U[D];O?(S.copy(x.normals[N]).multiplyScalar(k.x),R.copy(x.binormals[N]).multiplyScalar(k.y),T.copy(_[N]).add(S).add(R),E(T.x,T.y,T.z)):E(k.x,k.y,h/u*N)}for(let N=f-1;N>=0;N--){let D=N/f,k=p*Math.cos(D*Math.PI/2),re=m*Math.sin(D*Math.PI/2)+g;for(let ne=0,b=j.length;ne<b;ne++){let le=V(j[ne],Y[ne],re);E(le.x,le.y,h+k)}for(let ne=0,b=Z.length;ne<b;ne++){let le=Z[ne];B=ie[ne];for(let H=0,G=le.length;H<G;H++){let ce=V(le[H],B[H],re);O?E(ce.x,ce.y+_[u-1].y,_[u-1].x+k):E(ce.x,ce.y,h+k)}}}function A(N,D){let k=N.length;for(;--k>=0;){let re=k,ne=k-1;ne<0&&(ne=N.length-1);for(let b=0,le=u+2*f;b<le;b++){let H=ue*b,G=ue*(b+1);J(D+re+H,D+ne+H,D+ne+G,D+re+G)}}}function E(N,D,k){c.push(N),c.push(D),c.push(k)}function z(N,D,k){P(N),P(D),P(k);let re=i.length/3,ne=v.generateTopUV(n,i,re-3,re-2,re-1);X(ne[0]),X(ne[1]),X(ne[2])}function J(N,D,k,re){P(N),P(D),P(re),P(D),P(k),P(re);let ne=i.length/3,b=v.generateSideWallUV(n,i,ne-6,ne-3,ne-2,ne-1);X(b[0]),X(b[1]),X(b[3]),X(b[1]),X(b[2]),X(b[3])}function P(N){i.push(c[3*N+0]),i.push(c[3*N+1]),i.push(c[3*N+2])}function X(N){a.push(N.x),a.push(N.y)}(function(){let N=i.length/3;if(d){let D=0,k=ue*D;for(let re=0;re<ve;re++){let ne=C[re];z(ne[2]+k,ne[1]+k,ne[0]+k)}D=u+2*f,k=ue*D;for(let re=0;re<ve;re++){let ne=C[re];z(ne[0]+k,ne[1]+k,ne[2]+k)}}else{for(let D=0;D<ve;D++){let k=C[D];z(k[2],k[1],k[0])}for(let D=0;D<ve;D++){let k=C[D];z(k[0]+ue*u,k[1]+ue*u,k[2]+ue*u)}}n.addGroup(N,i.length/3-N,0)})(),function(){let N=i.length/3,D=0;A(j,D),D+=j.length;for(let k=0,re=Z.length;k<re;k++){let ne=Z[k];A(ne,D),D+=ne.length}n.addGroup(N,i.length/3-N,1)}()}this.setAttribute("position",new Pe(i,3)),this.setAttribute("uv",new Pe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Js[i.type]().fromJSON(i)),new r(n,e.options)}},a0={generateTopUV:function(r,e,t,n,i){let a=e[3*t],s=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],u=e[3*i+1];return[new oe(a,s),new oe(o,c),new oe(l,u)]},generateSideWallUV:function(r,e,t,n,i,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],u=e[3*n+1],h=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],g=e[3*a],f=e[3*a+1],y=e[3*a+2];return Math.abs(o-u)<Math.abs(s-l)?[new oe(s,1-c),new oe(l,1-h),new oe(d,1-m),new oe(g,1-y)]:[new oe(o,1-c),new oe(u,1-h),new oe(p,1-m),new oe(f,1-y)]}},uc=class r extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},hc=class r extends Di{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dc=class r extends nt{constructor(e=.5,t=1,n=32,i=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/(i=Math.max(1,i)),p=new M,m=new oe;for(let g=0;g<=i;g++){for(let f=0;f<=n;f++){let y=a+f/n*s;p.x=h*Math.cos(y),p.y=h*Math.sin(y),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let g=0;g<i;g++){let f=g*(n+1);for(let y=0;y<n;y++){let v=y+f,_=v,x=v+n+1,R=v+n+2,S=v+1;o.push(_,x,S),o.push(x,R,S)}}this.setIndex(o),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Sa=class r extends nt{constructor(e=new Er([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;function l(u){let h=i.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;si.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,y=m.length;f<y;f++){let v=m[f];si.isClockWise(v)===!0&&(m[f]=v.reverse())}let g=si.triangulateShape(p,m);for(let f=0,y=m.length;f<y;f++){let v=m[f];p=p.concat(v)}for(let f=0,y=p.length;f<y;f++){let v=p[f];i.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let f=0,y=g.length;f<y;f++){let v=g[f],_=v[0]+h,x=v[1]+h,R=v[2]+h;n.push(_,x,R),c+=3}}this.setIndex(n),this.setAttribute("position",new Pe(i,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let s=t[e.shapes[i]];n.push(s)}return new r(n,e.curveSegments)}},Tr=class r extends nt{constructor(e=1,t=32,n=16,i=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(s+o,Math.PI),l=0,u=[],h=new M,d=new M,p=[],m=[],g=[],f=[];for(let y=0;y<=n;y++){let v=[],_=y/n,x=0;y===0&&s===0?x=.5/t:y===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let S=R/t;h.x=-e*Math.cos(i+S*a)*Math.sin(s+_*o),h.y=e*Math.cos(s+_*o),h.z=e*Math.sin(i+S*a)*Math.sin(s+_*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),f.push(S+x,1-_),v.push(l++)}u.push(v)}for(let y=0;y<n;y++)for(let v=0;v<t;v++){let _=u[y][v+1],x=u[y][v],R=u[y+1][v],S=u[y+1][v+1];(y!==0||s>0)&&p.push(_,x,S),(y!==n-1||c<Math.PI)&&p.push(x,R,S)}this.setIndex(p),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},pc=class r extends Di{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fc=class r extends nt{constructor(e=1,t=.4,n=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],c=[],l=[],u=new M,h=new M,d=new M;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let g=m/i*a,f=p/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(g),h.y=(e+t*Math.cos(f))*Math.sin(g),h.z=t*Math.sin(f),o.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let g=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,y=(i+1)*(p-1)+m,v=(i+1)*p+m;s.push(g,f,v),s.push(f,y,v)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},mc=class r extends nt{constructor(e=1,t=.4,n=64,i=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:a,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],u=[],h=new M,d=new M,p=new M,m=new M,g=new M,f=new M,y=new M;for(let _=0;_<=n;++_){let x=_/n*a*Math.PI*2;v(x,a,s,e,p),v(x+.01,a,s,e,m),f.subVectors(m,p),y.addVectors(m,p),g.crossVectors(f,y),y.crossVectors(g,f),g.normalize(),y.normalize();for(let R=0;R<=i;++R){let S=R/i*Math.PI*2,T=-t*Math.cos(S),O=t*Math.sin(S);h.x=p.x+(T*y.x+O*g.x),h.y=p.y+(T*y.y+O*g.y),h.z=p.z+(T*y.z+O*g.z),c.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),l.push(d.x,d.y,d.z),u.push(_/n),u.push(R/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let R=(i+1)*(_-1)+(x-1),S=(i+1)*_+(x-1),T=(i+1)*_+x,O=(i+1)*(_-1)+x;o.push(R,S,O),o.push(S,T,O)}function v(_,x,R,S,T){let O=Math.cos(_),I=Math.sin(_),U=R/x*_,Z=Math.cos(U);T.x=S*(2+Z)*.5*O,T.y=S*(2+Z)*I*.5,T.z=S*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gc=class r extends nt{constructor(e=new Zs(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new M,c=new M,l=new oe,u=new M,h=[],d=[],p=[],m=[];function g(f){u=e.getPointAt(f/t,u);let y=s.normals[f],v=s.binormals[f];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,R=Math.sin(x),S=-Math.cos(x);c.x=S*y.x+R*v.x,c.y=S*y.y+R*v.y,c.z=S*y.z+R*v.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(a===!1?t:0),function(){for(let f=0;f<=t;f++)for(let y=0;y<=i;y++)l.x=f/t,l.y=y/i,p.push(l.x,l.y)}(),function(){for(let f=1;f<=t;f++)for(let y=1;y<=i;y++){let v=(i+1)*(f-1)+(y-1),_=(i+1)*f+(y-1),x=(i+1)*f+y,R=(i+1)*(f-1)+y;m.push(v,_,R),m.push(_,x,R)}}()})(),this.setIndex(m),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Js[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vc=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new M,a=new M;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],d=h.start;for(let p=d,m=d+h.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),y=o.getX(p+(g+1)%3);i.fromBufferAttribute(s,f),a.fromBufferAttribute(s,y),Vd(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let u=3*o+l,h=3*o+(l+1)%3;i.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Vd(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Vd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Cv=Object.freeze({__proto__:null,BoxGeometry:yr,CapsuleGeometry:ic,CircleGeometry:ya,ConeGeometry:rc,CylinderGeometry:eo,DodecahedronGeometry:ac,EdgesGeometry:sc,ExtrudeGeometry:cc,IcosahedronGeometry:uc,LatheGeometry:Qs,OctahedronGeometry:hc,PlaneGeometry:zs,PolyhedronGeometry:Di,RingGeometry:dc,ShapeGeometry:Sa,SphereGeometry:Tr,TetrahedronGeometry:pc,TorusGeometry:fc,TorusKnotGeometry:mc,TubeGeometry:gc,WireframeGeometry:vc});var oi=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends oi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ss(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function s0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function o0(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function Wd(r,e,t){let n=r.length,i=new r.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let c=0;c!==e;++c)i[s++]=r[o+c]}return i}function yp(r,e,t,n){let i=1,a=r[0];for(;a!==void 0&&a[n]===void 0;)a=r[i++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push.apply(t,s)),a=r[i++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=r[i++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=r[i++];while(a!==void 0)}var li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];t:{e:{let s;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=a,a=t[--n-1],e>=a)break e}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let s=0;s!==i;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,s=e+1,o=i[a],c=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:a=e,o=2*t-n;break;case zh:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:s=e,c=2*n-t;break;case zh:s=1,c=n+i[1]-i[0];break;default:s=e-1,c=t}let l=.5*(n-t),u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),g=m*m,f=g*m,y=-d*f+2*d*g-d*m,v=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*g+.5*m,x=p*f-p*g;for(let R=0;R!==o;++R)a[R]=y*s[u+R]+v*s[l+R]+_*s[c+R]+x*s[h+R];return a}},yc=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)a[d]=s[l+d]*h+s[c+d]*u;return a}},xc=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case Ni:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Ni;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,a=0,s=i-1;for(;a!==i&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(i!==void 0&&s0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[h+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};nn.prototype.TimeBufferType=Float32Array,nn.prototype.ValueBufferType=Float32Array,nn.prototype.DefaultInterpolation=Ni;var ti=class extends nn{};ti.prototype.ValueTypeName="bool",ti.prototype.ValueBufferType=Array,ti.prototype.DefaultInterpolation=gr,ti.prototype.InterpolantFactoryMethodLinear=void 0,ti.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends nn{};to.prototype.ValueTypeName="color";var Vn=class extends nn{};Vn.prototype.ValueTypeName="number";var bc=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Pt.slerpFlat(a,0,s,l-o,s,l,c);return a}},Sn=class extends nn{InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion",Sn.prototype.DefaultInterpolation=Ni,Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends nn{};ni.prototype.ValueTypeName="string",ni.prototype.ValueBufferType=Array,ni.prototype.DefaultInterpolation=gr,ni.prototype.InterpolantFactoryMethodLinear=void 0,ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends nn{};Wn.prototype.ValueTypeName="vector";var no=class{constructor(e,t=-1,n,i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=tn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(l0(n[s]).scale(i));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,s=n.length;a!==s;++a)t.push(nn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let a=t.length,s=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);let u=o0(c);c=Wd(c,1,u),l=Wd(l,1,u),i||c[0]!==0||(c.push(a),l.push(l[0])),s.push(new Vn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(a);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,d,p,m){if(d.length!==0){let g=[],f=[];yp(d,g,f,p),g.length!==0&&m.push(new u(h,g,f))}},i=[],a=e.name||"default",s=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let h=l[u].keys;if(h&&h.length!==0)if(h[0].morphTargets){let d={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let m=0;m<h[p].morphTargets.length;m++)d[h[p].morphTargets[m]]=-1;for(let m in d){let g=[],f=[];for(let y=0;y!==h[p].morphTargets.length;++y){let v=h[p];g.push(v.time),f.push(v.morphTarget===m?1:0)}i.push(new Vn(".morphTargetInfluence["+m+"]",g,f))}c=d.length*s}else{let d=".bones["+t[u].name+"]";n(Wn,d+".position",h,"pos",i),n(Sn,d+".quaternion",h,"rot",i),n(Wn,d+".scale",h,"scl",i)}}return i.length===0?null:new this(a,c,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function l0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return to;case"quaternion":return Sn;case"bool":case"boolean":return ti;case"string":return ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(r.type);if(r.times===void 0){let t=[],n=[];yp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var ri={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Mc=class{constructor(e,t,n){let i=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){c++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,c),o===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},c0=new Mc,jn=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn={},Sc=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends jn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=ri.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(zn[e]!==void 0)return void zn[e].push({onLoad:t,onProgress:n,onError:i});zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=zn[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),p=d?parseInt(d):0,m=p!==0,g=0,f=new ReadableStream({start(y){(function v(){h.read().then(({done:_,value:x})=>{if(_)y.close();else{g+=x.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let S=0,T=u.length;S<T;S++){let O=u[S];O.onProgress&&O.onProgress(R)}y.enqueue(x),v()}})})()}});return new Response(f)}throw new Sc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ri.add(e,l);let u=zn[e];delete zn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=zn[e];if(u===void 0)throw this.manager.itemError(e),l;delete zn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ec=class extends jn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ri.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;let o=la("img");function c(){u(),ri.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){u(),i&&i(h),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var io=class extends jn{constructor(e){super(e)}load(e,t,n,i){let a=new Lt,s=new Ec(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}},Ar=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ro=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ml=new we,jd=new M,qd=new M,Ta=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=class extends Ta{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*_r*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;n===t.fov&&i===t.aspect&&a===t.far||(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ao=class extends Ar{constructor(e,t,n=0,i=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Tc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xd=new we,Qr=new M,Sl=new M,Ac=class extends Ta{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),Sl.copy(n.position),Sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sl),n.updateMatrixWorld(),i.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd)}},so=class extends Ar{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ac}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wc=class extends Ta{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ci=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oo=class extends jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ri.get(e);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{i&&i(l)}):(setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return ri.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ri.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});ri.add(e,c),a.manager.itemStart(e)}};var Lv=new we,Pv=new we,Iv=new we;var Nv=new M,Ov=new Pt,Dv=new M,Uv=new M;var zv=new M,Fv=new Pt,Bv=new M,kv=new M;var Oc="\\[\\]\\.:\\/",u0=new RegExp("["+Oc+"]","g"),El="[^"+Oc+"]",h0="[^"+Oc.replace("\\.","")+"]",d0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",El)+/(WCOD+)?/.source.replace("WCOD",h0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El)+"$"),p0=["material","materials","bones","map"],Je=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);p0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=class{constructor(r,e,t){let n=t||Je.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray],Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var lo=class{constructor(e,t,n=0,i=1/0){this.ray=new Hn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Rc(e,this,n,t),n.sort($d),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Rc(e[i],this,n,t);return n.sort($d),n}};function $d(r,e){return r.distance-e.distance}function Rc(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let a=0,s=i.length;a<s;a++)Rc(i[a],e,t,!0)}}var Aa=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gv=new oe;var Vv=new M,Wv=new M;var jv=new M;var qv=new M,Xv=new we,$v=new we;var Yv=new M,Zv=new Ae,Kv=new Ae;var Jv=new M,Qv=new M,e_=new M;var t_=new M,n_=new ua;var i_=new It;var r_=new M;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);var xp={type:"change"},Dc={type:"start"},bp={type:"end"},go=new Hn,Mp=new mn,m0=Math.cos(70*po.DEG2RAD),vo=class extends Tn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new M,this.cursor=new M,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",Se),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Se),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(xp),n.update(),a=i.NONE},this.update=function(){let L=new M,xe=new Pt().setFromUnitVectors(e.up,new M(0,1,0)),Ne=xe.clone().invert(),Xe=new M,F=new Pt,Vt=new M,xt=2*Math.PI;return function(ka=null){let Vr=n.object.position;L.copy(Vr).sub(n.target),L.applyQuaternion(xe),o.setFromVector3(L),n.autoRotate&&a===i.NONE&&Z(I(ka)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Yt=n.minAzimuthAngle,Zt=n.maxAzimuthAngle;isFinite(Yt)&&isFinite(Zt)&&(Yt<-Math.PI?Yt+=xt:Yt>Math.PI&&(Yt-=xt),Zt<-Math.PI?Zt+=xt:Zt>Math.PI&&(Zt-=xt),Yt<=Zt?o.theta=Math.max(Yt,Math.min(Zt,o.theta)):o.theta=o.theta>(Yt+Zt)/2?Math.max(Yt,o.theta):Math.min(Zt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&S||n.object.isOrthographicCamera?o.radius=ie(o.radius):o.radius=ie(o.radius*l),L.setFromSpherical(o),L.applyQuaternion(Ne),Vr.copy(n.target).add(L),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let ji=!1;if(n.zoomToCursor&&S){let Ln=null;if(n.object.isPerspectiveCamera){let Yn=L.length();Ln=ie(Yn*l);let mi=Yn-Ln;n.object.position.addScaledVector(x,mi),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Yn=new M(R.x,R.y,0);Yn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),ji=!0;let mi=new M(R.x,R.y,0);mi.unproject(n.object),n.object.position.sub(mi).add(Yn),n.object.updateMatrixWorld(),Ln=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ln!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ln).add(n.object.position):(go.origin.copy(n.object.position),go.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(go.direction))<m0?e.lookAt(n.target):(Mp.setFromNormalAndCoplanarPoint(n.object.up,n.target),go.intersectPlane(Mp,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),ji=!0);return l=1,S=!1,ji||Xe.distanceToSquared(n.object.position)>s||8*(1-F.dot(n.object.quaternion))>s||Vt.distanceToSquared(n.target)>0?(n.dispatchEvent(xp),Xe.copy(n.object.position),F.copy(n.object.quaternion),Vt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Te),n.domElement.removeEventListener("pointerdown",ce),n.domElement.removeEventListener("pointercancel",me),n.domElement.removeEventListener("wheel",be),n.domElement.removeEventListener("pointermove",pe),n.domElement.removeEventListener("pointerup",me),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Se),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=i.NONE,s=1e-6,o=new Aa,c=new Aa,l=1,u=new M,h=new oe,d=new oe,p=new oe,m=new oe,g=new oe,f=new oe,y=new oe,v=new oe,_=new oe,x=new M,R=new oe,S=!1,T=[],O={};function I(L){return L!==null?2*Math.PI/60*n.autoRotateSpeed*L:2*Math.PI/60/60*n.autoRotateSpeed}function U(L){let xe=Math.abs(L)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*xe)}function Z(L){c.theta-=L}function C(L){c.phi-=L}let j=function(){let L=new M;return function(Ne,Xe){L.setFromMatrixColumn(Xe,0),L.multiplyScalar(-Ne),u.add(L)}}(),V=function(){let L=new M;return function(Ne,Xe){n.screenSpacePanning===!0?L.setFromMatrixColumn(Xe,1):(L.setFromMatrixColumn(Xe,0),L.crossVectors(n.object.up,L)),L.multiplyScalar(Ne),u.add(L)}}(),ue=function(){let L=new M;return function(Ne,Xe){let F=n.domElement;if(n.object.isPerspectiveCamera){let Vt=n.object.position;L.copy(Vt).sub(n.target);let xt=L.length();xt*=Math.tan(n.object.fov/2*Math.PI/180),j(2*Ne*xt/F.clientHeight,n.object.matrix),V(2*Xe*xt/F.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(j(Ne*(n.object.right-n.object.left)/n.object.zoom/F.clientWidth,n.object.matrix),V(Xe*(n.object.top-n.object.bottom)/n.object.zoom/F.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function ve(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function se(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(L,xe){if(!n.zoomToCursor)return;S=!0;let Ne=n.domElement.getBoundingClientRect(),Xe=L-Ne.left,F=xe-Ne.top,Vt=Ne.width,xt=Ne.height;R.x=Xe/Vt*2-1,R.y=-(F/xt)*2+1,x.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function ie(L){return Math.max(n.minDistance,Math.min(n.maxDistance,L))}function B(L){h.set(L.clientX,L.clientY)}function ee(L){Y(L.clientX,L.clientX),y.set(L.clientX,L.clientY)}function fe(L){m.set(L.clientX,L.clientY)}function A(L){d.set(L.clientX,L.clientY),p.subVectors(d,h).multiplyScalar(n.rotateSpeed);let xe=n.domElement;Z(2*Math.PI*p.x/xe.clientHeight),C(2*Math.PI*p.y/xe.clientHeight),h.copy(d),n.update()}function E(L){v.set(L.clientX,L.clientY),_.subVectors(v,y),_.y>0?ve(U(_.y)):_.y<0&&se(U(_.y)),y.copy(v),n.update()}function z(L){g.set(L.clientX,L.clientY),f.subVectors(g,m).multiplyScalar(n.panSpeed),ue(f.x,f.y),m.copy(g),n.update()}function J(L){Y(L.clientX,L.clientY),L.deltaY<0?se(U(L.deltaY)):L.deltaY>0&&ve(U(L.deltaY)),n.update()}function P(L){let xe=!1;switch(L.code){case n.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(0,n.keyPanSpeed),xe=!0;break;case n.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(0,-n.keyPanSpeed),xe=!0;break;case n.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?Z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(n.keyPanSpeed,0),xe=!0;break;case n.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?Z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(-n.keyPanSpeed,0),xe=!0;break}xe&&(L.preventDefault(),n.update())}function X(L){if(T.length===1)h.set(L.pageX,L.pageY);else{let xe=Gt(L),Ne=.5*(L.pageX+xe.x),Xe=.5*(L.pageY+xe.y);h.set(Ne,Xe)}}function N(L){if(T.length===1)m.set(L.pageX,L.pageY);else{let xe=Gt(L),Ne=.5*(L.pageX+xe.x),Xe=.5*(L.pageY+xe.y);m.set(Ne,Xe)}}function D(L){let xe=Gt(L),Ne=L.pageX-xe.x,Xe=L.pageY-xe.y,F=Math.sqrt(Ne*Ne+Xe*Xe);y.set(0,F)}function k(L){n.enableZoom&&D(L),n.enablePan&&N(L)}function re(L){n.enableZoom&&D(L),n.enableRotate&&X(L)}function ne(L){if(T.length==1)d.set(L.pageX,L.pageY);else{let Ne=Gt(L),Xe=.5*(L.pageX+Ne.x),F=.5*(L.pageY+Ne.y);d.set(Xe,F)}p.subVectors(d,h).multiplyScalar(n.rotateSpeed);let xe=n.domElement;Z(2*Math.PI*p.x/xe.clientHeight),C(2*Math.PI*p.y/xe.clientHeight),h.copy(d)}function b(L){if(T.length===1)g.set(L.pageX,L.pageY);else{let xe=Gt(L),Ne=.5*(L.pageX+xe.x),Xe=.5*(L.pageY+xe.y);g.set(Ne,Xe)}f.subVectors(g,m).multiplyScalar(n.panSpeed),ue(f.x,f.y),m.copy(g)}function le(L){let xe=Gt(L),Ne=L.pageX-xe.x,Xe=L.pageY-xe.y,F=Math.sqrt(Ne*Ne+Xe*Xe);v.set(0,F),_.set(0,Math.pow(v.y/y.y,n.zoomSpeed)),ve(_.y),y.copy(v);let Vt=(L.pageX+xe.x)*.5,xt=(L.pageY+xe.y)*.5;Y(Vt,xt)}function H(L){n.enableZoom&&le(L),n.enablePan&&b(L)}function G(L){n.enableZoom&&le(L),n.enableRotate&&ne(L)}function ce(L){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(L.pointerId),n.domElement.addEventListener("pointermove",pe),n.domElement.addEventListener("pointerup",me)),ke(L),L.pointerType==="touch"?Oe(L):Me(L))}function pe(L){n.enabled!==!1&&(L.pointerType==="touch"?ct(L):Le(L))}function me(L){Ue(L),T.length===0&&(n.domElement.releasePointerCapture(L.pointerId),n.domElement.removeEventListener("pointermove",pe),n.domElement.removeEventListener("pointerup",me)),n.dispatchEvent(bp),a=i.NONE}function Me(L){let xe;switch(L.button){case 0:xe=n.mouseButtons.LEFT;break;case 1:xe=n.mouseButtons.MIDDLE;break;case 2:xe=n.mouseButtons.RIGHT;break;default:xe=-1}switch(xe){case zi.DOLLY:if(n.enableZoom===!1)return;ee(L),a=i.DOLLY;break;case zi.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enablePan===!1)return;fe(L),a=i.PAN}else{if(n.enableRotate===!1)return;B(L),a=i.ROTATE}break;case zi.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enableRotate===!1)return;B(L),a=i.ROTATE}else{if(n.enablePan===!1)return;fe(L),a=i.PAN}break;default:a=i.NONE}a!==i.NONE&&n.dispatchEvent(Dc)}function Le(L){switch(a){case i.ROTATE:if(n.enableRotate===!1)return;A(L);break;case i.DOLLY:if(n.enableZoom===!1)return;E(L);break;case i.PAN:if(n.enablePan===!1)return;z(L);break}}function be(L){n.enabled===!1||n.enableZoom===!1||a!==i.NONE||(L.preventDefault(),n.dispatchEvent(Dc),J(L),n.dispatchEvent(bp))}function Se(L){n.enabled===!1||n.enablePan===!1||P(L)}function Oe(L){switch(fi(L),T.length){case 1:switch(n.touches.ONE){case Fi.ROTATE:if(n.enableRotate===!1)return;X(L),a=i.TOUCH_ROTATE;break;case Fi.PAN:if(n.enablePan===!1)return;N(L),a=i.TOUCH_PAN;break;default:a=i.NONE}break;case 2:switch(n.touches.TWO){case Fi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;k(L),a=i.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;re(L),a=i.TOUCH_DOLLY_ROTATE;break;default:a=i.NONE}break;default:a=i.NONE}a!==i.NONE&&n.dispatchEvent(Dc)}function ct(L){switch(fi(L),a){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;ne(L),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;b(L),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;H(L),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;G(L),n.update();break;default:a=i.NONE}}function Te(L){n.enabled!==!1&&L.preventDefault()}function ke(L){T.push(L.pointerId)}function Ue(L){delete O[L.pointerId];for(let xe=0;xe<T.length;xe++)if(T[xe]==L.pointerId){T.splice(xe,1);return}}function fi(L){let xe=O[L.pointerId];xe===void 0&&(xe=new oe,O[L.pointerId]=xe),xe.set(L.pageX,L.pageY)}function Gt(L){let xe=L.pointerId===T[0]?T[1]:T[0];return O[xe]}n.domElement.addEventListener("contextmenu",Te),n.domElement.addEventListener("pointerdown",ce),n.domElement.addEventListener("pointercancel",me),n.domElement.addEventListener("wheel",be,{passive:!1}),this.update()}};function Uc(r,e){if(e===sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===wa||e===uo){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)s.push(c);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===wa)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=r.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var _o=class extends jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)})}load(e,t,n,i){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=ci.extractUrlBase(e);s=ci.resolveURL(l,this.path)}else s=ci.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Ea(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a,s={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wp){try{s[Ge.KHR_BINARY_GLTF]=new iu(e)}catch(h){i&&i(h);return}a=JSON.parse(s[Ge.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new uu(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],d=a.extensionsRequired||[];switch(h){case Ge.KHR_MATERIALS_UNLIT:s[h]=new Hc;break;case Ge.KHR_DRACO_MESH_COMPRESSION:s[h]=new ru(a,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:s[h]=new au;break;case Ge.KHR_MESH_QUANTIZATION:s[h]=new su;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(s),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}};function g0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kc=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],l,u=new Ae(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],vt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new so(u),l.distance=h;break;case"spot":l=new ao(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Hc=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],vt),e.opacity=s[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,tt))}return Promise.all(i)}},Gc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},Vc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(o,o)}return Promise.all(a)}},Wc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},jc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],vt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,tt)),s.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},qc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},Xc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],vt),Promise.all(a)}},$c=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},Yc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],vt),s.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,tt)),Promise.all(a)}},Zc=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(a)}},Kc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Jc=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Qc=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=i.images[s.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},eu=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=i.images[s.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},tu=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(p),u,h,d,i.mode,i.filter),p})})}else return null}},nu=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==sn.TRIANGLES&&l.mode!==sn.TRIANGLE_STRIP&&l.mode!==sn.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],c={};for(let l in s)o.push(this.parser.getDependency("accessor",s[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(let m of h){let g=new we,f=new M,y=new Pt,v=new M(1,1,1),_=new Vs(m.geometry,m.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&y.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,g.compose(f,y,v));for(let x in c)if(x==="_COLOR_0"){let R=c[x];_.instanceColor=new Oi(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);ot.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},wp="glTF",Ra=12,Sp={JSON:1313821514,BIN:5130562},iu=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ra,a=new DataView(e,Ra),s=0;for(;s<i;){let o=a.getUint32(s,!0);s+=4;let c=a.getUint32(s,!0);if(s+=4,c===Sp.JSON){let l=new Uint8Array(e,Ra+s,o);this.content=n.decode(l)}else if(c===Sp.BIN){let l=Ra+s;this.body=e.slice(l,l+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},c={},l={};for(let u in s){let h=lu[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=lu[u]||u.toLowerCase();if(s[u]!==void 0){let d=n.accessors[e.attributes[u]],p=Cr[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(p){for(let m in p.attributes){let g=p.attributes[m],f=c[m];f!==void 0&&(g.normalized=f)}h(p)},o,l,vt,d)})})}},au=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},su=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},yo=class extends li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let s=0;s!==i;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,p=d*h,m=e*l,g=m-l,f=-2*p+3*d,y=p-d,v=1-f,_=y-d+h;for(let x=0;x!==o;x++){let R=s[g+x+o],S=s[g+x+c]*u,T=s[m+x+o],O=s[m+x]*u;a[x]=v*R+_*S+f*T+y*O}return a}},v0=new Pt,ou=class extends yo{interpolate_(e,t,n,i){let a=super.interpolate_(e,t,n,i);return v0.fromArray(a).normalize().toArray(a),a}},sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ep={9728:Et,9729:zt,9984:Es,9985:Cc,9986:ea,9987:Ii},Tp={33071:gn,33648:sa,10497:Pi},zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_0={CUBICSPLINE:void 0,LINEAR:Ni,STEP:gr},Fc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new oi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),r.DefaultMaterial}function Bi(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function x0(r,e,t){let n=!1,i=!1,a=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(r);let s=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;s.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(d)}if(a){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),a&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function b0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M0(r){let e,t=r.extensions&&r.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bc(t.attributes):e=r.indices+":"+Bc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Bc(r.targets[n]);return e}function Bc(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function cu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var E0=new we,uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new g0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,a=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,a=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&a<98?this.textureLoader=new io(this.options.manager):this.textureLoader=new oo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:n,userData:{}};return Bi(a,o,i),hi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){let s=t[i].joints;for(let o=0,c=s.length;o<c;o++)e[s[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),a=(s,o)=>{let c=this.associations.get(s);c!=null&&this.associations.set(o,c);for(let[l,u]of s.children.entries())a(u,o.children[l])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,s){n.load(ci.resolveURL(t.uri,i.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=zc[i.type],o=Cr[i.componentType],c=i.normalized===!0,l=new o(i.count*s);return Promise.resolve(new gt(l,s,c))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],c=zc[i.type],l=Cr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,f;if(p&&p!==h){let y=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+y+":"+i.count,_=t.cache.get(v);_||(g=new l(o,y*p,i.count*p/u),_=new da(g,p/u),t.cache.add(v,_)),f=new pa(_,c,d%p/u,m)}else o===null?g=new l(i.count*c):g=new l(o,d,i.count*c),f=new gt(g,c,m);if(i.sparse!==void 0){let y=zc.SCALAR,v=Cr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,R=new v(s[1],_,i.sparse.count*y),S=new l(s[2],x,i.sparse.count*c);o!==null&&(f=new gt(f.array.slice(),f.itemSize,f.normalized));for(let T=0,O=R.length;T<O;T++){let I=R[T];if(f.setX(I,S[T*c]),c>=2&&f.setY(I,S[T*c+1]),c>=3&&f.setZ(I,S[T*c+2]),c>=4&&f.setW(I,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return f})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let c=n.manager.getHandler(s.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let i=this,a=this.json,s=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return u.magFilter=Ep[d.magFilter]||zt,u.minFilter=Ep[d.minFilter]||Ii,u.wrapS=Tp[d.wrapS]||Pi,u.wrapT=Tp[d.wrapT]||Pi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let s=i.images[e],o=self.URL||self.webkitURL,c=s.uri||"",l=!1;if(s.bufferView!==void 0)c=n.getDependency("bufferView",s.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:s.mimeType});return c=o.createObjectURL(d),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(g){let f=new Lt(g);f.needsUpdate=!0,d(f)}),t.load(ci.resolveURL(h,a.path),m,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),h.userData.mimeType=s.mimeType||S0(s.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=a.associations.get(s);s=a.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,c)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ga,qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ma,qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||a||s){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),s&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return oi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,a=n.materials[e],s,o={},c=a.extensions||{},l=[];if(c[Ge.KHR_MATERIALS_UNLIT]){let h=i[Ge.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),l.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],vt),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,tt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Zd);let u=a.alphaMode||Fc.OPAQUE;if(u===Fc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Fc.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Xt&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new oe(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==Xt&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Xt){let h=a.emissiveFactor;o.emissive=new Ae().setRGB(h[0],h[1],h[2],vt)}return a.emissiveTexture!==void 0&&s!==Xt&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,tt)),Promise.all(l).then(function(){let h=new s(o);return a.name&&(h.name=a.name),hi(h,a),t.associations.set(h,{materials:e}),a.extensions&&Bi(i,h,a),h})}createUniqueName(e){let t=Je.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ap(c,o,t)})}let s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=M0(l),h=i[u];if(h)s.push(h.promise);else{let d;l.extensions&&l.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=a(l):d=Ap(new nt,l,t),i[u]={primitive:l,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,i=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let c=0,l=s.length;c<l;c++){let u=s[c].material===void 0?y0(this.cache):this.getDependency("material",s[c].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let g=u[p],f=s[p],y,v=l[p];if(f.mode===sn.TRIANGLES||f.mode===sn.TRIANGLE_STRIP||f.mode===sn.TRIANGLE_FAN||f.mode===void 0)y=a.isSkinnedMesh===!0?new Hs(g,v):new dt(g,v),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),f.mode===sn.TRIANGLE_STRIP?y.geometry=Uc(y.geometry,uo):f.mode===sn.TRIANGLE_FAN&&(y.geometry=Uc(y.geometry,wa));else if(f.mode===sn.LINES)y=new Ws(g,v);else if(f.mode===sn.LINE_STRIP)y=new Sr(g,v);else if(f.mode===sn.LINE_LOOP)y=new js(g,v);else if(f.mode===sn.POINTS)y=new qs(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(y.geometry.morphAttributes).length>0&&b0(y,a),y.name=t.createUniqueName(a.name||"mesh_"+e),hi(y,a),f.extensions&&Bi(i,y,f),t.assignFinalMaterial(y),h.push(y)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return a.extensions&&Bi(i,h[0],a),h[0];let d=new en;a.extensions&&Bi(i,d,a),t.associations.set(d,{meshes:e});for(let p=0,m=h.length;p<m;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(po.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Mr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let a=i.pop(),s=i,o=[],c=[];for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h){o.push(h);let d=new we;a!==null&&d.fromArray(a.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Gs(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,s=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let p=i.channels[h],m=i.samplers[p.sampler],g=p.target,f=g.node,y=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(s.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",y)),c.push(this.getDependency("accessor",v)),l.push(m),u.push(g))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],m=h[2],g=h[3],f=h[4],y=[];for(let v=0,_=d.length;v<_;v++){let x=d[v],R=p[v],S=m[v],T=g[v],O=f[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let I=n._createAnimationTracks(x,R,S,T,O);if(I)for(let U=0;U<I.length;U++)y.push(I[U])}return new no(a,void 0,y)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),s})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)s.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(s),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,E0)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?i.createUniqueName(a.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(l){return i._getNodeRef(i.cameraCache,a.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(a.isBone===!0?u=new fa:l.length>1?u=new en:l.length===1?u=l[0]:u=new ot,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(a.name&&(u.userData.name=a.name,u.name=s),hi(u,a),a.extensions&&Bi(n,u,a),a.matrix!==void 0){let h=new we;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,a=new en;n.name&&(a.name=i.createUniqueName(n.name)),hi(a,n),n.extensions&&Bi(t,a,n);let s=n.nodes||[],o=[];for(let c=0,l=s.length;c<l;c++)o.push(i.getDependency("node",s[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)a.add(c[u]);let l=u=>{let h=new Map;for(let[d,p]of i.associations)(d instanceof qt||d instanceof Lt)&&h.set(d,p);return u.traverse(d=>{let p=i.associations.get(d);p!=null&&h.set(d,p)}),h};return i.associations=l(a),a})}_createAnimationTracks(e,t,n,i,a){let s=[],o=e.name?e.name:e.uuid,c=[];ui[a.path]===ui.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ui[a.path]){case ui.weights:l=Vn;break;case ui.rotation:l=Sn;break;case ui.position:case ui.scale:l=Wn;break;default:switch(n.itemSize){case 1:l=Vn;break;case 2:case 3:default:l=Wn;break}break}let u=i.interpolation!==void 0?_0[i.interpolation]:Ni,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let m=new l(c[d]+"."+ui[a.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),s.push(m)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cu(t.constructor),i=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Sn?ou:yo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function T0(r,e,t){let n=e.attributes,i=new It;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new M(c[0],c[1],c[2]),new M(l[0],l[1],l[2])),o.normalized){let u=cu(Cr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new M,c=new M;for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let g=cu(Cr[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let s=new Bt;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=s}function Ap(r,e,t){let n=e.attributes,i=[];function a(s,o){return t.getDependency("accessor",s).then(function(c){r.setAttribute(o,c)})}for(let s in n){let o=lu[s]||s.toLowerCase();o in r.attributes||i.push(a(n[s],o))}if(e.indices!==void 0&&!r.index){let s=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(s)}return Ye.workingColorSpace!==vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),hi(r,e),T0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?x0(r,e.targets,t):r})}var K=(r,e,t)=>({nombre:r,zona:e,tipo:t}),$t=(r,e,t,n,i="")=>({[`${r}_izq`]:K(`${e} izquierd${i||"o"}`,t?"lateral_izq":null,n),[`${r}_der`]:K(`${e} derech${i||"o"}`,t?"lateral_der":null,n)}),xo={paragolpes_del:K("Paragolpes delantero","frontal","plastico"),parrilla:K("Parrilla / rejilla frontal","frontal","plastico"),capot:K("Capot","frontal","chapa"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),paragolpes_tras:K("Paragolpes trasero","posterior","plastico"),panel_trasero:K("Panel trasero / portapatente","posterior","chapa"),tapa_baul:K("Tapa de ba\xFAl","posterior","chapa"),luneta:K("Luneta","posterior","vidrio_templado"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),techo:K("Techo","superior","chapa"),...$t("guardabarros_del","Guardabarros delantero",!0,"chapa"),...$t("puerta_del","Puerta delantera",!0,"chapa","a"),...$t("puerta_tras","Puerta trasera",!0,"chapa","a"),...$t("guardabarros_tras","Guardabarros trasero",!0,"chapa"),...$t("zocalo","Z\xF3calo",!0,"chapa"),...$t("parante_a",'Parante "A"',!0,"chapa"),...$t("parante_b",'Parante "B"',!0,"chapa"),...$t("parante_c",'Parante "C"',!0,"chapa"),...$t("ventanilla_del","Ventanilla delantera",!0,"vidrio_templado","a"),...$t("ventanilla_tras","Ventanilla trasera",!0,"vidrio_templado","a"),...$t("espejo","Espejo retrovisor",!0,"espejo"),...$t("rueda_del","Rueda delantera",!0,"rueda","a"),...$t("rueda_tras","Rueda trasera",!0,"rueda","a")},{tapa_baul:p_,panel_trasero:f_,...A0}=xo,hu={...A0,porton_trasero:K("Port\xF3n trasero","posterior","chapa")},{puerta_tras_izq:m_,puerta_tras_der:g_,...w0}=hu,Rp={...w0,puerta_del_izq:K("Puerta izquierda","lateral_izq","chapa"),puerta_del_der:K("Puerta derecha","lateral_der","chapa"),ventanilla_del_izq:K("Ventanilla de puerta izquierda","lateral_izq","vidrio_templado"),ventanilla_del_der:K("Ventanilla de puerta derecha","lateral_der","vidrio_templado"),ventanilla_tras_izq:K("Ventanilla lateral trasera izquierda (fija)","lateral_izq","vidrio_templado"),ventanilla_tras_der:K("Ventanilla lateral trasera derecha (fija)","lateral_der","vidrio_templado")},{tapa_baul:v_,panel_trasero:__,guardabarros_tras_izq:y_,guardabarros_tras_der:x_,...R0}=xo,Cp={...R0,luneta:K("Luneta (cabina)","posterior","vidrio_templado"),paragolpes_tras:K("Paragolpes trasero (estribo)","posterior","chapa"),porton_caja:K("Port\xF3n de caja (compuerta trasera)","posterior","chapa"),zocalo_izq:K("Estribo / z\xF3calo izquierdo","lateral_izq","chapa"),zocalo_der:K("Estribo / z\xF3calo derecho","lateral_der","chapa"),caja_lateral_izq:K("Lateral izquierdo de caja de carga","lateral_izq","chapa"),caja_lateral_der:K("Lateral derecho de caja de carga","lateral_der","chapa")},du={optica_del:K("\xD3ptica delantera (faro)","frontal","optica"),guardabarros_del:K("Guardabarros delantero","auto","plastico"),horquilla:K("Horquilla / suspensi\xF3n delantera","auto","mecanico"),rueda_del:K("Rueda delantera (neum\xE1tico y llanta)","auto","rueda"),manubrio:K("Manubrio","auto","mecanico"),manija_izq:K("Manija de embrague (izquierda)","lateral_izq","mecanico"),manija_der:K("Manija de freno (derecha)","lateral_der","mecanico"),espejo_izq:K("Espejo retrovisor izquierdo","lateral_izq","espejo"),espejo_der:K("Espejo retrovisor derecho","lateral_der","espejo"),tablero:K("Tablero / instrumental","auto","plastico"),tanque:K("Tanque de combustible","auto","chapa"),asiento:K("Asiento","auto","tapizado"),cacha_izq:K("Cacha lateral izquierda","lateral_izq","plastico"),cacha_der:K("Cacha lateral derecha","lateral_der","plastico"),cuadro:K("Cuadro / chasis","auto","mecanico"),motor:K("Motor (block y tapas)","auto","mecanico"),escape:K("Ca\xF1o de escape","lateral_der","mecanico"),posapie_izq:K("Posapi\xE9 izquierdo","lateral_izq","mecanico"),posapie_der:K("Posapi\xE9 derecho","lateral_der","mecanico"),basculante:K("Basculante / suspensi\xF3n trasera","auto","mecanico"),colin:K("Col\xEDn / cola","auto","plastico"),guardabarros_tras:K("Guardabarros trasero","auto","plastico"),optica_tras:K("\xD3ptica trasera","posterior","optica"),rueda_tras:K("Rueda trasera (neum\xE1tico y llanta)","auto","rueda")},{tanque:b_,tablero:M_,colin:S_,...C0}=du,Lp={...C0,carenado_del:K("Carenado delantero (cubre manubrio)","auto","plastico"),escudo:K("Escudo frontal (cubre piernas)","auto","plastico"),cubierta_central:K("Cubierta central del cuadro","auto","plastico"),parrilla_tras:K("Parrilla portaequipaje","auto","mecanico")},Tt=(r,e,t,n="o")=>({[`${r}_izq`]:K(`${e} izquierd${n}`,"lateral_izq",t),[`${r}_der`]:K(`${e} derech${n}`,"lateral_der",t)}),pu={paragolpes_del:K("Paragolpes delantero","frontal","plastico"),parrilla:K("Parrilla / rejilla frontal","frontal","plastico"),capot:K("Capot","frontal","chapa"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),techo:K("Techo","superior","chapa"),...Tt("guardabarros_del","Guardabarros delantero","chapa"),...Tt("puerta_del","Puerta delantera","chapa","a"),...Tt("parante_a",'Parante "A"',"chapa"),...Tt("parante_b",'Parante "B"',"chapa"),...Tt("ventanilla_del","Ventanilla delantera","vidrio_templado","a"),...Tt("espejo","Espejo retrovisor","espejo"),...Tt("lateral_trasero","Lateral de carga","chapa"),puerta_corrediza:K("Puerta lateral corrediza derecha","lateral_der","chapa"),parante_b_carga:K("Panel lateral derecho (entre puertas)","lateral_der","chapa"),puerta_trasera_izq:K("Puerta trasera izquierda (hoja)","posterior","chapa"),puerta_trasera_der:K("Puerta trasera derecha (hoja)","posterior","chapa"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),paragolpes_tras:K("Paragolpes trasero","posterior","plastico"),...Tt("rueda_del","Rueda delantera","rueda","a"),...Tt("rueda_tras","Rueda trasera","rueda","a")},Pp={paragolpes_del:K("Paragolpes delantero","frontal","plastico"),frente:K("Frente (panel frontal)","frontal","chapa"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),...Tt("espejo","Espejo retrovisor","espejo"),techo:K("Techo","superior","chapa"),lateral_izq:K("Lateral izquierdo (carrocer\xEDa)","lateral_izq","chapa"),lateral_der:K("Lateral derecho (carrocer\xEDa)","lateral_der","chapa"),ventanillas_izq:K("Ventanillas laterales izquierdas","lateral_izq","vidrio_templado"),ventanillas_der:K("Ventanillas laterales derechas","lateral_der","vidrio_templado"),puerta_delantera:K("Puerta delantera (ascenso)","lateral_der","vidrio_templado"),puerta_central:K("Puerta central (descenso)","lateral_der","vidrio_templado"),panel_trasero:K("Panel trasero","posterior","chapa"),luneta:K("Luneta","posterior","vidrio_templado"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),paragolpes_tras:K("Paragolpes trasero","posterior","plastico"),...Tt("rueda_del","Rueda delantera","rueda","a"),rueda_tras_izq:K("Rueda trasera izquierda (dual)","lateral_izq","rueda"),rueda_tras_der:K("Rueda trasera derecha (dual)","lateral_der","rueda")},Ip={paragolpes_del:K("Paragolpes delantero","frontal","chapa"),frente:K("Frente de cabina","frontal","chapa"),parrilla:K("Parrilla","frontal","plastico"),optica_del_izq:K("\xD3ptica delantera izquierda","frontal","optica"),optica_del_der:K("\xD3ptica delantera derecha","frontal","optica"),parabrisas:K("Parabrisas","frontal","vidrio_laminado"),techo_cabina:K("Techo de cabina","superior","chapa"),...Tt("lateral_cabina","Lateral de cabina","chapa"),...Tt("puerta","Puerta de cabina","chapa","a"),...Tt("ventanilla","Ventanilla de puerta","vidrio_templado","a"),...Tt("estribo","Estribo","chapa"),...Tt("espejo","Espejo retrovisor","espejo"),chasis:K("Chasis (largueros)","auto","mecanico"),tanque_combustible:K("Tanque de combustible","lateral_izq","chapa"),defensa_lateral_izq:K("Defensa lateral izquierda","lateral_izq","mecanico"),defensa_lateral_der:K("Defensa lateral derecha","lateral_der","mecanico"),caja_lateral_izq:K("Lateral izquierdo de caja","lateral_izq","chapa"),caja_lateral_der:K("Lateral derecho de caja","lateral_der","chapa"),techo_caja:K("Techo de caja","superior","chapa"),frente_caja:K("Frente de caja (sobre cabina)","frontal","chapa"),puerta_caja_izq:K("Puerta de caja izquierda (hoja)","posterior","chapa"),puerta_caja_der:K("Puerta de caja derecha (hoja)","posterior","chapa"),paragolpes_tras:K("Paragolpes trasero (barra antiempotramiento)","posterior","mecanico"),optica_tras_izq:K("\xD3ptica trasera izquierda","posterior","optica"),optica_tras_der:K("\xD3ptica trasera derecha","posterior","optica"),...Tt("rueda_del","Rueda delantera","rueda","a"),rueda_tras_izq:K("Rueda trasera izquierda (dual)","lateral_izq","rueda"),rueda_tras_der:K("Rueda trasera derecha (dual)","lateral_der","rueda")},Np={cuadro:K("Cuadro","auto","mecanico"),horquilla:K("Horquilla","auto","mecanico"),manubrio:K("Manubrio","auto","mecanico"),manija_izq:K("Manija de freno izquierda","lateral_izq","mecanico"),manija_der:K("Manija de freno derecha","lateral_der","mecanico"),asiento:K("Asiento y ca\xF1o de asiento","auto","tapizado"),rueda_del:K("Rueda delantera","auto","rueda"),rueda_tras:K("Rueda trasera","auto","rueda"),transmision:K("Transmisi\xF3n (plato, cadena y pi\xF1\xF3n)","lateral_der","mecanico"),pedal_izq:K("Pedal y palanca izquierda","lateral_izq","mecanico"),pedal_der:K("Pedal y palanca derecha","lateral_der","mecanico"),luz_del:K("Luz delantera / reflectivo","frontal","optica"),luz_tras:K("Luz trasera / reflectivo rojo","posterior","optica")};function Op(r){if(!r)return"lateral_izq";let e=Math.abs(r.x),t=Math.abs(r.y),n=Math.abs(r.z);return r.y>.85?"superior":n>e&&n>=t?r.z>0?"frontal":"posterior":e>=t?r.x>0?"lateral_izq":"lateral_der":r.z>=0?"frontal":"posterior"}function fu(r,e){let t=r;for(;t;){if(e[t.name])return t;t=t.parent}return null}var Dp={seleccion:15022389,principal:15965202,otro:16243823},Up={"3/4":[5.2,2.8,5.8],frente:[0,1.4,7.2],izquierda:[7.4,1.4,0],derecha:[-7.4,1.4,0],cola:[0,1.4,-7.2],arriba:[.01,8.5,.6]},bo=class{constructor(e,{onPieza:t}={}){this.contenedor=e,this.onPieza=t,this.cache=new Map,this.modelo=null,this.catalogo={},this.seleccion=new Set,this.danadas=new Map;let n=this.renderer=new ha({antialias:!0,alpha:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.outputColorSpace=tt,e.appendChild(n.domElement),this.scene=new ks,this.scene.add(new ro(16777215,3819090,2.3));let i=new wr(16777215,2.1);i.position.set(4,8,6),this.scene.add(i);let a=new dt(new ya(4.2,48),new oi({color:2765886,roughness:1}));a.rotation.x=-Math.PI/2,a.position.y=-.001,this.piso=a,this.scene.add(a),this.flecha=this._flechaFrente(),this.scene.add(this.flecha),this.escala=1,this.marcadores=new en,this.scene.add(this.marcadores),this.geoMarcador=new Tr(.045,12,8),this.matMarcador=new Xt({color:16777215,depthTest:!1}),this.camera=new mt(35,1,.1,100),this.controls=new vo(this.camera,n.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.minDistance=3,this.controls.maxDistance=14,this.controls.enablePan=!1,this.vista("3/4"),this._escucharToques(),new ResizeObserver(()=>this._ajustar()).observe(e),this._ajustar(),this._loop()}_flechaFrente(){let e=new Er;e.moveTo(0,.35),e.lineTo(.22,0),e.lineTo(.08,0),e.lineTo(.08,-.2),e.lineTo(-.08,-.2),e.lineTo(-.08,0),e.lineTo(-.22,0),e.closePath();let t=new dt(new Sa(e),new Xt({color:6139362}));return t.rotation.x=-Math.PI/2,t.position.set(0,.002,2.75),t.name="_frente",t}async cargar(e,t){var s;let n=this.pedido=(this.pedido||0)+1,i=this.cache.get(e);if(!i){let o=await new _o().loadAsync(e);if(n!==this.pedido)return!1;i=o.scene,i.traverse(c=>{c.isMesh&&(c.userData.materialOriginal=c.material)}),this.cache.set(e,i)}if(n!==this.pedido)return!1;this.modelo&&this.scene.remove(this.modelo),this.catalogo=t,this.modelo=i,this.scene.add(i),this.limites=new It().setFromObject(i);let a=this.limites.getSize(new M);return this.escala=Math.max(a.x,a.z)/4.6,this.altoCentro=a.y*.45,this.controls.minDistance=3*this.escala,this.controls.maxDistance=14*this.escala,this.flecha.scale.setScalar(this.escala),this.piso.scale.setScalar(Math.max(this.escala,.5)),this.flecha.position.z=this.limites.max.z+.45*this.escala,(s=this.geoMarcador)==null||s.dispose(),this.geoMarcador=new Tr(.045*Math.max(this.escala,.6),12,8),this.vista(this.ultimaVista||"3/4"),this.seleccionar([]),this.marcarDanadas(new Map),!0}vista(e){this.ultimaVista=e;let t=this.escala||1,[n,i,a]=Up[e]||Up["3/4"];this.camera.position.set(n*t,i*t,a*t),this.controls.target.set(0,this.altoCentro??.6,0),this.controls.update()}seleccionar(e){this.seleccion=new Set(e.map(t=>t.id)),this.marcadores.clear();for(let{punto:t}of e){if(!t)continue;let n=new dt(this.geoMarcador,this.matMarcador);n.renderOrder=10,n.position.set(t.x,t.y,t.z),this.marcadores.add(n)}this._pintar()}marcarDanadas(e){this.danadas=e,this._pintar()}_pintar(){this.modelo&&this.modelo.traverse(e=>{if(!e.isMesh)return;let t=fu(e,this.catalogo),n=t==null?void 0:t.name,i=e.userData.materialOriginal;e.material!==i&&e.material.dispose();let a=null;n&&this.seleccion.has(n)?a=Dp.seleccion:n&&this.danadas.has(n)&&(a=Dp[this.danadas.get(n)]),a===null?e.material=i:(e.material=i.clone(),e.material.color.setHex(a),e.material.emissive=new Ae(a).multiplyScalar(.25))})}_escucharToques(){let e=this.renderer.domElement,t=new Set,n=null,i=!1;e.addEventListener("pointerdown",s=>{t.add(s.pointerId),t.size>1&&(i=!0),n={x:s.clientX,y:s.clientY,t:performance.now()}});let a=(s,o)=>{t.delete(s.pointerId);let c=n,l=i;if(t.size===0&&(n=null,i=!1),o||!c||l)return;let u=Math.hypot(s.clientX-c.x,s.clientY-c.y),h=performance.now()-c.t;u>8||h>600||this._elegir(s)};e.addEventListener("pointerup",s=>a(s,!1)),e.addEventListener("pointercancel",s=>a(s,!0))}_elegir(e){var s;if(!this.modelo)return;let t=this.renderer.domElement.getBoundingClientRect(),n=new oe((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),i=new lo;i.setFromCamera(n,this.camera);let a=i.intersectObject(this.modelo,!0);for(let o of a){let c=fu(o.object,this.catalogo);if(c){let l=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld):null,u=i.ray.direction.clone().negate();l&&l.dot(u)<0&&l.negate(),(!l||l.dot(u)<.5)&&(l=u),(s=this.onPieza)==null||s.call(this,{id:c.name,punto:o.point.clone(),normal:l});return}if(/^_(estructura|habitaculo|piso)/.test(o.object.name))break}}_ajustar(){let{clientWidth:e,clientHeight:t}=this.contenedor;!e||!t||(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e/t<.9?48:35,this.camera.updateProjectionMatrix())}_loop(){requestAnimationFrame(()=>this._loop()),this.controls.update(),this.renderer.render(this.scene,this.camera)}};var _n=(r,e,t,n,i,a)=>({nombre:r,tipoActa:e,icono:t,modelo:`modelos/${n}.glb`,piezas:i,categoria:a,disponible:!0,dosRuedas:a==="moto"||a==="bici"}),At={sedan:_n("Autom\xF3vil sed\xE1n (4 puertas)","AUTOM\xD3VIL SED\xC1N","\u{1F697}","sedan",xo,"auto"),hatch5:_n("Autom\xF3vil hatchback 5 puertas","AUTOM\xD3VIL HATCHBACK 5 PUERTAS","\u{1F697}","hatch5",hu,"auto"),hatch3:_n("Autom\xF3vil hatchback 3 puertas","AUTOM\xD3VIL HATCHBACK 3 PUERTAS","\u{1F697}","hatch3",Rp,"auto"),camioneta:_n("Camioneta pick-up (doble cabina)","CAMIONETA PICK-UP DOBLE CABINA","\u{1F6FB}","camioneta",Cp,"auto"),furgoneta:_n("Furgoneta (tipo Kangoo / Partner / Qubo)","FURGONETA","\u{1F690}","furgoneta",pu,"auto"),utilitario:_n("Utilitario (tipo Trafic)","UTILITARIO TIPO FURG\xD3N","\u{1F690}","utilitario",pu,"auto"),camion:_n("Cami\xF3n r\xEDgido (sin acoplado)","CAMI\xD3N","\u{1F69A}","camion",Ip,"pesado"),colectivo:_n("Colectivo / \xF3mnibus","\xD3MNIBUS (COLECTIVO)","\u{1F68C}","colectivo",Pp,"pesado"),moto:_n("Motocicleta (calle)","MOTOCICLETA","\u{1F3CD}\uFE0F","moto",du,"moto"),moto110:_n("Motocicleta 110 cc (tipo Wave / Blitz)","MOTOCICLETA 110 CC (CUADRO BAJO)","\u{1F6F5}","moto110",Lp,"moto"),bici:_n("Bicicleta","BICICLETA","\u{1F6B2}","bici",Np,"bici")},Lr=[{id:"frenos",nombre:"Sistema de frenos",opciones:["funciona","no funciona"],cats:["auto","pesado","moto","bici"]},{id:"direccion",nombre:"Sistema de direcci\xF3n",opciones:["funciona","no funciona"],cats:["auto","pesado","moto"]},{id:"electricos",nombre:"Sistemas el\xE9ctricos",opciones:["funciona","no funciona"],cats:["auto","pesado","moto"]},{id:"sonoros",nombre:"Elementos sonoros",opciones:["funciona","no funciona"],cats:["auto","pesado","moto"]},{id:"cinturones",nombre:"Cinturones de seguridad",opciones:["funciona","no funciona"],cats:["auto","pesado"]},{id:"espejos",nombre:"Espejos retrovisores",opciones:["posee","no posee"],cats:["auto","pesado","moto","bici"]},{id:"tacografo",nombre:"Tac\xF3grafo",opciones:["posee","no posee"],cats:["pesado"]},{id:"casco",nombre:"Casco del conductor",opciones:["posee","no posee"],cats:["moto","bici"]},{id:"luz_del",nombre:"Luz y reflectivo delantero",opciones:["posee","no posee"],cats:["bici"]},{id:"luz_tras",nombre:"Luz roja y reflectivo trasero",opciones:["posee","no posee"],cats:["bici"]},{id:"reflectivos",nombre:"Reflectivos en pedales y ruedas",opciones:["posee","no posee"],cats:["bici"]},{id:"timbre",nombre:"Timbre o bocina",opciones:["posee","no posee"],cats:["bici"]}],Pr=[{id:"del_izq",nombre:"Delantero izquierdo"},{id:"tras_izq",nombre:"Trasero izquierdo"},{id:"del_der",nombre:"Delantero derecho"},{id:"tras_der",nombre:"Trasero derecho"}],Ir=[{id:"del",nombre:"Delantero"},{id:"tras",nombre:"Trasero"}],zp=["bueno","regular","malo"];var Nr={hundimiento:{nombre:"Hundimiento (deformaci\xF3n pl\xE1stica)",texto:"hundimiento con deformaci\xF3n pl\xE1stica",definicion:"Deformaci\xF3n permanente del material hacia el interior, con p\xE9rdida de su forma original, producida por una fuerza externa que super\xF3 el l\xEDmite el\xE1stico de la pieza.",consejo:'Indicar profundidad aproximada y el sentido hacia el que "empuja" la deformaci\xF3n: es el dato que define el sentido del impacto.'},plegamiento:{nombre:"Plegamiento / arrugamiento",texto:"plegamiento (arrugamiento) del material",definicion:'Deformaci\xF3n en forma de pliegues sucesivos ("acorde\xF3n"), propia de impactos de mayor energ\xEDa en zonas de absorci\xF3n como capot, largueros o techo.',consejo:"Los pliegues suelen ser perpendiculares a la direcci\xF3n de la fuerza."},desgarro:{nombre:"Desgarro / rotura de chapa",texto:"desgarro del material con bordes irregulares",definicion:"Rotura del material con bordes irregulares, producida por tracci\xF3n o corte cuando la deformaci\xF3n supera su resistencia.",consejo:"Diferenciar de cortes rectos y prolijos, que suelen ser da\xF1os por remoci\xF3n (herramientas de rescate)."},impronta:{nombre:"Impronta",texto:"impronta (deformaci\xF3n que reproduce la forma del objeto embestido)",definicion:"Deformaci\xF3n que reproduce la forma del elemento contra el que se produjo el contacto (poste, paragolpes, rueda, \xF3ptica del otro veh\xEDculo, etc.). Permite vincular el da\xF1o con el objeto que lo produjo.",consejo:"Medir ancho, alto y altura desde el suelo; fotografiar con testigo m\xE9trico para compararla con el otro interviniente."},excoriacion:{nombre:"Excoriaci\xF3n / raspadura",texto:"excoriaci\xF3n (p\xE9rdida superficial de pintura por fricci\xF3n)",definicion:"P\xE9rdida superficial de pintura y barniz producida por fricci\xF3n, sin deformaci\xF3n significativa de la pieza.",consejo:"T\xEDpica de roces y de deslizamiento sobre la calzada."},surcos:{nombre:"Estr\xEDas / surcos de rozamiento",texto:"estr\xEDas de rozamiento",definicion:"Marcas lineales y paralelas producidas por el desplazamiento de un objeto duro sobre la superficie. Su orientaci\xF3n indica la direcci\xF3n relativa del movimiento entre ambas superficies.",consejo:'Consignar la orientaci\xF3n (horizontal, oblicua) y hacia d\xF3nde se "afinan" o terminan las estr\xEDas.'},transferencia_pintura:{nombre:"Transferencia de pintura",texto:"transferencia de pintura de color ajeno al veh\xEDculo",definicion:"Dep\xF3sito de pintura de un color distinto al del veh\xEDculo, proveniente del otro interviniente u objeto. Es indicio de contacto directo.",consejo:'Consignar el color transferido en "Observaciones" y evaluar el levantamiento de muestra.'},transferencia_material:{nombre:"Transferencia de material",texto:"transferencia de material (goma, pl\xE1stico, textil u org\xE1nico)",definicion:"Dep\xF3sito de material ajeno al veh\xEDculo: caucho de neum\xE1tico, pl\xE1stico, fibras textiles, restos org\xE1nicos, etc.",consejo:"En atropellos, buscar fibras textiles y filamentos pilosos en la zona de contacto."},desplazamiento:{nombre:"Desplazamiento / descalce",texto:"desplazamiento de su posici\xF3n de montaje (luces entre paneles alteradas)",definicion:"Pieza corrida de su posici\xF3n original, con luces (separaciones) entre paneles alteradas, aunque no presente rotura. Suele indicar deformaci\xF3n inducida por la estructura.",consejo:"Comparar la luz entre paneles con la del lado opuesto, que no sufri\xF3 el impacto."},fisura_plastico:{nombre:"Fisura / rotura de pl\xE1stico",texto:"fisura y rotura del material pl\xE1stico",definicion:"Rotura lineal o fragmentaci\xF3n de piezas pl\xE1sticas (paragolpes, parrillas, carcasas). Los fragmentos pueden hallarse en la escena.",consejo:'Vincular con "Restos de pl\xE1sticos" del Factor Ambiental si se hallan fragmentos en la calzada.'},cristal_laminado:{nombre:'Fractura de cristal laminado ("tela de ara\xF1a")',texto:'fractura del cristal laminado en forma radial y conc\xE9ntrica ("tela de ara\xF1a")',definicion:'Fractura del parabrisas con l\xEDneas radiales y conc\xE9ntricas que permanecen adheridas a la l\xE1mina pl\xE1stica intermedia. El foco del impacto se ubica en el centro de la "estrella".',consejo:"Ubicar el foco del impacto y su altura: en atropellos suele corresponder al contacto de la cabeza o el hombro del peat\xF3n."},cristal_templado:{nombre:"Estallido de cristal templado",texto:"estallido del cristal templado con fragmentaci\xF3n total",definicion:"Fragmentaci\xF3n total del cristal en peque\xF1os trozos de forma c\xFAbica (ventanillas y luneta). Generalmente no queda cristal en el marco.",consejo:'Vincular con "Restos de vidrios" en la calzada: su ubicaci\xF3n ayuda a estimar el punto de impacto.'},rotura_optica:{nombre:"Rotura de \xF3ptica",texto:"rotura del grupo \xF3ptico (lente y/o carcasa)",definicion:"Fractura del lente o de la carcasa del grupo \xF3ptico.",consejo:"Si interesa saber si las luces estaban encendidas al momento del hecho, preservar las l\xE1mparas para su incautaci\xF3n (embalaje en caja con polietileno con burbujas)."},faltante:{nombre:"Faltante / desprendimiento de pieza",texto:"faltante (desprendimiento total o parcial de la pieza)",definicion:"Ausencia total o parcial de la pieza, desprendida por el impacto.",consejo:'Buscar la pieza en la escena y vincularla con "Restos de autopartes".'},neumatico_dano:{nombre:"Da\xF1o en neum\xE1tico",texto:"da\xF1o en el neum\xE1tico (corte, revent\xF3n o destalonado)",definicion:"Corte, revent\xF3n, desgarro de la banda de rodamiento o salida del tal\xF3n de la cubierta respecto de la llanta.",consejo:"Diferenciar un revent\xF3n previo (causa) de uno producido por el impacto (consecuencia). Medir con calibre la profundidad de los surcos si corresponde."},llanta_deformada:{nombre:"Deformaci\xF3n de llanta",texto:"deformaci\xF3n de la llanta",definicion:"Deformaci\xF3n o rotura del aro de la llanta, generalmente por impacto directo o por choque contra el cord\xF3n.",consejo:'Vincular con "Ascenso al cord\xF3n" si hay improntas en el cord\xF3n.'},tren_desplazado:{nombre:"Desplazamiento de rueda / tren rodante",texto:"desplazamiento de la rueda de su posici\xF3n normal (tren rodante afectado)",definicion:"Rueda corrida de su posici\xF3n normal (alineaci\xF3n alterada, eje o parrilla de suspensi\xF3n deformados). Indica un impacto severo en la zona del tren rodante.",consejo:"Puede trabar la direcci\xF3n: verificar antes de la prueba de direcci\xF3n."},doblado:{nombre:"Doblado / torcedura",texto:"doblado (torcedura) de la pieza",definicion:"Deformaci\xF3n permanente de piezas tubulares o alargadas (manubrio, horquilla, manijas, posapi\xE9s, cuadro), que quedan curvadas o fuera de su eje.",consejo:"Indicar hacia d\xF3nde qued\xF3 doblada la pieza: se\xF1ala el sentido de la fuerza (en motos, suele indicar el lado de la ca\xEDda)."},fractura:{nombre:"Fractura / rotura de pieza",texto:"fractura de la pieza",definicion:"Rotura de piezas met\xE1licas o r\xEDgidas (manijas, soportes, tapas de motor, posapi\xE9s). Puede presentar bordes irregulares o desprendimiento de fragmentos.",consejo:"Diferenciar una fractura reciente (superficie limpia y brillante) de una antigua (oxidada o sucia)."},desgarro_tapizado:{nombre:"Desgarro de tapizado",texto:"desgarro del tapizado",definicion:"Rotura o corte de la cubierta del asiento, generalmente por roce contra la calzada o por la acci\xF3n de un objeto.",consejo:'Vincular con "Arrastre textil" o "Arrastres" si la moto se desliz\xF3.'}},mu={chapa:["hundimiento","plegamiento","desgarro","impronta","excoriacion","surcos","transferencia_pintura","transferencia_material","desplazamiento","faltante"],plastico:["hundimiento","fisura_plastico","impronta","excoriacion","surcos","transferencia_pintura","transferencia_material","desplazamiento","faltante"],vidrio_laminado:["cristal_laminado","transferencia_material","faltante"],vidrio_templado:["cristal_templado","faltante"],optica:["rotura_optica","desplazamiento","faltante"],espejo:["desplazamiento","fisura_plastico","excoriacion","transferencia_pintura","faltante"],rueda:["neumatico_dano","llanta_deformada","tren_desplazado","excoriacion","transferencia_material"],mecanico:["doblado","fractura","excoriacion","surcos","transferencia_pintura","transferencia_material","desplazamiento","faltante"],tapizado:["desgarro_tapizado","excoriacion","transferencia_material"]},An={principal:{nombre:"Impacto principal",titulo:"DA\xD1OS DEL IMPACTO PRINCIPAL",definicion:"Producidos por el primer contacto directo entre los intervinientes."},secundario:{nombre:"Secundario",titulo:"DA\xD1OS SECUNDARIOS",definicion:"Producidos por contactos posteriores al primero: segundo impacto, choque contra objetos fijos, vuelco, deslizamiento."},inducido:{nombre:"Inducido",titulo:"DA\xD1OS INDUCIDOS",definicion:"Deformaciones en zonas sin contacto directo, transmitidas por la estructura del veh\xEDculo (ej.: techo ondulado o puertas descalzadas por un impacto frontal)."},remocion:{nombre:"Por remoci\xF3n",titulo:"DA\xD1OS POR REMOCI\xD3N",definicion:"Producidos al retirar a los ocupantes o al mover el veh\xEDculo (cortes de herramientas de rescate, palancas)."},acarreo:{nombre:"Por acarreo",titulo:"DA\xD1OS POR ACARREO",definicion:"Producidos durante el traslado del veh\xEDculo (gr\xFAa, arrastre, carga)."},preexistente:{nombre:"Preexistente",titulo:"DA\xD1OS PREEXISTENTES (NO VINCULADOS AL HECHO)",definicion:"Da\xF1os anteriores al hecho: presentan \xF3xido, suciedad acumulada o reparaciones previas."}},Fp={leve:"leve",moderada:"moderada",grave:"grave"},Or={adelante_atras:"de adelante hacia atr\xE1s",atras_adelante:"de atr\xE1s hacia adelante",izq_der:"de izquierda a derecha",der_izq:"de derecha a izquierda",arriba_abajo:"de arriba hacia abajo"},gu={adelante_atras:"atras_adelante",atras_adelante:"adelante_atras",izq_der:"der_izq",der_izq:"izq_der"},vu={fundamento:'El Instructivo de Actuaci\xF3n no define niveles de magnitud. El Anexo III pide describir la deformaci\xF3n "en las tres dimensiones" y "tomar medidas de las deformaciones", por eso este criterio usa datos medibles (profundidad del hundimiento) y el compromiso de la estructura. Los valores son ORIENTATIVOS: prevalece el criterio del perito.',niveles:{leve:{titulo:"Leve",criterio:"Deformaci\xF3n superficial (hasta ~3 cm). La pieza conserva su forma general y puede repararse. No afecta piezas vecinas ni luces entre paneles.",ejemplos:"Abolladura chica en puerta; rasp\xF3n con leve hundimiento en paragolpes."},moderada:{titulo:"Moderada",criterio:"La pieza pierde su forma (~3 a 10 cm) o se rompe, y afecta piezas vecinas (luces entre paneles alteradas). No compromete la estructura ni el habit\xE1culo.",ejemplos:"Paragolpes hundido con \xF3ptica rota; puerta hundida que cierra con dificultad."},grave:{titulo:"Grave",criterio:"Hundimiento de m\xE1s de ~10 cm o compromiso de la estructura: largueros, parantes, piso, techo, habit\xE1culo o tren rodante. Pieza inutilizada.",ejemplos:'Frente "acordeonado" hasta el parabrisas; parante B hundido hacia el habit\xE1culo; rueda desplazada.'}}},Mo={intro:"En la mayor\xEDa de los hechos el da\xF1o a describir es el del IMPACTO PRINCIPAL. Los dem\xE1s or\xEDgenes sirven para separar lo que no corresponde al primer contacto.",claves:[["principal","Zona de PRIMER CONTACTO. Suele tener la deformaci\xF3n m\xE1s profunda, transferencia de pintura o material del otro interviniente, impronta y restos del otro veh\xEDculo. Por lo general coincide con la zona donde hay restos de vidrios y pl\xE1sticos en la calzada."],["secundario","Contacto POSTERIOR al primero: segundo choque, golpe contra un poste, cord\xF3n o \xE1rbol, vuelco o deslizamiento. Tiene sus propias marcas de contacto, en otra zona."],["inducido","Deformaci\xF3n SIN contacto directo, transmitida por la estructura: techo ondulado, puertas que no cierran o est\xE1n descalzadas, parabrisas fisurado por torsi\xF3n. No hay transferencia de pintura."],["remocion","Producido por bomberos, rescate o personal al mover el veh\xEDculo: cortes RECTOS y prolijos en parantes o techo, marcas de palanca o de herramientas."],["acarreo","Producido por la gr\xFAa o el traslado: raspones en bajos y paragolpes, marcas de cadenas o eslingas, da\xF1os en puntos de enganche."],["preexistente","Da\xF1o ANTERIOR al hecho: \xF3xido, suciedad o polvo dentro de la deformaci\xF3n, pintura vieja, masilla o reparaciones previas."]]},So={intro:"El sentido indica HACIA D\xD3NDE fue empujado el material, tomando como referencia la posici\xF3n del conductor. Mir\xE1 hacia d\xF3nde qued\xF3 hundida la chapa o corridas las piezas: esa es la direcci\xF3n en la que actu\xF3 la fuerza.",casos:[["adelante_atras","Frente hundido hacia el motor o el habit\xE1culo. T\xEDpico de la unidad que embiste o de un choque contra un objeto fijo."],["atras_adelante","Cola hundida hacia adelante. T\xEDpico de la unidad alcanzada desde atr\xE1s."],["izq_der","Lateral izquierdo hundido hacia adentro. T\xEDpico de la unidad embestida por su izquierda."],["der_izq","Lateral derecho hundido hacia adentro. T\xEDpico de la unidad embestida por su derecha."],["oblicuo","Si la deformaci\xF3n va en diagonal (por ejemplo un \xE1ngulo delantero hundido hacia atr\xE1s y hacia adentro), marc\xE1 los DOS sentidos."],["arriba_abajo","Techo o parantes aplastados hacia abajo: vuelco o ca\xEDda de un objeto."]]};var Eo=[{id:"HF",nombre:"Huella de frenado",def:"Huella que se plasma sobre la calzada producto de una acci\xF3n frenante, en la cual part\xEDculas de las cubiertas se desprenden y se funden sobre el plano de la v\xEDa. Tienden a ser lineales y se caracterizan por un color m\xE1s tenue a su inicio y m\xE1s oscuro a su fin."},{id:"HB",nombre:"Huella de bloqueo",def:"Huella producida por la fricci\xF3n y temperatura a que se somete una cubierta cuando, por alg\xFAn motivo, el neum\xE1tico deja de girar sobre su eje debido a encontrarse desplazado de su posici\xF3n."},{id:"HD",nombre:"Huella de derrape",def:"Huellas que se plasman sobre la calzada producto de una acci\xF3n frenante, en la cual part\xEDculas de las cubiertas se desprenden y se funden sobre el plano de la v\xEDa; se producen por la lateralizaci\xF3n del frente de avance del veh\xEDculo."},{id:"HR",nombre:"Huella de rodadura",def:"Huella producida por una rueda sin bloqueo, apreciable en superficies blandas (tierra, barro) o que se deforman al sobrepaso de un veh\xEDculo, dejando marcado el dibujo de la banda de rodadura."},{id:"HN",nombre:"Huella de neum\xE1tico",def:"Se consigna cuando no sea posible identificar el tipo de huella (frenado, derrape, bloqueo)."},{id:"HDual",nombre:"Huella dual",def:"(*) Huellas paralelas y pr\xF3ximas producidas por un rodado dual (dos ruedas en un mismo extremo de eje), propio de veh\xEDculos de carga y transporte."},{id:"QH",nombre:"Quiebre de huella",def:"Cambio abrupto y angulado en la direcci\xF3n de una huella de frenado, producido por el aporte de una energ\xEDa externa a un veh\xEDculo en momentos en que realiza una acci\xF3n frenante. Suele indicar el punto de impacto."},{id:"AM",nombre:"Arrastre met\xE1lico",def:"Huella plasmada sobre la calzada cuando una superficie met\xE1lica fricciona sobre la v\xEDa."},{id:"Arr",nombre:"Arrastres",def:"Limaduras de poca profundidad y generalmente estrechas, provocadas por la fricci\xF3n con un elemento r\xEDgido y duro."},{id:"Hen",nombre:"Hendidura",def:"Marca sobre la calzada producto del roce con un material de mayor dureza, en la cual se desprenden part\xEDculas de la v\xEDa. De mayor profundidad que el arrastre met\xE1lico."},{id:"Acu",nombre:"Acu\xF1amiento",def:"Traba de una parte o secci\xF3n del veh\xEDculo producida por un sector de la calzada."},{id:"ACo",nombre:"Ascenso al cord\xF3n",def:"Impronta sobre cord\xF3n de hormig\xF3n que indique el paso de por lo menos uno de los neum\xE1ticos."},{id:"ATex",nombre:"Arrastre textil",def:"(*) Marcas o restos de fibras textiles sobre la calzada producidos por el arrastre de prendas de vestir."},{id:"RT",nombre:"Restos de tierra",def:"Part\xEDculas t\xE9rreas que se desprenden de los veh\xEDculos intervinientes producto del intercambio de fuerzas en una colisi\xF3n. Suelen caer en el punto de impacto."},{id:"RPi",nombre:"Restos de pintura",def:"Part\xEDculas desprendidas de la carrocer\xEDa de los veh\xEDculos intervinientes, producto de un intercambio de fuerzas."},{id:"RV",nombre:"Restos de vidrios",def:"Part\xEDculas v\xEDtreas desprendidas de los veh\xEDculos intervinientes, producidas por la fractura de autopartes como ventanas y \xF3pticas."},{id:"RAc",nombre:"Restos de acr\xEDlicos",def:"Fragmentos pl\xE1sticos desprendidos de los veh\xEDculos intervinientes al momento de la colisi\xF3n."},{id:"RPL",nombre:"Restos de pl\xE1sticos",def:"Partes o fragmentos del veh\xEDculo que se desprenden de \xE9l al romperse en la colisi\xF3n."},{id:"RAu",nombre:"Restos de autopartes",def:"Partes o fragmentos del veh\xEDculo que se desprenden de \xE9l al romperse en la colisi\xF3n."},{id:"RL",nombre:"Reguero l\xEDquido",def:"Part\xEDculas l\xEDquidas desprendidas de los veh\xEDculos intervinientes que empapan la calzada, producidas por la rotura de sus dep\xF3sitos."},{id:"MPR",nombre:"Mancha pardo rojiza",def:"Manchas con caracter\xEDsticas pardas de color rojizo, de las m\xE1s frecuentes en hechos de tr\xE1nsito."},{id:"FP",nombre:"Filamentos pilosos",def:"En atropellos y proyecciones pueden quedar cabellos unidos al punto en que el veh\xEDculo tom\xF3 contacto con la persona, o en el punto en que la v\xEDctima fue arrojada. Permite identificar a la v\xEDctima y el punto del hecho."},{id:"PRB",nombre:"Presuntos restos biol\xF3gicos",def:"Cuando se recolecten restos que tengan relaci\xF3n con restos biol\xF3gicos."},{id:"Otros",nombre:"Otros",def:"Evidencia que no se encuentre mencionada en el listado."}];var Q={fondo:"#f4f6f8",chapa:"#d3d9df",chapa2:"#b9c3cc",linea:"#4b5a68",dano:"#c62828",azul:"#1f5fa8",texto:"#1d2a36",suave:"#6b7b8a",asfalto:"#4d535a",raya:"#e9edf0",goma:"#141414",tierra:"#9a7b55"},L0=`<defs>
<marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${Q.azul}"/></marker>
<radialGradient id="hund"><stop offset="0" stop-color="#76838f"/><stop offset=".65" stop-color="#aab5bf"/><stop offset="1" stop-color="${Q.chapa}"/></radialGradient>
<linearGradient id="frena" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></linearGradient>
<linearGradient id="vidrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d7a90"/><stop offset="1" stop-color="#3a5568"/></linearGradient>
</defs>`,Re=(r,e=Q.fondo)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" font-family="system-ui,Segoe UI,Roboto,sans-serif" role="img">${L0}<rect width="300" height="200" fill="${e}"/>${r}</svg>`,_e=(r,e,t,{s:n=11,a:i="middle",c:a=Q.texto,w:s=600}={})=>`<text x="${r}" y="${e}" font-size="${n}" text-anchor="${i}" fill="${a}" font-weight="${s}">${t}</text>`,di=(r,e,t,n,i=Q.azul,a=3)=>`<line x1="${r}" y1="${e}" x2="${t}" y2="${n}" stroke="${i}" stroke-width="${a}" marker-end="url(#fl)"/>`,ki=(r,e,t,n,i="")=>`<rect x="${r}" y="${e}" width="${t}" height="${n}" rx="10" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2" ${i}/>`,qe=(r,e=Q.linea,t=2,n="")=>`<polyline points="${r}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linejoin="round" stroke-linecap="round" ${n}/>`,kt=(r,e,t="none",n=1.5)=>`<polygon points="${r}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round"/>`,pt=()=>`<rect width="300" height="200" fill="${Q.asfalto}"/>
  <line x1="0" y1="100" x2="300" y2="100" stroke="${Q.raya}" stroke-width="3" stroke-dasharray="22 16" opacity=".8"/>`,_u=(r=186)=>`${di(30,r,110,r,"#9fd0ff",3)}${_e(118,r+4,"sentido de marcha",{s:10,a:"start",c:"#dfe9f2",w:500})}`,Qe=(r,e,t,n,i)=>`<rect x="${r}" y="${e}" width="${t}" height="${n}" rx="6" fill="#fff" opacity=".9"/>${_e(r+t/2,e+n/2+4,i,{s:10.5})}`;function on(r,e,t,n,i,a=4,s=1){let o=s,c=()=>(o=(o*9301+49297)%233280)/233280,l="";for(let u=0;u<n;u++){let h=c()*Math.PI*2,d=Math.sqrt(c())*t,p=r+Math.cos(h)*d*1.6,m=e+Math.sin(h)*d,g=a*(.5+c());l+=`<rect x="${p.toFixed(1)}" y="${m.toFixed(1)}" width="${g.toFixed(1)}" height="${(g*(.6+c()*.6)).toFixed(1)}" fill="${i}" transform="rotate(${(c()*90).toFixed(0)} ${p.toFixed(1)} ${m.toFixed(1)})"/>`}return l}var yu={hundimiento:()=>Re(`
    ${_e(80,20,"Vista de frente")}${_e(225,20,"Corte (de perfil)")}
    ${ki(20,32,120,130)}
    <ellipse cx="80" cy="98" rx="38" ry="30" fill="url(#hund)"/>
    ${qe("200,40 200,80 218,98 200,116 200,160",Q.linea,4)}
    ${qe("200,80 218,98 200,116",Q.dano,4)}
    ${di(270,98,228,98)}${_e(272,90,"fuerza",{s:10,a:"end",c:Q.azul})}
    ${_e(150,185,"P\xE9rdida de forma PERMANENTE de la pieza",{s:11.5})}`),plegamiento:()=>Re(`
    ${_e(150,20,'Pliegues sucesivos tipo "acorde\xF3n"')}
    ${kt("30,60 270,60 270,120 30,120",Q.chapa,Q.linea,2)}
    ${qe("110,60 125,90 110,120",Q.dano,3)}${qe("135,60 150,90 135,120",Q.dano,3)}${qe("160,60 175,90 160,120",Q.dano,3)}
    ${qe("30,150 90,150 105,140 120,160 135,140 150,160 165,140 180,160 195,150 270,150",Q.linea,3)}
    ${_e(150,178,"corte: el material se pliega sobre s\xED mismo",{s:10,c:Q.suave,w:500})}
    ${di(20,90,60,90)}${_e(150,46,"los pliegues quedan perpendiculares a la fuerza",{s:10,c:Q.azul,w:500})}`),desgarro:()=>Re(`
    ${ki(30,25,240,140)}
    ${kt("120,60 140,72 150,58 165,80 185,74 178,100 196,118 170,116 160,138 146,118 124,126 132,102 112,92 128,82","#2a3138",Q.dano,2.5)}
    ${qe("150,58 156,50",Q.dano,2)}${qe("196,118 206,124",Q.dano,2)}${qe("112,92 100,90",Q.dano,2)}
    ${_e(150,185,"Rotura con BORDES IRREGULARES (\u2260 corte recto)",{s:11})}`),impronta:()=>Re(`
    ${ki(20,25,170,140)}
    <rect x="88" y="25" width="34" height="140" rx="16" fill="url(#hund)"/>
    <rect x="235" y="10" width="34" height="170" rx="5" fill="#8a949c" stroke="${Q.linea}" stroke-width="2"/>
    ${_e(252,196,"poste",{s:10,c:Q.suave})}
    ${di(228,95,130,95)}
    ${_e(105,185,"La deformaci\xF3n copia la forma del objeto",{s:10.5})}
    ${Qe(30,32,110,20,"medir ancho y altura")}`),excoriacion:()=>Re(`
    ${ki(30,25,240,140)}
    <path d="M70 80 Q110 62 170 74 T240 86 L236 118 Q190 110 150 118 T72 112 Z" fill="#e3e6e8" stroke="#9aa5ae" stroke-dasharray="3 3"/>
    <path d="M95 88 Q140 80 200 90 L198 104 Q150 98 98 104 Z" fill="#cdb38a"/>
    ${_e(150,150,"pintura y barniz removidos \xB7 se ve la base",{s:10.5,c:Q.suave,w:500})}
    ${_e(150,185,"Da\xF1o SUPERFICIAL, sin deformaci\xF3n de la chapa",{s:11.5})}`),surcos:()=>Re(`
    ${ki(20,25,260,130)}
    ${[60,72,84,96,108,120].map((r,e)=>qe(`${50+e*4},${r} ${250-e*10},${r+4}`,"#7a8692",2.2)).join("")}
    ${di(70,140,230,140)}${_e(150,172,"direcci\xF3n relativa del movimiento",{s:10.5,c:Q.azul})}
    ${_e(150,190,"L\xEDneas PARALELAS \xB7 se afinan hacia donde terminan",{s:10.5})}`),transferencia_pintura:()=>Re(`
    ${ki(30,25,240,140,'fill="#eef1f3"')}
    <path d="M60 90 Q120 70 230 84 L232 96 Q140 90 62 106 Z" fill="#c0392b" opacity=".85"/>
    <path d="M80 112 Q150 100 220 110 L218 116 Q150 110 82 118 Z" fill="#c0392b" opacity=".6"/>
    ${Qe(70,130,160,22,"pintura ROJA sobre auto blanco")}
    ${_e(150,186,"Color AJENO al veh\xEDculo = contacto directo",{s:11.5})}`),transferencia_material:()=>Re(`
    ${ki(30,25,240,140)}
    <path d="M60 70 Q140 58 240 74 L240 92 Q140 78 60 92 Z" fill="${Q.goma}" opacity=".75"/>
    ${[0,1,2,3,4,5].map(r=>qe(`${90+r*22},110 ${100+r*22},132`,"#2e6fd8",1.5)).join("")}
    ${_e(150,54,"caucho de neum\xE1tico",{s:10,c:Q.suave,w:500})}
    ${_e(150,150,"fibras textiles",{s:10,c:"#2e6fd8",w:500})}
    ${_e(150,186,"Restos de goma, pl\xE1stico, tela u org\xE1nicos",{s:11.5})}`),desplazamiento:()=>Re(`
    ${_e(80,20,"Lado da\xF1ado")}${_e(225,20,"Lado opuesto (normal)")}
    ${kt("20,35 86,35 86,165 20,165",Q.chapa,Q.linea,2)}${kt("104,35 140,35 140,165 94,165",Q.chapa,Q.linea,2)}
    ${_e(95,60,"\u2194",{s:16,c:Q.dano})}
    ${kt("170,35 230,35 230,165 170,165",Q.chapa,Q.linea,2)}${kt("236,35 280,35 280,165 236,165",Q.chapa,Q.linea,2)}
    ${_e(150,186,"LUZ ENTRE PANELES alterada (m\xE1s ancha o despareja)",{s:11})}`),fisura_plastico:()=>Re(`
    <path d="M25 70 Q150 50 275 70 L275 130 Q150 150 25 130 Z" fill="#3a4047" stroke="${Q.linea}" stroke-width="2"/>
    ${qe("150,62 145,85 158,100 148,120 154,140","#ff8a80",2.5)}${qe("158,100 182,96","#ff8a80",2)}${qe("145,85 122,90","#ff8a80",2)}
    ${kt("205,128 228,130 232,112 215,118",Q.fondo,"#ff8a80",1.5)}
    ${on(220,172,8,6,"#3a4047",6,3)}
    ${_e(150,30,"Paragolpes / carcasa pl\xE1stica",{s:11,c:Q.suave})}
    ${_e(150,196,"Fisuras lineales y fragmentos desprendidos",{s:11})}`),cristal_laminado:()=>Re(`
    ${kt("40,165 260,165 230,30 70,30","url(#vidrio)",Q.linea,3)}
    ${Array.from({length:12},(r,e)=>{let t=e/12*Math.PI*2;return qe(`170,90 ${(170+Math.cos(t)*55).toFixed(0)},${(90+Math.sin(t)*45).toFixed(0)}`,"#e8f1f8",1.4)}).join("")}
    <ellipse cx="170" cy="90" rx="18" ry="14" fill="none" stroke="#e8f1f8" stroke-width="1.4"/><ellipse cx="170" cy="90" rx="34" ry="27" fill="none" stroke="#e8f1f8" stroke-width="1.2"/>
    <circle cx="170" cy="90" r="4" fill="${Q.dano}"/>${_e(106,88,"foco del",{s:10,c:"#fff"})}${_e(106,100,"impacto \u2192",{s:10,c:"#fff"})}
    ${_e(150,188,'"Tela de ara\xF1a": radial + conc\xE9ntrica \xB7 queda adherido',{s:10.5})}`),cristal_templado:()=>Re(`
    <rect x="50" y="20" width="200" height="120" rx="8" fill="none" stroke="${Q.linea}" stroke-width="6"/>
    ${on(150,65,24,40,"#7f9cb2",6,7)}
    ${on(150,160,14,70,"#8fb0c8",4,11)}
    ${_e(150,196,"Estalla en trozos peque\xF1os y c\xFAbicos \xB7 marco casi vac\xEDo",{s:10.5})}`),rotura_optica:()=>Re(`
    <path d="M40 60 L230 50 Q270 52 270 90 L262 130 Q255 148 225 150 L50 150 Q34 150 34 130 Z" fill="#f2efd9" stroke="${Q.linea}" stroke-width="2.5"/>
    ${qe("150,98 120,62 ",Q.dano,2)}${qe("150,98 196,60",Q.dano,2)}${qe("150,98 214,128",Q.dano,2)}${qe("150,98 96,140",Q.dano,2)}${qe("150,98 70,96",Q.dano,2)}
    ${kt("150,98 196,60 214,128","#2d3339",Q.dano,2)}
    ${on(240,180,10,8,"#f2efd9",6,5)}
    ${_e(150,32,"Grupo \xF3ptico (lente / carcasa)",{s:11,c:Q.suave})}
    ${Qe(30,160,170,22,"preservar l\xE1mparas si interesa")}`),faltante:()=>Re(`
    <path d="M20 150 L20 90 L70 80 L110 40 L230 40 L270 85 L280 150 Z" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <rect x="62" y="64" width="38" height="24" rx="5" fill="none" stroke="${Q.dano}" stroke-width="2.5" stroke-dasharray="5 4"/>
    ${_e(81,58,"?",{s:16,c:Q.dano})}
    <circle cx="70" cy="155" r="22" fill="${Q.goma}"/><circle cx="230" cy="155" r="22" fill="${Q.goma}"/>
    ${_e(180,110,"espejo ausente",{s:11,c:Q.dano})}
    ${_e(150,196,"Buscar la pieza en la escena (Restos de autopartes)",{s:10.5})}`),neumatico_dano:()=>Re(`
    <circle cx="110" cy="100" r="78" fill="${Q.goma}"/><circle cx="110" cy="100" r="44" fill="#a8b1b9"/><circle cx="110" cy="100" r="10" fill="#6d767e"/>
    ${kt("52,52 66,40 72,60 62,64","#b0b8bf",Q.dano,2.5)}
    <path d="M60 172 Q110 190 160 172" fill="none" stroke="${Q.goma}" stroke-width="16"/>
    ${_e(245,60,"corte /",{s:11,c:Q.dano})}${_e(245,74,"desgarro",{s:11,c:Q.dano})}${di(214,64,82,52,Q.dano,2)}
    ${_e(245,150,"destalonado /",{s:11})}${_e(245,164,"desinflado",{s:11})}`),llanta_deformada:()=>Re(`
    <circle cx="150" cy="100" r="80" fill="${Q.goma}"/>
    <circle cx="150" cy="100" r="50" fill="#a8b1b9"/>
    <path d="M108 73 A50 50 0 0 1 133 53 Z" fill="${Q.goma}"/>
    <line x1="108" y1="73" x2="133" y2="53" stroke="${Q.dano}" stroke-width="4"/>
    <circle cx="150" cy="100" r="12" fill="#6d767e"/>
    ${di(66,34,106,62,Q.azul)}${_e(232,60,"aro",{s:11,c:Q.dano})}${_e(232,74,"aplastado",{s:11,c:Q.dano})}
    ${_e(150,196,"Aro deformado (frecuente al golpear el cord\xF3n)",{s:11})}`),doblado:()=>Re(`
    ${_e(150,20,"Pieza tubular fuera de su eje (ej.: manubrio)")}
    ${qe("30,90 270,90",Q.suave,10,'stroke-dasharray="10 8" opacity=".5"')}
    <path d="M30 90 L150 90 Q205 92 262 140" fill="none" stroke="${Q.linea}" stroke-width="10" stroke-linecap="round"/>
    <path d="M168 91 Q210 96 262 140" fill="none" stroke="${Q.dano}" stroke-width="10" stroke-linecap="round"/>
    ${di(250,56,250,110)}${_e(248,48,"fuerza",{s:10,c:Q.azul})}
    ${_e(150,186,"Indicar hacia d\xF3nde qued\xF3 doblada",{s:11.5})}`),fractura:()=>Re(`
    ${_e(150,20,"Ej.: manija de freno / embrague")}
    <rect x="30" y="80" width="80" height="26" rx="8" fill="#8e989f" stroke="${Q.linea}" stroke-width="2"/>
    ${kt("110,80 150,80 140,88 152,96 138,106 110,106","#8e989f",Q.linea,2)}
    ${kt("170,86 182,94 170,102 184,110 260,128 268,112 192,84","#8e989f",Q.linea,2)}
    ${qe("150,80 140,88 152,96 138,106",Q.dano,3)}${qe("170,86 182,94 170,102 184,110",Q.dano,3)}
    ${_e(150,160,"superficie limpia y brillante = rotura reciente",{s:10.5,c:Q.suave,w:500})}
    ${_e(150,186,"Pieza rota en dos o m\xE1s partes",{s:11.5})}`),desgarro_tapizado:()=>Re(`
    <path d="M30 120 Q40 70 120 64 L250 60 Q275 62 272 90 L268 120 Z" fill="#20262b" stroke="${Q.linea}" stroke-width="2"/>
    ${kt("120,80 150,74 190,82 176,90 200,98 150,100 126,94","#c9b28c",Q.dano,2)}
    ${[0,1,2,3,4].map(r=>qe(`${60+r*40},140 ${80+r*40},146`,"#9aa5ae",2)).join("")}
    ${_e(150,186,"Corte o rotura de la cubierta del asiento",{s:11.5})}`),tren_desplazado:()=>Re(`
    ${_e(150,18,"Vista desde arriba (eje delantero)")}
    <rect x="70" y="92" width="160" height="10" fill="#6d767e"/>
    <rect x="40" y="62" width="26" height="70" rx="6" fill="none" stroke="${Q.suave}" stroke-width="2" stroke-dasharray="5 4"/>
    <rect x="30" y="70" width="26" height="70" rx="6" fill="${Q.goma}" transform="rotate(-18 43 105)"/>
    <rect x="234" y="62" width="26" height="70" rx="6" fill="${Q.goma}"/>
    ${_e(60,160,"rueda corrida",{s:10.5,c:Q.dano})}${_e(247,152,"normal",{s:10.5,c:Q.suave})}
    ${_e(150,190,"Alineaci\xF3n alterada \xB7 posible traba de direcci\xF3n",{s:11})}`)},Hi=(r,e,t,n,i="")=>`<rect x="${r}" y="${e}" width="${t}" height="${n}" rx="3" fill="url(#frena)" ${i}/>`,Bp={HF:()=>Re(`${pt()}${Hi(30,55,200,12)}${Hi(30,125,200,12)}
    ${_e(40,46,"inicio tenue",{s:10,a:"start",c:"#fff"})}${_e(232,46,"final oscuro",{s:10,a:"end",c:"#fff"})}
    <rect x="234" y="40" width="50" height="110" rx="8" fill="#9aa5ae" opacity=".55"/>${_e(259,100,"auto",{s:10,c:"#fff"})}${_u()}`),HB:()=>Re(`${pt()}<ellipse cx="150" cy="70" rx="40" ry="10" fill="#0b0b0b" opacity=".85"/>
    ${Qe(70,120,160,22,"rueda que dej\xF3 de girar")}${_e(150,96,"mancha corta e intensa",{s:10.5,c:"#fff"})}`),HD:()=>Re(`${pt()}
    <path d="M20 150 Q150 140 250 40" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="12"/>
    <path d="M50 175 Q170 165 280 70" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="12"/>
    ${[0,1,2,3,4,5].map(r=>qe(`${120+r*22},${150-r*18} ${132+r*22},${140-r*18}`,"#8b9096",1.5)).join("")}
    ${Qe(20,20,170,22,'curva: el veh\xEDculo se "cruza"')}`),HR:()=>Re(`<rect width="300" height="200" fill="${Q.tierra}"/>
    ${Array.from({length:11},(r,e)=>`<path d="M${20+e*24} 70 l12 -10 l12 10" fill="none" stroke="#5b4630" stroke-width="5"/><path d="M${20+e*24} 130 l12 -10 l12 10" fill="none" stroke="#5b4630" stroke-width="5"/>`).join("")}
    ${Qe(50,160,200,22,"se ve el DIBUJO de la banda")}`),HN:()=>Re(`${pt()}${Hi(40,80,180,14)}${_e(240,96,"?",{s:34,c:"#fff"})}
    ${Qe(30,130,240,22,"huella cuyo tipo no se puede determinar")}`),HDual:()=>Re(`${pt()}${Hi(30,50,210,9)}${Hi(30,63,210,9)}${Hi(30,125,210,9)}${Hi(30,138,210,9)}
    ${_e(150,40,"pares paralelos (rueda doble)",{s:10.5,c:"#fff"})}${Qe(70,160,160,20,"camiones / colectivos")}`),QH:()=>Re(`${pt()}
    <path d="M20 120 L170 120 L270 60" fill="none" stroke="url(#frena)" stroke-width="12" stroke-linejoin="round"/>
    <circle cx="170" cy="120" r="10" fill="none" stroke="#ffd54f" stroke-width="3"/>
    ${Qe(110,145,140,22,"probable punto de impacto")}${_e(80,108,"frenando\u2026",{s:10.5,c:"#fff"})}`),AM:()=>Re(`${pt()}
    ${[0,1,2,3].map(r=>qe(`${30+r*5},${80+r*8} 150,${84+r*6} ${260-r*12},${76+r*9}`,"#dfe5ea",2)).join("")}
    ${Qe(30,140,240,22,"rayas claras: metal que friccion\xF3 la calzada")}${_u(190)}`),Arr:()=>Re(`${pt()}
    ${[0,1,2,3,4,5,6].map(r=>qe(`${60+r*25},${70+r%3*14} ${95+r*25},${74+r%3*14}`,"#c9d1d8",1.5)).join("")}
    ${Qe(20,140,260,22,"limaduras cortas, estrechas y poco profundas")}`),Hen:()=>Re(`${pt()}
    ${kt("90,70 140,62 210,74 220,92 160,100 100,96","#2a2d31","#7b828a",2)}${on(240,88,8,10,"#6d747c",5,9)}
    ${Qe(30,130,240,22,"surco PROFUNDO, se desprende la v\xEDa")}`),Acu:()=>Re(`
    <rect x="0" y="130" width="300" height="70" fill="${Q.asfalto}"/><rect x="170" y="110" width="130" height="90" fill="#9aa1a8"/>
    <path d="M10 60 L190 60 L205 112 L10 112 Z" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <circle cx="190" cy="112" r="6" fill="${Q.dano}"/>
    ${_e(150,30,"Vista lateral",{s:11})}${Qe(20,160,260,22,"parte del veh\xEDculo TRABADA contra la calzada")}`),ACo:()=>Re(`
    <rect x="0" y="120" width="300" height="80" fill="${Q.asfalto}"/><rect x="0" y="70" width="300" height="50" fill="#b9bfc5"/><rect x="0" y="60" width="300" height="12" fill="#cfd4d8"/>
    <path d="M110 62 Q150 58 190 62 L188 110 Q150 104 112 110 Z" fill="#111" opacity=".55"/>
    ${_e(150,40,"Cord\xF3n de hormig\xF3n",{s:11})}${Qe(40,150,220,22,"marca de neum\xE1tico sobre el cord\xF3n")}`),ATex:()=>Re(`${pt()}
    ${Array.from({length:16},(r,e)=>qe(`${60+e*11},${90+e%4*4} ${70+e*11},${84+e%3*6}`,"#5c8fe0",1.5)).join("")}
    ${Qe(40,140,220,22,"fibras de tela arrastradas")}`),RT:()=>Re(`${pt()}${on(150,85,30,120,Q.tierra,4,4)}${Qe(40,150,220,22,"suele caer en el punto de impacto")}`),RPi:()=>Re(`${pt()}${on(150,85,26,30,"#c0392b",5,6)}${on(150,85,26,15,"#ecf0f1",4,8)}${Qe(40,150,220,22,"escamas de pintura de la carrocer\xEDa")}`),RV:()=>Re(`${pt()}${on(150,85,34,90,"#a9d1ec",4,2)}${Qe(40,150,220,22,"vidrios de ventanillas u \xF3pticas")}`),RAc:()=>Re(`${pt()}${on(150,85,26,25,"#e74c3c",7,3)}${on(150,85,26,15,"#f5b041",6,12)}${Qe(40,150,220,22,"acr\xEDlicos rojos/\xE1mbar de las \xF3pticas")}`),RPL:()=>Re(`${pt()}${on(150,85,30,18,"#22262a",12,5)}${Qe(40,150,220,22,"fragmentos pl\xE1sticos (paragolpes, rejillas)")}`),RAu:()=>Re(`${pt()}<rect x="110" y="60" width="70" height="40" rx="8" fill="#30363c" transform="rotate(-12 145 80)"/>
    ${_e(150,125,"espejo, moldura, parte del paragolpes\u2026",{s:10.5,c:"#fff"})}${Qe(40,150,220,22,"piezas desprendidas del veh\xEDculo")}`),RL:()=>Re(`${pt()}
    ${Array.from({length:9},(r,e)=>`<circle cx="${30+e*20}" cy="${92+e%2*4}" r="${2+e*.4}" fill="#1d3b2a"/>`).join("")}
    <ellipse cx="235" cy="95" rx="40" ry="22" fill="#1d3b2a" opacity=".9"/>${Qe(30,140,240,22,"goteo + charco (aceite, agua, refrigerante)")}${_u(190)}`),MPR:()=>Re(`${pt()}<path d="M120 70 Q150 50 180 72 Q200 96 170 112 Q140 124 118 104 Q104 88 120 70 Z" fill="#7b2d26" opacity=".85"/>
    ${Qe(40,150,220,22,"mancha de color pardo rojizo")}`),FP:()=>Re(`<rect width="300" height="200" fill="${Q.chapa}"/>
    ${Array.from({length:7},(r,e)=>`<path d="M${110+e*8} 60 Q${130+e*6} 100 ${115+e*9} 140" fill="none" stroke="#3b2a1e" stroke-width="1.2"/>`).join("")}
    ${Qe(40,160,220,22,"cabellos en el punto de contacto")}`),PRB:()=>Re(`${pt()}<path d="M140 50 L160 50 L176 130 L124 130 Z" fill="#f5b041" stroke="#fff" stroke-width="2"/>
    ${Qe(30,150,240,22,"levantar con cadena de custodia")}`),Otros:()=>Re(`${pt()}${_e(150,110,"?",{s:60,c:"#fff"})}${Qe(30,150,240,22,"evidencia no listada: describir")}`)},kp={leve:()=>Re(`${qe("40,100 120,100 150,110 180,100 260,100",Q.linea,5)}
    ${qe("120,100 150,110 180,100",Q.dano,5)}${_e(150,140,"hasta ~3 cm \xB7 la pieza conserva su forma",{s:11})}`),moderada:()=>Re(`${qe("30,80 100,80 150,118 200,80 270,80",Q.linea,5)}
    ${qe("100,80 150,118 200,80",Q.dano,5)}<line x1="210" y1="60" x2="216" y2="100" stroke="${Q.dano}" stroke-width="2" stroke-dasharray="4 3"/>
    ${_e(150,150,"~3 a 10 cm \xB7 pierde la forma \xB7 afecta piezas vecinas",{s:11})}`),grave:()=>Re(`${qe("30,60 90,60 130,130 150,150 170,130 210,60 270,60",Q.linea,5)}
    ${qe("90,60 130,130 150,150 170,130 210,60",Q.dano,5)}
    <rect x="140" y="20" width="20" height="40" fill="#8a949c" transform="rotate(14 150 40)"/>${_e(190,30,"estructura",{s:10,c:Q.dano})}
    ${_e(150,185,"m\xE1s de 10 cm \xB7 compromete estructura o habit\xE1culo",{s:11})}`)};function Ca({dano:r="",flechas:e="",titulo:t=""}={}){return Re(`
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
    ${r}${e}`)}var Dr=(r,e,t,n)=>`<line x1="${r}" y1="${e}" x2="${t}" y2="${n}" stroke="${Q.azul}" stroke-width="7" stroke-linecap="round" marker-end="url(#fl)"/>`,xu={adelante_atras:()=>Ca({titulo:"De adelante hacia atr\xE1s",dano:'<path d="M118 56 Q150 72 182 56 L182 40 L118 40 Z" fill="#c62828" opacity=".85"/>',flechas:Dr(150,28,150,58)}),atras_adelante:()=>Ca({titulo:"De atr\xE1s hacia adelante",dano:'<path d="M118 160 Q150 146 182 160 L182 176 L118 176 Z" fill="#c62828" opacity=".85"/>',flechas:Dr(150,200,150,162)}),izq_der:()=>Ca({titulo:"De izquierda a derecha",dano:'<path d="M118 92 Q138 112 118 140 Z" fill="#c62828" opacity=".85"/>',flechas:Dr(46,116,124,116)}),der_izq:()=>Ca({titulo:"De derecha a izquierda",dano:'<path d="M182 92 Q162 112 182 140 Z" fill="#c62828" opacity=".85"/>',flechas:Dr(254,116,176,116)}),oblicuo:()=>Ca({titulo:"Oblicuo: adelante\u2192atr\xE1s + izquierda\u2192derecha",dano:'<path d="M118 76 L118 52 Q120 42 132 40 L156 40 Q136 58 118 76 Z" fill="#c62828" opacity=".85"/>',flechas:Dr(84,26,128,58)}),arriba_abajo:()=>Re(`
    ${_e(150,18,"De arriba hacia abajo (vista lateral)",{s:12})}
    <path d="M30 150 L30 112 L80 104 L112 70 L208 70 L246 104 L272 112 L272 150 Z" fill="${Q.chapa}" stroke="${Q.linea}" stroke-width="2"/>
    <path d="M128 70 Q160 92 192 70 Z" fill="#c62828" opacity=".85"/>
    <circle cx="82" cy="152" r="18" fill="${Q.goma}"/><circle cx="222" cy="152" r="18" fill="${Q.goma}"/>
    ${Dr(160,28,160,78)}
    ${_e(150,192,"T\xEDpico de vuelcos o de objetos que caen sobre el techo",{s:10.5,c:Q.suave,w:500})}`)};var Ht={frontal:{nombre:"Parte frontal",acta:"PARTE FRONTAL",tipoSector:"lado"},posterior:{nombre:"Parte posterior",acta:"PARTE POSTERIOR",tipoSector:"lado"},lateral_izq:{nombre:"Lateral izquierdo",acta:"LATERAL IZQUIERDO",tipoSector:"tramo"},lateral_der:{nombre:"Lateral derecho",acta:"LATERAL DERECHO",tipoSector:"tramo"},superior:{nombre:"Superior (techo)",acta:"PARTE SUPERIOR (TECHO)",tipoSector:"tramo"}},La={lado:{izquierdo:"Exc\xE9ntrico izquierdo",central:"Conc\xE9ntrico",derecho:"Exc\xE9ntrico derecho"},tramo:{inicial:"Sector inicial",medio:"Sector medio",terminal:"Sector terminal"}};function Gp(r,e,t){var s;let n=(s=Ht[r])==null?void 0:s.tipoSector;if(!n||!e)return null;if(n==="lado"){let o=t.max.x-t.min.x,c=(t.max.x+t.min.x)/2,l=e.x-c;return Math.abs(l)<=o/6?"central":l>0?"izquierdo":"derecho"}let i=t.max.z-t.min.z,a=(t.max.z-e.z)/i;return a<1/3?"inicial":a<2/3?"medio":"terminal"}function Mu(r){return{frontal:["adelante_atras"],posterior:["atras_adelante"],lateral_izq:["izq_der"],lateral_der:["der_izq"],superior:["arriba_abajo"]}[r]||[]}function Fr(r,e){var i;let t=r.filter(a=>a.origen==="principal"),n={};for(let a of t){let s=a.zona||((i=e[a.pieza])==null?void 0:i.zona);s&&(n[s]??(n[s]={sentidos:new Set,sectores:new Set}),a.sentidos.forEach(o=>n[s].sentidos.add(o)),a.sector&&n[s].sectores.add(a.sector))}return Object.entries(n).map(([a,s])=>{let o=Ht[a].tipoSector,c=null,l=[...s.sectores];if(o==="lado"){let u=l.filter(h=>h!=="central");s.sectores.has("central")||u.length===2?(c="CONC\xC9NTRICO",l=[]):u.length===1&&(c="EXC\xC9NTRICO")}else l=["inicial","medio","terminal"].filter(u=>s.sectores.has(u));return{zona:a,sentidosClave:[...s.sentidos],sentidos:[...s.sentidos].map(u=>Or[u]),centricidad:c,sectores:l}})}function Vp(r){let e=new Set(r.map(c=>c.zona)),t=r.find(c=>c.zona==="frontal"),n=r.find(c=>c.zona==="posterior"),i=(t==null?void 0:t.centricidad)==="EXC\xC9NTRICO"?t.sectores[0]:null,a=(n==null?void 0:n.centricidad)==="EXC\xC9NTRICO"?n.sectores[0]:null,s=r.find(c=>c.zona==="lateral_izq"),o=r.find(c=>c.zona==="lateral_der");return{zonas:e,fr:t,po:n,li:s,ld:o,ladoFr:i,ladoPo:a}}function To(r,e){var o;let t=Fr(r,e);if(!t.length)return[];let n=Vp(t),i=[];if(n.fr&&n.li&&(n.ladoFr==="izquierdo"||n.li.sectores.includes("inicial"))?i.push("Impacto angular sobre el \xE1ngulo delantero izquierdo."):n.fr&&n.ld&&(n.ladoFr==="derecho"||n.ld.sectores.includes("inicial"))?i.push("Impacto angular sobre el \xE1ngulo delantero derecho."):n.po&&n.li?i.push("Impacto angular sobre el \xE1ngulo trasero izquierdo."):n.po&&n.ld?i.push("Impacto angular sobre el \xE1ngulo trasero derecho."):n.fr?i.push(`Da\xF1o principal frontal ${((o=n.fr.centricidad)==null?void 0:o.toLowerCase())||""}${n.ladoFr?" "+n.ladoFr:""}: compatible con unidad EMBISTENTE.`.replace(/\s+/g," ")):n.po?i.push("Da\xF1o principal posterior: compatible con unidad EMBESTIDA desde atr\xE1s (colisi\xF3n por alcance)."):(n.li||n.ld)&&i.push(`Da\xF1o principal en el lateral ${n.li?"izquierdo":"derecho"}: compatible con unidad EMBESTIDA lateralmente.`),"manubrio"in e){let c=["excoriacion","surcos","doblado"],l={lateral_izq:0,lateral_der:0};r.forEach(u=>{u.zona in l&&u.tipos.some(h=>c.includes(h))&&l[u.zona]++}),l.lateral_izq&&!l.lateral_der&&i.push('Raspones/doblados solo del lado izquierdo: compatible con CA\xCDDA sobre el lateral izquierdo. Verificar "Arrastre met\xE1lico" en la calzada.'),l.lateral_der&&!l.lateral_izq&&i.push('Raspones/doblados solo del lado derecho: compatible con CA\xCDDA sobre el lateral derecho. Verificar "Arrastre met\xE1lico" en la calzada.')}return r.filter(c=>c.origen==="principal").every(c=>c.tipos.every(l=>["excoriacion","surcos","transferencia_pintura","transferencia_material"].includes(l)))&&(n.li||n.ld)&&i.push("Solo hay da\xF1os superficiales en el lateral: evaluar un RASPADO."),r.some(c=>{var l;return(c.zona||((l=e[c.pieza])==null?void 0:l.zona))==="superior"&&["principal","secundario"].includes(c.origen)})&&i.push("Da\xF1os en el techo por contacto directo: evaluar VUELCO (tonel o vuelta de campana); verificar parantes y ambos laterales."),i}function Ur(r,e){let t=r.filter(n=>n.origen==="principal"&&e.includes(n.zona)&&n.altura!==""&&n.altura!=null).map(n=>Number(n.altura)).filter(n=>Number.isFinite(n));return t.length?{min:Math.min(...t),max:Math.max(...t)}:null}var Hp=10;function bu(r,e){return!r||!e?null:{compatibles:r.min-Hp<=e.max&&e.min-Hp<=r.max,a:r,b:e}}var zr=r=>r.min===r.max?`${r.min} cm`:`${r.min}\u2013${r.max} cm`;function Br(r){let t=r.map(a=>({area:a.area,danos:a.danos,c:Vp(Fr(a.danos,a.catalogo))})).filter(a=>a.c.zonas.size),n=[],i=[];if(r.length===1&&t.length===1){let{c:a,area:s}=t[0];a.fr&&n.push(`Veh\xEDculo ${s}: da\xF1o frontal sin otro veh\xEDculo registrado \u2014 evaluar CHOQUE contra obst\xE1culo fijo o ATROPELLO.`);let o="manubrio"in r[0].catalogo;(a.li||a.ld)&&!a.fr&&!a.po&&n.push(o?`Veh\xEDculo ${s}: evaluar CA\xCDDA (veh\xEDculo de dos ruedas).`:`Veh\xEDculo ${s}: evaluar RASPADO contra obst\xE1culo fijo.`)}for(let a=0;a<t.length;a++)for(let s=a+1;s<t.length;s++){let o=t[a],c=t[s],l=!1;for(let[h,d]of[[o,c],[c,o]]){let p=d.c.li?"izquierdo":d.c.ld?"derecho":null,m=d.c.li?"lateral_izq":"lateral_der";if(h.c.fr&&!d.c.fr&&!d.c.po&&p){let g=h.c.fr.centricidad==="EXC\xC9NTRICO"||(d.c.li||d.c.ld).sectores.some(y=>y!=="medio");n.push(`EMBESTIDA (colisi\xF3n lateral${g?" angular":""}): el veh\xEDculo ${h.area} embiste con su parte frontal el lateral ${p} del veh\xEDculo ${d.area}.`);let f=bu(Ur(h.danos,["frontal"]),Ur(d.danos,[m]));f&&i.push(`${h.area} frente (${zr(f.a)}) vs ${d.area} lateral ${p} (${zr(f.b)}): ${f.compatibles?"alturas COMPATIBLES":"alturas NO compatibles \u2014 revisar"}.`),l=!0}if(h.c.fr&&d.c.po&&!d.c.fr){let g=d.c.po.centricidad==="CONC\xC9NTRICO"?"central":"exc\xE9ntrico";n.push(`ALCANCE ${g}: el veh\xEDculo ${h.area} alcanza con su parte frontal la parte posterior del veh\xEDculo ${d.area}.`);let f=bu(Ur(h.danos,["frontal"]),Ur(d.danos,["posterior"]));f&&i.push(`${h.area} frente (${zr(f.a)}) vs ${d.area} cola (${zr(f.b)}): ${f.compatibles?"alturas COMPATIBLES":"alturas NO compatibles \u2014 revisar"}.`),l=!0}}if(o.c.fr&&c.c.fr){let h=o.c.fr.centricidad==="EXC\xC9NTRICO",d=c.c.fr.centricidad==="EXC\xC9NTRICO",p=o.c.li||o.c.ld||c.c.li||c.c.ld,m="central";p?m="angular":(h||d)&&(m=`exc\xE9ntrico${h&&o.c.ladoFr?` sobre el lado ${o.c.ladoFr} del veh\xEDculo ${o.area}`:""}`),n.push(`TOPETAZO (colisi\xF3n frontal) ${m} entre los veh\xEDculos ${o.area} y ${c.area}.`);let g=bu(Ur(o.danos,["frontal"]),Ur(c.danos,["frontal"]));g&&i.push(`${o.area} frente (${zr(g.a)}) vs ${c.area} frente (${zr(g.b)}): ${g.compatibles?"alturas COMPATIBLES":"alturas NO compatibles \u2014 revisar"}.`),l=!0}let u=h=>!h.c.fr&&!h.c.po&&(h.c.li||h.c.ld);if(!l&&u(o)&&u(c)){let h=[o,c].map(g=>(g.c.li||g.c.ld).sentidosClave),d=h.some(g=>g.includes("atras_adelante")),p=h.every(g=>g.includes("adelante_atras")),m="\u2014 positivo si circulaban en sentidos opuestos, negativo si en el mismo sentido";p?m="POSITIVO (compatible con circulaci\xF3n en sentidos opuestos)":d&&(m="NEGATIVO (compatible con circulaci\xF3n en el mismo sentido, sobrepaso)"),n.push(`RASPADO entre los veh\xEDculos ${o.area} y ${c.area} ${m}.`)}}return{tipos:[...new Set(n)],alturas:[...new Set(i)]}}var Pa=r=>r.length<=1?r.join(""):`${r.slice(0,-1).join(", ")} y ${r[r.length-1]}`;function P0(r,e){var n;let t=(n=Ht[r])==null?void 0:n.tipoSector;return!t||!e?"":t==="lado"?{izquierdo:"sector izquierdo",central:"sector central",derecho:"sector derecho"}[e]:{inicial:"sector inicial",medio:"sector medio",terminal:"sector terminal"}[e]}function Su(r,e){var n;let t=(n=Ht[r])==null?void 0:n.tipoSector;return t&&e?La[t][e]:""}function Eu(r,e){var s,o,c;let t=((s=e[r.pieza])==null?void 0:s.nombre)||r.pieza,n=P0(r.zona,r.sector);/izquierd|derech/i.test(t)&&/izquierdo|derecho/.test(n)&&(n="");let i=Pa(r.tipos.map(l=>{var u;return((u=Nr[l])==null?void 0:u.texto)||l})),a=`${t}${n?`, ${n}`:""}: presenta ${i}`;return r.magnitud&&(a+=`, de magnitud ${r.magnitud}`),(o=r.sentidos)!=null&&o.length&&(a+=`; sentido de la deformaci\xF3n ${Pa(r.sentidos.map(l=>Or[l]))}`),r.altura&&(a+=`; a una altura aproximada de ${r.altura} cm desde el nivel del suelo`),a+=".",(c=r.obs)!=null&&c.trim()&&(a+=` ${r.obs.trim().replace(/\.?$/,".")}`),a}function I0(r){var u,h,d;let e=At[r.tipo],t=e.piezas,n=[],i=[e.tipoActa,r.datos.marca&&`MARCA ${r.datos.marca}`,r.datos.modelo&&`MODELO ${r.datos.modelo}`,r.datos.patente&&`PATENTE ${r.datos.patente}`,r.datos.color&&`COLOR ${r.datos.color}`].filter(Boolean);n.push(`\xC1REA ${r.area} \u2014 ${i.join(" \xB7 ")}`);let a=[];r.datos.vtv&&a.push(`VTV: ${r.datos.vtv.toUpperCase()}`),r.datos.rto&&a.push(`RTO: ${r.datos.rto.toUpperCase()}`),r.datos.vto&&a.push(`FECHA DE VTO: ${r.datos.vto}`),a.length&&n.push(a.join(" \xB7 ")),n.push("");let s=Fr(r.danos,t);if(n.push("UBICACI\xD3N Y SENTIDO DEL IMPACTO PRINCIPAL:"),!s.length)n.push('- Sin da\xF1os registrados como "impacto principal".');else for(let p of s){let m=[];p.sentidos.length&&m.push(Pa(p.sentidos)),p.centricidad&&m.push(p.centricidad.toLowerCase()),p.sectores.length&&m.push(`sector ${Pa(p.sectores)}`),n.push(`- ${Ht[p.zona].acta}: ${m.join(", ")}.`)}if(n.push(""),r.danos.length){n.push("DESCRIPCI\xD3N DE DA\xD1OS (tomando como referencia la posici\xF3n del conductor):");let p=1;for(let[m,g]of Object.entries(An)){let f=r.danos.filter(y=>y.origen===m);if(f.length){n.push(`${g.titulo}:`);for(let y of f)n.push(`${p++}. ${Eu(y,t)}`)}}n.push("")}let o=Lr.filter(p=>{var m;return(m=r.verif)==null?void 0:m[p.id]}).map(p=>`${p.nombre}: ${r.verif[p.id]}`),c=[...Pr,...Ir].filter(p=>{var m;return(m=r.neumaticos)==null?void 0:m[p.id]}).map(p=>`${p.nombre.toLowerCase()}: ${r.neumaticos[p.id]}`);(o.length||c.length)&&(n.push("VERIFICACIONES:"),o.forEach(p=>n.push(`- ${p}.`)),c.length&&n.push(`- Estado de neum\xE1ticos: ${c.join("; ")}.`),n.push("")),(u=r.observaciones)!=null&&u.trim()&&(n.push(`OBSERVACIONES: ${r.observaciones.trim()}`),n.push(""));let l=Eo.filter(p=>{var m;return(m=r.evidencias)==null?void 0:m[p.id]});return(l.length||(h=r.evidenciasObs)!=null&&h.trim())&&(n.push("FACTOR AMBIENTAL \u2014 EVIDENCIAS:"),l.length&&n.push(`${Pa(l.map(p=>p.nombre))}.`),(d=r.evidenciasObs)!=null&&d.trim()&&n.push(`Observaciones: ${r.evidenciasObs.trim()}`),n.push("")),n}function Ia(r,{incluirSugerencias:e=!0}={}){var o,c;let t=[];t.push(`BORRADOR PARA ACTA A.R.A.${r.numeroActa?` N\xB0 ${r.numeroActa}`:""}`),t.push("Hoja: Individualizaci\xF3n de los veh\xEDculos intervinientes (una por \xE1rea) \u2014 Factor Vehicular y Factor Ambiental"),t.push("(Ayuda memoria: verificar y transcribir seg\xFAn criterio pericial)"),t.push("");for(let l of r.vehiculos)t.push(...I0(l));let n=r.vehiculos.map(l=>({area:l.area,danos:l.danos,catalogo:At[l.tipo].piezas})),i=Br(n),a=((o=r.prefs)==null?void 0:o.tipoColision)||"determinar";a!=="no"&&(t.push("CONSIDERACIONES ACCIDENTOL\xD3GICAS:"),t.push("Tipo de colisi\xF3n: a determinar (art. 247 del C.P.P.)."),a==="compatible"&&i.tipos.length&&(t.push("De acuerdo a los da\xF1os relevados, compatible con:"),i.tipos.forEach(l=>t.push(`- ${l}`))),t.push(""));let s=t.join(`
`).trim();if((c=r.prefs)!=null&&c.mayusculas&&(s=s.toLocaleUpperCase("es-AR")),e){let l=[...r.vehiculos.flatMap(u=>To(u.danos,At[u.tipo].piezas).map(h=>`Veh\xEDculo ${u.area}: ${h}`)),...i.tipos,...i.alturas];return{texto:s,sugerencias:l}}return{texto:s,sugerencias:[]}}var N0={principal:"#f39c12",otro:"#f7dc6f",vacio:"#e9edf1"},Ao={frontal:{izquierdo:[12,12,32,38],central:[44,12,32,38],derecho:[76,12,32,38]},posterior:{izquierdo:[12,170,32,38],central:[44,170,32,38],derecho:[76,170,32,38]},lateral_izq:{inicial:[12,52,18,38],medio:[12,91,18,38],terminal:[12,130,18,38]},lateral_der:{inicial:[90,52,18,38],medio:[90,91,18,38],terminal:[90,130,18,38]},superior:{inicial:[34,70,52,26],medio:[34,97,52,26],terminal:[34,124,52,26]}};function O0(r){let e={},t=(n,i,a)=>{let s=`${n}.${i}`;e[s]!=="principal"&&(e[s]=a)};for(let n of r){if(!Ao[n.zona]||n.origen==="preexistente")continue;let i=n.origen==="principal"?"principal":"otro";(n.sector&&Ao[n.zona][n.sector]?[n.sector]:Object.keys(Ao[n.zona])).forEach(s=>t(n.zona,s,i))}return e}function Wp(r){let e=O0(r),t="";for(let[n,i]of Object.entries(Ao))for(let[a,[s,o,c,l]]of Object.entries(i)){let u=e[`${n}.${a}`];t+=`<rect x="${s}" y="${o}" width="${c}" height="${l}" rx="3" fill="${N0[u||"vacio"]}" stroke="#9aa7b3" stroke-width="1"><title>${Ht[n].nombre} \xB7 ${a}</title></rect>`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -14 120 252" class="diagrama" role="img" aria-label="Zonas da\xF1adas vistas desde arriba">
    <rect x="8" y="8" width="104" height="204" rx="22" fill="#fff" stroke="#4b5a68" stroke-width="2"/>
    ${t}
    <text x="60" y="-3" font-size="9" text-anchor="middle" fill="#4b5a68" font-weight="700">\u25B2 FRENTE</text>
    <text x="60" y="226" font-size="9" text-anchor="middle" fill="#4b5a68" font-weight="700">COLA</text>
    <text x="60" y="113" font-size="7" text-anchor="middle" fill="#4b5a68">TECHO</text>
    <text x="21" y="236" font-size="8" text-anchor="middle" fill="#4b5a68">IZQ</text>
    <text x="99" y="236" font-size="8" text-anchor="middle" fill="#4b5a68">DER</text>
  </svg>`}function Tu(r,e){return Fr(r,e).map(t=>{var i;let n=[...t.sentidos,(i=t.centricidad)==null?void 0:i.toLowerCase(),t.sectores.length?`sector ${t.sectores.join(" y ")}`:null].filter(Boolean);return`${Ht[t.zona].nombre}: ${n.join(", ")}`})}function Au(r){let e=[],t=i=>e.push({nivel:"falta",texto:i}),n=i=>e.push({nivel:"revisar",texto:i});r.numeroActa||t("Sin N\xB0 de Acta A.R.A. (\u{1F4C1} Hechos).");for(let i of r.vehiculos){let a=At[i.tipo],s=`\xC1rea ${i.area}`,o=i.danos.filter(h=>h.origen==="principal");if(!i.danos.length){t(`${s}: no tiene da\xF1os registrados.`);continue}o.length||t(`${s}: ning\xFAn da\xF1o marcado como "Impacto principal" (la grilla de ubicaci\xF3n y sentido queda vac\xEDa).`),!i.datos.patente&&a.categoria!=="bici"&&t(`${s}: sin patente.`),o.some(h=>h.altura===""||h.altura==null)&&n(`${s}: hay da\xF1os del impacto principal sin altura desde el piso (sirve para el cotejo).`),i.danos.some(h=>!h.magnitud&&h.origen!=="preexistente")&&n(`${s}: hay da\xF1os sin magnitud (leve / moderada / grave).`),o.some(h=>{var d;return!((d=h.sentidos)!=null&&d.length)})&&n(`${s}: hay da\xF1os del impacto principal sin sentido de la deformaci\xF3n.`),a.categoria!=="bici"&&(!i.datos.vtv||!i.datos.rto)&&n(`${s}: VTV / RTO sin dato.`);let l=Lr.filter(h=>h.cats.includes(a.categoria)).filter(h=>{var d;return!((d=i.verif)!=null&&d[h.id])});l.length&&n(`${s}: sin verificar: ${l.map(h=>h.nombre.toLowerCase()).join(", ")}.`),(a.dosRuedas?Ir:Pr).some(h=>{var d;return!((d=i.neumaticos)!=null&&d[h.id])})&&n(`${s}: estado de neum\xE1ticos incompleto.`),a.categoria==="pesado"&&n(`${s}: veh\xEDculo pesado \u2014 verificar TAC\xD3GRAFO e incautar disco diagrama o ticket (llave de apertura de tac\xF3grafo).`),i.danos.some(h=>h.tipos.includes("rotura_optica"))&&n(`${s}: \xF3pticas rotas \u2014 evaluar incautaci\xF3n de l\xE1mparas (embalar en caja con polietileno con burbujas).`),i.danos.some(h=>h.tipos.includes("transferencia_pintura"))&&n(`${s}: transferencia de pintura \u2014 consignar el color y evaluar levantar muestra.`),i.danos.some(h=>h.tipos.includes("cristal_laminado")&&h.origen==="principal")&&n(`${s}: parabrisas con impacto principal \u2014 \xBFatropello? Buscar filamentos pilosos y fibras textiles.`)}if(r.vehiculos.some(i=>Object.keys(i.evidencias||{}).length)||n("Factor Ambiental: no se marc\xF3 ninguna evidencia. Revisar huellas de frenado, arrastres, restos de vidrios y de autopartes."),r.vehiculos.length>1){let{tipos:i}=Br(r.vehiculos.map(a=>({area:a.area,danos:a.danos,catalogo:At[a.tipo].piezas})));i.length||n("No se pudo sugerir el tipo de colisi\xF3n: falta el impacto principal de alg\xFAn veh\xEDculo.")}return e}function jp(r){return r.length?r.map(e=>`${e.nivel==="falta"?"[FALTA]":"[REVISAR]"} ${e.texto}`).join(`
`):"Sin pendientes."}var qp="apv.hecho.v1";function Xp(r){r.prefs={mayusculas:!0,refAuto:!0,...r.prefs},r.prefs.tipoColision||(r.prefs.tipoColision=r.prefs.incluirTipo?"compatible":"determinar"),delete r.prefs.incluirTipo,r.id??(r.id=wu()),r.numeroActa??(r.numeroActa=""),r.evidencias&&r.vehiculos[0]&&!r.vehiculos[0].evidencias&&(r.vehiculos[0].evidencias=r.evidencias,r.vehiculos[0].evidenciasObs=r.evidenciasObs||""),delete r.evidencias,delete r.evidenciasObs;for(let e of r.vehiculos)e.evidencias??(e.evidencias={}),e.evidenciasObs??(e.evidenciasObs=""),At[e.tipo]||(e.tipo="sedan"),e.datos??(e.datos={}),e.verif??(e.verif={}),e.neumaticos??(e.neumaticos={}),e.danos=Array.isArray(e.danos)?e.danos.filter(t=>t&&Array.isArray(t.tipos)&&D0.has(t.origen)):[],e.danos.forEach(t=>{t.sentidos??(t.sentidos=[])});return r.activo>=0&&r.activo<r.vehiculos.length||(r.activo=0),r}var D0=new Set(["principal","secundario","inducido","remocion","acarreo","preexistente"]),$p="apv.historial.v1",wu=()=>{var r;return((r=crypto.randomUUID)==null?void 0:r.call(crypto))||`${Date.now()}-${Math.random().toString(36).slice(2)}`};function Ru(){return{version:1,id:wu(),numeroActa:"",creado:new Date().toISOString(),vehiculos:[Cu("A")],activo:0,prefs:{mayusculas:!0,refAuto:!0,tipoColision:"determinar"}}}function Cu(r,e="sedan"){return{id:wu(),area:r,tipo:e,datos:{},verif:{},neumaticos:{},danos:[],observaciones:"",evidencias:{},evidenciasObs:""}}function Yp(){try{let r=localStorage.getItem(qp);if(r){let e=JSON.parse(r);if((e==null?void 0:e.version)===1&&Array.isArray(e.vehiculos)&&e.vehiculos.length)return Xp(e)}}catch{}return Ru()}function Zp(r){try{return localStorage.setItem(qp,JSON.stringify(r)),!0}catch{return!1}}function Na(){try{return JSON.parse(localStorage.getItem($p)||"[]")}catch{return[]}}function Kp(r){try{return localStorage.setItem($p,JSON.stringify(r)),!0}catch{return!1}}function Lu(r){let e=Na().filter(t=>t.id!==r.id);return e.unshift({id:r.id,numeroActa:r.numeroActa,guardado:new Date().toISOString(),vehiculos:r.vehiculos.map(t=>`${t.area}${t.datos.patente?" "+t.datos.patente:""}`).join(", "),danos:r.vehiculos.reduce((t,n)=>t+n.danos.length,0),hecho:JSON.parse(JSON.stringify(r))}),Kp(e.slice(0,100))}function Jp(r){return Kp(Na().filter(e=>e.id!==r))}function Pu(r){return(r==null?void 0:r.version)!==1||!Array.isArray(r.vehiculos)||!r.vehiculos.length?null:(r.activo=0,Xp(r))}var U0="sgvial-fotos";var wo=null;function z0(){return wo||(wo=new Promise((r,e)=>{let t=indexedDB.open(U0,1);t.onupgradeneeded=()=>{let n=t.result;n.objectStoreNames.contains("fotos")||n.createObjectStore("fotos",{keyPath:"id"}).createIndex("hecho","hechoId"),n.objectStoreNames.contains("referencias")||n.createObjectStore("referencias",{keyPath:"tipo"})},t.onsuccess=()=>r(t.result),t.onerror=()=>e(t.error)}),wo)}async function Gi(r,e,t){let n=await z0();return new Promise((i,a)=>{let s=n.transaction(r,e),o=s.objectStore(r),c;Promise.resolve(t(o)).then(l=>{c=l}),s.oncomplete=()=>i(c),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error)})}var Iu=r=>new Promise((e,t)=>{r.onsuccess=()=>e(r.result),r.onerror=()=>t(r.error)});async function Qp(r,e=1600,t=.75){var c;let n;try{n=await createImageBitmap(r,{imageOrientation:"from-image"})}catch{n=await new Promise((l,u)=>{let h=new Image;h.onload=()=>l(h),h.onerror=u,h.src=URL.createObjectURL(r)})}let i=n.width,a=n.height,s=Math.min(1,e/Math.max(i,a)),o=document.createElement("canvas");return o.width=Math.round(i*s),o.height=Math.round(a*s),o.getContext("2d").drawImage(n,0,0,o.width,o.height),(c=n.close)==null||c.call(n),new Promise(l=>o.toBlob(u=>l(u||r),"image/jpeg",t))}var F0=()=>{var r;return((r=crypto.randomUUID)==null?void 0:r.call(crypto))||`${Date.now()}-${Math.random().toString(36).slice(2)}`};async function ef(r,{hechoId:e,area:t,pieza:n}){let i=await Qp(r),a=F0();return await Gi("fotos","readwrite",s=>s.put({id:a,hechoId:e,area:t,pieza:n,blob:i,fecha:new Date().toISOString()})),a}async function Nu(r){return Gi("fotos","readonly",e=>Iu(e.get(r)))}async function Vi(r){r!=null&&r.length&&await Gi("fotos","readwrite",e=>{r.forEach(t=>e.delete(t))})}async function tf(r){let e=await Gi("fotos","readonly",t=>Iu(t.index("hecho").getAllKeys(r)));await Vi(e)}async function nf(r,e){let t=await Qp(e,1200,.75);await Gi("referencias","readwrite",n=>n.put({tipo:r,blob:t,fecha:new Date().toISOString()}))}async function rf(r){return Gi("referencias","readonly",e=>Iu(e.get(r)))}async function af(r){await Gi("referencias","readwrite",e=>e.delete(r))}function Ou(){var r,e;(e=(r=navigator.storage)==null?void 0:r.persist)==null||e.call(r).catch(()=>{})}var qn="1.2.0",Oa="https://prismaseguridarg-beep.github.io/asistente-pericial-vial/",kr=[{icono:"\u{1F6E1}\uFE0F",titulo:"Bienvenido a SGVial",texto:"Sistema Gu\xEDa Vial: una ayuda memoria para describir los da\xF1os de los veh\xEDculos en un hecho de tr\xE1nsito, con la terminolog\xEDa y la sectorizaci\xF3n del Acta A.R.A. (Instructivo de Actuaci\xF3n \u2014 Accidentolog\xEDa Vial).",nota:"Es una herramienta de apoyo: no reemplaza el criterio del perito."},{icono:"\u{1F697}",titulo:"1 \xB7 \xC1reas y veh\xEDculo",texto:'Cada veh\xEDculo es un \xC1REA (A, B, C\u2026), como en el acta. El hecho empieza con el \xC1rea A; con "\uFF0B Veh\xEDculo" sum\xE1s otra. En "1 \xB7 Veh\xEDculo" eleg\xEDs el tipo (auto, camioneta, moto, cami\xF3n, colectivo, bici\u2026) y carg\xE1s marca, patente, VTV y los recordatorios del Factor Vehicular.'},{icono:"\u{1F446}",titulo:"2 \xB7 Da\xF1os",texto:"Toc\xE1 la pieza da\xF1ada en el modelo 3D: la app calcula sola la zona y el sector del A.R.A. (conc\xE9ntrico / exc\xE9ntrico, inicial / medio / terminal). Pod\xE9s tocar varias piezas: cada una abre su solapa para elegir el tipo de da\xF1o, la magnitud y sacar la foto \u{1F4F7}. Las gu\xEDas \u24D8 muestran ilustraciones de cada da\xF1o y del sentido de la deformaci\xF3n."},{icono:"\u{1F50D}",titulo:"3 \xB7 Evidencias",texto:"Opcional: el Factor Ambiental del \xE1rea con las 24 evidencias del acta (huella de frenado, arrastre met\xE1lico, restos de vidrios\u2026), cada una con su ilustraci\xF3n y la definici\xF3n del Instructivo."},{icono:"\u{1F4CB}",titulo:"Cierre del hecho",texto:"Revisa lo que falta, compara los veh\xEDculos (zonas, alturas y tipo de colisi\xF3n compatible), arma el texto para transcribir al acta y lo exporta: copiar, compartir por WhatsApp, archivo .txt, PDF y fotos."},{icono:"\u{1F512}",titulo:"Privado y sin se\xF1al",texto:"Funciona sin internet una vez instalada. Todo lo que carg\xE1s (datos, da\xF1os y fotos) queda SOLO en este tel\xE9fono: no se env\xEDa a ning\xFAn servidor. Se guarda solo, en cada cambio.",nota:'Para instalarla: men\xFA del navegador \u2192 "Instalar app" o "Agregar a pantalla de inicio".'}],sf=[["\xBFQu\xE9 hoja del Acta A.R.A. estoy completando?",'La hoja "Individualizaci\xF3n de los veh\xEDculos intervinientes, ocupantes e indicios relacionados" (una por \xE1rea): el Factor Vehicular \u2014con la grilla "Ubicaci\xF3n y sentido del impacto" y las observaciones de da\xF1os\u2014 y el Factor Ambiental. Al final, "Consideraciones accidentol\xF3gicas" con el tipo de colisi\xF3n.'],["\xBFC\xF3mo s\xE9 qu\xE9 sector marcar?","No hace falta: lo calcula la app seg\xFAn el punto que toc\xE1s. En el frente y la cola divide el ancho en tercios (exc\xE9ntrico izquierdo \xB7 conc\xE9ntrico \xB7 exc\xE9ntrico derecho); en los laterales y el techo, el largo en tercios (sector inicial \xB7 medio \xB7 terminal). Si no coincide con lo que ves, lo correg\xEDs en la solapa de la pieza."],["\xBFC\xF3mo determino el sentido de la deformaci\xF3n?",'Mir\xE1 hacia d\xF3nde qued\xF3 empujado el material, tomando como referencia la posici\xF3n del conductor. La app lo sugiere seg\xFAn la zona y ten\xE9s la gu\xEDa ilustrada "\xBFC\xF3mo lo determino?". Si la deformaci\xF3n es diagonal, marc\xE1 dos sentidos.'],["\xBFQu\xE9 origen le pongo al da\xF1o?",'Casi siempre "Impacto principal" (el primer contacto). "Otros or\xEDgenes" sirve para separar lo que no corresponde: secundario, inducido, por remoci\xF3n (rescate), por acarreo (gr\xFAa) o preexistente (\xF3xido, suciedad). La gu\xEDa "\xBFC\xF3mo lo determino?" explica qu\xE9 indicios mirar.'],["\xBFC\xF3mo elijo la magnitud?",'Con la gu\xEDa "\xBFC\xF3mo la elijo?": leve (hasta ~3 cm, la pieza conserva su forma), moderada (~3 a 10 cm, afecta piezas vecinas) y grave (m\xE1s de 10 cm o compromete la estructura). Es un criterio orientativo: el Instructivo no fija umbrales.'],['\xBFQu\xE9 pongo en "Tipo de colisi\xF3n"?','Por defecto: "a determinar (art. 247 del C.P.P.)". Los da\xF1os solos permiten decir con qu\xE9 tipo de colisi\xF3n son COMPATIBLES (embestida, alcance, topetazo, raspado), no determinarlo. En el Cierre pod\xE9s agregar esa compatibilidad o no incluir nada.'],["\xBFPara qu\xE9 sirve la altura desde el piso?","Es opcional. Cargada en los da\xF1os del impacto principal de dos veh\xEDculos, el cotejo te dice si las alturas son compatibles (por ejemplo, el frente de A a 50 cm con la puerta de B a 45 cm)."],["\xBFD\xF3nde quedan mis datos y fotos? \xBFSe pueden perder?","Quedan solo en este tel\xE9fono, dentro de la app. No se pierden al cerrarla ni con las actualizaciones. S\xED se pierden si se borran los datos del navegador o se desinstala la app: para pasar un hecho a otro tel\xE9fono us\xE1 \u{1F4C1} Hechos \u2192 Respaldo."],["\xBFFunciona sin se\xF1al?","S\xED. Una vez que la abriste con internet (o la instalaste), funciona sin conexi\xF3n. Las actualizaciones llegan solas la pr\xF3xima vez que la abr\xEDs con se\xF1al."],["\xBFC\xF3mo paso el texto al acta?",'En "\u{1F4CB} Cierre": Copiar, Compartir (WhatsApp, mail), Archivo .txt o PDF. El texto puede salir en MAY\xDASCULAS como se transcribe al acta. Las sugerencias y los pendientes van aparte y no se transcriben.'],["\xBFLas fotos van en el texto del acta?","No. Se guardan con cada da\xF1o para certificarlo y se exportan aparte desde el Cierre (\u{1F4F7} Exportar fotos), con nombres por \xE1rea y pieza."],["\xBFPuedo usar mis propias fotos de referencia?",'S\xED. En el \u24D8 de cada tipo de da\xF1o toc\xE1 "\u{1F4F7} Usar mi foto como referencia": reemplaza la ilustraci\xF3n en tu tel\xE9fono. Pod\xE9s volver a la ilustraci\xF3n cuando quieras.'],["\xBFPor qu\xE9 me pide registrarme?","Para que el administrador sepa qui\xE9nes usan SGVial. Se env\xEDan solo tus datos (jerarqu\xEDa, nombre, legajo, dependencia y contacto) y un aviso por d\xEDa de uso. Nunca se env\xEDan datos de los hechos, da\xF1os ni fotos: esos quedan solo en tu tel\xE9fono."],["\xBFFunciona en iPhone?",'S\xED, desde Safari (iOS 15 o posterior): abr\xED el link y toc\xE1 Compartir \u2192 "Agregar a inicio". Si al abrirla aparece un recuadro rojo de error, mand\xE1 una captura de ese mensaje para revisarlo.'],["\xBFC\xF3mo comparto la app con otro perito?",'Desde \u2753 Ayuda \u2192 "Compartir la app": muestra el QR y el link. El otro perito lo abre y la instala.']],of=[{version:"1.2.0",fecha:"03/12/2026",cambios:["iPhone / Safari: la app ahora se carga como un solo archivo, m\xE1s r\xE1pido y sin quedar a medio abrir con se\xF1al d\xE9bil.","Si algo no llega a cargar, la app se repara sola y vuelve a abrir (sin borrar tus datos)."]},{version:"1.1.0",fecha:"30/11/2026",cambios:["Registro de usuario la primera vez (jerarqu\xEDa, nombre, legajo, dependencia y contacto). Se edita en \u2753 Ayuda \u2192 Mis datos.","Si el navegador no permite 3D o bloquea datos de sitios, la app ya no se traba: avisa y sigue funcionando."]},{version:"1.0.2",fecha:"30/11/2026",cambios:['Safari: la app ya no se queda "cargando" por copias viejas guardadas en el navegador.','Si tarda en abrir, aparece el bot\xF3n "\u{1F527} Reparar y recargar" (tambi\xE9n en \u2753 Ayuda). No borra tus datos.']},{version:"1.0.1",fecha:"30/11/2026",cambios:["Compatibilidad con iPhone y Safari de versiones anteriores (antes la app pod\xEDa quedar trabada al abrir).","Si algo falla al arrancar, la app muestra el error en pantalla para poder reportarlo."]},{version:"1.0.0",fecha:"30/11/2026",cambios:["Nuevo nombre e \xEDcono: SGVial \xB7 Sistema Gu\xEDa Vial.","\u{1F4F7} Fotos de cada da\xF1o y fotos de referencia propias para cada tipo de da\xF1o.","Bienvenida, ayuda con preguntas frecuentes y esta pantalla de novedades.","Compartir la app con QR.","N\xB0 de acta sugerido con el formato del Instructivo (44 + dependencia + n\xFAmero + a\xF1o)."]},{version:"0.7",fecha:"29/11/2026",cambios:["Flujo por \xE1reas: 1 \xB7 Veh\xEDculo \u2192 2 \xB7 Da\xF1os \u2192 3 \xB7 Evidencias, y solapa de Cierre.","Una solapa por pieza con su propio tipo de da\xF1o y magnitud.","Gu\xEDas ilustradas del sentido de la deformaci\xF3n y del origen del da\xF1o.",'Tipo de colisi\xF3n "a determinar (art. 247 C.P.P.)".',"12 tipos de veh\xEDculo: autos, pick-up, furgoneta, utilitario, cami\xF3n, colectivo, motos y bicicleta."]}];var lf="https://script.google.com/macros/s/AKfycby8oxzNK3RZpBN1eZ6YP3r6RAO4GPFKmIM_7XyMU0EFtqZLBFd_y0AAJxRw_UyjUrjn/exec",cf="el administrador de SGVial";var Du="sgvial.usuario",uf="sgvial.ultimoIngreso",Uu=r=>{try{return localStorage.getItem(r)}catch{return null}},zu=(r,e)=>{try{return localStorage.setItem(r,e),!0}catch{return!1}},hf=()=>new Date().toISOString().slice(0,10),B0=()=>Uu("sgvial.urlRegistroPrueba")||lf;function Hr(){try{return JSON.parse(Uu(Du)||"null")}catch{return null}}function df(r){var n;let e=Hr(),t={id:(e==null?void 0:e.id)||((n=crypto.randomUUID)==null?void 0:n.call(crypto))||`${Date.now()}-${Math.random().toString(36).slice(2)}`,registrado:(e==null?void 0:e.registrado)||new Date().toISOString(),...r,enviado:!1};return zu(Du,JSON.stringify(t)),t}function pf(){var i;let r=navigator.userAgent,e=/iPhone|iPad/.test(r)?"iPhone/iPad":/Android/.test(r)?"Android":/Windows/.test(r)?"Windows":/Mac/.test(r)?"Mac":"Otro",t=/CriOS|Chrome/.test(r)?"Chrome":/FxiOS|Firefox/.test(r)?"Firefox":/Safari/.test(r)?"Safari":"Otro",n=(i=window.matchMedia)!=null&&i.call(window,"(display-mode: standalone)").matches||navigator.standalone?"instalada":"navegador";return`${e} \xB7 ${t} \xB7 ${n}`}async function ff(r){let e=B0();if(!e||!navigator.onLine)return!1;try{let t=await fetch(e,{method:"POST",body:JSON.stringify(r),headers:{"Content-Type":"text/plain;charset=utf-8"}});return t.type==="opaque"?!0:!!(await t.json().catch(()=>({ok:t.ok}))).ok}catch{return!1}}async function Ro(){let r=Hr();if(!r||r.enviado)return!!r;let e=await ff({tipo:"registro",...r,version:qn,plataforma:pf()});return e&&zu(Du,JSON.stringify({...r,enviado:!0})),e}async function Co(){let r=Hr();if(!r||Uu(uf)===hf())return!1;let e=await ff({tipo:"ingreso",id:r.id,legajo:r.legajo,nombre:r.nombre,version:qn,plataforma:pf()});return e&&zu(uf,hf()),e}var $=r=>document.querySelector(r),q=(r,e={},...t)=>{let n=Object.assign(document.createElement(r),e);return n.append(...t),n},Wu=(r,e)=>{let t=q("div",{className:r});return t.innerHTML=e,t},Po=r=>r[0].toUpperCase()+r.slice(1),_f=["principal","preexistente"];lh();var Ee=Yp(),ye=null,wn=!1,Da=!1,lt=()=>Ee.vehiculos[Ee.activo],ku=(r=lt())=>At[r.tipo],Rn=(r=lt())=>At[r.tipo].piezas,Mt=()=>{Zp(Ee)||it("\u26A0 No se pudo guardar en el tel\xE9fono")},ln;try{ln=new bo($("#visor"),{onPieza:yf})}catch(r){console.error(r),ln={cargar:async()=>!1,seleccionar(){},marcarDanadas(){},vista(){},limites:null,seleccion:new Set,danadas:new Map},setTimeout(()=>{let e=document.getElementById("cargando");e&&(e.textContent="\u26A0 Este navegador no permite mostrar el modelo 3D (WebGL desactivado). Prob\xE1 con otro navegador.")})}document.querySelectorAll("[data-vista]").forEach(r=>r.addEventListener("click",()=>ln.vista(r.dataset.vista)));function ju(){let r=new Map;for(let e of lt().danos)e.origen!=="preexistente"&&(e.origen==="principal"?r.set(e.pieza,"principal"):r.has(e.pieza)||r.set(e.pieza,"otro"));ln.marcarDanadas(r)}var mf=0;async function Fa(){let r=++mf,e=$("#cargando");e.textContent="Cargando modelo\u2026",e.classList.remove("oculto");try{if(!await ln.cargar(ku().modelo,ku().piezas)||r!==mf)return;e.classList.add("oculto")}catch(t){console.error(t),e.textContent="No se pudo cargar el modelo 3D."}ju(),ye&&ln.seleccionar(ye.piezas)}function pi(){let r=$("#tabsVehiculos");r.replaceChildren(),Ee.vehiculos.forEach((n,i)=>{let a=q("button",{className:!wn&&i===Ee.activo?"activa":""},`${At[n.tipo].icono} \xC1rea ${n.area}${n.datos.patente?" \xB7 "+n.datos.patente:""}`);n.danos.length&&a.append(q("span",{className:"cuenta"},String(n.danos.length))),a.addEventListener("click",()=>Ua(i)),r.append(a)});let e=q("button",{className:"mas"},"\uFF0B Veh\xEDculo");e.addEventListener("click",k0),r.append(e);let t=q("button",{className:"btn-cierre"+(wn?" activa":""),title:"Cierre del hecho: cotejo, acta y exportaci\xF3n"},"\u{1F4CB} Cierre");t.addEventListener("click",qu),r.append(t),$("#areaActual").textContent=`\xC1rea ${lt().area}`,$("#subtituloHecho").textContent=Ee.numeroActa?`Acta N\xB0 ${Ee.numeroActa}`:"Sistema Gu\xEDa Vial \xB7 Acta A.R.A."}function Ua(r,e){let t=r!==Ee.activo,n=wn;wn=!1,document.body.classList.remove("modo-cierre"),Ee.activo=r,Mt(),t&&Xn(),Ba(),$n(e||(t||n?No():"danos")),t&&Fa()}var No=()=>lt().danos.length||Object.values(lt().datos).some(Boolean)?"danos":"vehiculo";function qu(){Xn(),wn=!0,document.body.classList.add("modo-cierre"),pi(),$n("cierre")}function k0(){let r=new Set(Ee.vehiculos.map(t=>t.area)),e="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").find(t=>!r.has(t));Ee.vehiculos.push(Cu(e)),Ua(Ee.vehiculos.length-1,"vehiculo"),it(`\xC1rea ${e} agregada: carg\xE1 el veh\xEDculo y sus da\xF1os`)}function Fu(r,e,t){let n=Rn()[r].zona;return n==="auto"&&(n=Op(t)),{id:r,zona:n,sector:Gp(n,e,ln.limites),punto:e?{x:e.x,y:e.y,z:e.z}:null,tipos:new Set,magnitud:null,fotos:[],abierta:!0}}function Hu(r){let e=[];for(let t of r)for(let n of Mu(t.zona))e.includes(n)||e.includes(gu[n])||e.push(n);return e.slice(0,2)}function yf({id:r,punto:e,normal:t}){if(!(wn||!Rn()[r])){if(ye&&!ye.editId){let n=ye.piezas.find(i=>i.id===r);n?ye.piezas.forEach(i=>{i.abierta=i===n}):(ye.piezas.forEach(i=>{i.abierta=!1}),ye.piezas.push(Fu(r,e,t)),ye.sentidosAuto&&(ye.sentidos=Hu(ye.piezas)))}else if(ye!=null&&ye.editId){let n=ye.piezas[0],i=Fu(r,e,t);i.tipos=new Set([...n.tipos].filter(a=>mu[Rn()[r].tipo].includes(a))),i.magnitud=n.magnitud,i.fotos=n.fotos,ye.piezas=[i]}else{let n=Fu(r,e,t);ye={editId:null,piezas:[n],origen:"principal",sentidos:Mu(n.zona),sentidosAuto:!0,altura:"",obs:"",fotosOriginales:new Set,fotosTomadas:new Set}}ln.seleccionar(ye.piezas),$n("danos"),Dt()}}function xf(r){ye={editId:r.id,piezas:[{id:r.pieza,zona:r.zona,sector:r.sector,punto:r.punto?{x:r.punto[0],y:r.punto[1],z:r.punto[2]}:null,tipos:new Set(r.tipos),magnitud:r.magnitud,fotos:[...r.fotos||[]],abierta:!0}],fotosOriginales:new Set(r.fotos||[]),fotosTomadas:new Set,origen:r.origen,sentidos:[...r.sentidos],sentidosAuto:!1,altura:r.altura||"",obs:r.obs||""},_f.includes(r.origen)||(Da=!0),ln.seleccionar(ye.piezas),$n("danos"),Dt(),$("#formDano").scrollIntoView({block:"start"})}function Xn(r=!0){var e;r&&((e=ye==null?void 0:ye.fotosTomadas)!=null&&e.size)&&Vi([...ye.fotosTomadas].filter(t=>!ye.fotosOriginales.has(t))).catch(()=>{}),ye=null,ln.seleccionar([]),$("#formDano").classList.add("oculto"),$("#sinPieza").classList.remove("oculto"),document.body.classList.remove("editando")}function za(r,e,t,n){let i=q("span",{className:"chip"+(e?" activo":"")}),a=q("button",{type:"button"},r);if(a.addEventListener("click",t),i.append(a),n){let s=q("button",{type:"button",className:"info",title:"Ver referencia"},"\u24D8");s.addEventListener("click",n),i.append(s)}return i}function H0(r,e){let t=e[r.id],n=q("details",{className:"solapa"+(r.tipos.size?" completa":""),open:r.abierta});n.addEventListener("toggle",()=>{r.abierta=n.open});let i=r.tipos.size?[...r.tipos].map(l=>Nr[l].nombre.split(" (")[0]).join(", ")+(r.magnitud?` \xB7 ${r.magnitud}`:""):"Falta elegir el tipo de da\xF1o",a=q("button",{type:"button",title:"Quitar pieza",className:"quitar"},"\u2715");a.addEventListener("click",l=>{if(l.preventDefault(),ye.piezas=ye.piezas.filter(u=>u!==r),!ye.piezas.length)return Xn();ye.sentidosAuto&&(ye.sentidos=Hu(ye.piezas)),ln.seleccionar(ye.piezas),Dt()}),n.append(q("summary",{},q("span",{className:"solapa-nombre"},q("strong",{},t.nombre),q("small",{},`${Ht[r.zona].nombre} \xB7 ${Su(r.zona,r.sector)}`),q("em",{},i)),ye.editId?"":a));let s=q("div",{className:"solapa-cuerpo"});if(t.zona==="auto"){let l=q("select",{},...Object.entries(Ht).map(([u,h])=>q("option",{value:u,selected:u===r.zona},h.nombre)));l.addEventListener("change",()=>{r.zona=l.value,r.sector=Object.keys(La[Ht[r.zona].tipoSector])[1],ye.sentidosAuto&&(ye.sentidos=Hu(ye.piezas)),Dt()}),s.append(q("label",{className:"campo"},"Zona A.R.A.",l))}let o=q("select",{},...Object.entries(La[Ht[r.zona].tipoSector]).map(([l,u])=>q("option",{value:l,selected:l===r.sector},u)));o.addEventListener("change",()=>{r.sector=o.value,Dt()}),s.append(q("label",{className:"campo"},"Sector A.R.A.",o)),s.append(q("div",{className:"campo"},q("div",{className:"leyenda-campo"},"Tipo de da\xF1o ",q("small",{},"(pod\xE9s marcar varios \xB7 \u24D8 = ilustraci\xF3n)")),q("div",{className:"chips"},...mu[t.tipo].map(l=>za(Nr[l].nombre,r.tipos.has(l),()=>G0(r,l),()=>wf(l,!1))))));let c=q("button",{type:"button",className:"enlace"},"\xBFC\xF3mo la elijo?");return c.addEventListener("click",X0),s.append(q("div",{className:"campo"},q("div",{className:"leyenda-campo"},"Magnitud ",c),q("div",{className:"chips unico"},...Object.keys(Fp).map(l=>za(Po(l),r.magnitud===l,()=>{r.magnitud=r.magnitud===l?null:l,Dt()}))))),s.append(K0(r)),n.append(s),n}function Dt(){if(!ye)return Xn();let r=Rn();$("#sinPieza").classList.add("oculto"),$("#formDano").classList.remove("oculto"),document.body.classList.add("editando");let e=ye.piezas.length;$("#piezaTitulo").textContent=ye.editId?"Editando da\xF1o":e===1?"1 pieza seleccionada":`${e} piezas seleccionadas`,$("#piezaAyuda").textContent=ye.editId?"Toc\xE1 otra pieza en el visor para cambiarla.":"Toc\xE1 otra pieza en el visor para sumarla. Cada pieza tiene su solapa con su tipo de da\xF1o.",$("#btnAgregar").textContent=ye.editId?"\u{1F4BE} Guardar cambios":e>1?`\u2795 Agregar los ${e} da\xF1os`:"\u2795 Agregar da\xF1o",$("#piezasSel").replaceChildren(...ye.piezas.map(a=>H0(a,r)));let n=(Da?Object.keys(An):_f).map(a=>za(An[a].nombre,ye.origen===a,()=>{ye.origen=a,Dt()},()=>{var s;return Cn({titulo:An[a].nombre,definicion:((s=Mo.claves.find(([o])=>o===a))==null?void 0:s[1])||An[a].definicion})})),i=q("button",{type:"button",className:"enlace"},Da?"Menos opciones":"Otros or\xEDgenes (secundario, inducido\u2026)");i.addEventListener("click",()=>{Da=!Da,Dt()}),$("#chipsOrigen").replaceChildren(...n,i),$("#chipsSentido").replaceChildren(...Object.entries(Or).map(([a,s])=>za(Po(s),ye.sentidos.includes(a),()=>V0(a),()=>{var o,c,l;return Cn({titulo:Po(s),svg:(c=(o=xu)[a])==null?void 0:c.call(o),definicion:(l=So.casos.find(([u])=>u===a))==null?void 0:l[1]})}))),$("#inAltura").value=ye.altura||"",$("#inObs").value=ye.obs||""}async function G0(r,e){if(r.tipos.has(e))return r.tipos.delete(e),Dt();r.tipos.add(e),Dt(),Ee.prefs.refAuto&&!await wf(e,!0)&&ye&&(r.tipos.delete(e),Dt())}function V0(r){let e=ye.sentidos;e.includes(r)?e=e.filter(t=>t!==r):e=[...e.filter(t=>t!==gu[r]),r].slice(-2),ye.sentidos=e,ye.sentidosAuto=!1,Dt()}$("#inAltura").addEventListener("input",r=>{ye.altura=r.target.value});$("#inObs").addEventListener("input",r=>{ye.obs=r.target.value});$("#btnCancelarPieza").addEventListener("click",Xn);$("#btnGuiaOrigen").addEventListener("click",Y0);$("#btnGuiaSentido").addEventListener("click",$0);$("#formDano").addEventListener("submit",r=>{var a;r.preventDefault();let e=ye.piezas.filter(s=>!s.tipos.size);if(e.length)return e.forEach(s=>{s.abierta=!0}),Dt(),it(`Falta el tipo de da\xF1o de: ${e.map(s=>Rn()[s.id].nombre).join(", ")}`);if(!ye.origen)return it("Indic\xE1 el origen del da\xF1o");let t=lt().danos,n=0;for(let s of ye.piezas){let o={id:ye.editId||((a=crypto.randomUUID)==null?void 0:a.call(crypto))||`${Date.now()}-${n}`,pieza:s.id,zona:s.zona,sector:s.sector,tipos:[...s.tipos],origen:ye.origen,magnitud:s.magnitud,sentidos:[...ye.sentidos],altura:ye.altura,obs:ye.obs.trim(),punto:s.punto?[s.punto.x,s.punto.y,s.punto.z].map(l=>+l.toFixed(3)):null,fotos:[...s.fotos]},c=t.findIndex(l=>l.id===o.id);c>=0?t[c]=o:t.push(o),n++}Mt();let i=new Set(ye.piezas.flatMap(s=>s.fotos));Vi([...ye.fotosOriginales,...ye.fotosTomadas].filter(s=>!i.has(s))).catch(()=>{}),it(ye.editId?"Cambios guardados":n>1?`${n} da\xF1os agregados`:"Da\xF1o agregado"),Xn(!1),Xu(),pi(),ju()});function bf(r,e,t){var c;let n=Rn(e),i=q("li",{className:r.origen==="principal"?"principal":r.origen==="preexistente"?"preexistente":""}),a=q("div",{className:"txt"},q("span",{className:"etq"},`${An[r.origen].nombre} \xB7 ${Su(r.zona,r.sector)}`),q("br"),Eu(r,n));if((c=r.fotos)!=null&&c.length){let l=q("button",{type:"button",className:"enlace"},`\u{1F4F7} ${r.fotos.length} foto${r.fotos.length>1?"s":""}`);l.addEventListener("click",()=>J0(r,n)),a.append(q("br"),l)}let s=q("button",{type:"button",title:"Editar"},"\u270F\uFE0F");s.addEventListener("click",()=>t(r));let o=q("button",{type:"button",title:"Eliminar"},"\u{1F5D1}");return o.addEventListener("click",()=>{var l;confirm((l=r.fotos)!=null&&l.length?"\xBFEliminar este da\xF1o y sus fotos?":"\xBFEliminar este da\xF1o?")&&(Vi(r.fotos).catch(()=>{}),e.danos=e.danos.filter(u=>u.id!==r.id),Mt(),pi(),wn?Gr():(Xu(),ju()))}),i.append(a,s,o),i}var gf=Object.keys(An),Mf=r=>[...r].sort((e,t)=>gf.indexOf(e.origen)-gf.indexOf(t.origen));function Xu(){let r=$("#listaDanos"),e=lt();r.replaceChildren(),e.danos.length||r.append(q("li",{className:"vacia"},"Todav\xEDa no hay da\xF1os registrados en esta \xE1rea.")),Mf(e.danos).forEach(a=>r.append(bf(a,e,xf)));let t=$("#sugerencias"),n=Tu(e.danos,Rn()),i=To(e.danos,Rn());if(!n.length&&!i.length)return t.classList.add("oculto");t.classList.remove("oculto"),t.replaceChildren(q("strong",{},"\u{1F4A1} Sugerencia (a verificar por el perito)"),q("ul",{},...[...n,...i].map(a=>q("li",{},a))))}function Lo(r,e,t,n){return q("div",{className:"verif-fila"},q("span",{},r),q("div",{className:"chips"},...e.map(i=>za(Po(i),t===i,()=>n(t===i?"":i)))))}function Sf(){let r=lt();$("#selTipo").replaceChildren(...Object.entries(At).map(([a,s])=>q("option",{value:a,selected:a===r.tipo,disabled:!s.disponible},`${s.icono} ${s.nombre}`))),document.querySelectorAll("[data-dato]").forEach(a=>{a.value=r.datos[a.dataset.dato]||""}),$("#inObsVehiculo").value=r.observaciones||"",$("#btnQuitarVehiculo").classList.toggle("oculto",Ee.vehiculos.length<2);let e=a=>s=>{a(s),Mt(),Sf()},{dosRuedas:t,categoria:n}=ku(r),i=q("input",{type:"text",value:r.datos.vto||"",placeholder:"MM/AAAA"});i.addEventListener("input",()=>{r.datos.vto=i.value.trim(),Mt()}),$("#verifDocs").classList.toggle("oculto",n==="bici"),$("#verifDocs").replaceChildren(Lo("VTV",["s\xED","no"],r.datos.vtv,e(a=>{r.datos.vtv=a})),Lo("RTO",["s\xED","no"],r.datos.rto,e(a=>{r.datos.rto=a})),q("label",{className:"verif-fila"},q("span",{},"Fecha de vto."),i)),$("#verifSistemas").replaceChildren(...Lr.filter(a=>a.cats.includes(n)).map(a=>Lo(a.nombre,a.opciones,r.verif[a.id],e(s=>{s?r.verif[a.id]=s:delete r.verif[a.id]})))),$("#verifNeumaticos").replaceChildren(...(t?Ir:Pr).map(a=>Lo(a.nombre,zp,r.neumaticos[a.id],e(s=>{s?r.neumaticos[a.id]=s:delete r.neumaticos[a.id]}))))}$("#selTipo").addEventListener("change",r=>{let e=At[r.target.value].piezas,t=lt().danos.filter(n=>!e[n.pieza]);if(t.length&&!confirm(`El nuevo tipo de veh\xEDculo no tiene ${t.length===lt().danos.length?"las piezas":"algunas piezas"} con da\xF1os registrados: se borrar\xE1n ${t.length} da\xF1o(s). \xBFContinuar?`)){r.target.value=lt().tipo;return}lt().tipo=r.target.value,Vi(t.flatMap(n=>n.fotos||[])).catch(()=>{}),lt().danos=lt().danos.filter(n=>e[n.pieza]),Mt(),Xn(),Ba(),Fa()});document.querySelectorAll("[data-dato]").forEach(r=>r.addEventListener("input",()=>{let e=r.value.trim();r.dataset.dato==="patente"&&(e=e.toUpperCase()),lt().datos[r.dataset.dato]=e,Mt(),pi()}));$("#inObsVehiculo").addEventListener("input",r=>{lt().observaciones=r.target.value,Mt()});$("#btnIrDanos").addEventListener("click",()=>$n("danos"));$("#btnQuitarVehiculo").addEventListener("click",()=>{confirm(`\xBFQuitar el \xC1rea ${lt().area} con su veh\xEDculo y todos sus da\xF1os?`)&&(Vi(lt().danos.flatMap(r=>r.fotos||[])).catch(()=>{}),Ee.vehiculos.splice(Ee.activo,1),Ee.activo=0,Mt(),Xn(),Ba(),$n(No()),Fa())});function W0(){let r=lt();$("#listaEvidencias").replaceChildren(...Eo.map(e=>{let t=q("input",{type:"checkbox",checked:!!r.evidencias[e.id]});t.addEventListener("change",()=>{t.checked?r.evidencias[e.id]=!0:delete r.evidencias[e.id],Mt()});let n=q("button",{type:"button",title:"Ilustraci\xF3n y definici\xF3n"},"\u24D8");return n.addEventListener("click",()=>{var i,a;return Cn({titulo:`${e.nombre} (${e.id})`,definicion:e.def,svg:(a=(i=Bp)[e.id])==null?void 0:a.call(i)})}),q("li",{},q("label",{},t,q("span",{className:"cod"},e.id),e.nombre),n)})),$("#inObsEvidencias").value=r.evidenciasObs||""}$("#inObsEvidencias").addEventListener("input",r=>{lt().evidenciasObs=r.target.value,Mt()});function Gr(){$("#inNumeroActaCierre").value=Ee.numeroActa||"";let r=Au(Ee),e=$("#pendientesActa");e.classList.remove("oculto"),e.classList.toggle("ok",!r.length),e.replaceChildren(q("strong",{},r.length?`\u2705 Control antes de exportar (${r.length})`:"\u2705 Control antes de exportar: sin pendientes")),r.length&&e.append(q("ul",{},...r.map(c=>q("li",{className:c.nivel},`${c.nivel==="falta"?"Falta: ":""}${c.texto}`)))),$("#cierreDanos").replaceChildren(...Ee.vehiculos.map((c,l)=>{let u=q("ul",{className:"lista"});c.danos.length||u.append(q("li",{className:"vacia"},"Sin da\xF1os registrados.")),Mf(c.danos).forEach(d=>u.append(bf(d,c,p=>{Ua(l,"danos"),xf(p)})));let h=q("button",{type:"button",className:"enlace"},"ir al \xE1rea");return h.addEventListener("click",()=>Ua(l,"danos")),q("div",{className:"cierre-area"},q("div",{className:"cierre-area-tit"},q("strong",{},`\xC1rea ${c.area} \xB7 ${At[c.tipo].nombre}${c.datos.patente?" \xB7 "+c.datos.patente:""}`),h),u)}));let t=Ee.vehiculos.length>1;$("#bloqueCotejo").classList.toggle("oculto",!t),t&&j0();let n=Q0();$("#btnExportarFotos").textContent=n?`\u{1F4F7} Exportar fotos (${n})`:"\u{1F4F7} Exportar fotos (sin fotos)",$("#btnExportarFotos").disabled=!n;let i=Ee.prefs.tipoColision||"determinar";document.querySelectorAll('input[name="tipoColision"]').forEach(c=>{c.checked=c.value===i}),$("#chkMayus").checked=!!Ee.prefs.mayusculas;let{texto:a,sugerencias:s}=Ia(Ee);$("#textoActa").textContent=a;let o=$("#sugerenciasActa");if(!s.length)return o.classList.add("oculto");o.classList.remove("oculto"),o.replaceChildren(q("strong",{},"\u{1F4A1} Din\xE1mica sugerida (no se copia al acta salvo que lo elijas arriba)"),q("ul",{},...s.map(c=>q("li",{},c))))}function j0(){$("#cotejoFichas").replaceChildren(...Ee.vehiculos.map(t=>{let n=At[t.tipo],i=Tu(t.danos,Rn(t));return q("article",{className:"ficha"},q("h4",{},`\xC1rea ${t.area}`),q("div",{className:"ficha-sub"},[n.nombre,t.datos.marca,t.datos.modelo,t.datos.patente].filter(Boolean).join(" \xB7 ")),Wu("ficha-diagrama",Wp(t.danos)),i.length?q("ul",{},...i.map(a=>q("li",{},a))):q("p",{className:"nota"},"Sin impacto principal cargado."))}));let{tipos:r,alturas:e}=Br(Ee.vehiculos.map(t=>({area:t.area,danos:t.danos,catalogo:Rn(t)})));$("#cotejoAnalisis").replaceChildren(q("div",{className:"sugerencias"},q("strong",{},"\u{1F697}\u{1F4A5} Tipo de colisi\xF3n compatible con los da\xF1os (Instructivo \u2014 L\xF3pez-Mu\xF1iz Go\xF1i)"),r.length?q("ul",{},...r.map(t=>q("li",{},t))):q("p",{className:"nota"},"Sin datos suficientes: marc\xE1 el impacto principal de cada veh\xEDculo.")),q("div",{className:"sugerencias"},q("strong",{},"\u{1F4CF} Compatibilidad de alturas (\xB1 10 cm)"),e.length?q("ul",{},...e.map(t=>q("li",{},t))):q("p",{className:"nota"},'Carg\xE1 la "altura desde el piso" en los da\xF1os del impacto principal de ambos veh\xEDculos.')))}document.querySelectorAll('input[name="tipoColision"]').forEach(r=>r.addEventListener("change",()=>{Ee.prefs.tipoColision=r.value,Mt(),Gr()}));$("#chkMayus").addEventListener("change",r=>{Ee.prefs.mayusculas=r.target.checked,Mt(),Gr()});$("#inNumeroActaCierre").addEventListener("input",r=>{Ee.numeroActa=r.target.value.trim(),Mt(),pi()});async function $u(r){try{await navigator.clipboard.writeText(r)}catch{let e=q("textarea",{value:r});document.body.append(e),e.select(),document.execCommand("copy"),e.remove()}}$("#btnCopiar").addEventListener("click",async()=>{await $u(Ia(Ee).texto),it("Texto copiado al portapapeles")});$("#btnCompartir").addEventListener("click",async()=>{let r=Ia(Ee).texto;if(navigator.share)try{await navigator.share({title:"Borrador Acta A.R.A.",text:r})}catch{}else await $u(r),it("Tu navegador no permite compartir: el texto se copi\xF3")});$("#btnPdf").addEventListener("click",()=>{wn||qu(),Gr(),window.print()});var Ef=r=>`${(Ee.numeroActa?`ARA_${Ee.numeroActa}`:`ARA_${new Date().toISOString().slice(0,10)}`).replace(/[^\w.-]+/g,"_")}.${r}`;async function Tf(r,e,t){var a;let n=new File([r],e,{type:t});if((a=navigator.canShare)!=null&&a.call(navigator,{files:[n]}))try{await navigator.share({files:[n],title:e});return}catch(s){if(s.name==="AbortError")return}let i=q("a",{href:URL.createObjectURL(n),download:e});document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),5e3),it(`Archivo ${e} descargado`)}function Af(){let{texto:r,sugerencias:e}=Ia(Ee),t=r;e.length&&(t+=`

---
SUGERENCIAS DE LA APP (NO TRANSCRIBIR, SOLO REFERENCIA):
${e.map(i=>`- ${i}`).join(`
`)}`);let n=Au(Ee);n.length&&(t+=`

---
RECORDATORIOS / PENDIENTES (NO TRANSCRIBIR):
${jp(n)}`),Tf(t.replace(/\n/g,`\r
`),Ef("txt"),"text/plain")}$("#btnExportarTxt").addEventListener("click",Af);$("#btnExportarTxtCierre").addEventListener("click",Af);$("#btnExportarJson").addEventListener("click",()=>{Tf(JSON.stringify(Ee,null,1),Ef("json"),"application/json")});$("#inImportar").addEventListener("change",async r=>{let e=r.target.files[0];if(r.target.value="",!!e)try{let t=Pu(JSON.parse(await e.text()));if(!t)throw new Error("formato");if(!confirm(`\xBFAbrir el hecho importado${t.numeroActa?` (Acta ${t.numeroActa})`:""}? El hecho actual se guarda en el historial.`))return;Yu(t),$("#modalHechos").close(),it("Respaldo importado")}catch{it("El archivo no es un respaldo v\xE1lido de la app")}});var q0=r=>r.vehiculos.some(e=>e.danos.length||Object.values(e.datos).some(Boolean)||Object.keys(e.evidencias||{}).length);function Yu(r){q0(Ee)&&Lu(Ee),Ee=r,wn=!1,document.body.classList.remove("modo-cierre"),Mt(),Xn(),Ba(),Oo(),Fa(),$n(No())}function Oo(){$("#inNumeroActa").value=Ee.numeroActa||"";let r=Na(),e=$("#listaHistorial");if(!r.length)return e.replaceChildren(q("li",{className:"vacia"},"Todav\xEDa no hay hechos guardados."));e.replaceChildren(...r.map(t=>{let n=new Date(t.guardado).toLocaleString("es-AR",{dateStyle:"short",timeStyle:"short"}),i=t.id===Ee.id,a=q("button",{type:"button",title:"Abrir"},i?"\u25CF":"\u{1F4C2}");a.disabled=i,a.addEventListener("click",()=>{if(!confirm(`\xBFAbrir el hecho ${t.numeroActa||"sin n\xFAmero"}? El actual se guarda en el historial.`))return;let o=Pu(JSON.parse(JSON.stringify(t.hecho)));if(!o)return it("Ese hecho del historial est\xE1 da\xF1ado y no se puede abrir");Yu(o),$("#modalHechos").close(),it("Hecho abierto")});let s=q("button",{type:"button",title:"Eliminar"},"\u{1F5D1}");return s.addEventListener("click",()=>{confirm(i?"\xBFQuitar este hecho del historial? (sigue abierto en la app)":"\xBFEliminar este hecho del historial y sus fotos?")&&(Jp(t.id),i||tf(t.id).catch(()=>{}),Oo())}),q("li",{},q("div",{className:"txt"},q("strong",{},t.numeroActa?`Acta ${t.numeroActa}`:"Sin N\xB0 de acta"),i?" (abierto)":"",q("br"),q("small",{},`${n} \xB7 \xC1reas ${t.vehiculos} \xB7 ${t.danos} da\xF1os`)),a,s)}))}$("#btnHechos").addEventListener("click",()=>{Oo(),$("#modalHechos").showModal()});$("#inNumeroActa").addEventListener("input",r=>{Ee.numeroActa=r.target.value.trim(),Mt(),pi()});$("#btnGuardarHist").addEventListener("click",()=>{it(Lu(Ee)?"Hecho guardado en el historial":"\u26A0 No se pudo guardar"),Oo()});$("#btnNuevoHecho").addEventListener("click",()=>{if(!confirm("\xBFEmpezar un hecho nuevo? El actual queda guardado en el historial."))return;let r=Ee.prefs,e=Ru();e.prefs=r,Yu(e),$("#modalHechos").close(),it("Hecho nuevo: empez\xE1 por el \xC1rea A")});function Cn({titulo:r,definicion:e,consejo:t,svg:n,extra:i,confirmar:a=!1}){let s=$("#modalRef");s.open&&s.close(),$("#refTitulo").textContent=r,$("#refDefinicion").textContent=e||"",$("#refConsejo").textContent=t?`\u{1F4A1} ${t}`:"",$("#refConsejo").classList.toggle("oculto",!t);let o=$("#refIlustracion");return o.classList.toggle("oculto",!n),o.innerHTML=n||"",$("#refExtra").replaceChildren(...i||[]),$("#refNoMostrarWrap").classList.toggle("oculto",!a),$("#refNoMostrar").checked=!1,$("#refCancelar").classList.toggle("oculto",!a),$("#refAceptar").textContent=a?"Coincide \xB7 Aceptar":"Cerrar",s.returnValue="",s.showModal(),s.scrollTop=0,new Promise(c=>{s.addEventListener("close",()=>{a&&$("#refNoMostrar").checked&&(Ee.prefs.refAuto=!1,Mt()),c(s.returnValue==="aceptar")},{once:!0})})}function wf(r,e){var i,a;let t=Nr[r],n=Cn({titulo:t.nombre,definicion:t.definicion,consejo:t.consejo,svg:(a=(i=yu)[r])==null?void 0:a.call(i),confirmar:e,extra:[q("div",{id:"refPropia",className:"ref-propia"})]});return Gu(r),n}async function Gu(r){let e=$("#refPropia");if(!e)return;let t=await rf(r).catch(()=>null),n=$("#refIlustracion"),i=q("input",{type:"file",accept:"image/*",hidden:!0});i.addEventListener("change",async()=>{let s=i.files[0];s&&(await nf(r,s),Ou(),it("Tu foto qued\xF3 como referencia de este da\xF1o"),Gu(r))});let a=q("label",{className:"btn-sec chico archivo"},t?"\u{1F4F7} Cambiar mi foto":"\u{1F4F7} Usar mi foto como referencia",i);if(t){let s=URL.createObjectURL(t.blob);n.classList.remove("oculto"),n.replaceChildren(q("img",{src:s,alt:"Referencia propia"}));let o=q("button",{type:"button",className:"btn-sec chico"},"\u21A9 Volver a la ilustraci\xF3n");o.addEventListener("click",async()=>{var c,l;await af(r),n.innerHTML=((l=(c=yu)[r])==null?void 0:l.call(c))||"",Gu(r)}),e.replaceChildren(q("p",{className:"nota"},"\u{1F4CC} Mostrando tu foto de referencia (solo en este tel\xE9fono)."),q("div",{className:"acciones"},a,o))}else e.replaceChildren(q("div",{className:"acciones"},a))}function X0(){let r=Object.entries(vu.niveles).map(([e,t])=>q("div",{className:"nivel"},q("h4",{},t.titulo),Wu("ilustracion chica",kp[e]()),q("p",{},t.criterio),q("p",{className:"nota"},`Ej.: ${t.ejemplos}`)));Cn({titulo:"Gu\xEDa de magnitud (orientativa)",extra:r,definicion:vu.fundamento})}function $0(){let r=So.casos.map(([e,t])=>q("div",{className:"nivel"},Wu("ilustracion",xu[e]()),q("p",{},t)));Cn({titulo:"\xBFC\xF3mo determino el sentido?",extra:[q("p",{className:"consejo"},`\u{1F4A1} ${So.intro}`),...r]})}function Y0(){let r=Mo.claves.map(([e,t])=>q("div",{className:"nivel"},q("h4",{},An[e].nombre),q("p",{},t)));Cn({titulo:"\xBFC\xF3mo determino el origen?",extra:[q("p",{className:"consejo"},`\u{1F4A1} ${Mo.intro}`),...r]})}var Bu=new Map;async function Z0(r){if(Bu.has(r))return Bu.get(r);let e=await Nu(r).catch(()=>null),t=e?URL.createObjectURL(e.blob):null;return Bu.set(r,t),t}function Rf(r,e){let t=q("div",{className:"mini-foto"});if(Z0(r).then(n=>{t.prepend(n?q("img",{src:n,alt:"Foto del da\xF1o",loading:"lazy"}):q("span",{},"Foto no disponible en este tel\xE9fono"))}),e){let n=q("button",{type:"button",title:"Quitar foto"},"\u2715");n.addEventListener("click",e),t.append(n)}return t}function K0(r){let e=q("input",{type:"file",accept:"image/*",multiple:!0,hidden:!0});e.setAttribute("capture","environment"),e.addEventListener("change",async()=>{let n=[...e.files];if(e.value="",!(!n.length||!ye)){it(n.length>1?`Guardando ${n.length} fotos\u2026`:"Guardando foto\u2026");for(let i of n)try{let a=await ef(i,{hechoId:Ee.id,area:lt().area,pieza:r.id});r.fotos.push(a),ye==null||ye.fotosTomadas.add(a)}catch(a){console.error(a),it("\u26A0 No se pudo guardar la foto (\xBFfalta espacio en el tel\xE9fono?)")}Ou(),Dt()}});let t=q("label",{className:"btn-sec chico archivo"},`\u{1F4F7} Foto del da\xF1o${r.fotos.length?` (${r.fotos.length})`:""}`,e);return q("div",{className:"campo"},q("div",{className:"leyenda-campo"},"Fotos ",q("small",{},"(certifican el da\xF1o \xB7 quedan solo en el tel\xE9fono)")),q("div",{className:"fotos"},...r.fotos.map(n=>Rf(n,()=>{r.fotos=r.fotos.filter(i=>i!==n),Dt()})),t))}function J0(r,e){var t;Cn({titulo:`\u{1F4F7} ${((t=e[r.pieza])==null?void 0:t.nombre)||r.pieza}`,extra:[q("div",{className:"fotos grandes"},...r.fotos.map(n=>Rf(n)))]})}function Q0(){return Ee.vehiculos.reduce((r,e)=>r+e.danos.reduce((t,n)=>{var i;return t+(((i=n.fotos)==null?void 0:i.length)||0)},0),0)}$("#btnExportarFotos").addEventListener("click",async()=>{var t;let r=[],e=(Ee.numeroActa?`ARA_${Ee.numeroActa}`:"ARA").replace(/[^\w.-]+/g,"_");for(let n of Ee.vehiculos)for(let i of n.danos)for(let[a,s]of(i.fotos||[]).entries()){let o=await Nu(s).catch(()=>null);o&&r.push(new File([o.blob],`${e}_Area${n.area}_${i.pieza}_${a+1}.jpg`,{type:"image/jpeg"}))}if(!r.length)return it("No hay fotos de da\xF1os en este hecho");if((t=navigator.canShare)!=null&&t.call(navigator,{files:r}))try{await navigator.share({files:r,title:`Fotos ${e}`});return}catch(n){if(n.name==="AbortError")return}for(let n of r){let i=q("a",{href:URL.createObjectURL(n),download:n.name});document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),5e3)}it(`${r.length} foto(s) descargada(s)`)});var Cf="sgvial.perfil",Zu=()=>{try{return JSON.parse(localStorage.getItem(Cf)||"{}")}catch{return{}}},ev=r=>{try{localStorage.setItem(Cf,JSON.stringify(r))}catch{}};function tv(){let r=(Zu().dependencia||"").replace(/\D/g,"");if(!r)return $("#modalHechos").open||$("#btnHechos").click(),$("#inDependencia").focus(),it("Carg\xE1 primero el c\xF3digo de dependencia (ej.: 08 para La Plata)");let e=new Date().getFullYear(),t=`44${r.padStart(2,"0")}`,n=[Ee,...Na().map(a=>a.hecho)].map(a=>((a==null?void 0:a.numeroActa)||"").match(new RegExp(`^${t}-(\\d+)-${e}$`))).filter(Boolean).map(a=>Number(a[1])),i=(n.length?Math.max(...n):0)+1;Ee.numeroActa=`${t}-${String(i).padStart(5,"0")}-${e}`,Mt(),$("#inNumeroActa").value=Ee.numeroActa,$("#inNumeroActaCierre").value=Ee.numeroActa,pi(),wn&&Gr(),it(`N\xB0 sugerido: ${Ee.numeroActa} (verific\xE1 el correlativo de tu dependencia)`)}document.querySelectorAll("[data-sugerir-acta]").forEach(r=>r.addEventListener("click",tv));$("#inDependencia").value=Zu().dependencia||"";$("#inDependencia").addEventListener("input",r=>ev({...Zu(),dependencia:r.target.value.replace(/\D/g,"")}));var Do="sgvial.bienvenida",Ku="sgvial.version",Vu=r=>{try{return localStorage.getItem(r)}catch{return null}},Io=(r,e)=>{try{localStorage.setItem(r,e)}catch{}},Wi=0;function Uo(){Wi=0,Lf();let r=$("#modalBienvenida");r.open||r.showModal()}function Lf(){let r=kr[Wi];$("#bvIcono").textContent=r.icono,$("#bvTitulo").textContent=r.titulo,$("#bvTexto").textContent=r.texto,$("#bvNota").textContent=r.nota||"",$("#bvNota").classList.toggle("oculto",!r.nota),$("#bvPuntos").replaceChildren(...kr.map((e,t)=>q("i",{className:t===Wi?"activo":""}))),$("#bvSiguiente").textContent=Wi===kr.length-1?"Empezar \u2713":"Siguiente \u2192",$("#bvSaltar").classList.toggle("oculto",Wi===kr.length-1)}function Pf(){Io(Do,"1"),Io(Ku,qn),$("#modalBienvenida").close()}$("#bvSiguiente").addEventListener("click",()=>{Wi<kr.length-1?(Wi++,Lf()):Pf()});$("#bvSaltar").addEventListener("click",Pf);$("#modalBienvenida").addEventListener("cancel",()=>Io(Do,"1"));function If(){Io(Ku,qn),Cn({titulo:`\u{1F195} Novedades \u2014 versi\xF3n ${qn}`,extra:of.map(r=>q("div",{className:"nivel"},q("h4",{},`Versi\xF3n ${r.version} \xB7 ${r.fecha}`),q("ul",{},...r.cambios.map(e=>q("li",{},e)))))})}function nv(){let r=q("a",{href:Oa,target:"_blank",rel:"noopener"},Oa),e=q("button",{type:"button",className:"btn-pri"},"\u2197 Enviar el link");e.addEventListener("click",async()=>{let t={title:"SGVial \xB7 Sistema Gu\xEDa Vial",text:"Ayuda memoria para el Acta A.R.A. Abrilo e instalalo:",url:Oa};if(navigator.share)try{await navigator.share(t)}catch{}else await $u(Oa),it("Link copiado")}),Cn({titulo:"\u{1F4F2} Compartir la app",definicion:'El otro perito escanea el QR (o abre el link) y elige "Instalar app" o "Agregar a pantalla de inicio".',extra:[q("div",{className:"qr"},q("img",{src:"img/qr-app.svg",alt:"C\xF3digo QR de SGVial"})),q("p",{className:"link-app"},r),e]})}$("#btnAyuda").addEventListener("click",()=>{$("#listaFaq").replaceChildren(...sf.map(([r,e])=>q("details",{},q("summary",{},r),q("p",{},e)))),$("#acercaDe").textContent=`SGVial \xB7 Sistema Gu\xEDa Vial \u2014 versi\xF3n ${qn}. Herramienta de apoyo basada en el Instructivo de Actuaci\xF3n de Accidentolog\xEDa Vial (2023), la clasificaci\xF3n de colisiones de L\xF3pez-Mu\xF1iz Go\xF1i y la Ley Nacional de Tr\xE1nsito 24.449. No reemplaza el criterio del perito. Los datos quedan solo en este tel\xE9fono.`,$("#modalAyuda").showModal()});$("#btnVerBienvenida").addEventListener("click",()=>{$("#modalAyuda").close(),Uo()});$("#btnMisDatos").addEventListener("click",()=>{$("#modalAyuda").close(),Of(!1)});var Nf={jerarquia:"#regJerarquia",nombre:"#regNombre",legajo:"#regLegajo",dependencia:"#regDependencia",contacto:"#regContacto"},Ju=!1;function Of(r){Ju=r;let e=Hr()||{};Object.entries(Nf).forEach(([n,i])=>{$(i).value=e[n]||""}),$("#regAcepto").checked=!r,$("#regAviso").textContent=`Acepto que estos datos se env\xEDen a ${cf} solo para el registro de usuarios de SGVial. No se env\xEDa ning\xFAn dato de los hechos, da\xF1os ni fotos.`,$("#regTitulo").textContent=r?"Registro de usuario":"\u{1F464} Mis datos de usuario",$("#regIntro").textContent=r?"Para usar SGVial registrate una sola vez. Si no ten\xE9s se\xF1al, se env\xEDa despu\xE9s autom\xE1ticamente.":"Pod\xE9s corregir tus datos: se vuelven a enviar.",$("#regCancelar").classList.toggle("oculto",r),$("#btnRegistrar").textContent=r?"Registrarme y empezar":"Guardar mis datos";let t=$("#modalRegistro");t.open||t.showModal()}$("#modalRegistro").addEventListener("cancel",r=>{Ju&&r.preventDefault()});$("#regCancelar").addEventListener("click",()=>$("#modalRegistro").close());$("#formRegistro").addEventListener("submit",async r=>{r.preventDefault();let e=Object.fromEntries(Object.entries(Nf).map(([i,a])=>[i,$(a).value.trim()]));if(Object.entries(e).find(([,i])=>!i))return it("Complet\xE1 todos los datos");if(!$("#regAcepto").checked)return it("Ten\xE9s que aceptar el aviso para registrarte");df(e),$("#modalRegistro").close();let n=await Ro();it(n?"\u2705 Registro enviado":"Registro guardado: se enviar\xE1 cuando haya se\xF1al"),Co().catch(()=>{}),Ju&&!Vu(Do)&&Uo()});$("#btnVerNovedades").addEventListener("click",()=>{$("#modalAyuda").close(),If()});$("#btnCompartirApp").addEventListener("click",()=>{$("#modalAyuda").close(),nv()});function $n(r){document.querySelectorAll("#pestanasArea button").forEach(e=>e.classList.toggle("activa",e.dataset.tab===r)),document.querySelectorAll(".tab").forEach(e=>e.classList.toggle("oculto",e.id!==`tab-${r}`)),r==="cierre"&&Gr()}document.querySelectorAll("#pestanasArea button").forEach(r=>r.addEventListener("click",()=>$n(r.dataset.tab)));var vf;function it(r){let e=$("#toast");e.textContent=r,e.classList.add("visible"),clearTimeout(vf),vf=setTimeout(()=>e.classList.remove("visible"),2800)}function Ba(){pi(),Xu(),Sf(),W0()}Ba();$n(No());Fa();Hr()?Vu(Do)?Vu(Ku)!==qn&&If():Uo():Of(!0);Ro().then(()=>Co()).catch(()=>{});addEventListener("online",()=>{Ro().then(()=>Co()).catch(()=>{})});try{"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").catch(r=>console.warn("Service worker:",r))}catch(r){console.warn("Service worker no disponible:",r)}window.__apv={get hecho(){return Ee},elegirPieza:yf,visor:ln,irCierre:qu,irArea:Ua,mostrarBienvenida:Uo};window.__sgvialLista=!0;(()=>{let r=document.getElementById("errorApp");r&&r.classList.contains("suave")&&(r.hidden=!0);try{sessionStorage.removeItem("sgvialAutoReparacion")}catch{}})();})();
