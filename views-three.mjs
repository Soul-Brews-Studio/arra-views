function Dr(O){try{let B=localStorage.getItem("arra-server-keys");if(B===null)return localStorage.getItem("arra-space")||"all";if(B!=="done")return"all";return localStorage.getItem(`arra-space@${new URL(O.api("/api/stats"),globalThis.location?.href).origin}`)||"all"}catch{return"all"}}function P(O){return{getMap:()=>O.fetchJson("/api/map"),async getMap3d(B){let z=await O.data("map3d",B?{model:B}:void 0);if(!z?.documents?.length)throw Error("empty map3d");return z},getStats(){let B=Dr(O);return O.data("stats",B!=="all"?{space:B}:void 0)},getOracles:()=>O.data("oracles"),search(B,z="all",k=20,G="hybrid",H){let W=new URLSearchParams({q:B,type:z,limit:String(k),mode:G}),V=Dr(O);if(V!=="all")W.set("space",V);if(H)W.set("model",H);return O.fetchJson(`/api/search?${W}`)}}}var Tl="182";var Al=0,oa=1,El=2;var rs=1,wl=2,Fi=3,Oi=0,dn=1,h=2,Mn=0,as=1,m=2,la=3,ca=4,Cl=5,Bi=100,Rl=101,Il=102,Pl=103,Ll=104,Dl=200,Ul=201,Nl=202,Fl=203,Ol=204,Bl=205,zl=206,kl=207,Gl=208,Hl=209,Vl=210,Wl=211,Xl=212,ql=213,Yl=214,Qs=0,js=1,er=2,os=3,tr=4,nr=5,ir=6,sr=7,Zl=0,Jl=1,$l=2,bn=0,ha=1,ua=2,da=3,v=4,fa=5,pa=6,ma=7;var zi=301,ri=302,rr=303,ar=304,ls=306,Kl=1000,or=1001,Ql=1002,Zn=1003,jl=1004;var cs=1005;var fn=1006,lr=1007;var ki=1008;var Tn=1009,ec=1010,tc=1011,hs=1012,ga=1013,Jn=1014,Bn=1015,sn=1016,_a=1017,xa=1018,Gi=1020,nc=35902,ic=35899,sc=1021,rc=1022,An=1023,ai=1026,oi=1027,ac=1028,va=1029,Hi=1030,ya=1031;var Sa=1033,cr=33776,hr=33777,ur=33778,dr=33779,Ma=35840,ba=35841,Ta=35842,Aa=35843,Ea=36196,wa=37492,Ca=37496,Ra=37488,Ia=37489,Pa=37490,La=37491,Da=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Ga=37816,Ha=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,$a=36283,Ka=36284,Qa=36285,ja=36286;var oc=0,lc=1,li="",cc="srgb",us="srgb-linear",eo="linear",Ut="srgb";var hc=512,uc=513,dc=514,fr=515,fc=516,pc=517,pr=518,mc=519;var x=35048;var to="300 es",no=2000;function io(O){for(let B=O.length-1;B>=0;--B)if(O[B]>=65535)return!0;return!1}function dh(O){return ArrayBuffer.isView(O)&&!(O instanceof DataView)}function ss(O){return document.createElementNS("http://www.w3.org/1999/xhtml",O)}function gc(){let O=ss("canvas");return O.style.display="block",O}var Zo={},Ui=null;function so(...O){let B="THREE."+O.shift();if(Ui)Ui("log",B,...O);else console.log(B,...O)}function ht(...O){let B="THREE."+O.shift();if(Ui)Ui("warn",B,...O);else console.warn(B,...O)}function ct(...O){let B="THREE."+O.shift();if(Ui)Ui("error",B,...O);else console.error(B,...O)}function Ni(...O){let B=O.join(" ");if(B in Zo)return;Zo[B]=!0,ht(...O)}function _c(O,B,z){return new Promise(function(k,G){function H(){switch(O.clientWaitSync(B,O.SYNC_FLUSH_COMMANDS_BIT,0)){case O.WAIT_FAILED:G();break;case O.TIMEOUT_EXPIRED:setTimeout(H,z);break;default:k()}}setTimeout(H,z)})}class $n{addEventListener(O,B){if(this._listeners===void 0)this._listeners={};let z=this._listeners;if(z[O]===void 0)z[O]=[];if(z[O].indexOf(B)===-1)z[O].push(B)}hasEventListener(O,B){let z=this._listeners;if(z===void 0)return!1;return z[O]!==void 0&&z[O].indexOf(B)!==-1}removeEventListener(O,B){let z=this._listeners;if(z===void 0)return;let k=z[O];if(k!==void 0){let G=k.indexOf(B);if(G!==-1)k.splice(G,1)}}dispatchEvent(O){let B=this._listeners;if(B===void 0)return;let z=B[O.type];if(z!==void 0){O.target=this;let k=z.slice(0);for(let G=0,H=k.length;G<H;G++)k[G].call(this,O);O.target=null}}}var jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ur=Math.PI/180,Js=180/Math.PI;function ds(){let O=Math.random()*4294967295|0,B=Math.random()*4294967295|0,z=Math.random()*4294967295|0,k=Math.random()*4294967295|0;return(jt[O&255]+jt[O>>8&255]+jt[O>>16&255]+jt[O>>24&255]+"-"+jt[B&255]+jt[B>>8&255]+"-"+jt[B>>16&15|64]+jt[B>>24&255]+"-"+jt[z&63|128]+jt[z>>8&255]+"-"+jt[z>>16&255]+jt[z>>24&255]+jt[k&255]+jt[k>>8&255]+jt[k>>16&255]+jt[k>>24&255]).toLowerCase()}function Mt(O,B,z){return Math.max(B,Math.min(z,O))}function fh(O,B){return(O%B+B)%B}function Nr(O,B,z){return(1-z)*O+z*B}function $i(O,B){switch(B.constructor){case Float32Array:return O;case Uint32Array:return O/4294967295;case Uint16Array:return O/65535;case Uint8Array:return O/255;case Int32Array:return Math.max(O/2147483647,-1);case Int16Array:return Math.max(O/32767,-1);case Int8Array:return Math.max(O/127,-1);default:throw Error("Invalid component type.")}}function on(O,B){switch(B.constructor){case Float32Array:return O;case Uint32Array:return Math.round(O*4294967295);case Uint16Array:return Math.round(O*65535);case Uint8Array:return Math.round(O*255);case Int32Array:return Math.round(O*2147483647);case Int16Array:return Math.round(O*32767);case Int8Array:return Math.round(O*127);default:throw Error("Invalid component type.")}}class n{constructor(O=0,B=0){n.prototype.isVector2=!0,this.x=O,this.y=B}get width(){return this.x}set width(O){this.x=O}get height(){return this.y}set height(O){this.y=O}set(O,B){return this.x=O,this.y=B,this}setScalar(O){return this.x=O,this.y=O,this}setX(O){return this.x=O,this}setY(O){return this.y=O,this}setComponent(O,B){switch(O){case 0:this.x=B;break;case 1:this.y=B;break;default:throw Error("index is out of range: "+O)}return this}getComponent(O){switch(O){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+O)}}clone(){return new this.constructor(this.x,this.y)}copy(O){return this.x=O.x,this.y=O.y,this}add(O){return this.x+=O.x,this.y+=O.y,this}addScalar(O){return this.x+=O,this.y+=O,this}addVectors(O,B){return this.x=O.x+B.x,this.y=O.y+B.y,this}addScaledVector(O,B){return this.x+=O.x*B,this.y+=O.y*B,this}sub(O){return this.x-=O.x,this.y-=O.y,this}subScalar(O){return this.x-=O,this.y-=O,this}subVectors(O,B){return this.x=O.x-B.x,this.y=O.y-B.y,this}multiply(O){return this.x*=O.x,this.y*=O.y,this}multiplyScalar(O){return this.x*=O,this.y*=O,this}divide(O){return this.x/=O.x,this.y/=O.y,this}divideScalar(O){return this.multiplyScalar(1/O)}applyMatrix3(O){let B=this.x,z=this.y,k=O.elements;return this.x=k[0]*B+k[3]*z+k[6],this.y=k[1]*B+k[4]*z+k[7],this}min(O){return this.x=Math.min(this.x,O.x),this.y=Math.min(this.y,O.y),this}max(O){return this.x=Math.max(this.x,O.x),this.y=Math.max(this.y,O.y),this}clamp(O,B){return this.x=Mt(this.x,O.x,B.x),this.y=Mt(this.y,O.y,B.y),this}clampScalar(O,B){return this.x=Mt(this.x,O,B),this.y=Mt(this.y,O,B),this}clampLength(O,B){let z=this.length();return this.divideScalar(z||1).multiplyScalar(Mt(z,O,B))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(O){return this.x*O.x+this.y*O.y}cross(O){return this.x*O.y-this.y*O.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(O){let B=Math.sqrt(this.lengthSq()*O.lengthSq());if(B===0)return Math.PI/2;let z=this.dot(O)/B;return Math.acos(Mt(z,-1,1))}distanceTo(O){return Math.sqrt(this.distanceToSquared(O))}distanceToSquared(O){let B=this.x-O.x,z=this.y-O.y;return B*B+z*z}manhattanDistanceTo(O){return Math.abs(this.x-O.x)+Math.abs(this.y-O.y)}setLength(O){return this.normalize().multiplyScalar(O)}lerp(O,B){return this.x+=(O.x-this.x)*B,this.y+=(O.y-this.y)*B,this}lerpVectors(O,B,z){return this.x=O.x+(B.x-O.x)*z,this.y=O.y+(B.y-O.y)*z,this}equals(O){return O.x===this.x&&O.y===this.y}fromArray(O,B=0){return this.x=O[B],this.y=O[B+1],this}toArray(O=[],B=0){return O[B]=this.x,O[B+1]=this.y,O}fromBufferAttribute(O,B){return this.x=O.getX(B),this.y=O.getY(B),this}rotateAround(O,B){let z=Math.cos(B),k=Math.sin(B),G=this.x-O.x,H=this.y-O.y;return this.x=G*z-H*k+O.x,this.y=G*k+H*z+O.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(O=0,B=0,z=0,k=1){this.isQuaternion=!0,this._x=O,this._y=B,this._z=z,this._w=k}static slerpFlat(O,B,z,k,G,H,W){let V=z[k+0],X=z[k+1],q=z[k+2],Y=z[k+3],Z=G[H+0],Q=G[H+1],ee=G[H+2],ne=G[H+3];if(W<=0){O[B+0]=V,O[B+1]=X,O[B+2]=q,O[B+3]=Y;return}if(W>=1){O[B+0]=Z,O[B+1]=Q,O[B+2]=ee,O[B+3]=ne;return}if(Y!==ne||V!==Z||X!==Q||q!==ee){let se=V*Z+X*Q+q*ee+Y*ne;if(se<0)Z=-Z,Q=-Q,ee=-ee,ne=-ne,se=-se;let K=1-W;if(se<0.9995){let J=Math.acos(se),ce=Math.sin(J);K=Math.sin(K*J)/ce,W=Math.sin(W*J)/ce,V=V*K+Z*W,X=X*K+Q*W,q=q*K+ee*W,Y=Y*K+ne*W}else{V=V*K+Z*W,X=X*K+Q*W,q=q*K+ee*W,Y=Y*K+ne*W;let J=1/Math.sqrt(V*V+X*X+q*q+Y*Y);V*=J,X*=J,q*=J,Y*=J}}O[B]=V,O[B+1]=X,O[B+2]=q,O[B+3]=Y}static multiplyQuaternionsFlat(O,B,z,k,G,H){let W=z[k],V=z[k+1],X=z[k+2],q=z[k+3],Y=G[H],Z=G[H+1],Q=G[H+2],ee=G[H+3];return O[B]=W*ee+q*Y+V*Q-X*Z,O[B+1]=V*ee+q*Z+X*Y-W*Q,O[B+2]=X*ee+q*Q+W*Z-V*Y,O[B+3]=q*ee-W*Y-V*Z-X*Q,O}get x(){return this._x}set x(O){this._x=O,this._onChangeCallback()}get y(){return this._y}set y(O){this._y=O,this._onChangeCallback()}get z(){return this._z}set z(O){this._z=O,this._onChangeCallback()}get w(){return this._w}set w(O){this._w=O,this._onChangeCallback()}set(O,B,z,k){return this._x=O,this._y=B,this._z=z,this._w=k,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(O){return this._x=O.x,this._y=O.y,this._z=O.z,this._w=O.w,this._onChangeCallback(),this}setFromEuler(O,B=!0){let{_x:z,_y:k,_z:G,_order:H}=O,{cos:W,sin:V}=Math,X=W(z/2),q=W(k/2),Y=W(G/2),Z=V(z/2),Q=V(k/2),ee=V(G/2);switch(H){case"XYZ":this._x=Z*q*Y+X*Q*ee,this._y=X*Q*Y-Z*q*ee,this._z=X*q*ee+Z*Q*Y,this._w=X*q*Y-Z*Q*ee;break;case"YXZ":this._x=Z*q*Y+X*Q*ee,this._y=X*Q*Y-Z*q*ee,this._z=X*q*ee-Z*Q*Y,this._w=X*q*Y+Z*Q*ee;break;case"ZXY":this._x=Z*q*Y-X*Q*ee,this._y=X*Q*Y+Z*q*ee,this._z=X*q*ee+Z*Q*Y,this._w=X*q*Y-Z*Q*ee;break;case"ZYX":this._x=Z*q*Y-X*Q*ee,this._y=X*Q*Y+Z*q*ee,this._z=X*q*ee-Z*Q*Y,this._w=X*q*Y+Z*Q*ee;break;case"YZX":this._x=Z*q*Y+X*Q*ee,this._y=X*Q*Y+Z*q*ee,this._z=X*q*ee-Z*Q*Y,this._w=X*q*Y-Z*Q*ee;break;case"XZY":this._x=Z*q*Y-X*Q*ee,this._y=X*Q*Y-Z*q*ee,this._z=X*q*ee+Z*Q*Y,this._w=X*q*Y+Z*Q*ee;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(B===!0)this._onChangeCallback();return this}setFromAxisAngle(O,B){let z=B/2,k=Math.sin(z);return this._x=O.x*k,this._y=O.y*k,this._z=O.z*k,this._w=Math.cos(z),this._onChangeCallback(),this}setFromRotationMatrix(O){let B=O.elements,z=B[0],k=B[4],G=B[8],H=B[1],W=B[5],V=B[9],X=B[2],q=B[6],Y=B[10],Z=z+W+Y;if(Z>0){let Q=0.5/Math.sqrt(Z+1);this._w=0.25/Q,this._x=(q-V)*Q,this._y=(G-X)*Q,this._z=(H-k)*Q}else if(z>W&&z>Y){let Q=2*Math.sqrt(1+z-W-Y);this._w=(q-V)/Q,this._x=0.25*Q,this._y=(k+H)/Q,this._z=(G+X)/Q}else if(W>Y){let Q=2*Math.sqrt(1+W-z-Y);this._w=(G-X)/Q,this._x=(k+H)/Q,this._y=0.25*Q,this._z=(V+q)/Q}else{let Q=2*Math.sqrt(1+Y-z-W);this._w=(H-k)/Q,this._x=(G+X)/Q,this._y=(V+q)/Q,this._z=0.25*Q}return this._onChangeCallback(),this}setFromUnitVectors(O,B){let z=O.dot(B)+1;if(z<0.00000001)if(z=0,Math.abs(O.x)>Math.abs(O.z))this._x=-O.y,this._y=O.x,this._z=0,this._w=z;else this._x=0,this._y=-O.z,this._z=O.y,this._w=z;else this._x=O.y*B.z-O.z*B.y,this._y=O.z*B.x-O.x*B.z,this._z=O.x*B.y-O.y*B.x,this._w=z;return this.normalize()}angleTo(O){return 2*Math.acos(Math.abs(Mt(this.dot(O),-1,1)))}rotateTowards(O,B){let z=this.angleTo(O);if(z===0)return this;let k=Math.min(1,B/z);return this.slerp(O,k),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(O){return this._x*O._x+this._y*O._y+this._z*O._z+this._w*O._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let O=this.length();if(O===0)this._x=0,this._y=0,this._z=0,this._w=1;else O=1/O,this._x=this._x*O,this._y=this._y*O,this._z=this._z*O,this._w=this._w*O;return this._onChangeCallback(),this}multiply(O){return this.multiplyQuaternions(this,O)}premultiply(O){return this.multiplyQuaternions(O,this)}multiplyQuaternions(O,B){let{_x:z,_y:k,_z:G,_w:H}=O,{_x:W,_y:V,_z:X,_w:q}=B;return this._x=z*q+H*W+k*X-G*V,this._y=k*q+H*V+G*W-z*X,this._z=G*q+H*X+z*V-k*W,this._w=H*q-z*W-k*V-G*X,this._onChangeCallback(),this}slerp(O,B){if(B<=0)return this;if(B>=1)return this.copy(O);let{_x:z,_y:k,_z:G,_w:H}=O,W=this.dot(O);if(W<0)z=-z,k=-k,G=-G,H=-H,W=-W;let V=1-B;if(W<0.9995){let X=Math.acos(W),q=Math.sin(X);V=Math.sin(V*X)/q,B=Math.sin(B*X)/q,this._x=this._x*V+z*B,this._y=this._y*V+k*B,this._z=this._z*V+G*B,this._w=this._w*V+H*B,this._onChangeCallback()}else this._x=this._x*V+z*B,this._y=this._y*V+k*B,this._z=this._z*V+G*B,this._w=this._w*V+H*B,this.normalize();return this}slerpQuaternions(O,B,z){return this.copy(O).slerp(B,z)}random(){let O=2*Math.PI*Math.random(),B=2*Math.PI*Math.random(),z=Math.random(),k=Math.sqrt(1-z),G=Math.sqrt(z);return this.set(k*Math.sin(O),k*Math.cos(O),G*Math.sin(B),G*Math.cos(B))}equals(O){return O._x===this._x&&O._y===this._y&&O._z===this._z&&O._w===this._w}fromArray(O,B=0){return this._x=O[B],this._y=O[B+1],this._z=O[B+2],this._w=O[B+3],this._onChangeCallback(),this}toArray(O=[],B=0){return O[B]=this._x,O[B+1]=this._y,O[B+2]=this._z,O[B+3]=this._w,O}fromBufferAttribute(O,B){return this._x=O.getX(B),this._y=O.getY(B),this._z=O.getZ(B),this._w=O.getW(B),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(O){return this._onChangeCallback=O,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(O=0,B=0,z=0){e.prototype.isVector3=!0,this.x=O,this.y=B,this.z=z}set(O,B,z){if(z===void 0)z=this.z;return this.x=O,this.y=B,this.z=z,this}setScalar(O){return this.x=O,this.y=O,this.z=O,this}setX(O){return this.x=O,this}setY(O){return this.y=O,this}setZ(O){return this.z=O,this}setComponent(O,B){switch(O){case 0:this.x=B;break;case 1:this.y=B;break;case 2:this.z=B;break;default:throw Error("index is out of range: "+O)}return this}getComponent(O){switch(O){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+O)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(O){return this.x=O.x,this.y=O.y,this.z=O.z,this}add(O){return this.x+=O.x,this.y+=O.y,this.z+=O.z,this}addScalar(O){return this.x+=O,this.y+=O,this.z+=O,this}addVectors(O,B){return this.x=O.x+B.x,this.y=O.y+B.y,this.z=O.z+B.z,this}addScaledVector(O,B){return this.x+=O.x*B,this.y+=O.y*B,this.z+=O.z*B,this}sub(O){return this.x-=O.x,this.y-=O.y,this.z-=O.z,this}subScalar(O){return this.x-=O,this.y-=O,this.z-=O,this}subVectors(O,B){return this.x=O.x-B.x,this.y=O.y-B.y,this.z=O.z-B.z,this}multiply(O){return this.x*=O.x,this.y*=O.y,this.z*=O.z,this}multiplyScalar(O){return this.x*=O,this.y*=O,this.z*=O,this}multiplyVectors(O,B){return this.x=O.x*B.x,this.y=O.y*B.y,this.z=O.z*B.z,this}applyEuler(O){return this.applyQuaternion(Jo.setFromEuler(O))}applyAxisAngle(O,B){return this.applyQuaternion(Jo.setFromAxisAngle(O,B))}applyMatrix3(O){let B=this.x,z=this.y,k=this.z,G=O.elements;return this.x=G[0]*B+G[3]*z+G[6]*k,this.y=G[1]*B+G[4]*z+G[7]*k,this.z=G[2]*B+G[5]*z+G[8]*k,this}applyNormalMatrix(O){return this.applyMatrix3(O).normalize()}applyMatrix4(O){let B=this.x,z=this.y,k=this.z,G=O.elements,H=1/(G[3]*B+G[7]*z+G[11]*k+G[15]);return this.x=(G[0]*B+G[4]*z+G[8]*k+G[12])*H,this.y=(G[1]*B+G[5]*z+G[9]*k+G[13])*H,this.z=(G[2]*B+G[6]*z+G[10]*k+G[14])*H,this}applyQuaternion(O){let B=this.x,z=this.y,k=this.z,{x:G,y:H,z:W,w:V}=O,X=2*(H*k-W*z),q=2*(W*B-G*k),Y=2*(G*z-H*B);return this.x=B+V*X+H*Y-W*q,this.y=z+V*q+W*X-G*Y,this.z=k+V*Y+G*q-H*X,this}project(O){return this.applyMatrix4(O.matrixWorldInverse).applyMatrix4(O.projectionMatrix)}unproject(O){return this.applyMatrix4(O.projectionMatrixInverse).applyMatrix4(O.matrixWorld)}transformDirection(O){let B=this.x,z=this.y,k=this.z,G=O.elements;return this.x=G[0]*B+G[4]*z+G[8]*k,this.y=G[1]*B+G[5]*z+G[9]*k,this.z=G[2]*B+G[6]*z+G[10]*k,this.normalize()}divide(O){return this.x/=O.x,this.y/=O.y,this.z/=O.z,this}divideScalar(O){return this.multiplyScalar(1/O)}min(O){return this.x=Math.min(this.x,O.x),this.y=Math.min(this.y,O.y),this.z=Math.min(this.z,O.z),this}max(O){return this.x=Math.max(this.x,O.x),this.y=Math.max(this.y,O.y),this.z=Math.max(this.z,O.z),this}clamp(O,B){return this.x=Mt(this.x,O.x,B.x),this.y=Mt(this.y,O.y,B.y),this.z=Mt(this.z,O.z,B.z),this}clampScalar(O,B){return this.x=Mt(this.x,O,B),this.y=Mt(this.y,O,B),this.z=Mt(this.z,O,B),this}clampLength(O,B){let z=this.length();return this.divideScalar(z||1).multiplyScalar(Mt(z,O,B))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(O){return this.x*O.x+this.y*O.y+this.z*O.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(O){return this.normalize().multiplyScalar(O)}lerp(O,B){return this.x+=(O.x-this.x)*B,this.y+=(O.y-this.y)*B,this.z+=(O.z-this.z)*B,this}lerpVectors(O,B,z){return this.x=O.x+(B.x-O.x)*z,this.y=O.y+(B.y-O.y)*z,this.z=O.z+(B.z-O.z)*z,this}cross(O){return this.crossVectors(this,O)}crossVectors(O,B){let{x:z,y:k,z:G}=O,{x:H,y:W,z:V}=B;return this.x=k*V-G*W,this.y=G*H-z*V,this.z=z*W-k*H,this}projectOnVector(O){let B=O.lengthSq();if(B===0)return this.set(0,0,0);let z=O.dot(this)/B;return this.copy(O).multiplyScalar(z)}projectOnPlane(O){return Fr.copy(this).projectOnVector(O),this.sub(Fr)}reflect(O){return this.sub(Fr.copy(O).multiplyScalar(2*this.dot(O)))}angleTo(O){let B=Math.sqrt(this.lengthSq()*O.lengthSq());if(B===0)return Math.PI/2;let z=this.dot(O)/B;return Math.acos(Mt(z,-1,1))}distanceTo(O){return Math.sqrt(this.distanceToSquared(O))}distanceToSquared(O){let B=this.x-O.x,z=this.y-O.y,k=this.z-O.z;return B*B+z*z+k*k}manhattanDistanceTo(O){return Math.abs(this.x-O.x)+Math.abs(this.y-O.y)+Math.abs(this.z-O.z)}setFromSpherical(O){return this.setFromSphericalCoords(O.radius,O.phi,O.theta)}setFromSphericalCoords(O,B,z){let k=Math.sin(B)*O;return this.x=k*Math.sin(z),this.y=Math.cos(B)*O,this.z=k*Math.cos(z),this}setFromCylindrical(O){return this.setFromCylindricalCoords(O.radius,O.theta,O.y)}setFromCylindricalCoords(O,B,z){return this.x=O*Math.sin(B),this.y=z,this.z=O*Math.cos(B),this}setFromMatrixPosition(O){let B=O.elements;return this.x=B[12],this.y=B[13],this.z=B[14],this}setFromMatrixScale(O){let B=this.setFromMatrixColumn(O,0).length(),z=this.setFromMatrixColumn(O,1).length(),k=this.setFromMatrixColumn(O,2).length();return this.x=B,this.y=z,this.z=k,this}setFromMatrixColumn(O,B){return this.fromArray(O.elements,B*4)}setFromMatrix3Column(O,B){return this.fromArray(O.elements,B*3)}setFromEuler(O){return this.x=O._x,this.y=O._y,this.z=O._z,this}setFromColor(O){return this.x=O.r,this.y=O.g,this.z=O.b,this}equals(O){return O.x===this.x&&O.y===this.y&&O.z===this.z}fromArray(O,B=0){return this.x=O[B],this.y=O[B+1],this.z=O[B+2],this}toArray(O=[],B=0){return O[B]=this.x,O[B+1]=this.y,O[B+2]=this.z,O}fromBufferAttribute(O,B){return this.x=O.getX(B),this.y=O.getY(B),this.z=O.getZ(B),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let O=Math.random()*Math.PI*2,B=Math.random()*2-1,z=Math.sqrt(1-B*B);return this.x=z*Math.cos(O),this.y=B,this.z=z*Math.sin(O),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Fr=new e,Jo=new Kn;class gt{constructor(O,B,z,k,G,H,W,V,X){if(gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],O!==void 0)this.set(O,B,z,k,G,H,W,V,X)}set(O,B,z,k,G,H,W,V,X){let q=this.elements;return q[0]=O,q[1]=k,q[2]=W,q[3]=B,q[4]=G,q[5]=V,q[6]=z,q[7]=H,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(O){let B=this.elements,z=O.elements;return B[0]=z[0],B[1]=z[1],B[2]=z[2],B[3]=z[3],B[4]=z[4],B[5]=z[5],B[6]=z[6],B[7]=z[7],B[8]=z[8],this}extractBasis(O,B,z){return O.setFromMatrix3Column(this,0),B.setFromMatrix3Column(this,1),z.setFromMatrix3Column(this,2),this}setFromMatrix4(O){let B=O.elements;return this.set(B[0],B[4],B[8],B[1],B[5],B[9],B[2],B[6],B[10]),this}multiply(O){return this.multiplyMatrices(this,O)}premultiply(O){return this.multiplyMatrices(O,this)}multiplyMatrices(O,B){let z=O.elements,k=B.elements,G=this.elements,H=z[0],W=z[3],V=z[6],X=z[1],q=z[4],Y=z[7],Z=z[2],Q=z[5],ee=z[8],ne=k[0],se=k[3],K=k[6],J=k[1],ce=k[4],oe=k[7],le=k[2],pe=k[5],he=k[8];return G[0]=H*ne+W*J+V*le,G[3]=H*se+W*ce+V*pe,G[6]=H*K+W*oe+V*he,G[1]=X*ne+q*J+Y*le,G[4]=X*se+q*ce+Y*pe,G[7]=X*K+q*oe+Y*he,G[2]=Z*ne+Q*J+ee*le,G[5]=Z*se+Q*ce+ee*pe,G[8]=Z*K+Q*oe+ee*he,this}multiplyScalar(O){let B=this.elements;return B[0]*=O,B[3]*=O,B[6]*=O,B[1]*=O,B[4]*=O,B[7]*=O,B[2]*=O,B[5]*=O,B[8]*=O,this}determinant(){let O=this.elements,B=O[0],z=O[1],k=O[2],G=O[3],H=O[4],W=O[5],V=O[6],X=O[7],q=O[8];return B*H*q-B*W*X-z*G*q+z*W*V+k*G*X-k*H*V}invert(){let O=this.elements,B=O[0],z=O[1],k=O[2],G=O[3],H=O[4],W=O[5],V=O[6],X=O[7],q=O[8],Y=q*H-W*X,Z=W*V-q*G,Q=X*G-H*V,ee=B*Y+z*Z+k*Q;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0);let ne=1/ee;return O[0]=Y*ne,O[1]=(k*X-q*z)*ne,O[2]=(W*z-k*H)*ne,O[3]=Z*ne,O[4]=(q*B-k*V)*ne,O[5]=(k*G-W*B)*ne,O[6]=Q*ne,O[7]=(z*V-X*B)*ne,O[8]=(H*B-z*G)*ne,this}transpose(){let O,B=this.elements;return O=B[1],B[1]=B[3],B[3]=O,O=B[2],B[2]=B[6],B[6]=O,O=B[5],B[5]=B[7],B[7]=O,this}getNormalMatrix(O){return this.setFromMatrix4(O).invert().transpose()}transposeIntoArray(O){let B=this.elements;return O[0]=B[0],O[1]=B[3],O[2]=B[6],O[3]=B[1],O[4]=B[4],O[5]=B[7],O[6]=B[2],O[7]=B[5],O[8]=B[8],this}setUvTransform(O,B,z,k,G,H,W){let V=Math.cos(G),X=Math.sin(G);return this.set(z*V,z*X,-z*(V*H+X*W)+H+O,-k*X,k*V,-k*(-X*H+V*W)+W+B,0,0,1),this}scale(O,B){return this.premultiply(Or.makeScale(O,B)),this}rotate(O){return this.premultiply(Or.makeRotation(-O)),this}translate(O,B){return this.premultiply(Or.makeTranslation(O,B)),this}makeTranslation(O,B){if(O.isVector2)this.set(1,0,O.x,0,1,O.y,0,0,1);else this.set(1,0,O,0,1,B,0,0,1);return this}makeRotation(O){let B=Math.cos(O),z=Math.sin(O);return this.set(B,-z,0,z,B,0,0,0,1),this}makeScale(O,B){return this.set(O,0,0,0,B,0,0,0,1),this}equals(O){let B=this.elements,z=O.elements;for(let k=0;k<9;k++)if(B[k]!==z[k])return!1;return!0}fromArray(O,B=0){for(let z=0;z<9;z++)this.elements[z]=O[z+B];return this}toArray(O=[],B=0){let z=this.elements;return O[B]=z[0],O[B+1]=z[1],O[B+2]=z[2],O[B+3]=z[3],O[B+4]=z[4],O[B+5]=z[5],O[B+6]=z[6],O[B+7]=z[7],O[B+8]=z[8],O}clone(){return new this.constructor().fromArray(this.elements)}}var Or=new gt,$o=new gt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Ko=new gt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ph(){let O={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(G,H,W){if(this.enabled===!1||H===W||!H||!W)return G;if(this.spaces[H].transfer==="srgb")G.r=On(G.r),G.g=On(G.g),G.b=On(G.b);if(this.spaces[H].primaries!==this.spaces[W].primaries)G.applyMatrix3(this.spaces[H].toXYZ),G.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")G.r=Di(G.r),G.g=Di(G.g),G.b=Di(G.b);return G},workingToColorSpace:function(G,H){return this.convert(G,this.workingColorSpace,H)},colorSpaceToWorking:function(G,H){return this.convert(G,H,this.workingColorSpace)},getPrimaries:function(G){return this.spaces[G].primaries},getTransfer:function(G){if(G==="")return"linear";return this.spaces[G].transfer},getToneMappingMode:function(G){return this.spaces[G].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(G,H=this.workingColorSpace){return G.fromArray(this.spaces[H].luminanceCoefficients)},define:function(G){Object.assign(this.spaces,G)},_getMatrix:function(G,H,W){return G.copy(this.spaces[H].toXYZ).multiply(this.spaces[W].fromXYZ)},_getDrawingBufferColorSpace:function(G){return this.spaces[G].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(G=this.workingColorSpace){return this.spaces[G].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(G,H){return Ni("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),O.workingToColorSpace(G,H)},toWorkingColorSpace:function(G,H){return Ni("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),O.colorSpaceToWorking(G,H)}},B=[0.64,0.33,0.3,0.6,0.15,0.06],z=[0.2126,0.7152,0.0722],k=[0.3127,0.329];return O.define({["srgb-linear"]:{primaries:B,whitePoint:k,transfer:"linear",toXYZ:$o,fromXYZ:Ko,luminanceCoefficients:z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:B,whitePoint:k,transfer:"srgb",toXYZ:$o,fromXYZ:Ko,luminanceCoefficients:z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),O}var bt=ph();function On(O){return O<0.04045?O*0.0773993808:Math.pow(O*0.9478672986+0.0521327014,2.4)}function Di(O){return O<0.0031308?O*12.92:1.055*Math.pow(O,0.41666)-0.055}var vi;class ro{static getDataURL(O,B="image/png"){if(/^data:/i.test(O.src))return O.src;if(typeof HTMLCanvasElement>"u")return O.src;let z;if(O instanceof HTMLCanvasElement)z=O;else{if(vi===void 0)vi=ss("canvas");vi.width=O.width,vi.height=O.height;let k=vi.getContext("2d");if(O instanceof ImageData)k.putImageData(O,0,0);else k.drawImage(O,0,0,O.width,O.height);z=vi}return z.toDataURL(B)}static sRGBToLinear(O){if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let B=ss("canvas");B.width=O.width,B.height=O.height;let z=B.getContext("2d");z.drawImage(O,0,0,O.width,O.height);let k=z.getImageData(0,0,O.width,O.height),G=k.data;for(let H=0;H<G.length;H++)G[H]=On(G[H]/255)*255;return z.putImageData(k,0,0),B}else if(O.data){let B=O.data.slice(0);for(let z=0;z<B.length;z++)if(B instanceof Uint8Array||B instanceof Uint8ClampedArray)B[z]=Math.floor(On(B[z]/255)*255);else B[z]=On(B[z]);return{data:B,width:O.width,height:O.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),O}}var mh=0;class fs{constructor(O=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ds(),this.data=O,this.dataReady=!0,this.version=0}getSize(O){let B=this.data;if(typeof HTMLVideoElement<"u"&&B instanceof HTMLVideoElement)O.set(B.videoWidth,B.videoHeight,0);else if(typeof VideoFrame<"u"&&B instanceof VideoFrame)O.set(B.displayHeight,B.displayWidth,0);else if(B!==null)O.set(B.width,B.height,B.depth||0);else O.set(0,0,0);return O}set needsUpdate(O){if(O===!0)this.version++}toJSON(O){let B=O===void 0||typeof O==="string";if(!B&&O.images[this.uuid]!==void 0)return O.images[this.uuid];let z={uuid:this.uuid,url:""},k=this.data;if(k!==null){let G;if(Array.isArray(k)){G=[];for(let H=0,W=k.length;H<W;H++)if(k[H].isDataTexture)G.push(Br(k[H].image));else G.push(Br(k[H]))}else G=Br(k);z.url=G}if(!B)O.images[this.uuid]=z;return z}}function Br(O){if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap)return ro.getDataURL(O);else if(O.data)return{data:Array.from(O.data),width:O.width,height:O.height,type:O.data.constructor.name};else return ht("Texture: Unable to serialize Texture."),{}}var gh=0,zr=new e;class Qt extends $n{constructor(O=Qt.DEFAULT_IMAGE,B=Qt.DEFAULT_MAPPING,z=1001,k=1001,G=1006,H=1008,W=1023,V=1009,X=Qt.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ds(),this.name="",this.source=new fs(O),this.mipmaps=[],this.mapping=B,this.channel=0,this.wrapS=z,this.wrapT=k,this.magFilter=G,this.minFilter=H,this.anisotropy=X,this.format=W,this.internalFormat=null,this.type=V,this.offset=new n(0,0),this.repeat=new n(1,1),this.center=new n(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=O&&O.depth&&O.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(zr).x}get height(){return this.source.getSize(zr).y}get depth(){return this.source.getSize(zr).z}get image(){return this.source.data}set image(O=null){this.source.data=O}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(O,B){this.updateRanges.push({start:O,count:B})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(O){return this.name=O.name,this.source=O.source,this.mipmaps=O.mipmaps.slice(0),this.mapping=O.mapping,this.channel=O.channel,this.wrapS=O.wrapS,this.wrapT=O.wrapT,this.magFilter=O.magFilter,this.minFilter=O.minFilter,this.anisotropy=O.anisotropy,this.format=O.format,this.internalFormat=O.internalFormat,this.type=O.type,this.offset.copy(O.offset),this.repeat.copy(O.repeat),this.center.copy(O.center),this.rotation=O.rotation,this.matrixAutoUpdate=O.matrixAutoUpdate,this.matrix.copy(O.matrix),this.generateMipmaps=O.generateMipmaps,this.premultiplyAlpha=O.premultiplyAlpha,this.flipY=O.flipY,this.unpackAlignment=O.unpackAlignment,this.colorSpace=O.colorSpace,this.renderTarget=O.renderTarget,this.isRenderTargetTexture=O.isRenderTargetTexture,this.isArrayTexture=O.isArrayTexture,this.userData=JSON.parse(JSON.stringify(O.userData)),this.needsUpdate=!0,this}setValues(O){for(let B in O){let z=O[B];if(z===void 0){ht(`Texture.setValues(): parameter '${B}' has value of undefined.`);continue}let k=this[B];if(k===void 0){ht(`Texture.setValues(): property '${B}' does not exist.`);continue}if(k&&z&&(k.isVector2&&z.isVector2))k.copy(z);else if(k&&z&&(k.isVector3&&z.isVector3))k.copy(z);else if(k&&z&&(k.isMatrix3&&z.isMatrix3))k.copy(z);else this[B]=z}}toJSON(O){let B=O===void 0||typeof O==="string";if(!B&&O.textures[this.uuid]!==void 0)return O.textures[this.uuid];let z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(O).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)z.userData=this.userData;if(!B)O.textures[this.uuid]=z;return z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(O){if(this.mapping!==300)return O;if(O.applyMatrix3(this.matrix),O.x<0||O.x>1)switch(this.wrapS){case 1000:O.x=O.x-Math.floor(O.x);break;case 1001:O.x=O.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(O.x)%2)===1)O.x=Math.ceil(O.x)-O.x;else O.x=O.x-Math.floor(O.x);break}if(O.y<0||O.y>1)switch(this.wrapT){case 1000:O.y=O.y-Math.floor(O.y);break;case 1001:O.y=O.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(O.y)%2)===1)O.y=Math.ceil(O.y)-O.y;else O.y=O.y-Math.floor(O.y);break}if(this.flipY)O.y=1-O.y;return O}set needsUpdate(O){if(O===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(O){if(O===!0)this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=300;Qt.DEFAULT_ANISOTROPY=1;class Gt{constructor(O=0,B=0,z=0,k=1){Gt.prototype.isVector4=!0,this.x=O,this.y=B,this.z=z,this.w=k}get width(){return this.z}set width(O){this.z=O}get height(){return this.w}set height(O){this.w=O}set(O,B,z,k){return this.x=O,this.y=B,this.z=z,this.w=k,this}setScalar(O){return this.x=O,this.y=O,this.z=O,this.w=O,this}setX(O){return this.x=O,this}setY(O){return this.y=O,this}setZ(O){return this.z=O,this}setW(O){return this.w=O,this}setComponent(O,B){switch(O){case 0:this.x=B;break;case 1:this.y=B;break;case 2:this.z=B;break;case 3:this.w=B;break;default:throw Error("index is out of range: "+O)}return this}getComponent(O){switch(O){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+O)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(O){return this.x=O.x,this.y=O.y,this.z=O.z,this.w=O.w!==void 0?O.w:1,this}add(O){return this.x+=O.x,this.y+=O.y,this.z+=O.z,this.w+=O.w,this}addScalar(O){return this.x+=O,this.y+=O,this.z+=O,this.w+=O,this}addVectors(O,B){return this.x=O.x+B.x,this.y=O.y+B.y,this.z=O.z+B.z,this.w=O.w+B.w,this}addScaledVector(O,B){return this.x+=O.x*B,this.y+=O.y*B,this.z+=O.z*B,this.w+=O.w*B,this}sub(O){return this.x-=O.x,this.y-=O.y,this.z-=O.z,this.w-=O.w,this}subScalar(O){return this.x-=O,this.y-=O,this.z-=O,this.w-=O,this}subVectors(O,B){return this.x=O.x-B.x,this.y=O.y-B.y,this.z=O.z-B.z,this.w=O.w-B.w,this}multiply(O){return this.x*=O.x,this.y*=O.y,this.z*=O.z,this.w*=O.w,this}multiplyScalar(O){return this.x*=O,this.y*=O,this.z*=O,this.w*=O,this}applyMatrix4(O){let B=this.x,z=this.y,k=this.z,G=this.w,H=O.elements;return this.x=H[0]*B+H[4]*z+H[8]*k+H[12]*G,this.y=H[1]*B+H[5]*z+H[9]*k+H[13]*G,this.z=H[2]*B+H[6]*z+H[10]*k+H[14]*G,this.w=H[3]*B+H[7]*z+H[11]*k+H[15]*G,this}divide(O){return this.x/=O.x,this.y/=O.y,this.z/=O.z,this.w/=O.w,this}divideScalar(O){return this.multiplyScalar(1/O)}setAxisAngleFromQuaternion(O){this.w=2*Math.acos(O.w);let B=Math.sqrt(1-O.w*O.w);if(B<0.0001)this.x=1,this.y=0,this.z=0;else this.x=O.x/B,this.y=O.y/B,this.z=O.z/B;return this}setAxisAngleFromRotationMatrix(O){let B,z,k,G,H=0.01,W=0.1,V=O.elements,X=V[0],q=V[4],Y=V[8],Z=V[1],Q=V[5],ee=V[9],ne=V[2],se=V[6],K=V[10];if(Math.abs(q-Z)<0.01&&Math.abs(Y-ne)<0.01&&Math.abs(ee-se)<0.01){if(Math.abs(q+Z)<0.1&&Math.abs(Y+ne)<0.1&&Math.abs(ee+se)<0.1&&Math.abs(X+Q+K-3)<0.1)return this.set(1,0,0,0),this;B=Math.PI;let ce=(X+1)/2,oe=(Q+1)/2,le=(K+1)/2,pe=(q+Z)/4,he=(Y+ne)/4,ge=(ee+se)/4;if(ce>oe&&ce>le)if(ce<0.01)z=0,k=0.707106781,G=0.707106781;else z=Math.sqrt(ce),k=pe/z,G=he/z;else if(oe>le)if(oe<0.01)z=0.707106781,k=0,G=0.707106781;else k=Math.sqrt(oe),z=pe/k,G=ge/k;else if(le<0.01)z=0.707106781,k=0.707106781,G=0;else G=Math.sqrt(le),z=he/G,k=ge/G;return this.set(z,k,G,B),this}let J=Math.sqrt((se-ee)*(se-ee)+(Y-ne)*(Y-ne)+(Z-q)*(Z-q));if(Math.abs(J)<0.001)J=1;return this.x=(se-ee)/J,this.y=(Y-ne)/J,this.z=(Z-q)/J,this.w=Math.acos((X+Q+K-1)/2),this}setFromMatrixPosition(O){let B=O.elements;return this.x=B[12],this.y=B[13],this.z=B[14],this.w=B[15],this}min(O){return this.x=Math.min(this.x,O.x),this.y=Math.min(this.y,O.y),this.z=Math.min(this.z,O.z),this.w=Math.min(this.w,O.w),this}max(O){return this.x=Math.max(this.x,O.x),this.y=Math.max(this.y,O.y),this.z=Math.max(this.z,O.z),this.w=Math.max(this.w,O.w),this}clamp(O,B){return this.x=Mt(this.x,O.x,B.x),this.y=Mt(this.y,O.y,B.y),this.z=Mt(this.z,O.z,B.z),this.w=Mt(this.w,O.w,B.w),this}clampScalar(O,B){return this.x=Mt(this.x,O,B),this.y=Mt(this.y,O,B),this.z=Mt(this.z,O,B),this.w=Mt(this.w,O,B),this}clampLength(O,B){let z=this.length();return this.divideScalar(z||1).multiplyScalar(Mt(z,O,B))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(O){return this.x*O.x+this.y*O.y+this.z*O.z+this.w*O.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(O){return this.normalize().multiplyScalar(O)}lerp(O,B){return this.x+=(O.x-this.x)*B,this.y+=(O.y-this.y)*B,this.z+=(O.z-this.z)*B,this.w+=(O.w-this.w)*B,this}lerpVectors(O,B,z){return this.x=O.x+(B.x-O.x)*z,this.y=O.y+(B.y-O.y)*z,this.z=O.z+(B.z-O.z)*z,this.w=O.w+(B.w-O.w)*z,this}equals(O){return O.x===this.x&&O.y===this.y&&O.z===this.z&&O.w===this.w}fromArray(O,B=0){return this.x=O[B],this.y=O[B+1],this.z=O[B+2],this.w=O[B+3],this}toArray(O=[],B=0){return O[B]=this.x,O[B+1]=this.y,O[B+2]=this.z,O[B+3]=this.w,O}fromBufferAttribute(O,B){return this.x=O.getX(B),this.y=O.getY(B),this.z=O.getZ(B),this.w=O.getW(B),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ao extends $n{constructor(O=1,B=1,z={}){super();z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},z),this.isRenderTarget=!0,this.width=O,this.height=B,this.depth=z.depth,this.scissor=new Gt(0,0,O,B),this.scissorTest=!1,this.viewport=new Gt(0,0,O,B);let k={width:O,height:B,depth:z.depth},G=new Qt(k);this.textures=[];let H=z.count;for(let W=0;W<H;W++)this.textures[W]=G.clone(),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions(z),this.depthBuffer=z.depthBuffer,this.stencilBuffer=z.stencilBuffer,this.resolveDepthBuffer=z.resolveDepthBuffer,this.resolveStencilBuffer=z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=z.depthTexture,this.samples=z.samples,this.multiview=z.multiview}_setTextureOptions(O={}){let B={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(O.mapping!==void 0)B.mapping=O.mapping;if(O.wrapS!==void 0)B.wrapS=O.wrapS;if(O.wrapT!==void 0)B.wrapT=O.wrapT;if(O.wrapR!==void 0)B.wrapR=O.wrapR;if(O.magFilter!==void 0)B.magFilter=O.magFilter;if(O.minFilter!==void 0)B.minFilter=O.minFilter;if(O.format!==void 0)B.format=O.format;if(O.type!==void 0)B.type=O.type;if(O.anisotropy!==void 0)B.anisotropy=O.anisotropy;if(O.colorSpace!==void 0)B.colorSpace=O.colorSpace;if(O.flipY!==void 0)B.flipY=O.flipY;if(O.generateMipmaps!==void 0)B.generateMipmaps=O.generateMipmaps;if(O.internalFormat!==void 0)B.internalFormat=O.internalFormat;for(let z=0;z<this.textures.length;z++)this.textures[z].setValues(B)}get texture(){return this.textures[0]}set texture(O){this.textures[0]=O}set depthTexture(O){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(O!==null)O.renderTarget=this;this._depthTexture=O}get depthTexture(){return this._depthTexture}setSize(O,B,z=1){if(this.width!==O||this.height!==B||this.depth!==z){this.width=O,this.height=B,this.depth=z;for(let k=0,G=this.textures.length;k<G;k++)if(this.textures[k].image.width=O,this.textures[k].image.height=B,this.textures[k].image.depth=z,this.textures[k].isData3DTexture!==!0)this.textures[k].isArrayTexture=this.textures[k].image.depth>1;this.dispose()}this.viewport.set(0,0,O,B),this.scissor.set(0,0,O,B)}clone(){return new this.constructor().copy(this)}copy(O){this.width=O.width,this.height=O.height,this.depth=O.depth,this.scissor.copy(O.scissor),this.scissorTest=O.scissorTest,this.viewport.copy(O.viewport),this.textures.length=0;for(let B=0,z=O.textures.length;B<z;B++){this.textures[B]=O.textures[B].clone(),this.textures[B].isRenderTargetTexture=!0,this.textures[B].renderTarget=this;let k=Object.assign({},O.textures[B].image);this.textures[B].source=new fs(k)}if(this.depthBuffer=O.depthBuffer,this.stencilBuffer=O.stencilBuffer,this.resolveDepthBuffer=O.resolveDepthBuffer,this.resolveStencilBuffer=O.resolveStencilBuffer,O.depthTexture!==null)this.depthTexture=O.depthTexture.clone();return this.samples=O.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends ao{constructor(O=1,B=1,z={}){super(O,B,z);this.isWebGLRenderTarget=!0}}class mr extends Qt{constructor(O=null,B=1,z=1,k=1){super(null);this.isDataArrayTexture=!0,this.image={data:O,width:B,height:z,depth:k},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(O){this.layerUpdates.add(O)}clearLayerUpdates(){this.layerUpdates.clear()}}class oo extends Qt{constructor(O=null,B=1,z=1,k=1){super(null);this.isData3DTexture=!0,this.image={data:O,width:B,height:z,depth:k},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn{constructor(O=new e(1/0,1/0,1/0),B=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=O,this.max=B}set(O,B){return this.min.copy(O),this.max.copy(B),this}setFromArray(O){this.makeEmpty();for(let B=0,z=O.length;B<z;B+=3)this.expandByPoint(xn.fromArray(O,B));return this}setFromBufferAttribute(O){this.makeEmpty();for(let B=0,z=O.count;B<z;B++)this.expandByPoint(xn.fromBufferAttribute(O,B));return this}setFromPoints(O){this.makeEmpty();for(let B=0,z=O.length;B<z;B++)this.expandByPoint(O[B]);return this}setFromCenterAndSize(O,B){let z=xn.copy(B).multiplyScalar(0.5);return this.min.copy(O).sub(z),this.max.copy(O).add(z),this}setFromObject(O,B=!1){return this.makeEmpty(),this.expandByObject(O,B)}clone(){return new this.constructor().copy(this)}copy(O){return this.min.copy(O.min),this.max.copy(O.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(O){return this.isEmpty()?O.set(0,0,0):O.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(O){return this.isEmpty()?O.set(0,0,0):O.subVectors(this.max,this.min)}expandByPoint(O){return this.min.min(O),this.max.max(O),this}expandByVector(O){return this.min.sub(O),this.max.add(O),this}expandByScalar(O){return this.min.addScalar(-O),this.max.addScalar(O),this}expandByObject(O,B=!1){O.updateWorldMatrix(!1,!1);let z=O.geometry;if(z!==void 0){let G=z.getAttribute("position");if(B===!0&&G!==void 0&&O.isInstancedMesh!==!0)for(let H=0,W=G.count;H<W;H++){if(O.isMesh===!0)O.getVertexPosition(H,xn);else xn.fromBufferAttribute(G,H);xn.applyMatrix4(O.matrixWorld),this.expandByPoint(xn)}else{if(O.boundingBox!==void 0){if(O.boundingBox===null)O.computeBoundingBox();Es.copy(O.boundingBox)}else{if(z.boundingBox===null)z.computeBoundingBox();Es.copy(z.boundingBox)}Es.applyMatrix4(O.matrixWorld),this.union(Es)}}let k=O.children;for(let G=0,H=k.length;G<H;G++)this.expandByObject(k[G],B);return this}containsPoint(O){return O.x>=this.min.x&&O.x<=this.max.x&&O.y>=this.min.y&&O.y<=this.max.y&&O.z>=this.min.z&&O.z<=this.max.z}containsBox(O){return this.min.x<=O.min.x&&O.max.x<=this.max.x&&this.min.y<=O.min.y&&O.max.y<=this.max.y&&this.min.z<=O.min.z&&O.max.z<=this.max.z}getParameter(O,B){return B.set((O.x-this.min.x)/(this.max.x-this.min.x),(O.y-this.min.y)/(this.max.y-this.min.y),(O.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(O){return O.max.x>=this.min.x&&O.min.x<=this.max.x&&O.max.y>=this.min.y&&O.min.y<=this.max.y&&O.max.z>=this.min.z&&O.min.z<=this.max.z}intersectsSphere(O){return this.clampPoint(O.center,xn),xn.distanceToSquared(O.center)<=O.radius*O.radius}intersectsPlane(O){let B,z;if(O.normal.x>0)B=O.normal.x*this.min.x,z=O.normal.x*this.max.x;else B=O.normal.x*this.max.x,z=O.normal.x*this.min.x;if(O.normal.y>0)B+=O.normal.y*this.min.y,z+=O.normal.y*this.max.y;else B+=O.normal.y*this.max.y,z+=O.normal.y*this.min.y;if(O.normal.z>0)B+=O.normal.z*this.min.z,z+=O.normal.z*this.max.z;else B+=O.normal.z*this.max.z,z+=O.normal.z*this.min.z;return B<=-O.constant&&z>=-O.constant}intersectsTriangle(O){if(this.isEmpty())return!1;this.getCenter(Ki),ws.subVectors(this.max,Ki),yi.subVectors(O.a,Ki),Si.subVectors(O.b,Ki),Mi.subVectors(O.c,Ki),Hn.subVectors(Si,yi),Vn.subVectors(Mi,Si),ti.subVectors(yi,Mi);let B=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ti.z,ti.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ti.z,0,-ti.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ti.y,ti.x,0];if(!kr(B,yi,Si,Mi,ws))return!1;if(B=[1,0,0,0,1,0,0,0,1],!kr(B,yi,Si,Mi,ws))return!1;return Cs.crossVectors(Hn,Vn),B=[Cs.x,Cs.y,Cs.z],kr(B,yi,Si,Mi,ws)}clampPoint(O,B){return B.copy(O).clamp(this.min,this.max)}distanceToPoint(O){return this.clampPoint(O,xn).distanceTo(O)}getBoundingSphere(O){if(this.isEmpty())O.makeEmpty();else this.getCenter(O.center),O.radius=this.getSize(xn).length()*0.5;return O}intersect(O){if(this.min.max(O.min),this.max.min(O.max),this.isEmpty())this.makeEmpty();return this}union(O){return this.min.min(O.min),this.max.max(O.max),this}applyMatrix4(O){if(this.isEmpty())return this;return Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(O),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(O),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(O),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(O),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(O),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(O),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(O),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(O),this.setFromPoints(Pn),this}translate(O){return this.min.add(O),this.max.add(O),this}equals(O){return O.min.equals(this.min)&&O.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(O){return this.min.fromArray(O.min),this.max.fromArray(O.max),this}}var Pn=[new e,new e,new e,new e,new e,new e,new e,new e],xn=new e,Es=new zn,yi=new e,Si=new e,Mi=new e,Hn=new e,Vn=new e,ti=new e,Ki=new e,ws=new e,Cs=new e,ni=new e;function kr(O,B,z,k,G){for(let H=0,W=O.length-3;H<=W;H+=3){ni.fromArray(O,H);let V=G.x*Math.abs(ni.x)+G.y*Math.abs(ni.y)+G.z*Math.abs(ni.z),X=B.dot(ni),q=z.dot(ni),Y=k.dot(ni);if(Math.max(-Math.max(X,q,Y),Math.min(X,q,Y))>V)return!1}return!0}var _h=new zn,Qi=new e,Gr=new e;class kn{constructor(O=new e,B=-1){this.isSphere=!0,this.center=O,this.radius=B}set(O,B){return this.center.copy(O),this.radius=B,this}setFromPoints(O,B){let z=this.center;if(B!==void 0)z.copy(B);else _h.setFromPoints(O).getCenter(z);let k=0;for(let G=0,H=O.length;G<H;G++)k=Math.max(k,z.distanceToSquared(O[G]));return this.radius=Math.sqrt(k),this}copy(O){return this.center.copy(O.center),this.radius=O.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(O){return O.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(O){return O.distanceTo(this.center)-this.radius}intersectsSphere(O){let B=this.radius+O.radius;return O.center.distanceToSquared(this.center)<=B*B}intersectsBox(O){return O.intersectsSphere(this)}intersectsPlane(O){return Math.abs(O.distanceToPoint(this.center))<=this.radius}clampPoint(O,B){let z=this.center.distanceToSquared(O);if(B.copy(O),z>this.radius*this.radius)B.sub(this.center).normalize(),B.multiplyScalar(this.radius).add(this.center);return B}getBoundingBox(O){if(this.isEmpty())return O.makeEmpty(),O;return O.set(this.center,this.center),O.expandByScalar(this.radius),O}applyMatrix4(O){return this.center.applyMatrix4(O),this.radius=this.radius*O.getMaxScaleOnAxis(),this}translate(O){return this.center.add(O),this}expandByPoint(O){if(this.isEmpty())return this.center.copy(O),this.radius=0,this;Qi.subVectors(O,this.center);let B=Qi.lengthSq();if(B>this.radius*this.radius){let z=Math.sqrt(B),k=(z-this.radius)*0.5;this.center.addScaledVector(Qi,k/z),this.radius+=k}return this}union(O){if(O.isEmpty())return this;if(this.isEmpty())return this.copy(O),this;if(this.center.equals(O.center)===!0)this.radius=Math.max(this.radius,O.radius);else Gr.subVectors(O.center,this.center).setLength(O.radius),this.expandByPoint(Qi.copy(O.center).add(Gr)),this.expandByPoint(Qi.copy(O.center).sub(Gr));return this}equals(O){return O.center.equals(this.center)&&O.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(O){return this.radius=O.radius,this.center.fromArray(O.center),this}}var Ln=new e,Hr=new e,Rs=new e,Wn=new e,Vr=new e,Is=new e,Wr=new e;class Vi{constructor(O=new e,B=new e(0,0,-1)){this.origin=O,this.direction=B}set(O,B){return this.origin.copy(O),this.direction.copy(B),this}copy(O){return this.origin.copy(O.origin),this.direction.copy(O.direction),this}at(O,B){return B.copy(this.origin).addScaledVector(this.direction,O)}lookAt(O){return this.direction.copy(O).sub(this.origin).normalize(),this}recast(O){return this.origin.copy(this.at(O,Ln)),this}closestPointToPoint(O,B){B.subVectors(O,this.origin);let z=B.dot(this.direction);if(z<0)return B.copy(this.origin);return B.copy(this.origin).addScaledVector(this.direction,z)}distanceToPoint(O){return Math.sqrt(this.distanceSqToPoint(O))}distanceSqToPoint(O){let B=Ln.subVectors(O,this.origin).dot(this.direction);if(B<0)return this.origin.distanceToSquared(O);return Ln.copy(this.origin).addScaledVector(this.direction,B),Ln.distanceToSquared(O)}distanceSqToSegment(O,B,z,k){Hr.copy(O).add(B).multiplyScalar(0.5),Rs.copy(B).sub(O).normalize(),Wn.copy(this.origin).sub(Hr);let G=O.distanceTo(B)*0.5,H=-this.direction.dot(Rs),W=Wn.dot(this.direction),V=-Wn.dot(Rs),X=Wn.lengthSq(),q=Math.abs(1-H*H),Y,Z,Q,ee;if(q>0)if(Y=H*V-W,Z=H*W-V,ee=G*q,Y>=0)if(Z>=-ee)if(Z<=ee){let ne=1/q;Y*=ne,Z*=ne,Q=Y*(Y+H*Z+2*W)+Z*(H*Y+Z+2*V)+X}else Z=G,Y=Math.max(0,-(H*Z+W)),Q=-Y*Y+Z*(Z+2*V)+X;else Z=-G,Y=Math.max(0,-(H*Z+W)),Q=-Y*Y+Z*(Z+2*V)+X;else if(Z<=-ee)Y=Math.max(0,-(-H*G+W)),Z=Y>0?-G:Math.min(Math.max(-G,-V),G),Q=-Y*Y+Z*(Z+2*V)+X;else if(Z<=ee)Y=0,Z=Math.min(Math.max(-G,-V),G),Q=Z*(Z+2*V)+X;else Y=Math.max(0,-(H*G+W)),Z=Y>0?G:Math.min(Math.max(-G,-V),G),Q=-Y*Y+Z*(Z+2*V)+X;else Z=H>0?-G:G,Y=Math.max(0,-(H*Z+W)),Q=-Y*Y+Z*(Z+2*V)+X;if(z)z.copy(this.origin).addScaledVector(this.direction,Y);if(k)k.copy(Hr).addScaledVector(Rs,Z);return Q}intersectSphere(O,B){Ln.subVectors(O.center,this.origin);let z=Ln.dot(this.direction),k=Ln.dot(Ln)-z*z,G=O.radius*O.radius;if(k>G)return null;let H=Math.sqrt(G-k),W=z-H,V=z+H;if(V<0)return null;if(W<0)return this.at(V,B);return this.at(W,B)}intersectsSphere(O){if(O.radius<0)return!1;return this.distanceSqToPoint(O.center)<=O.radius*O.radius}distanceToPlane(O){let B=O.normal.dot(this.direction);if(B===0){if(O.distanceToPoint(this.origin)===0)return 0;return null}let z=-(this.origin.dot(O.normal)+O.constant)/B;return z>=0?z:null}intersectPlane(O,B){let z=this.distanceToPlane(O);if(z===null)return null;return this.at(z,B)}intersectsPlane(O){let B=O.distanceToPoint(this.origin);if(B===0)return!0;if(O.normal.dot(this.direction)*B<0)return!0;return!1}intersectBox(O,B){let z,k,G,H,W,V,X=1/this.direction.x,q=1/this.direction.y,Y=1/this.direction.z,Z=this.origin;if(X>=0)z=(O.min.x-Z.x)*X,k=(O.max.x-Z.x)*X;else z=(O.max.x-Z.x)*X,k=(O.min.x-Z.x)*X;if(q>=0)G=(O.min.y-Z.y)*q,H=(O.max.y-Z.y)*q;else G=(O.max.y-Z.y)*q,H=(O.min.y-Z.y)*q;if(z>H||G>k)return null;if(G>z||isNaN(z))z=G;if(H<k||isNaN(k))k=H;if(Y>=0)W=(O.min.z-Z.z)*Y,V=(O.max.z-Z.z)*Y;else W=(O.max.z-Z.z)*Y,V=(O.min.z-Z.z)*Y;if(z>V||W>k)return null;if(W>z||z!==z)z=W;if(V<k||k!==k)k=V;if(k<0)return null;return this.at(z>=0?z:k,B)}intersectsBox(O){return this.intersectBox(O,Ln)!==null}intersectTriangle(O,B,z,k,G){Vr.subVectors(B,O),Is.subVectors(z,O),Wr.crossVectors(Vr,Is);let H=this.direction.dot(Wr),W;if(H>0){if(k)return null;W=1}else if(H<0)W=-1,H=-H;else return null;Wn.subVectors(this.origin,O);let V=W*this.direction.dot(Is.crossVectors(Wn,Is));if(V<0)return null;let X=W*this.direction.dot(Vr.cross(Wn));if(X<0)return null;if(V+X>H)return null;let q=-W*Wn.dot(Wr);if(q<0)return null;return this.at(q/H,G)}applyMatrix4(O){return this.origin.applyMatrix4(O),this.direction.transformDirection(O),this}equals(O){return O.origin.equals(this.origin)&&O.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class i{constructor(O,B,z,k,G,H,W,V,X,q,Y,Z,Q,ee,ne,se){if(i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],O!==void 0)this.set(O,B,z,k,G,H,W,V,X,q,Y,Z,Q,ee,ne,se)}set(O,B,z,k,G,H,W,V,X,q,Y,Z,Q,ee,ne,se){let K=this.elements;return K[0]=O,K[4]=B,K[8]=z,K[12]=k,K[1]=G,K[5]=H,K[9]=W,K[13]=V,K[2]=X,K[6]=q,K[10]=Y,K[14]=Z,K[3]=Q,K[7]=ee,K[11]=ne,K[15]=se,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(O){let B=this.elements,z=O.elements;return B[0]=z[0],B[1]=z[1],B[2]=z[2],B[3]=z[3],B[4]=z[4],B[5]=z[5],B[6]=z[6],B[7]=z[7],B[8]=z[8],B[9]=z[9],B[10]=z[10],B[11]=z[11],B[12]=z[12],B[13]=z[13],B[14]=z[14],B[15]=z[15],this}copyPosition(O){let B=this.elements,z=O.elements;return B[12]=z[12],B[13]=z[13],B[14]=z[14],this}setFromMatrix3(O){let B=O.elements;return this.set(B[0],B[3],B[6],0,B[1],B[4],B[7],0,B[2],B[5],B[8],0,0,0,0,1),this}extractBasis(O,B,z){if(this.determinant()===0)return O.set(1,0,0),B.set(0,1,0),z.set(0,0,1),this;return O.setFromMatrixColumn(this,0),B.setFromMatrixColumn(this,1),z.setFromMatrixColumn(this,2),this}makeBasis(O,B,z){return this.set(O.x,B.x,z.x,0,O.y,B.y,z.y,0,O.z,B.z,z.z,0,0,0,0,1),this}extractRotation(O){if(O.determinant()===0)return this.identity();let B=this.elements,z=O.elements,k=1/bi.setFromMatrixColumn(O,0).length(),G=1/bi.setFromMatrixColumn(O,1).length(),H=1/bi.setFromMatrixColumn(O,2).length();return B[0]=z[0]*k,B[1]=z[1]*k,B[2]=z[2]*k,B[3]=0,B[4]=z[4]*G,B[5]=z[5]*G,B[6]=z[6]*G,B[7]=0,B[8]=z[8]*H,B[9]=z[9]*H,B[10]=z[10]*H,B[11]=0,B[12]=0,B[13]=0,B[14]=0,B[15]=1,this}makeRotationFromEuler(O){let B=this.elements,{x:z,y:k,z:G}=O,H=Math.cos(z),W=Math.sin(z),V=Math.cos(k),X=Math.sin(k),q=Math.cos(G),Y=Math.sin(G);if(O.order==="XYZ"){let Z=H*q,Q=H*Y,ee=W*q,ne=W*Y;B[0]=V*q,B[4]=-V*Y,B[8]=X,B[1]=Q+ee*X,B[5]=Z-ne*X,B[9]=-W*V,B[2]=ne-Z*X,B[6]=ee+Q*X,B[10]=H*V}else if(O.order==="YXZ"){let Z=V*q,Q=V*Y,ee=X*q,ne=X*Y;B[0]=Z+ne*W,B[4]=ee*W-Q,B[8]=H*X,B[1]=H*Y,B[5]=H*q,B[9]=-W,B[2]=Q*W-ee,B[6]=ne+Z*W,B[10]=H*V}else if(O.order==="ZXY"){let Z=V*q,Q=V*Y,ee=X*q,ne=X*Y;B[0]=Z-ne*W,B[4]=-H*Y,B[8]=ee+Q*W,B[1]=Q+ee*W,B[5]=H*q,B[9]=ne-Z*W,B[2]=-H*X,B[6]=W,B[10]=H*V}else if(O.order==="ZYX"){let Z=H*q,Q=H*Y,ee=W*q,ne=W*Y;B[0]=V*q,B[4]=ee*X-Q,B[8]=Z*X+ne,B[1]=V*Y,B[5]=ne*X+Z,B[9]=Q*X-ee,B[2]=-X,B[6]=W*V,B[10]=H*V}else if(O.order==="YZX"){let Z=H*V,Q=H*X,ee=W*V,ne=W*X;B[0]=V*q,B[4]=ne-Z*Y,B[8]=ee*Y+Q,B[1]=Y,B[5]=H*q,B[9]=-W*q,B[2]=-X*q,B[6]=Q*Y+ee,B[10]=Z-ne*Y}else if(O.order==="XZY"){let Z=H*V,Q=H*X,ee=W*V,ne=W*X;B[0]=V*q,B[4]=-Y,B[8]=X*q,B[1]=Z*Y+ne,B[5]=H*q,B[9]=Q*Y-ee,B[2]=ee*Y-Q,B[6]=W*q,B[10]=ne*Y+Z}return B[3]=0,B[7]=0,B[11]=0,B[12]=0,B[13]=0,B[14]=0,B[15]=1,this}makeRotationFromQuaternion(O){return this.compose(xh,O,vh)}lookAt(O,B,z){let k=this.elements;if(hn.subVectors(O,B),hn.lengthSq()===0)hn.z=1;if(hn.normalize(),Xn.crossVectors(z,hn),Xn.lengthSq()===0){if(Math.abs(z.z)===1)hn.x+=0.0001;else hn.z+=0.0001;hn.normalize(),Xn.crossVectors(z,hn)}return Xn.normalize(),Ps.crossVectors(hn,Xn),k[0]=Xn.x,k[4]=Ps.x,k[8]=hn.x,k[1]=Xn.y,k[5]=Ps.y,k[9]=hn.y,k[2]=Xn.z,k[6]=Ps.z,k[10]=hn.z,this}multiply(O){return this.multiplyMatrices(this,O)}premultiply(O){return this.multiplyMatrices(O,this)}multiplyMatrices(O,B){let z=O.elements,k=B.elements,G=this.elements,H=z[0],W=z[4],V=z[8],X=z[12],q=z[1],Y=z[5],Z=z[9],Q=z[13],ee=z[2],ne=z[6],se=z[10],K=z[14],J=z[3],ce=z[7],oe=z[11],le=z[15],pe=k[0],he=k[4],ge=k[8],_e=k[12],ae=k[1],re=k[5],de=k[9],Me=k[13],Re=k[2],be=k[6],De=k[10],Ee=k[14],Te=k[3],Pe=k[7],qe=k[11],Ge=k[15];return G[0]=H*pe+W*ae+V*Re+X*Te,G[4]=H*he+W*re+V*be+X*Pe,G[8]=H*ge+W*de+V*De+X*qe,G[12]=H*_e+W*Me+V*Ee+X*Ge,G[1]=q*pe+Y*ae+Z*Re+Q*Te,G[5]=q*he+Y*re+Z*be+Q*Pe,G[9]=q*ge+Y*de+Z*De+Q*qe,G[13]=q*_e+Y*Me+Z*Ee+Q*Ge,G[2]=ee*pe+ne*ae+se*Re+K*Te,G[6]=ee*he+ne*re+se*be+K*Pe,G[10]=ee*ge+ne*de+se*De+K*qe,G[14]=ee*_e+ne*Me+se*Ee+K*Ge,G[3]=J*pe+ce*ae+oe*Re+le*Te,G[7]=J*he+ce*re+oe*be+le*Pe,G[11]=J*ge+ce*de+oe*De+le*qe,G[15]=J*_e+ce*Me+oe*Ee+le*Ge,this}multiplyScalar(O){let B=this.elements;return B[0]*=O,B[4]*=O,B[8]*=O,B[12]*=O,B[1]*=O,B[5]*=O,B[9]*=O,B[13]*=O,B[2]*=O,B[6]*=O,B[10]*=O,B[14]*=O,B[3]*=O,B[7]*=O,B[11]*=O,B[15]*=O,this}determinant(){let O=this.elements,B=O[0],z=O[4],k=O[8],G=O[12],H=O[1],W=O[5],V=O[9],X=O[13],q=O[2],Y=O[6],Z=O[10],Q=O[14],ee=O[3],ne=O[7],se=O[11],K=O[15],J=V*Q-X*Z,ce=W*Q-X*Y,oe=W*Z-V*Y,le=H*Q-X*q,pe=H*Z-V*q,he=H*Y-W*q;return B*(ne*J-se*ce+K*oe)-z*(ee*J-se*le+K*pe)+k*(ee*ce-ne*le+K*he)-G*(ee*oe-ne*pe+se*he)}transpose(){let O=this.elements,B;return B=O[1],O[1]=O[4],O[4]=B,B=O[2],O[2]=O[8],O[8]=B,B=O[6],O[6]=O[9],O[9]=B,B=O[3],O[3]=O[12],O[12]=B,B=O[7],O[7]=O[13],O[13]=B,B=O[11],O[11]=O[14],O[14]=B,this}setPosition(O,B,z){let k=this.elements;if(O.isVector3)k[12]=O.x,k[13]=O.y,k[14]=O.z;else k[12]=O,k[13]=B,k[14]=z;return this}invert(){let O=this.elements,B=O[0],z=O[1],k=O[2],G=O[3],H=O[4],W=O[5],V=O[6],X=O[7],q=O[8],Y=O[9],Z=O[10],Q=O[11],ee=O[12],ne=O[13],se=O[14],K=O[15],J=Y*se*X-ne*Z*X+ne*V*Q-W*se*Q-Y*V*K+W*Z*K,ce=ee*Z*X-q*se*X-ee*V*Q+H*se*Q+q*V*K-H*Z*K,oe=q*ne*X-ee*Y*X+ee*W*Q-H*ne*Q-q*W*K+H*Y*K,le=ee*Y*V-q*ne*V-ee*W*Z+H*ne*Z+q*W*se-H*Y*se,pe=B*J+z*ce+k*oe+G*le;if(pe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let he=1/pe;return O[0]=J*he,O[1]=(ne*Z*G-Y*se*G-ne*k*Q+z*se*Q+Y*k*K-z*Z*K)*he,O[2]=(W*se*G-ne*V*G+ne*k*X-z*se*X-W*k*K+z*V*K)*he,O[3]=(Y*V*G-W*Z*G-Y*k*X+z*Z*X+W*k*Q-z*V*Q)*he,O[4]=ce*he,O[5]=(q*se*G-ee*Z*G+ee*k*Q-B*se*Q-q*k*K+B*Z*K)*he,O[6]=(ee*V*G-H*se*G-ee*k*X+B*se*X+H*k*K-B*V*K)*he,O[7]=(H*Z*G-q*V*G+q*k*X-B*Z*X-H*k*Q+B*V*Q)*he,O[8]=oe*he,O[9]=(ee*Y*G-q*ne*G-ee*z*Q+B*ne*Q+q*z*K-B*Y*K)*he,O[10]=(H*ne*G-ee*W*G+ee*z*X-B*ne*X-H*z*K+B*W*K)*he,O[11]=(q*W*G-H*Y*G-q*z*X+B*Y*X+H*z*Q-B*W*Q)*he,O[12]=le*he,O[13]=(q*ne*k-ee*Y*k+ee*z*Z-B*ne*Z-q*z*se+B*Y*se)*he,O[14]=(ee*W*k-H*ne*k-ee*z*V+B*ne*V+H*z*se-B*W*se)*he,O[15]=(H*Y*k-q*W*k+q*z*V-B*Y*V-H*z*Z+B*W*Z)*he,this}scale(O){let B=this.elements,{x:z,y:k,z:G}=O;return B[0]*=z,B[4]*=k,B[8]*=G,B[1]*=z,B[5]*=k,B[9]*=G,B[2]*=z,B[6]*=k,B[10]*=G,B[3]*=z,B[7]*=k,B[11]*=G,this}getMaxScaleOnAxis(){let O=this.elements,B=O[0]*O[0]+O[1]*O[1]+O[2]*O[2],z=O[4]*O[4]+O[5]*O[5]+O[6]*O[6],k=O[8]*O[8]+O[9]*O[9]+O[10]*O[10];return Math.sqrt(Math.max(B,z,k))}makeTranslation(O,B,z){if(O.isVector3)this.set(1,0,0,O.x,0,1,0,O.y,0,0,1,O.z,0,0,0,1);else this.set(1,0,0,O,0,1,0,B,0,0,1,z,0,0,0,1);return this}makeRotationX(O){let B=Math.cos(O),z=Math.sin(O);return this.set(1,0,0,0,0,B,-z,0,0,z,B,0,0,0,0,1),this}makeRotationY(O){let B=Math.cos(O),z=Math.sin(O);return this.set(B,0,z,0,0,1,0,0,-z,0,B,0,0,0,0,1),this}makeRotationZ(O){let B=Math.cos(O),z=Math.sin(O);return this.set(B,-z,0,0,z,B,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(O,B){let z=Math.cos(B),k=Math.sin(B),G=1-z,{x:H,y:W,z:V}=O,X=G*H,q=G*W;return this.set(X*H+z,X*W-k*V,X*V+k*W,0,X*W+k*V,q*W+z,q*V-k*H,0,X*V-k*W,q*V+k*H,G*V*V+z,0,0,0,0,1),this}makeScale(O,B,z){return this.set(O,0,0,0,0,B,0,0,0,0,z,0,0,0,0,1),this}makeShear(O,B,z,k,G,H){return this.set(1,z,G,0,O,1,H,0,B,k,1,0,0,0,0,1),this}compose(O,B,z){let k=this.elements,{_x:G,_y:H,_z:W,_w:V}=B,X=G+G,q=H+H,Y=W+W,Z=G*X,Q=G*q,ee=G*Y,ne=H*q,se=H*Y,K=W*Y,J=V*X,ce=V*q,oe=V*Y,{x:le,y:pe,z:he}=z;return k[0]=(1-(ne+K))*le,k[1]=(Q+oe)*le,k[2]=(ee-ce)*le,k[3]=0,k[4]=(Q-oe)*pe,k[5]=(1-(Z+K))*pe,k[6]=(se+J)*pe,k[7]=0,k[8]=(ee+ce)*he,k[9]=(se-J)*he,k[10]=(1-(Z+ne))*he,k[11]=0,k[12]=O.x,k[13]=O.y,k[14]=O.z,k[15]=1,this}decompose(O,B,z){let k=this.elements;if(O.x=k[12],O.y=k[13],O.z=k[14],this.determinant()===0)return z.set(1,1,1),B.identity(),this;let G=bi.set(k[0],k[1],k[2]).length(),H=bi.set(k[4],k[5],k[6]).length(),W=bi.set(k[8],k[9],k[10]).length();if(this.determinant()<0)G=-G;vn.copy(this);let X=1/G,q=1/H,Y=1/W;return vn.elements[0]*=X,vn.elements[1]*=X,vn.elements[2]*=X,vn.elements[4]*=q,vn.elements[5]*=q,vn.elements[6]*=q,vn.elements[8]*=Y,vn.elements[9]*=Y,vn.elements[10]*=Y,B.setFromRotationMatrix(vn),z.x=G,z.y=H,z.z=W,this}makePerspective(O,B,z,k,G,H,W=2000,V=!1){let X=this.elements,q=2*G/(B-O),Y=2*G/(z-k),Z=(B+O)/(B-O),Q=(z+k)/(z-k),ee,ne;if(V)ee=G/(H-G),ne=H*G/(H-G);else if(W===2000)ee=-(H+G)/(H-G),ne=-2*H*G/(H-G);else if(W===2001)ee=-H/(H-G),ne=-H*G/(H-G);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return X[0]=q,X[4]=0,X[8]=Z,X[12]=0,X[1]=0,X[5]=Y,X[9]=Q,X[13]=0,X[2]=0,X[6]=0,X[10]=ee,X[14]=ne,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(O,B,z,k,G,H,W=2000,V=!1){let X=this.elements,q=2/(B-O),Y=2/(z-k),Z=-(B+O)/(B-O),Q=-(z+k)/(z-k),ee,ne;if(V)ee=1/(H-G),ne=H/(H-G);else if(W===2000)ee=-2/(H-G),ne=-(H+G)/(H-G);else if(W===2001)ee=-1/(H-G),ne=-G/(H-G);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return X[0]=q,X[4]=0,X[8]=0,X[12]=Z,X[1]=0,X[5]=Y,X[9]=0,X[13]=Q,X[2]=0,X[6]=0,X[10]=ee,X[14]=ne,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(O){let B=this.elements,z=O.elements;for(let k=0;k<16;k++)if(B[k]!==z[k])return!1;return!0}fromArray(O,B=0){for(let z=0;z<16;z++)this.elements[z]=O[z+B];return this}toArray(O=[],B=0){let z=this.elements;return O[B]=z[0],O[B+1]=z[1],O[B+2]=z[2],O[B+3]=z[3],O[B+4]=z[4],O[B+5]=z[5],O[B+6]=z[6],O[B+7]=z[7],O[B+8]=z[8],O[B+9]=z[9],O[B+10]=z[10],O[B+11]=z[11],O[B+12]=z[12],O[B+13]=z[13],O[B+14]=z[14],O[B+15]=z[15],O}}var bi=new e,vn=new i,xh=new e(0,0,0),vh=new e(1,1,1),Xn=new e,Ps=new e,hn=new e,Qo=new i,jo=new Kn;class Sn{constructor(O=0,B=0,z=0,k=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=O,this._y=B,this._z=z,this._order=k}get x(){return this._x}set x(O){this._x=O,this._onChangeCallback()}get y(){return this._y}set y(O){this._y=O,this._onChangeCallback()}get z(){return this._z}set z(O){this._z=O,this._onChangeCallback()}get order(){return this._order}set order(O){this._order=O,this._onChangeCallback()}set(O,B,z,k=this._order){return this._x=O,this._y=B,this._z=z,this._order=k,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(O){return this._x=O._x,this._y=O._y,this._z=O._z,this._order=O._order,this._onChangeCallback(),this}setFromRotationMatrix(O,B=this._order,z=!0){let k=O.elements,G=k[0],H=k[4],W=k[8],V=k[1],X=k[5],q=k[9],Y=k[2],Z=k[6],Q=k[10];switch(B){case"XYZ":if(this._y=Math.asin(Mt(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,Q),this._z=Math.atan2(-H,G);else this._x=Math.atan2(Z,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Mt(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(W,Q),this._z=Math.atan2(V,X);else this._y=Math.atan2(-Y,G),this._z=0;break;case"ZXY":if(this._x=Math.asin(Mt(Z,-1,1)),Math.abs(Z)<0.9999999)this._y=Math.atan2(-Y,Q),this._z=Math.atan2(-H,X);else this._y=0,this._z=Math.atan2(V,G);break;case"ZYX":if(this._y=Math.asin(-Mt(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(Z,Q),this._z=Math.atan2(V,G);else this._x=0,this._z=Math.atan2(-H,X);break;case"YZX":if(this._z=Math.asin(Mt(V,-1,1)),Math.abs(V)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-Y,G);else this._x=0,this._y=Math.atan2(W,Q);break;case"XZY":if(this._z=Math.asin(-Mt(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(Z,X),this._y=Math.atan2(W,G);else this._x=Math.atan2(-q,Q),this._y=0;break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+B)}if(this._order=B,z===!0)this._onChangeCallback();return this}setFromQuaternion(O,B,z){return Qo.makeRotationFromQuaternion(O),this.setFromRotationMatrix(Qo,B,z)}setFromVector3(O,B=this._order){return this.set(O.x,O.y,O.z,B)}reorder(O){return jo.setFromEuler(this),this.setFromQuaternion(jo,O)}equals(O){return O._x===this._x&&O._y===this._y&&O._z===this._z&&O._order===this._order}fromArray(O){if(this._x=O[0],this._y=O[1],this._z=O[2],O[3]!==void 0)this._order=O[3];return this._onChangeCallback(),this}toArray(O=[],B=0){return O[B]=this._x,O[B+1]=this._y,O[B+2]=this._z,O[B+3]=this._order,O}_onChange(O){return this._onChangeCallback=O,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class ps{constructor(){this.mask=1}set(O){this.mask=(1<<O|0)>>>0}enable(O){this.mask|=1<<O|0}enableAll(){this.mask=-1}toggle(O){this.mask^=1<<O|0}disable(O){this.mask&=~(1<<O|0)}disableAll(){this.mask=0}test(O){return(this.mask&O.mask)!==0}isEnabled(O){return(this.mask&(1<<O|0))!==0}}var yh=0,el=new e,Ti=new Kn,Dn=new i,Ls=new e,ji=new e,Sh=new e,Mh=new Kn,tl=new e(1,0,0),nl=new e(0,1,0),il=new e(0,0,1),sl={type:"added"},bh={type:"removed"},Ai={type:"childadded",child:null},Xr={type:"childremoved",child:null};class a extends $n{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let O=new e,B=new Sn,z=new Kn,k=new e(1,1,1);function G(){z.setFromEuler(B,!1)}function H(){B.setFromQuaternion(z,void 0,!1)}B._onChange(G),z._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:O},rotation:{configurable:!0,enumerable:!0,value:B},quaternion:{configurable:!0,enumerable:!0,value:z},scale:{configurable:!0,enumerable:!0,value:k},modelViewMatrix:{value:new i},normalMatrix:{value:new gt}}),this.matrix=new i,this.matrixWorld=new i,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(O){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(O),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(O){return this.quaternion.premultiply(O),this}setRotationFromAxisAngle(O,B){this.quaternion.setFromAxisAngle(O,B)}setRotationFromEuler(O){this.quaternion.setFromEuler(O,!0)}setRotationFromMatrix(O){this.quaternion.setFromRotationMatrix(O)}setRotationFromQuaternion(O){this.quaternion.copy(O)}rotateOnAxis(O,B){return Ti.setFromAxisAngle(O,B),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(O,B){return Ti.setFromAxisAngle(O,B),this.quaternion.premultiply(Ti),this}rotateX(O){return this.rotateOnAxis(tl,O)}rotateY(O){return this.rotateOnAxis(nl,O)}rotateZ(O){return this.rotateOnAxis(il,O)}translateOnAxis(O,B){return el.copy(O).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(B)),this}translateX(O){return this.translateOnAxis(tl,O)}translateY(O){return this.translateOnAxis(nl,O)}translateZ(O){return this.translateOnAxis(il,O)}localToWorld(O){return this.updateWorldMatrix(!0,!1),O.applyMatrix4(this.matrixWorld)}worldToLocal(O){return this.updateWorldMatrix(!0,!1),O.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(O,B,z){if(O.isVector3)Ls.copy(O);else Ls.set(O,B,z);let k=this.parent;if(this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Dn.lookAt(ji,Ls,this.up);else Dn.lookAt(Ls,ji,this.up);if(this.quaternion.setFromRotationMatrix(Dn),k)Dn.extractRotation(k.matrixWorld),Ti.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ti.invert())}add(O){if(arguments.length>1){for(let B=0;B<arguments.length;B++)this.add(arguments[B]);return this}if(O===this)return ct("Object3D.add: object can't be added as a child of itself.",O),this;if(O&&O.isObject3D)O.removeFromParent(),O.parent=this,this.children.push(O),O.dispatchEvent(sl),Ai.child=O,this.dispatchEvent(Ai),Ai.child=null;else ct("Object3D.add: object not an instance of THREE.Object3D.",O);return this}remove(O){if(arguments.length>1){for(let z=0;z<arguments.length;z++)this.remove(arguments[z]);return this}let B=this.children.indexOf(O);if(B!==-1)O.parent=null,this.children.splice(B,1),O.dispatchEvent(bh),Xr.child=O,this.dispatchEvent(Xr),Xr.child=null;return this}removeFromParent(){let O=this.parent;if(O!==null)O.remove(this);return this}clear(){return this.remove(...this.children)}attach(O){if(this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),O.parent!==null)O.parent.updateWorldMatrix(!0,!1),Dn.multiply(O.parent.matrixWorld);return O.applyMatrix4(Dn),O.removeFromParent(),O.parent=this,this.children.push(O),O.updateWorldMatrix(!1,!0),O.dispatchEvent(sl),Ai.child=O,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(O){return this.getObjectByProperty("id",O)}getObjectByName(O){return this.getObjectByProperty("name",O)}getObjectByProperty(O,B){if(this[O]===B)return this;for(let z=0,k=this.children.length;z<k;z++){let H=this.children[z].getObjectByProperty(O,B);if(H!==void 0)return H}return}getObjectsByProperty(O,B,z=[]){if(this[O]===B)z.push(this);let k=this.children;for(let G=0,H=k.length;G<H;G++)k[G].getObjectsByProperty(O,B,z);return z}getWorldPosition(O){return this.updateWorldMatrix(!0,!1),O.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(O){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,O,Sh),O}getWorldScale(O){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Mh,O),O}getWorldDirection(O){this.updateWorldMatrix(!0,!1);let B=this.matrixWorld.elements;return O.set(B[8],B[9],B[10]).normalize()}raycast(){}traverse(O){O(this);let B=this.children;for(let z=0,k=B.length;z<k;z++)B[z].traverse(O)}traverseVisible(O){if(this.visible===!1)return;O(this);let B=this.children;for(let z=0,k=B.length;z<k;z++)B[z].traverseVisible(O)}traverseAncestors(O){let B=this.parent;if(B!==null)O(B),B.traverseAncestors(O)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(O){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||O){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,O=!0}let B=this.children;for(let z=0,k=B.length;z<k;z++)B[z].updateMatrixWorld(O)}updateWorldMatrix(O,B){let z=this.parent;if(O===!0&&z!==null)z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(B===!0){let k=this.children;for(let G=0,H=k.length;G<H;G++)k[G].updateWorldMatrix(!1,!0)}}toJSON(O){let B=O===void 0||typeof O==="string",z={};if(B)O={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let k={};if(k.uuid=this.uuid,k.type=this.type,this.name!=="")k.name=this.name;if(this.castShadow===!0)k.castShadow=!0;if(this.receiveShadow===!0)k.receiveShadow=!0;if(this.visible===!1)k.visible=!1;if(this.frustumCulled===!1)k.frustumCulled=!1;if(this.renderOrder!==0)k.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)k.userData=this.userData;if(k.layers=this.layers.mask,k.matrix=this.matrix.toArray(),k.up=this.up.toArray(),this.matrixAutoUpdate===!1)k.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(k.type="InstancedMesh",k.count=this.count,k.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)k.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(k.type="BatchedMesh",k.perObjectFrustumCulled=this.perObjectFrustumCulled,k.sortObjects=this.sortObjects,k.drawRanges=this._drawRanges,k.reservedRanges=this._reservedRanges,k.geometryInfo=this._geometryInfo.map((W)=>({...W,boundingBox:W.boundingBox?W.boundingBox.toJSON():void 0,boundingSphere:W.boundingSphere?W.boundingSphere.toJSON():void 0})),k.instanceInfo=this._instanceInfo.map((W)=>({...W})),k.availableInstanceIds=this._availableInstanceIds.slice(),k.availableGeometryIds=this._availableGeometryIds.slice(),k.nextIndexStart=this._nextIndexStart,k.nextVertexStart=this._nextVertexStart,k.geometryCount=this._geometryCount,k.maxInstanceCount=this._maxInstanceCount,k.maxVertexCount=this._maxVertexCount,k.maxIndexCount=this._maxIndexCount,k.geometryInitialized=this._geometryInitialized,k.matricesTexture=this._matricesTexture.toJSON(O),k.indirectTexture=this._indirectTexture.toJSON(O),this._colorsTexture!==null)k.colorsTexture=this._colorsTexture.toJSON(O);if(this.boundingSphere!==null)k.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)k.boundingBox=this.boundingBox.toJSON()}function G(W,V){if(W[V.uuid]===void 0)W[V.uuid]=V.toJSON(O);return V.uuid}if(this.isScene){if(this.background){if(this.background.isColor)k.background=this.background.toJSON();else if(this.background.isTexture)k.background=this.background.toJSON(O).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)k.environment=this.environment.toJSON(O).uuid}else if(this.isMesh||this.isLine||this.isPoints){k.geometry=G(O.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let V=W.shapes;if(Array.isArray(V))for(let X=0,q=V.length;X<q;X++){let Y=V[X];G(O.shapes,Y)}else G(O.shapes,V)}}if(this.isSkinnedMesh){if(k.bindMode=this.bindMode,k.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)G(O.skeletons,this.skeleton),k.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let V=0,X=this.material.length;V<X;V++)W.push(G(O.materials,this.material[V]));k.material=W}else k.material=G(O.materials,this.material);if(this.children.length>0){k.children=[];for(let W=0;W<this.children.length;W++)k.children.push(this.children[W].toJSON(O).object)}if(this.animations.length>0){k.animations=[];for(let W=0;W<this.animations.length;W++){let V=this.animations[W];k.animations.push(G(O.animations,V))}}if(B){let W=H(O.geometries),V=H(O.materials),X=H(O.textures),q=H(O.images),Y=H(O.shapes),Z=H(O.skeletons),Q=H(O.animations),ee=H(O.nodes);if(W.length>0)z.geometries=W;if(V.length>0)z.materials=V;if(X.length>0)z.textures=X;if(q.length>0)z.images=q;if(Y.length>0)z.shapes=Y;if(Z.length>0)z.skeletons=Z;if(Q.length>0)z.animations=Q;if(ee.length>0)z.nodes=ee}return z.object=k,z;function H(W){let V=[];for(let X in W){let q=W[X];delete q.metadata,V.push(q)}return V}}clone(O){return new this.constructor().copy(this,O)}copy(O,B=!0){if(this.name=O.name,this.up.copy(O.up),this.position.copy(O.position),this.rotation.order=O.rotation.order,this.quaternion.copy(O.quaternion),this.scale.copy(O.scale),this.matrix.copy(O.matrix),this.matrixWorld.copy(O.matrixWorld),this.matrixAutoUpdate=O.matrixAutoUpdate,this.matrixWorldAutoUpdate=O.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=O.matrixWorldNeedsUpdate,this.layers.mask=O.layers.mask,this.visible=O.visible,this.castShadow=O.castShadow,this.receiveShadow=O.receiveShadow,this.frustumCulled=O.frustumCulled,this.renderOrder=O.renderOrder,this.animations=O.animations.slice(),this.userData=JSON.parse(JSON.stringify(O.userData)),B===!0)for(let z=0;z<O.children.length;z++){let k=O.children[z];this.add(k.clone())}return this}}a.DEFAULT_UP=new e(0,1,0);a.DEFAULT_MATRIX_AUTO_UPDATE=!0;a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new e,Un=new e,qr=new e,Nn=new e,Ei=new e,wi=new e,rl=new e,Yr=new e,Zr=new e,Jr=new e,$r=new Gt,Kr=new Gt,Qr=new Gt;class gn{constructor(O=new e,B=new e,z=new e){this.a=O,this.b=B,this.c=z}static getNormal(O,B,z,k){k.subVectors(z,B),yn.subVectors(O,B),k.cross(yn);let G=k.lengthSq();if(G>0)return k.multiplyScalar(1/Math.sqrt(G));return k.set(0,0,0)}static getBarycoord(O,B,z,k,G){yn.subVectors(k,B),Un.subVectors(z,B),qr.subVectors(O,B);let H=yn.dot(yn),W=yn.dot(Un),V=yn.dot(qr),X=Un.dot(Un),q=Un.dot(qr),Y=H*X-W*W;if(Y===0)return G.set(0,0,0),null;let Z=1/Y,Q=(X*V-W*q)*Z,ee=(H*q-W*V)*Z;return G.set(1-Q-ee,ee,Q)}static containsPoint(O,B,z,k){if(this.getBarycoord(O,B,z,k,Nn)===null)return!1;return Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(O,B,z,k,G,H,W,V){if(this.getBarycoord(O,B,z,k,Nn)===null){if(V.x=0,V.y=0,"z"in V)V.z=0;if("w"in V)V.w=0;return null}return V.setScalar(0),V.addScaledVector(G,Nn.x),V.addScaledVector(H,Nn.y),V.addScaledVector(W,Nn.z),V}static getInterpolatedAttribute(O,B,z,k,G,H){return $r.setScalar(0),Kr.setScalar(0),Qr.setScalar(0),$r.fromBufferAttribute(O,B),Kr.fromBufferAttribute(O,z),Qr.fromBufferAttribute(O,k),H.setScalar(0),H.addScaledVector($r,G.x),H.addScaledVector(Kr,G.y),H.addScaledVector(Qr,G.z),H}static isFrontFacing(O,B,z,k){return yn.subVectors(z,B),Un.subVectors(O,B),yn.cross(Un).dot(k)<0?!0:!1}set(O,B,z){return this.a.copy(O),this.b.copy(B),this.c.copy(z),this}setFromPointsAndIndices(O,B,z,k){return this.a.copy(O[B]),this.b.copy(O[z]),this.c.copy(O[k]),this}setFromAttributeAndIndices(O,B,z,k){return this.a.fromBufferAttribute(O,B),this.b.fromBufferAttribute(O,z),this.c.fromBufferAttribute(O,k),this}clone(){return new this.constructor().copy(this)}copy(O){return this.a.copy(O.a),this.b.copy(O.b),this.c.copy(O.c),this}getArea(){return yn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),yn.cross(Un).length()*0.5}getMidpoint(O){return O.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(O){return gn.getNormal(this.a,this.b,this.c,O)}getPlane(O){return O.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(O,B){return gn.getBarycoord(O,this.a,this.b,this.c,B)}getInterpolation(O,B,z,k,G){return gn.getInterpolation(O,this.a,this.b,this.c,B,z,k,G)}containsPoint(O){return gn.containsPoint(O,this.a,this.b,this.c)}isFrontFacing(O){return gn.isFrontFacing(this.a,this.b,this.c,O)}intersectsBox(O){return O.intersectsTriangle(this)}closestPointToPoint(O,B){let z=this.a,k=this.b,G=this.c,H,W;Ei.subVectors(k,z),wi.subVectors(G,z),Yr.subVectors(O,z);let V=Ei.dot(Yr),X=wi.dot(Yr);if(V<=0&&X<=0)return B.copy(z);Zr.subVectors(O,k);let q=Ei.dot(Zr),Y=wi.dot(Zr);if(q>=0&&Y<=q)return B.copy(k);let Z=V*Y-q*X;if(Z<=0&&V>=0&&q<=0)return H=V/(V-q),B.copy(z).addScaledVector(Ei,H);Jr.subVectors(O,G);let Q=Ei.dot(Jr),ee=wi.dot(Jr);if(ee>=0&&Q<=ee)return B.copy(G);let ne=Q*X-V*ee;if(ne<=0&&X>=0&&ee<=0)return W=X/(X-ee),B.copy(z).addScaledVector(wi,W);let se=q*ee-Q*Y;if(se<=0&&Y-q>=0&&Q-ee>=0)return rl.subVectors(G,k),W=(Y-q)/(Y-q+(Q-ee)),B.copy(k).addScaledVector(rl,W);let K=1/(se+ne+Z);return H=ne*K,W=Z*K,B.copy(z).addScaledVector(Ei,H).addScaledVector(wi,W)}equals(O){return O.a.equals(this.a)&&O.b.equals(this.b)&&O.c.equals(this.c)}}var xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function jr(O,B,z){if(z<0)z+=1;if(z>1)z-=1;if(z<0.16666666666666666)return O+(B-O)*6*z;if(z<0.5)return B;if(z<0.6666666666666666)return O+(B-O)*6*(0.6666666666666666-z);return O}class t{constructor(O,B,z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(O,B,z)}set(O,B,z){if(B===void 0&&z===void 0){let k=O;if(k&&k.isColor)this.copy(k);else if(typeof k==="number")this.setHex(k);else if(typeof k==="string")this.setStyle(k)}else this.setRGB(O,B,z);return this}setScalar(O){return this.r=O,this.g=O,this.b=O,this}setHex(O,B="srgb"){return O=Math.floor(O),this.r=(O>>16&255)/255,this.g=(O>>8&255)/255,this.b=(O&255)/255,bt.colorSpaceToWorking(this,B),this}setRGB(O,B,z,k=bt.workingColorSpace){return this.r=O,this.g=B,this.b=z,bt.colorSpaceToWorking(this,k),this}setHSL(O,B,z,k=bt.workingColorSpace){if(O=fh(O,1),B=Mt(B,0,1),z=Mt(z,0,1),B===0)this.r=this.g=this.b=z;else{let G=z<=0.5?z*(1+B):z+B-z*B,H=2*z-G;this.r=jr(H,G,O+0.3333333333333333),this.g=jr(H,G,O),this.b=jr(H,G,O-0.3333333333333333)}return bt.colorSpaceToWorking(this,k),this}setStyle(O,B="srgb"){function z(G){if(G===void 0)return;if(parseFloat(G)<1)ht("Color: Alpha component of "+O+" will be ignored.")}let k;if(k=/^(\w+)\(([^\)]*)\)/.exec(O)){let G,H=k[1],W=k[2];switch(H){case"rgb":case"rgba":if(G=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return z(G[4]),this.setRGB(Math.min(255,parseInt(G[1],10))/255,Math.min(255,parseInt(G[2],10))/255,Math.min(255,parseInt(G[3],10))/255,B);if(G=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return z(G[4]),this.setRGB(Math.min(100,parseInt(G[1],10))/100,Math.min(100,parseInt(G[2],10))/100,Math.min(100,parseInt(G[3],10))/100,B);break;case"hsl":case"hsla":if(G=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return z(G[4]),this.setHSL(parseFloat(G[1])/360,parseFloat(G[2])/100,parseFloat(G[3])/100,B);break;default:ht("Color: Unknown color model "+O)}}else if(k=/^\#([A-Fa-f\d]+)$/.exec(O)){let G=k[1],H=G.length;if(H===3)return this.setRGB(parseInt(G.charAt(0),16)/15,parseInt(G.charAt(1),16)/15,parseInt(G.charAt(2),16)/15,B);else if(H===6)return this.setHex(parseInt(G,16),B);else ht("Color: Invalid hex color "+O)}else if(O&&O.length>0)return this.setColorName(O,B);return this}setColorName(O,B="srgb"){let z=xc[O.toLowerCase()];if(z!==void 0)this.setHex(z,B);else ht("Color: Unknown color "+O);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(O){return this.r=O.r,this.g=O.g,this.b=O.b,this}copySRGBToLinear(O){return this.r=On(O.r),this.g=On(O.g),this.b=On(O.b),this}copyLinearToSRGB(O){return this.r=Di(O.r),this.g=Di(O.g),this.b=Di(O.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(O="srgb"){return bt.workingToColorSpace(en.copy(this),O),Math.round(Mt(en.r*255,0,255))*65536+Math.round(Mt(en.g*255,0,255))*256+Math.round(Mt(en.b*255,0,255))}getHexString(O="srgb"){return("000000"+this.getHex(O).toString(16)).slice(-6)}getHSL(O,B=bt.workingColorSpace){bt.workingToColorSpace(en.copy(this),B);let{r:z,g:k,b:G}=en,H=Math.max(z,k,G),W=Math.min(z,k,G),V,X,q=(W+H)/2;if(W===H)V=0,X=0;else{let Y=H-W;switch(X=q<=0.5?Y/(H+W):Y/(2-H-W),H){case z:V=(k-G)/Y+(k<G?6:0);break;case k:V=(G-z)/Y+2;break;case G:V=(z-k)/Y+4;break}V/=6}return O.h=V,O.s=X,O.l=q,O}getRGB(O,B=bt.workingColorSpace){return bt.workingToColorSpace(en.copy(this),B),O.r=en.r,O.g=en.g,O.b=en.b,O}getStyle(O="srgb"){bt.workingToColorSpace(en.copy(this),O);let{r:B,g:z,b:k}=en;if(O!=="srgb")return`color(${O} ${B.toFixed(3)} ${z.toFixed(3)} ${k.toFixed(3)})`;return`rgb(${Math.round(B*255)},${Math.round(z*255)},${Math.round(k*255)})`}offsetHSL(O,B,z){return this.getHSL(qn),this.setHSL(qn.h+O,qn.s+B,qn.l+z)}add(O){return this.r+=O.r,this.g+=O.g,this.b+=O.b,this}addColors(O,B){return this.r=O.r+B.r,this.g=O.g+B.g,this.b=O.b+B.b,this}addScalar(O){return this.r+=O,this.g+=O,this.b+=O,this}sub(O){return this.r=Math.max(0,this.r-O.r),this.g=Math.max(0,this.g-O.g),this.b=Math.max(0,this.b-O.b),this}multiply(O){return this.r*=O.r,this.g*=O.g,this.b*=O.b,this}multiplyScalar(O){return this.r*=O,this.g*=O,this.b*=O,this}lerp(O,B){return this.r+=(O.r-this.r)*B,this.g+=(O.g-this.g)*B,this.b+=(O.b-this.b)*B,this}lerpColors(O,B,z){return this.r=O.r+(B.r-O.r)*z,this.g=O.g+(B.g-O.g)*z,this.b=O.b+(B.b-O.b)*z,this}lerpHSL(O,B){this.getHSL(qn),O.getHSL(Ds);let z=Nr(qn.h,Ds.h,B),k=Nr(qn.s,Ds.s,B),G=Nr(qn.l,Ds.l,B);return this.setHSL(z,k,G),this}setFromVector3(O){return this.r=O.x,this.g=O.y,this.b=O.z,this}applyMatrix3(O){let B=this.r,z=this.g,k=this.b,G=O.elements;return this.r=G[0]*B+G[3]*z+G[6]*k,this.g=G[1]*B+G[4]*z+G[7]*k,this.b=G[2]*B+G[5]*z+G[8]*k,this}equals(O){return O.r===this.r&&O.g===this.g&&O.b===this.b}fromArray(O,B=0){return this.r=O[B],this.g=O[B+1],this.b=O[B+2],this}toArray(O=[],B=0){return O[B]=this.r,O[B+1]=this.g,O[B+2]=this.b,O}fromBufferAttribute(O,B){return this.r=O.getX(B),this.g=O.getY(B),this.b=O.getZ(B),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var en=new t;t.NAMES=xc;var Th=0;class Gn extends $n{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new t(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(O){if(this._alphaTest>0!==O>0)this.version++;this._alphaTest=O}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(O){if(O===void 0)return;for(let B in O){let z=O[B];if(z===void 0){ht(`Material: parameter '${B}' has value of undefined.`);continue}let k=this[B];if(k===void 0){ht(`Material: '${B}' is not a property of THREE.${this.type}.`);continue}if(k&&k.isColor)k.set(z);else if(k&&k.isVector3&&(z&&z.isVector3))k.copy(z);else this[B]=z}}toJSON(O){let B=O===void 0||typeof O==="string";if(B)O={textures:{},images:{}};let z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(z.uuid=this.uuid,z.type=this.type,this.name!=="")z.name=this.name;if(this.color&&this.color.isColor)z.color=this.color.getHex();if(this.roughness!==void 0)z.roughness=this.roughness;if(this.metalness!==void 0)z.metalness=this.metalness;if(this.sheen!==void 0)z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)z.shininess=this.shininess;if(this.clearcoat!==void 0)z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)z.clearcoatMap=this.clearcoatMap.toJSON(O).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(O).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(O).uuid,z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)z.sheenColorMap=this.sheenColorMap.toJSON(O).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(O).uuid;if(this.dispersion!==void 0)z.dispersion=this.dispersion;if(this.iridescence!==void 0)z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)z.iridescenceMap=this.iridescenceMap.toJSON(O).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(O).uuid;if(this.anisotropy!==void 0)z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)z.anisotropyMap=this.anisotropyMap.toJSON(O).uuid;if(this.map&&this.map.isTexture)z.map=this.map.toJSON(O).uuid;if(this.matcap&&this.matcap.isTexture)z.matcap=this.matcap.toJSON(O).uuid;if(this.alphaMap&&this.alphaMap.isTexture)z.alphaMap=this.alphaMap.toJSON(O).uuid;if(this.lightMap&&this.lightMap.isTexture)z.lightMap=this.lightMap.toJSON(O).uuid,z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)z.aoMap=this.aoMap.toJSON(O).uuid,z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)z.bumpMap=this.bumpMap.toJSON(O).uuid,z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)z.normalMap=this.normalMap.toJSON(O).uuid,z.normalMapType=this.normalMapType,z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)z.displacementMap=this.displacementMap.toJSON(O).uuid,z.displacementScale=this.displacementScale,z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)z.roughnessMap=this.roughnessMap.toJSON(O).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)z.metalnessMap=this.metalnessMap.toJSON(O).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)z.emissiveMap=this.emissiveMap.toJSON(O).uuid;if(this.specularMap&&this.specularMap.isTexture)z.specularMap=this.specularMap.toJSON(O).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)z.specularIntensityMap=this.specularIntensityMap.toJSON(O).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)z.specularColorMap=this.specularColorMap.toJSON(O).uuid;if(this.envMap&&this.envMap.isTexture){if(z.envMap=this.envMap.toJSON(O).uuid,this.combine!==void 0)z.combine=this.combine}if(this.envMapRotation!==void 0)z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)z.gradientMap=this.gradientMap.toJSON(O).uuid;if(this.transmission!==void 0)z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)z.transmissionMap=this.transmissionMap.toJSON(O).uuid;if(this.thickness!==void 0)z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)z.thicknessMap=this.thicknessMap.toJSON(O).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)z.size=this.size;if(this.shadowSide!==null)z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)z.blending=this.blending;if(this.side!==0)z.side=this.side;if(this.vertexColors===!0)z.vertexColors=!0;if(this.opacity<1)z.opacity=this.opacity;if(this.transparent===!0)z.transparent=!0;if(this.blendSrc!==204)z.blendSrc=this.blendSrc;if(this.blendDst!==205)z.blendDst=this.blendDst;if(this.blendEquation!==100)z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)z.depthFunc=this.depthFunc;if(this.depthTest===!1)z.depthTest=this.depthTest;if(this.depthWrite===!1)z.depthWrite=this.depthWrite;if(this.colorWrite===!1)z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)z.rotation=this.rotation;if(this.polygonOffset===!0)z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)z.linewidth=this.linewidth;if(this.dashSize!==void 0)z.dashSize=this.dashSize;if(this.gapSize!==void 0)z.gapSize=this.gapSize;if(this.scale!==void 0)z.scale=this.scale;if(this.dithering===!0)z.dithering=!0;if(this.alphaTest>0)z.alphaTest=this.alphaTest;if(this.alphaHash===!0)z.alphaHash=!0;if(this.alphaToCoverage===!0)z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)z.forceSinglePass=!0;if(this.allowOverride===!1)z.allowOverride=!1;if(this.wireframe===!0)z.wireframe=!0;if(this.wireframeLinewidth>1)z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)z.flatShading=!0;if(this.visible===!1)z.visible=!1;if(this.toneMapped===!1)z.toneMapped=!1;if(this.fog===!1)z.fog=!1;if(Object.keys(this.userData).length>0)z.userData=this.userData;function k(G){let H=[];for(let W in G){let V=G[W];delete V.metadata,H.push(V)}return H}if(B){let G=k(O.textures),H=k(O.images);if(G.length>0)z.textures=G;if(H.length>0)z.images=H}return z}clone(){return new this.constructor().copy(this)}copy(O){this.name=O.name,this.blending=O.blending,this.side=O.side,this.vertexColors=O.vertexColors,this.opacity=O.opacity,this.transparent=O.transparent,this.blendSrc=O.blendSrc,this.blendDst=O.blendDst,this.blendEquation=O.blendEquation,this.blendSrcAlpha=O.blendSrcAlpha,this.blendDstAlpha=O.blendDstAlpha,this.blendEquationAlpha=O.blendEquationAlpha,this.blendColor.copy(O.blendColor),this.blendAlpha=O.blendAlpha,this.depthFunc=O.depthFunc,this.depthTest=O.depthTest,this.depthWrite=O.depthWrite,this.stencilWriteMask=O.stencilWriteMask,this.stencilFunc=O.stencilFunc,this.stencilRef=O.stencilRef,this.stencilFuncMask=O.stencilFuncMask,this.stencilFail=O.stencilFail,this.stencilZFail=O.stencilZFail,this.stencilZPass=O.stencilZPass,this.stencilWrite=O.stencilWrite;let B=O.clippingPlanes,z=null;if(B!==null){let k=B.length;z=Array(k);for(let G=0;G!==k;++G)z[G]=B[G].clone()}return this.clippingPlanes=z,this.clipIntersection=O.clipIntersection,this.clipShadows=O.clipShadows,this.shadowSide=O.shadowSide,this.colorWrite=O.colorWrite,this.precision=O.precision,this.polygonOffset=O.polygonOffset,this.polygonOffsetFactor=O.polygonOffsetFactor,this.polygonOffsetUnits=O.polygonOffsetUnits,this.dithering=O.dithering,this.alphaTest=O.alphaTest,this.alphaHash=O.alphaHash,this.alphaToCoverage=O.alphaToCoverage,this.premultipliedAlpha=O.premultipliedAlpha,this.forceSinglePass=O.forceSinglePass,this.allowOverride=O.allowOverride,this.visible=O.visible,this.toneMapped=O.toneMapped,this.userData=JSON.parse(JSON.stringify(O.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(O){if(O===!0)this.version++}}class y extends Gn{constructor(O){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(O)}copy(O){return super.copy(O),this.color.copy(O.color),this.map=O.map,this.lightMap=O.lightMap,this.lightMapIntensity=O.lightMapIntensity,this.aoMap=O.aoMap,this.aoMapIntensity=O.aoMapIntensity,this.specularMap=O.specularMap,this.alphaMap=O.alphaMap,this.envMap=O.envMap,this.envMapRotation.copy(O.envMapRotation),this.combine=O.combine,this.reflectivity=O.reflectivity,this.refractionRatio=O.refractionRatio,this.wireframe=O.wireframe,this.wireframeLinewidth=O.wireframeLinewidth,this.wireframeLinecap=O.wireframeLinecap,this.wireframeLinejoin=O.wireframeLinejoin,this.fog=O.fog,this}}var qt=new e,Us=new n,Ah=0;class s{constructor(O,B,z=!1){if(Array.isArray(O))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ah++}),this.name="",this.array=O,this.itemSize=B,this.count=O!==void 0?O.length/B:0,this.normalized=z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(O){if(O===!0)this.version++}setUsage(O){return this.usage=O,this}addUpdateRange(O,B){this.updateRanges.push({start:O,count:B})}clearUpdateRanges(){this.updateRanges.length=0}copy(O){return this.name=O.name,this.array=new O.array.constructor(O.array),this.itemSize=O.itemSize,this.count=O.count,this.normalized=O.normalized,this.usage=O.usage,this.gpuType=O.gpuType,this}copyAt(O,B,z){O*=this.itemSize,z*=B.itemSize;for(let k=0,G=this.itemSize;k<G;k++)this.array[O+k]=B.array[z+k];return this}copyArray(O){return this.array.set(O),this}applyMatrix3(O){if(this.itemSize===2)for(let B=0,z=this.count;B<z;B++)Us.fromBufferAttribute(this,B),Us.applyMatrix3(O),this.setXY(B,Us.x,Us.y);else if(this.itemSize===3)for(let B=0,z=this.count;B<z;B++)qt.fromBufferAttribute(this,B),qt.applyMatrix3(O),this.setXYZ(B,qt.x,qt.y,qt.z);return this}applyMatrix4(O){for(let B=0,z=this.count;B<z;B++)qt.fromBufferAttribute(this,B),qt.applyMatrix4(O),this.setXYZ(B,qt.x,qt.y,qt.z);return this}applyNormalMatrix(O){for(let B=0,z=this.count;B<z;B++)qt.fromBufferAttribute(this,B),qt.applyNormalMatrix(O),this.setXYZ(B,qt.x,qt.y,qt.z);return this}transformDirection(O){for(let B=0,z=this.count;B<z;B++)qt.fromBufferAttribute(this,B),qt.transformDirection(O),this.setXYZ(B,qt.x,qt.y,qt.z);return this}set(O,B=0){return this.array.set(O,B),this}getComponent(O,B){let z=this.array[O*this.itemSize+B];if(this.normalized)z=$i(z,this.array);return z}setComponent(O,B,z){if(this.normalized)z=on(z,this.array);return this.array[O*this.itemSize+B]=z,this}getX(O){let B=this.array[O*this.itemSize];if(this.normalized)B=$i(B,this.array);return B}setX(O,B){if(this.normalized)B=on(B,this.array);return this.array[O*this.itemSize]=B,this}getY(O){let B=this.array[O*this.itemSize+1];if(this.normalized)B=$i(B,this.array);return B}setY(O,B){if(this.normalized)B=on(B,this.array);return this.array[O*this.itemSize+1]=B,this}getZ(O){let B=this.array[O*this.itemSize+2];if(this.normalized)B=$i(B,this.array);return B}setZ(O,B){if(this.normalized)B=on(B,this.array);return this.array[O*this.itemSize+2]=B,this}getW(O){let B=this.array[O*this.itemSize+3];if(this.normalized)B=$i(B,this.array);return B}setW(O,B){if(this.normalized)B=on(B,this.array);return this.array[O*this.itemSize+3]=B,this}setXY(O,B,z){if(O*=this.itemSize,this.normalized)B=on(B,this.array),z=on(z,this.array);return this.array[O+0]=B,this.array[O+1]=z,this}setXYZ(O,B,z,k){if(O*=this.itemSize,this.normalized)B=on(B,this.array),z=on(z,this.array),k=on(k,this.array);return this.array[O+0]=B,this.array[O+1]=z,this.array[O+2]=k,this}setXYZW(O,B,z,k,G){if(O*=this.itemSize,this.normalized)B=on(B,this.array),z=on(z,this.array),k=on(k,this.array),G=on(G,this.array);return this.array[O+0]=B,this.array[O+1]=z,this.array[O+2]=k,this.array[O+3]=G,this}onUpload(O){return this.onUploadCallback=O,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let O={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")O.name=this.name;if(this.usage!==35044)O.usage=this.usage;return O}}class gr extends s{constructor(O,B,z){super(new Uint16Array(O),B,z)}}class _r extends s{constructor(O,B,z){super(new Uint32Array(O),B,z)}}class kt extends s{constructor(O,B,z){super(new Float32Array(O),B,z)}}var Eh=0,mn=new i,ea=new a,Ci=new e,un=new zn,es=new zn,Jt=new e;class r extends $n{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(O){if(Array.isArray(O))this.index=new((io(O))?_r:gr)(O,1);else this.index=O;return this}setIndirect(O,B=0){return this.indirect=O,this.indirectOffset=B,this}getIndirect(){return this.indirect}getAttribute(O){return this.attributes[O]}setAttribute(O,B){return this.attributes[O]=B,this}deleteAttribute(O){return delete this.attributes[O],this}hasAttribute(O){return this.attributes[O]!==void 0}addGroup(O,B,z=0){this.groups.push({start:O,count:B,materialIndex:z})}clearGroups(){this.groups=[]}setDrawRange(O,B){this.drawRange.start=O,this.drawRange.count=B}applyMatrix4(O){let B=this.attributes.position;if(B!==void 0)B.applyMatrix4(O),B.needsUpdate=!0;let z=this.attributes.normal;if(z!==void 0){let G=new gt().getNormalMatrix(O);z.applyNormalMatrix(G),z.needsUpdate=!0}let k=this.attributes.tangent;if(k!==void 0)k.transformDirection(O),k.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(O){return mn.makeRotationFromQuaternion(O),this.applyMatrix4(mn),this}rotateX(O){return mn.makeRotationX(O),this.applyMatrix4(mn),this}rotateY(O){return mn.makeRotationY(O),this.applyMatrix4(mn),this}rotateZ(O){return mn.makeRotationZ(O),this.applyMatrix4(mn),this}translate(O,B,z){return mn.makeTranslation(O,B,z),this.applyMatrix4(mn),this}scale(O,B,z){return mn.makeScale(O,B,z),this.applyMatrix4(mn),this}lookAt(O){return ea.lookAt(O),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(O){let B=this.getAttribute("position");if(B===void 0){let z=[];for(let k=0,G=O.length;k<G;k++){let H=O[k];z.push(H.x,H.y,H.z||0)}this.setAttribute("position",new kt(z,3))}else{let z=Math.min(O.length,B.count);for(let k=0;k<z;k++){let G=O[k];B.setXYZ(k,G.x,G.y,G.z||0)}if(O.length>B.count)ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");B.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new zn;let O=this.attributes.position,B=this.morphAttributes.position;if(O&&O.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(O!==void 0){if(this.boundingBox.setFromBufferAttribute(O),B)for(let z=0,k=B.length;z<k;z++){let G=B[z];if(un.setFromBufferAttribute(G),this.morphTargetsRelative)Jt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Jt);else this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new kn;let O=this.attributes.position,B=this.morphAttributes.position;if(O&&O.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(O){let z=this.boundingSphere.center;if(un.setFromBufferAttribute(O),B)for(let G=0,H=B.length;G<H;G++){let W=B[G];if(es.setFromBufferAttribute(W),this.morphTargetsRelative)Jt.addVectors(un.min,es.min),un.expandByPoint(Jt),Jt.addVectors(un.max,es.max),un.expandByPoint(Jt);else un.expandByPoint(es.min),un.expandByPoint(es.max)}un.getCenter(z);let k=0;for(let G=0,H=O.count;G<H;G++)Jt.fromBufferAttribute(O,G),k=Math.max(k,z.distanceToSquared(Jt));if(B)for(let G=0,H=B.length;G<H;G++){let W=B[G],V=this.morphTargetsRelative;for(let X=0,q=W.count;X<q;X++){if(Jt.fromBufferAttribute(W,X),V)Ci.fromBufferAttribute(O,X),Jt.add(Ci);k=Math.max(k,z.distanceToSquared(Jt))}}if(this.boundingSphere.radius=Math.sqrt(k),isNaN(this.boundingSphere.radius))ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let O=this.index,B=this.attributes;if(O===null||B.position===void 0||B.normal===void 0||B.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:z,normal:k,uv:G}=B;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new s(new Float32Array(4*z.count),4));let H=this.getAttribute("tangent"),W=[],V=[];for(let ge=0;ge<z.count;ge++)W[ge]=new e,V[ge]=new e;let X=new e,q=new e,Y=new e,Z=new n,Q=new n,ee=new n,ne=new e,se=new e;function K(ge,_e,ae){X.fromBufferAttribute(z,ge),q.fromBufferAttribute(z,_e),Y.fromBufferAttribute(z,ae),Z.fromBufferAttribute(G,ge),Q.fromBufferAttribute(G,_e),ee.fromBufferAttribute(G,ae),q.sub(X),Y.sub(X),Q.sub(Z),ee.sub(Z);let re=1/(Q.x*ee.y-ee.x*Q.y);if(!isFinite(re))return;ne.copy(q).multiplyScalar(ee.y).addScaledVector(Y,-Q.y).multiplyScalar(re),se.copy(Y).multiplyScalar(Q.x).addScaledVector(q,-ee.x).multiplyScalar(re),W[ge].add(ne),W[_e].add(ne),W[ae].add(ne),V[ge].add(se),V[_e].add(se),V[ae].add(se)}let J=this.groups;if(J.length===0)J=[{start:0,count:O.count}];for(let ge=0,_e=J.length;ge<_e;++ge){let ae=J[ge],{start:re,count:de}=ae;for(let Me=re,Re=re+de;Me<Re;Me+=3)K(O.getX(Me+0),O.getX(Me+1),O.getX(Me+2))}let ce=new e,oe=new e,le=new e,pe=new e;function he(ge){le.fromBufferAttribute(k,ge),pe.copy(le);let _e=W[ge];ce.copy(_e),ce.sub(le.multiplyScalar(le.dot(_e))).normalize(),oe.crossVectors(pe,_e);let re=oe.dot(V[ge])<0?-1:1;H.setXYZW(ge,ce.x,ce.y,ce.z,re)}for(let ge=0,_e=J.length;ge<_e;++ge){let ae=J[ge],{start:re,count:de}=ae;for(let Me=re,Re=re+de;Me<Re;Me+=3)he(O.getX(Me+0)),he(O.getX(Me+1)),he(O.getX(Me+2))}}computeVertexNormals(){let O=this.index,B=this.getAttribute("position");if(B!==void 0){let z=this.getAttribute("normal");if(z===void 0)z=new s(new Float32Array(B.count*3),3),this.setAttribute("normal",z);else for(let Z=0,Q=z.count;Z<Q;Z++)z.setXYZ(Z,0,0,0);let k=new e,G=new e,H=new e,W=new e,V=new e,X=new e,q=new e,Y=new e;if(O)for(let Z=0,Q=O.count;Z<Q;Z+=3){let ee=O.getX(Z+0),ne=O.getX(Z+1),se=O.getX(Z+2);k.fromBufferAttribute(B,ee),G.fromBufferAttribute(B,ne),H.fromBufferAttribute(B,se),q.subVectors(H,G),Y.subVectors(k,G),q.cross(Y),W.fromBufferAttribute(z,ee),V.fromBufferAttribute(z,ne),X.fromBufferAttribute(z,se),W.add(q),V.add(q),X.add(q),z.setXYZ(ee,W.x,W.y,W.z),z.setXYZ(ne,V.x,V.y,V.z),z.setXYZ(se,X.x,X.y,X.z)}else for(let Z=0,Q=B.count;Z<Q;Z+=3)k.fromBufferAttribute(B,Z+0),G.fromBufferAttribute(B,Z+1),H.fromBufferAttribute(B,Z+2),q.subVectors(H,G),Y.subVectors(k,G),q.cross(Y),z.setXYZ(Z+0,q.x,q.y,q.z),z.setXYZ(Z+1,q.x,q.y,q.z),z.setXYZ(Z+2,q.x,q.y,q.z);this.normalizeNormals(),z.needsUpdate=!0}}normalizeNormals(){let O=this.attributes.normal;for(let B=0,z=O.count;B<z;B++)Jt.fromBufferAttribute(O,B),Jt.normalize(),O.setXYZ(B,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function O(W,V){let{array:X,itemSize:q,normalized:Y}=W,Z=new X.constructor(V.length*q),Q=0,ee=0;for(let ne=0,se=V.length;ne<se;ne++){if(W.isInterleavedBufferAttribute)Q=V[ne]*W.data.stride+W.offset;else Q=V[ne]*q;for(let K=0;K<q;K++)Z[ee++]=X[Q++]}return new s(Z,q,Y)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let B=new r,z=this.index.array,k=this.attributes;for(let W in k){let V=k[W],X=O(V,z);B.setAttribute(W,X)}let G=this.morphAttributes;for(let W in G){let V=[],X=G[W];for(let q=0,Y=X.length;q<Y;q++){let Z=X[q],Q=O(Z,z);V.push(Q)}B.morphAttributes[W]=V}B.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let W=0,V=H.length;W<V;W++){let X=H[W];B.addGroup(X.start,X.count,X.materialIndex)}return B}toJSON(){let O={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(O.uuid=this.uuid,O.type=this.type,this.name!=="")O.name=this.name;if(Object.keys(this.userData).length>0)O.userData=this.userData;if(this.parameters!==void 0){let V=this.parameters;for(let X in V)if(V[X]!==void 0)O[X]=V[X];return O}O.data={attributes:{}};let B=this.index;if(B!==null)O.data.index={type:B.array.constructor.name,array:Array.prototype.slice.call(B.array)};let z=this.attributes;for(let V in z){let X=z[V];O.data.attributes[V]=X.toJSON(O.data)}let k={},G=!1;for(let V in this.morphAttributes){let X=this.morphAttributes[V],q=[];for(let Y=0,Z=X.length;Y<Z;Y++){let Q=X[Y];q.push(Q.toJSON(O.data))}if(q.length>0)k[V]=q,G=!0}if(G)O.data.morphAttributes=k,O.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)O.data.groups=JSON.parse(JSON.stringify(H));let W=this.boundingSphere;if(W!==null)O.data.boundingSphere=W.toJSON();return O}clone(){return new this.constructor().copy(this)}copy(O){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let B={};this.name=O.name;let z=O.index;if(z!==null)this.setIndex(z.clone());let k=O.attributes;for(let X in k){let q=k[X];this.setAttribute(X,q.clone(B))}let G=O.morphAttributes;for(let X in G){let q=[],Y=G[X];for(let Z=0,Q=Y.length;Z<Q;Z++)q.push(Y[Z].clone(B));this.morphAttributes[X]=q}this.morphTargetsRelative=O.morphTargetsRelative;let H=O.groups;for(let X=0,q=H.length;X<q;X++){let Y=H[X];this.addGroup(Y.start,Y.count,Y.materialIndex)}let W=O.boundingBox;if(W!==null)this.boundingBox=W.clone();let V=O.boundingSphere;if(V!==null)this.boundingSphere=V.clone();return this.drawRange.start=O.drawRange.start,this.drawRange.count=O.drawRange.count,this.userData=O.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var al=new i,ii=new Vi,Ns=new kn,ol=new e,Fs=new e,Os=new e,Bs=new e,ta=new e,zs=new e,ll=new e,ks=new e;class c extends a{constructor(O=new r,B=new y){super();this.isMesh=!0,this.type="Mesh",this.geometry=O,this.material=B,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(O,B){if(super.copy(O,B),O.morphTargetInfluences!==void 0)this.morphTargetInfluences=O.morphTargetInfluences.slice();if(O.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},O.morphTargetDictionary);return this.material=Array.isArray(O.material)?O.material.slice():O.material,this.geometry=O.geometry,this}updateMorphTargets(){let B=this.geometry.morphAttributes,z=Object.keys(B);if(z.length>0){let k=B[z[0]];if(k!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let G=0,H=k.length;G<H;G++){let W=k[G].name||String(G);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=G}}}}getVertexPosition(O,B){let z=this.geometry,k=z.attributes.position,G=z.morphAttributes.position,H=z.morphTargetsRelative;B.fromBufferAttribute(k,O);let W=this.morphTargetInfluences;if(G&&W){zs.set(0,0,0);for(let V=0,X=G.length;V<X;V++){let q=W[V],Y=G[V];if(q===0)continue;if(ta.fromBufferAttribute(Y,O),H)zs.addScaledVector(ta,q);else zs.addScaledVector(ta.sub(B),q)}B.add(zs)}return B}raycast(O,B){let z=this.geometry,k=this.material,G=this.matrixWorld;if(k===void 0)return;if(z.boundingSphere===null)z.computeBoundingSphere();if(Ns.copy(z.boundingSphere),Ns.applyMatrix4(G),ii.copy(O.ray).recast(O.near),Ns.containsPoint(ii.origin)===!1){if(ii.intersectSphere(Ns,ol)===null)return;if(ii.origin.distanceToSquared(ol)>(O.far-O.near)**2)return}if(al.copy(G).invert(),ii.copy(O.ray).applyMatrix4(al),z.boundingBox!==null){if(ii.intersectsBox(z.boundingBox)===!1)return}this._computeIntersections(O,B,ii)}_computeIntersections(O,B,z){let k,G=this.geometry,H=this.material,W=G.index,V=G.attributes.position,X=G.attributes.uv,q=G.attributes.uv1,Y=G.attributes.normal,{groups:Z,drawRange:Q}=G;if(W!==null)if(Array.isArray(H))for(let ee=0,ne=Z.length;ee<ne;ee++){let se=Z[ee],K=H[se.materialIndex],J=Math.max(se.start,Q.start),ce=Math.min(W.count,Math.min(se.start+se.count,Q.start+Q.count));for(let oe=J,le=ce;oe<le;oe+=3){let pe=W.getX(oe),he=W.getX(oe+1),ge=W.getX(oe+2);if(k=Gs(this,K,O,z,X,q,Y,pe,he,ge),k)k.faceIndex=Math.floor(oe/3),k.face.materialIndex=se.materialIndex,B.push(k)}}else{let ee=Math.max(0,Q.start),ne=Math.min(W.count,Q.start+Q.count);for(let se=ee,K=ne;se<K;se+=3){let J=W.getX(se),ce=W.getX(se+1),oe=W.getX(se+2);if(k=Gs(this,H,O,z,X,q,Y,J,ce,oe),k)k.faceIndex=Math.floor(se/3),B.push(k)}}else if(V!==void 0)if(Array.isArray(H))for(let ee=0,ne=Z.length;ee<ne;ee++){let se=Z[ee],K=H[se.materialIndex],J=Math.max(se.start,Q.start),ce=Math.min(V.count,Math.min(se.start+se.count,Q.start+Q.count));for(let oe=J,le=ce;oe<le;oe+=3){let pe=oe,he=oe+1,ge=oe+2;if(k=Gs(this,K,O,z,X,q,Y,pe,he,ge),k)k.faceIndex=Math.floor(oe/3),k.face.materialIndex=se.materialIndex,B.push(k)}}else{let ee=Math.max(0,Q.start),ne=Math.min(V.count,Q.start+Q.count);for(let se=ee,K=ne;se<K;se+=3){let J=se,ce=se+1,oe=se+2;if(k=Gs(this,H,O,z,X,q,Y,J,ce,oe),k)k.faceIndex=Math.floor(se/3),B.push(k)}}}}function wh(O,B,z,k,G,H,W,V){let X;if(B.side===1)X=k.intersectTriangle(W,H,G,!0,V);else X=k.intersectTriangle(G,H,W,B.side===0,V);if(X===null)return null;ks.copy(V),ks.applyMatrix4(O.matrixWorld);let q=z.ray.origin.distanceTo(ks);if(q<z.near||q>z.far)return null;return{distance:q,point:ks.clone(),object:O}}function Gs(O,B,z,k,G,H,W,V,X,q){O.getVertexPosition(V,Fs),O.getVertexPosition(X,Os),O.getVertexPosition(q,Bs);let Y=wh(O,B,z,k,Fs,Os,Bs,ll);if(Y){let Z=new e;if(gn.getBarycoord(ll,Fs,Os,Bs,Z),G)Y.uv=gn.getInterpolatedAttribute(G,V,X,q,Z,new n);if(H)Y.uv1=gn.getInterpolatedAttribute(H,V,X,q,Z,new n);if(W){if(Y.normal=gn.getInterpolatedAttribute(W,V,X,q,Z,new e),Y.normal.dot(k.direction)>0)Y.normal.multiplyScalar(-1)}let Q={a:V,b:X,c:q,normal:new e,materialIndex:0};gn.getNormal(Fs,Os,Bs,Q.normal),Y.face=Q,Y.barycoord=Z}return Y}class Wi extends r{constructor(O=1,B=1,z=1,k=1,G=1,H=1){super();this.type="BoxGeometry",this.parameters={width:O,height:B,depth:z,widthSegments:k,heightSegments:G,depthSegments:H};let W=this;k=Math.floor(k),G=Math.floor(G),H=Math.floor(H);let V=[],X=[],q=[],Y=[],Z=0,Q=0;ee("z","y","x",-1,-1,z,B,O,H,G,0),ee("z","y","x",1,-1,z,B,-O,H,G,1),ee("x","z","y",1,1,O,z,B,k,H,2),ee("x","z","y",1,-1,O,z,-B,k,H,3),ee("x","y","z",1,-1,O,B,z,k,G,4),ee("x","y","z",-1,-1,O,B,-z,k,G,5),this.setIndex(V),this.setAttribute("position",new kt(X,3)),this.setAttribute("normal",new kt(q,3)),this.setAttribute("uv",new kt(Y,2));function ee(ne,se,K,J,ce,oe,le,pe,he,ge,_e){let ae=oe/he,re=le/ge,de=oe/2,Me=le/2,Re=pe/2,be=he+1,De=ge+1,Ee=0,Te=0,Pe=new e;for(let qe=0;qe<De;qe++){let Ge=qe*re-Me;for(let Ke=0;Ke<be;Ke++){let mt=Ke*ae-de;Pe[ne]=mt*J,Pe[se]=Ge*ce,Pe[K]=Re,X.push(Pe.x,Pe.y,Pe.z),Pe[ne]=0,Pe[se]=0,Pe[K]=pe>0?1:-1,q.push(Pe.x,Pe.y,Pe.z),Y.push(Ke/he),Y.push(1-qe/ge),Ee+=1}}for(let qe=0;qe<ge;qe++)for(let Ge=0;Ge<he;Ge++){let Ke=Z+Ge+be*qe,mt=Z+Ge+be*(qe+1),zt=Z+(Ge+1)+be*(qe+1),Pt=Z+(Ge+1)+be*qe;V.push(Ke,mt,Pt),V.push(mt,zt,Pt),Te+=6}W.addGroup(Q,Te,_e),Q+=Te,Z+=Ee}}copy(O){return super.copy(O),this.parameters=Object.assign({},O.parameters),this}static fromJSON(O){return new Wi(O.width,O.height,O.depth,O.widthSegments,O.heightSegments,O.depthSegments)}}function ci(O){let B={};for(let z in O){B[z]={};for(let k in O[z]){let G=O[z][k];if(G&&(G.isColor||G.isMatrix3||G.isMatrix4||G.isVector2||G.isVector3||G.isVector4||G.isTexture||G.isQuaternion))if(G.isRenderTargetTexture)ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),B[z][k]=null;else B[z][k]=G.clone();else if(Array.isArray(G))B[z][k]=G.slice();else B[z][k]=G}}return B}function tn(O){let B={};for(let z=0;z<O.length;z++){let k=ci(O[z]);for(let G in k)B[G]=k[G]}return B}function Ch(O){let B=[];for(let z=0;z<O.length;z++)B.push(O[z].clone());return B}function lo(O){let B=O.getRenderTarget();if(B===null)return O.outputColorSpace;if(B.isXRRenderTarget===!0)return B.texture.colorSpace;return bt.workingColorSpace}var hi={clone:ci,merge:tn},Rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class o extends Gn{constructor(O){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,O!==void 0)this.setValues(O)}copy(O){return super.copy(O),this.fragmentShader=O.fragmentShader,this.vertexShader=O.vertexShader,this.uniforms=ci(O.uniforms),this.uniformsGroups=Ch(O.uniformsGroups),this.defines=Object.assign({},O.defines),this.wireframe=O.wireframe,this.wireframeLinewidth=O.wireframeLinewidth,this.fog=O.fog,this.lights=O.lights,this.clipping=O.clipping,this.extensions=Object.assign({},O.extensions),this.glslVersion=O.glslVersion,this.defaultAttributeValues=Object.assign({},O.defaultAttributeValues),this.index0AttributeName=O.index0AttributeName,this.uniformsNeedUpdate=O.uniformsNeedUpdate,this}toJSON(O){let B=super.toJSON(O);B.glslVersion=this.glslVersion,B.uniforms={};for(let k in this.uniforms){let H=this.uniforms[k].value;if(H&&H.isTexture)B.uniforms[k]={type:"t",value:H.toJSON(O).uuid};else if(H&&H.isColor)B.uniforms[k]={type:"c",value:H.getHex()};else if(H&&H.isVector2)B.uniforms[k]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)B.uniforms[k]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)B.uniforms[k]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)B.uniforms[k]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)B.uniforms[k]={type:"m4",value:H.toArray()};else B.uniforms[k]={value:H}}if(Object.keys(this.defines).length>0)B.defines=this.defines;B.vertexShader=this.vertexShader,B.fragmentShader=this.fragmentShader,B.lights=this.lights,B.clipping=this.clipping;let z={};for(let k in this.extensions)if(this.extensions[k]===!0)z[k]=!0;if(Object.keys(z).length>0)B.extensions=z;return B}}class xr extends a{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new i,this.projectionMatrix=new i,this.projectionMatrixInverse=new i,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(O,B){return super.copy(O,B),this.matrixWorldInverse.copy(O.matrixWorldInverse),this.projectionMatrix.copy(O.projectionMatrix),this.projectionMatrixInverse.copy(O.projectionMatrixInverse),this.coordinateSystem=O.coordinateSystem,this}getWorldDirection(O){return super.getWorldDirection(O).negate()}updateMatrixWorld(O){super.updateMatrixWorld(O),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(O,B){super.updateWorldMatrix(O,B),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Yn=new e,cl=new n,hl=new n;class l extends xr{constructor(O=50,B=1,z=0.1,k=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=O,this.zoom=1,this.near=z,this.far=k,this.focus=10,this.aspect=B,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(O,B){return super.copy(O,B),this.fov=O.fov,this.zoom=O.zoom,this.near=O.near,this.far=O.far,this.focus=O.focus,this.aspect=O.aspect,this.view=O.view===null?null:Object.assign({},O.view),this.filmGauge=O.filmGauge,this.filmOffset=O.filmOffset,this}setFocalLength(O){let B=0.5*this.getFilmHeight()/O;this.fov=Js*2*Math.atan(B),this.updateProjectionMatrix()}getFocalLength(){let O=Math.tan(Ur*0.5*this.fov);return 0.5*this.getFilmHeight()/O}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ur*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(O,B,z){Yn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),B.set(Yn.x,Yn.y).multiplyScalar(-O/Yn.z),Yn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),z.set(Yn.x,Yn.y).multiplyScalar(-O/Yn.z)}getViewSize(O,B){return this.getViewBounds(O,cl,hl),B.subVectors(hl,cl)}setViewOffset(O,B,z,k,G,H){if(this.aspect=O/B,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=O,this.view.fullHeight=B,this.view.offsetX=z,this.view.offsetY=k,this.view.width=G,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let O=this.near,B=O*Math.tan(Ur*0.5*this.fov)/this.zoom,z=2*B,k=this.aspect*z,G=-0.5*k,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:V,fullHeight:X}=H;G+=H.offsetX*k/V,B-=H.offsetY*z/X,k*=H.width/V,z*=H.height/X}let W=this.filmOffset;if(W!==0)G+=O*W/this.getFilmWidth();this.projectionMatrix.makePerspective(G,G+k,B,B-z,O,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(O){let B=super.toJSON(O);if(B.object.fov=this.fov,B.object.zoom=this.zoom,B.object.near=this.near,B.object.far=this.far,B.object.focus=this.focus,B.object.aspect=this.aspect,this.view!==null)B.object.view=Object.assign({},this.view);return B.object.filmGauge=this.filmGauge,B.object.filmOffset=this.filmOffset,B}}var Ri=-90,Ii=1;class co extends a{constructor(O,B,z){super();this.type="CubeCamera",this.renderTarget=z,this.coordinateSystem=null,this.activeMipmapLevel=0;let k=new l(Ri,Ii,O,B);k.layers=this.layers,this.add(k);let G=new l(Ri,Ii,O,B);G.layers=this.layers,this.add(G);let H=new l(Ri,Ii,O,B);H.layers=this.layers,this.add(H);let W=new l(Ri,Ii,O,B);W.layers=this.layers,this.add(W);let V=new l(Ri,Ii,O,B);V.layers=this.layers,this.add(V);let X=new l(Ri,Ii,O,B);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let O=this.coordinateSystem,B=this.children.concat(),[z,k,G,H,W,V]=B;for(let X of B)this.remove(X);if(O===2000)z.up.set(0,1,0),z.lookAt(1,0,0),k.up.set(0,1,0),k.lookAt(-1,0,0),G.up.set(0,0,-1),G.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),V.up.set(0,1,0),V.lookAt(0,0,-1);else if(O===2001)z.up.set(0,-1,0),z.lookAt(-1,0,0),k.up.set(0,-1,0),k.lookAt(1,0,0),G.up.set(0,0,1),G.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),V.up.set(0,-1,0),V.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+O);for(let X of B)this.add(X),X.updateMatrixWorld()}update(O,B){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:z,activeMipmapLevel:k}=this;if(this.coordinateSystem!==O.coordinateSystem)this.coordinateSystem=O.coordinateSystem,this.updateCoordinateSystem();let[G,H,W,V,X,q]=this.children,Y=O.getRenderTarget(),Z=O.getActiveCubeFace(),Q=O.getActiveMipmapLevel(),ee=O.xr.enabled;O.xr.enabled=!1;let ne=z.texture.generateMipmaps;z.texture.generateMipmaps=!1,O.setRenderTarget(z,0,k),O.render(B,G),O.setRenderTarget(z,1,k),O.render(B,H),O.setRenderTarget(z,2,k),O.render(B,W),O.setRenderTarget(z,3,k),O.render(B,V),O.setRenderTarget(z,4,k),O.render(B,X),z.texture.generateMipmaps=ne,O.setRenderTarget(z,5,k),O.render(B,q),O.setRenderTarget(Y,Z,Q),O.xr.enabled=ee,z.texture.needsPMREMUpdate=!0}}class vr extends Qt{constructor(O=[],B=301,z,k,G,H,W,V,X,q){super(O,B,z,k,G,H,W,V,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(O){this.image=O}}class yr extends $t{constructor(O=1,B={}){super(O,O,B);this.isWebGLCubeRenderTarget=!0;let z={width:O,height:O,depth:1},k=[z,z,z,z,z,z];this.texture=new vr(k),this._setTextureOptions(B),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(O,B){this.texture.type=B.type,this.texture.colorSpace=B.colorSpace,this.texture.generateMipmaps=B.generateMipmaps,this.texture.minFilter=B.minFilter,this.texture.magFilter=B.magFilter;let z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},k=new Wi(5,5,5),G=new o({name:"CubemapFromEquirect",uniforms:ci(z.uniforms),vertexShader:z.vertexShader,fragmentShader:z.fragmentShader,side:1,blending:0});G.uniforms.tEquirect.value=B;let H=new c(k,G),W=B.minFilter;if(B.minFilter===1008)B.minFilter=1006;return new co(1,10,this).update(O,H),B.minFilter=W,H.geometry.dispose(),H.material.dispose(),this}clear(O,B=!0,z=!0,k=!0){let G=O.getRenderTarget();for(let H=0;H<6;H++)O.setRenderTarget(this,H),O.clear(B,z,k);O.setRenderTarget(G)}}class Li extends a{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ph={type:"move"};class ms{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(O){if(this._targetRay!==null)this._targetRay.dispatchEvent(O);if(this._grip!==null)this._grip.dispatchEvent(O);if(this._hand!==null)this._hand.dispatchEvent(O);return this}connect(O){if(O&&O.hand){let B=this._hand;if(B)for(let z of O.hand.values())this._getHandJoint(B,z)}return this.dispatchEvent({type:"connected",data:O}),this}disconnect(O){if(this.dispatchEvent({type:"disconnected",data:O}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(O,B,z){let k=null,G=null,H=null,W=this._targetRay,V=this._grip,X=this._hand;if(O&&B.session.visibilityState!=="visible-blurred"){if(X&&O.hand){H=!0;for(let ne of O.hand.values()){let se=B.getJointPose(ne,z),K=this._getHandJoint(X,ne);if(se!==null)K.matrix.fromArray(se.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,K.jointRadius=se.radius;K.visible=se!==null}let q=X.joints["index-finger-tip"],Y=X.joints["thumb-tip"],Z=q.position.distanceTo(Y.position),Q=0.02,ee=0.005;if(X.inputState.pinching&&Z>Q+ee)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:O.handedness,target:this});else if(!X.inputState.pinching&&Z<=Q-ee)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:O.handedness,target:this})}else if(V!==null&&O.gripSpace){if(G=B.getPose(O.gripSpace,z),G!==null){if(V.matrix.fromArray(G.transform.matrix),V.matrix.decompose(V.position,V.rotation,V.scale),V.matrixWorldNeedsUpdate=!0,G.linearVelocity)V.hasLinearVelocity=!0,V.linearVelocity.copy(G.linearVelocity);else V.hasLinearVelocity=!1;if(G.angularVelocity)V.hasAngularVelocity=!0,V.angularVelocity.copy(G.angularVelocity);else V.hasAngularVelocity=!1}}if(W!==null){if(k=B.getPose(O.targetRaySpace,z),k===null&&G!==null)k=G;if(k!==null){if(W.matrix.fromArray(k.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,k.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(k.linearVelocity);else W.hasLinearVelocity=!1;if(k.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(k.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(Ph)}}}if(W!==null)W.visible=k!==null;if(V!==null)V.visible=G!==null;if(X!==null)X.visible=H!==null;return this}_getHandJoint(O,B){if(O.joints[B.jointName]===void 0){let z=new Li;z.matrixAutoUpdate=!1,z.visible=!1,O.joints[B.jointName]=z,O.add(z)}return O.joints[B.jointName]}}class S extends a{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(O,B){if(super.copy(O,B),O.background!==null)this.background=O.background.clone();if(O.environment!==null)this.environment=O.environment.clone();if(O.fog!==null)this.fog=O.fog.clone();if(this.backgroundBlurriness=O.backgroundBlurriness,this.backgroundIntensity=O.backgroundIntensity,this.backgroundRotation.copy(O.backgroundRotation),this.environmentIntensity=O.environmentIntensity,this.environmentRotation.copy(O.environmentRotation),O.overrideMaterial!==null)this.overrideMaterial=O.overrideMaterial.clone();return this.matrixAutoUpdate=O.matrixAutoUpdate,this}toJSON(O){let B=super.toJSON(O);if(this.fog!==null)B.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)B.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)B.object.backgroundIntensity=this.backgroundIntensity;if(B.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)B.object.environmentIntensity=this.environmentIntensity;return B.object.environmentRotation=this.environmentRotation.toArray(),B}}class Sr extends Qt{constructor(O=null,B=1,z=1,k,G,H,W,V,X=1003,q=1003,Y,Z){super(null,H,W,V,X,q,k,G,Y,Z);this.isDataTexture=!0,this.image={data:O,width:B,height:z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class u extends s{constructor(O,B,z,k=1){super(O,B,z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=k}copy(O){return super.copy(O),this.meshPerAttribute=O.meshPerAttribute,this}toJSON(){let O=super.toJSON();return O.meshPerAttribute=this.meshPerAttribute,O.isInstancedBufferAttribute=!0,O}}var Pi=new i,ul=new i,Hs=[],dl=new zn,Lh=new i,ts=new c,ns=new kn;class E extends c{constructor(O,B,z){super(O,B);this.isInstancedMesh=!0,this.instanceMatrix=new u(new Float32Array(z*16),16),this.instanceColor=null,this.morphTexture=null,this.count=z,this.boundingBox=null,this.boundingSphere=null;for(let k=0;k<z;k++)this.setMatrixAt(k,Lh)}computeBoundingBox(){let O=this.geometry,B=this.count;if(this.boundingBox===null)this.boundingBox=new zn;if(O.boundingBox===null)O.computeBoundingBox();this.boundingBox.makeEmpty();for(let z=0;z<B;z++)this.getMatrixAt(z,Pi),dl.copy(O.boundingBox).applyMatrix4(Pi),this.boundingBox.union(dl)}computeBoundingSphere(){let O=this.geometry,B=this.count;if(this.boundingSphere===null)this.boundingSphere=new kn;if(O.boundingSphere===null)O.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let z=0;z<B;z++)this.getMatrixAt(z,Pi),ns.copy(O.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ns)}copy(O,B){if(super.copy(O,B),this.instanceMatrix.copy(O.instanceMatrix),O.morphTexture!==null)this.morphTexture=O.morphTexture.clone();if(O.instanceColor!==null)this.instanceColor=O.instanceColor.clone();if(this.count=O.count,O.boundingBox!==null)this.boundingBox=O.boundingBox.clone();if(O.boundingSphere!==null)this.boundingSphere=O.boundingSphere.clone();return this}getColorAt(O,B){B.fromArray(this.instanceColor.array,O*3)}getMatrixAt(O,B){B.fromArray(this.instanceMatrix.array,O*16)}getMorphAt(O,B){let z=B.morphTargetInfluences,k=this.morphTexture.source.data.data,G=z.length+1,H=O*G+1;for(let W=0;W<z.length;W++)z[W]=k[H+W]}raycast(O,B){let z=this.matrixWorld,k=this.count;if(ts.geometry=this.geometry,ts.material=this.material,ts.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ns.copy(this.boundingSphere),ns.applyMatrix4(z),O.ray.intersectsSphere(ns)===!1)return;for(let G=0;G<k;G++){this.getMatrixAt(G,Pi),ul.multiplyMatrices(z,Pi),ts.matrixWorld=ul,ts.raycast(O,Hs);for(let H=0,W=Hs.length;H<W;H++){let V=Hs[H];V.instanceId=G,V.object=this,B.push(V)}Hs.length=0}}setColorAt(O,B){if(this.instanceColor===null)this.instanceColor=new u(new Float32Array(this.instanceMatrix.count*3).fill(1),3);B.toArray(this.instanceColor.array,O*3)}setMatrixAt(O,B){B.toArray(this.instanceMatrix.array,O*16)}setMorphAt(O,B){let z=B.morphTargetInfluences,k=z.length+1;if(this.morphTexture===null)this.morphTexture=new Sr(new Float32Array(k*this.count),k,this.count,1028,1015);let G=this.morphTexture.source.data.data,H=0;for(let X=0;X<z.length;X++)H+=z[X];let W=this.geometry.morphTargetsRelative?1:1-H,V=k*O;G[V]=W,G.set(z,V+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var na=new e,Dh=new e,Uh=new gt;class Fn{constructor(O=new e(1,0,0),B=0){this.isPlane=!0,this.normal=O,this.constant=B}set(O,B){return this.normal.copy(O),this.constant=B,this}setComponents(O,B,z,k){return this.normal.set(O,B,z),this.constant=k,this}setFromNormalAndCoplanarPoint(O,B){return this.normal.copy(O),this.constant=-B.dot(this.normal),this}setFromCoplanarPoints(O,B,z){let k=na.subVectors(z,B).cross(Dh.subVectors(O,B)).normalize();return this.setFromNormalAndCoplanarPoint(k,O),this}copy(O){return this.normal.copy(O.normal),this.constant=O.constant,this}normalize(){let O=1/this.normal.length();return this.normal.multiplyScalar(O),this.constant*=O,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(O){return this.normal.dot(O)+this.constant}distanceToSphere(O){return this.distanceToPoint(O.center)-O.radius}projectPoint(O,B){return B.copy(O).addScaledVector(this.normal,-this.distanceToPoint(O))}intersectLine(O,B){let z=O.delta(na),k=this.normal.dot(z);if(k===0){if(this.distanceToPoint(O.start)===0)return B.copy(O.start);return null}let G=-(O.start.dot(this.normal)+this.constant)/k;if(G<0||G>1)return null;return B.copy(O.start).addScaledVector(z,G)}intersectsLine(O){let B=this.distanceToPoint(O.start),z=this.distanceToPoint(O.end);return B<0&&z>0||z<0&&B>0}intersectsBox(O){return O.intersectsPlane(this)}intersectsSphere(O){return O.intersectsPlane(this)}coplanarPoint(O){return O.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(O,B){let z=B||Uh.getNormalMatrix(O),k=this.coplanarPoint(na).applyMatrix4(O),G=this.normal.applyMatrix3(z).normalize();return this.constant=-k.dot(G),this}translate(O){return this.constant-=O.dot(this.normal),this}equals(O){return O.normal.equals(this.normal)&&O.constant===this.constant}clone(){return new this.constructor().copy(this)}}var si=new kn,Nh=new n(0.5,0.5),Vs=new e;class gs{constructor(O=new Fn,B=new Fn,z=new Fn,k=new Fn,G=new Fn,H=new Fn){this.planes=[O,B,z,k,G,H]}set(O,B,z,k,G,H){let W=this.planes;return W[0].copy(O),W[1].copy(B),W[2].copy(z),W[3].copy(k),W[4].copy(G),W[5].copy(H),this}copy(O){let B=this.planes;for(let z=0;z<6;z++)B[z].copy(O.planes[z]);return this}setFromProjectionMatrix(O,B=2000,z=!1){let k=this.planes,G=O.elements,H=G[0],W=G[1],V=G[2],X=G[3],q=G[4],Y=G[5],Z=G[6],Q=G[7],ee=G[8],ne=G[9],se=G[10],K=G[11],J=G[12],ce=G[13],oe=G[14],le=G[15];if(k[0].setComponents(X-H,Q-q,K-ee,le-J).normalize(),k[1].setComponents(X+H,Q+q,K+ee,le+J).normalize(),k[2].setComponents(X+W,Q+Y,K+ne,le+ce).normalize(),k[3].setComponents(X-W,Q-Y,K-ne,le-ce).normalize(),z)k[4].setComponents(V,Z,se,oe).normalize(),k[5].setComponents(X-V,Q-Z,K-se,le-oe).normalize();else if(k[4].setComponents(X-V,Q-Z,K-se,le-oe).normalize(),B===2000)k[5].setComponents(X+V,Q+Z,K+se,le+oe).normalize();else if(B===2001)k[5].setComponents(V,Z,se,oe).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+B);return this}intersectsObject(O){if(O.boundingSphere!==void 0){if(O.boundingSphere===null)O.computeBoundingSphere();si.copy(O.boundingSphere).applyMatrix4(O.matrixWorld)}else{let B=O.geometry;if(B.boundingSphere===null)B.computeBoundingSphere();si.copy(B.boundingSphere).applyMatrix4(O.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(O){si.center.set(0,0,0);let B=Nh.distanceTo(O.center);return si.radius=0.7071067811865476+B,si.applyMatrix4(O.matrixWorld),this.intersectsSphere(si)}intersectsSphere(O){let B=this.planes,z=O.center,k=-O.radius;for(let G=0;G<6;G++)if(B[G].distanceToPoint(z)<k)return!1;return!0}intersectsBox(O){let B=this.planes;for(let z=0;z<6;z++){let k=B[z];if(Vs.x=k.normal.x>0?O.max.x:O.min.x,Vs.y=k.normal.y>0?O.max.y:O.min.y,Vs.z=k.normal.z>0?O.max.z:O.min.z,k.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(O){let B=this.planes;for(let z=0;z<6;z++)if(B[z].distanceToPoint(O)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _ extends Gn{constructor(O){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(O)}copy(O){return super.copy(O),this.color.copy(O.color),this.map=O.map,this.linewidth=O.linewidth,this.linecap=O.linecap,this.linejoin=O.linejoin,this.fog=O.fog,this}}var $s=new e,Ks=new e,fl=new i,is=new Vi,Ws=new kn,ia=new e,pl=new e;class b extends a{constructor(O=new r,B=new _){super();this.isLine=!0,this.type="Line",this.geometry=O,this.material=B,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(O,B){return super.copy(O,B),this.material=Array.isArray(O.material)?O.material.slice():O.material,this.geometry=O.geometry,this}computeLineDistances(){let O=this.geometry;if(O.index===null){let B=O.attributes.position,z=[0];for(let k=1,G=B.count;k<G;k++)$s.fromBufferAttribute(B,k-1),Ks.fromBufferAttribute(B,k),z[k]=z[k-1],z[k]+=$s.distanceTo(Ks);O.setAttribute("lineDistance",new kt(z,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(O,B){let z=this.geometry,k=this.matrixWorld,G=O.params.Line.threshold,H=z.drawRange;if(z.boundingSphere===null)z.computeBoundingSphere();if(Ws.copy(z.boundingSphere),Ws.applyMatrix4(k),Ws.radius+=G,O.ray.intersectsSphere(Ws)===!1)return;fl.copy(k).invert(),is.copy(O.ray).applyMatrix4(fl);let W=G/((this.scale.x+this.scale.y+this.scale.z)/3),V=W*W,X=this.isLineSegments?2:1,q=z.index,Z=z.attributes.position;if(q!==null){let Q=Math.max(0,H.start),ee=Math.min(q.count,H.start+H.count);for(let ne=Q,se=ee-1;ne<se;ne+=X){let K=q.getX(ne),J=q.getX(ne+1),ce=Xs(this,O,is,V,K,J,ne);if(ce)B.push(ce)}if(this.isLineLoop){let ne=q.getX(ee-1),se=q.getX(Q),K=Xs(this,O,is,V,ne,se,ee-1);if(K)B.push(K)}}else{let Q=Math.max(0,H.start),ee=Math.min(Z.count,H.start+H.count);for(let ne=Q,se=ee-1;ne<se;ne+=X){let K=Xs(this,O,is,V,ne,ne+1,ne);if(K)B.push(K)}if(this.isLineLoop){let ne=Xs(this,O,is,V,ee-1,Q,ee-1);if(ne)B.push(ne)}}}updateMorphTargets(){let B=this.geometry.morphAttributes,z=Object.keys(B);if(z.length>0){let k=B[z[0]];if(k!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let G=0,H=k.length;G<H;G++){let W=k[G].name||String(G);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=G}}}}}function Xs(O,B,z,k,G,H,W){let V=O.geometry.attributes.position;if($s.fromBufferAttribute(V,G),Ks.fromBufferAttribute(V,H),z.distanceSqToSegment($s,Ks,ia,pl)>k)return;ia.applyMatrix4(O.matrixWorld);let q=B.ray.origin.distanceTo(ia);if(q<B.near||q>B.far)return;return{distance:q,point:pl.clone().applyMatrix4(O.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:O}}var ml=new e,gl=new e;class U extends b{constructor(O,B){super(O,B);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let O=this.geometry;if(O.index===null){let B=O.attributes.position,z=[];for(let k=0,G=B.count;k<G;k+=2)ml.fromBufferAttribute(B,k),gl.fromBufferAttribute(B,k+1),z[k]=k===0?0:z[k-1],z[k+1]=z[k]+ml.distanceTo(gl);O.setAttribute("lineDistance",new kt(z,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class p extends Gn{constructor(O){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(O)}copy(O){return super.copy(O),this.color.copy(O.color),this.map=O.map,this.alphaMap=O.alphaMap,this.size=O.size,this.sizeAttenuation=O.sizeAttenuation,this.fog=O.fog,this}}var _l=new i,ra=new Vi,qs=new kn,Ys=new e;class d extends a{constructor(O=new r,B=new p){super();this.isPoints=!0,this.type="Points",this.geometry=O,this.material=B,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(O,B){return super.copy(O,B),this.material=Array.isArray(O.material)?O.material.slice():O.material,this.geometry=O.geometry,this}raycast(O,B){let z=this.geometry,k=this.matrixWorld,G=O.params.Points.threshold,H=z.drawRange;if(z.boundingSphere===null)z.computeBoundingSphere();if(qs.copy(z.boundingSphere),qs.applyMatrix4(k),qs.radius+=G,O.ray.intersectsSphere(qs)===!1)return;_l.copy(k).invert(),ra.copy(O.ray).applyMatrix4(_l);let W=G/((this.scale.x+this.scale.y+this.scale.z)/3),V=W*W,X=z.index,Y=z.attributes.position;if(X!==null){let Z=Math.max(0,H.start),Q=Math.min(X.count,H.start+H.count);for(let ee=Z,ne=Q;ee<ne;ee++){let se=X.getX(ee);Ys.fromBufferAttribute(Y,se),xl(Ys,se,V,k,O,B,this)}}else{let Z=Math.max(0,H.start),Q=Math.min(Y.count,H.start+H.count);for(let ee=Z,ne=Q;ee<ne;ee++)Ys.fromBufferAttribute(Y,ee),xl(Ys,ee,V,k,O,B,this)}}updateMorphTargets(){let B=this.geometry.morphAttributes,z=Object.keys(B);if(z.length>0){let k=B[z[0]];if(k!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let G=0,H=k.length;G<H;G++){let W=k[G].name||String(G);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=G}}}}}function xl(O,B,z,k,G,H,W){let V=ra.distanceSqToPoint(O);if(V<z){let X=new e;ra.closestPointToPoint(O,X),X.applyMatrix4(k);let q=G.ray.origin.distanceTo(X);if(q<G.near||q>G.far)return;H.push({distance:q,distanceToRay:Math.sqrt(V),point:X,index:B,face:null,faceIndex:null,barycoord:null,object:W})}}class L extends Qt{constructor(O,B,z,k,G,H,W,V,X){super(O,B,z,k,G,H,W,V,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ui extends Qt{constructor(O,B,z=1014,k,G,H,W=1003,V=1003,X,q=1026,Y=1){if(q!==1026&&q!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Z={width:O,height:B,depth:Y};super(Z,k,G,H,W,V,q,z,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(O){return super.copy(O),this.source=new fs(Object.assign({},O.image)),this.compareFunction=O.compareFunction,this}toJSON(O){let B=super.toJSON(O);if(this.compareFunction!==null)B.compareFunction=this.compareFunction;return B}}class ho extends ui{constructor(O,B=1014,z=301,k,G,H=1003,W=1003,V,X=1026){let q={width:O,height:O,depth:1},Y=[q,q,q,q,q,q];super(O,O,B,z,k,G,H,W,V,X);this.image=Y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(O){this.image=O}}class Mr extends Qt{constructor(O=null){super();this.sourceTexture=O,this.isExternalTexture=!0}copy(O){return super.copy(O),this.sourceTexture=O.sourceTexture,this}}class _s extends r{constructor(O=1,B=1,z=1,k=1){super();this.type="PlaneGeometry",this.parameters={width:O,height:B,widthSegments:z,heightSegments:k};let G=O/2,H=B/2,W=Math.floor(z),V=Math.floor(k),X=W+1,q=V+1,Y=O/W,Z=B/V,Q=[],ee=[],ne=[],se=[];for(let K=0;K<q;K++){let J=K*Z-H;for(let ce=0;ce<X;ce++){let oe=ce*Y-G;ee.push(oe,-J,0),ne.push(0,0,1),se.push(ce/W),se.push(1-K/V)}}for(let K=0;K<V;K++)for(let J=0;J<W;J++){let ce=J+X*K,oe=J+X*(K+1),le=J+1+X*(K+1),pe=J+1+X*K;Q.push(ce,oe,pe),Q.push(oe,le,pe)}this.setIndex(Q),this.setAttribute("position",new kt(ee,3)),this.setAttribute("normal",new kt(ne,3)),this.setAttribute("uv",new kt(se,2))}copy(O){return super.copy(O),this.parameters=Object.assign({},O.parameters),this}static fromJSON(O){return new _s(O.width,O.height,O.widthSegments,O.heightSegments)}}class D extends r{constructor(O=0.5,B=1,z=32,k=1,G=0,H=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:O,outerRadius:B,thetaSegments:z,phiSegments:k,thetaStart:G,thetaLength:H},z=Math.max(3,z),k=Math.max(1,k);let W=[],V=[],X=[],q=[],Y=O,Z=(B-O)/k,Q=new e,ee=new n;for(let ne=0;ne<=k;ne++){for(let se=0;se<=z;se++){let K=G+se/z*H;Q.x=Y*Math.cos(K),Q.y=Y*Math.sin(K),V.push(Q.x,Q.y,Q.z),X.push(0,0,1),ee.x=(Q.x/B+1)/2,ee.y=(Q.y/B+1)/2,q.push(ee.x,ee.y)}Y+=Z}for(let ne=0;ne<k;ne++){let se=ne*(z+1);for(let K=0;K<z;K++){let J=K+se,ce=J,oe=J+z+1,le=J+z+2,pe=J+1;W.push(ce,oe,pe),W.push(oe,le,pe)}}this.setIndex(W),this.setAttribute("position",new kt(V,3)),this.setAttribute("normal",new kt(X,3)),this.setAttribute("uv",new kt(q,2))}copy(O){return super.copy(O),this.parameters=Object.assign({},O.parameters),this}static fromJSON(O){return new D(O.innerRadius,O.outerRadius,O.thetaSegments,O.phiSegments,O.thetaStart,O.thetaLength)}}class f extends r{constructor(O=1,B=32,z=16,k=0,G=Math.PI*2,H=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:O,widthSegments:B,heightSegments:z,phiStart:k,phiLength:G,thetaStart:H,thetaLength:W},B=Math.max(3,Math.floor(B)),z=Math.max(2,Math.floor(z));let V=Math.min(H+W,Math.PI),X=0,q=[],Y=new e,Z=new e,Q=[],ee=[],ne=[],se=[];for(let K=0;K<=z;K++){let J=[],ce=K/z,oe=0;if(K===0&&H===0)oe=0.5/B;else if(K===z&&V===Math.PI)oe=-0.5/B;for(let le=0;le<=B;le++){let pe=le/B;Y.x=-O*Math.cos(k+pe*G)*Math.sin(H+ce*W),Y.y=O*Math.cos(H+ce*W),Y.z=O*Math.sin(k+pe*G)*Math.sin(H+ce*W),ee.push(Y.x,Y.y,Y.z),Z.copy(Y).normalize(),ne.push(Z.x,Z.y,Z.z),se.push(pe+oe,1-ce),J.push(X++)}q.push(J)}for(let K=0;K<z;K++)for(let J=0;J<B;J++){let ce=q[K][J+1],oe=q[K][J],le=q[K+1][J],pe=q[K+1][J+1];if(K!==0||H>0)Q.push(ce,oe,pe);if(K!==z-1||V<Math.PI)Q.push(oe,le,pe)}this.setIndex(Q),this.setAttribute("position",new kt(ee,3)),this.setAttribute("normal",new kt(ne,3)),this.setAttribute("uv",new kt(se,2))}copy(O){return super.copy(O),this.parameters=Object.assign({},O.parameters),this}static fromJSON(O){return new f(O.radius,O.widthSegments,O.heightSegments,O.phiStart,O.phiLength,O.thetaStart,O.thetaLength)}}class F extends r{constructor(O=null){super();if(this.type="WireframeGeometry",this.parameters={geometry:O},O!==null){let B=[],z=new Set,k=new e,G=new e;if(O.index!==null){let H=O.attributes.position,{index:W,groups:V}=O;if(V.length===0)V=[{start:0,count:W.count,materialIndex:0}];for(let X=0,q=V.length;X<q;++X){let Y=V[X],{start:Z,count:Q}=Y;for(let ee=Z,ne=Z+Q;ee<ne;ee+=3)for(let se=0;se<3;se++){let K=W.getX(ee+se),J=W.getX(ee+(se+1)%3);if(k.fromBufferAttribute(H,K),G.fromBufferAttribute(H,J),vl(k,G,z)===!0)B.push(k.x,k.y,k.z),B.push(G.x,G.y,G.z)}}}else{let H=O.attributes.position;for(let W=0,V=H.count/3;W<V;W++)for(let X=0;X<3;X++){let q=3*W+X,Y=3*W+(X+1)%3;if(k.fromBufferAttribute(H,q),G.fromBufferAttribute(H,Y),vl(k,G,z)===!0)B.push(k.x,k.y,k.z),B.push(G.x,G.y,G.z)}}this.setAttribute("position",new kt(B,3))}}copy(O){return super.copy(O),this.parameters=Object.assign({},O.parameters),this}}function vl(O,B,z){let k=`${O.x},${O.y},${O.z}-${B.x},${B.y},${B.z}`,G=`${B.x},${B.y},${B.z}-${O.x},${O.y},${O.z}`;if(z.has(k)===!0||z.has(G)===!0)return!1;else return z.add(k),z.add(G),!0}class uo extends o{constructor(O){super(O);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class M extends Gn{constructor(O){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new n(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(O)}copy(O){return super.copy(O),this.defines={STANDARD:""},this.color.copy(O.color),this.roughness=O.roughness,this.metalness=O.metalness,this.map=O.map,this.lightMap=O.lightMap,this.lightMapIntensity=O.lightMapIntensity,this.aoMap=O.aoMap,this.aoMapIntensity=O.aoMapIntensity,this.emissive.copy(O.emissive),this.emissiveMap=O.emissiveMap,this.emissiveIntensity=O.emissiveIntensity,this.bumpMap=O.bumpMap,this.bumpScale=O.bumpScale,this.normalMap=O.normalMap,this.normalMapType=O.normalMapType,this.normalScale.copy(O.normalScale),this.displacementMap=O.displacementMap,this.displacementScale=O.displacementScale,this.displacementBias=O.displacementBias,this.roughnessMap=O.roughnessMap,this.metalnessMap=O.metalnessMap,this.alphaMap=O.alphaMap,this.envMap=O.envMap,this.envMapRotation.copy(O.envMapRotation),this.envMapIntensity=O.envMapIntensity,this.wireframe=O.wireframe,this.wireframeLinewidth=O.wireframeLinewidth,this.wireframeLinecap=O.wireframeLinecap,this.wireframeLinejoin=O.wireframeLinejoin,this.flatShading=O.flatShading,this.fog=O.fog,this}}class fo extends Gn{constructor(O){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(O)}copy(O){return super.copy(O),this.depthPacking=O.depthPacking,this.map=O.map,this.alphaMap=O.alphaMap,this.displacementMap=O.displacementMap,this.displacementScale=O.displacementScale,this.displacementBias=O.displacementBias,this.wireframe=O.wireframe,this.wireframeLinewidth=O.wireframeLinewidth,this}}class po extends Gn{constructor(O){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(O)}copy(O){return super.copy(O),this.map=O.map,this.alphaMap=O.alphaMap,this.displacementMap=O.displacementMap,this.displacementScale=O.displacementScale,this.displacementBias=O.displacementBias,this}}function Zs(O,B){if(!O||O.constructor===B)return O;if(typeof B.BYTES_PER_ELEMENT==="number")return new B(O);return Array.prototype.slice.call(O)}class Xi{constructor(O,B,z,k){this.parameterPositions=O,this._cachedIndex=0,this.resultBuffer=k!==void 0?k:new B.constructor(z),this.sampleValues=B,this.valueSize=z,this.settings=null,this.DefaultSettings_={}}evaluate(O){let B=this.parameterPositions,z=this._cachedIndex,k=B[z],G=B[z-1];n:{e:{let H;t:{i:if(!(O<k)){for(let W=z+2;;){if(k===void 0){if(O<G)break i;return z=B.length,this._cachedIndex=z,this.copySampleValue_(z-1)}if(z===W)break;if(G=k,k=B[++z],O<k)break e}H=B.length;break t}if(!(O>=G)){let W=B[1];if(O<W)z=2,G=W;for(let V=z-2;;){if(G===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(z===V)break;if(k=G,G=B[--z-1],O>=G)break e}H=z,z=0;break t}break n}while(z<H){let W=z+H>>>1;if(O<B[W])H=W;else z=W+1}if(k=B[z],G=B[z-1],G===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(k===void 0)return z=B.length,this._cachedIndex=z,this.copySampleValue_(z-1)}this._cachedIndex=z,this.intervalChanged_(z,G,k)}return this.interpolate_(z,G,O,k)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(O){let B=this.resultBuffer,z=this.sampleValues,k=this.valueSize,G=O*k;for(let H=0;H!==k;++H)B[H]=z[G+H];return B}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class mo extends Xi{constructor(O,B,z,k){super(O,B,z,k);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(O,B,z){let k=this.parameterPositions,G=O-2,H=O+1,W=k[G],V=k[H];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:G=O,W=2*B-z;break;case 2402:G=k.length-2,W=B+k[G]-k[G+1];break;default:G=O,W=z}if(V===void 0)switch(this.getSettings_().endingEnd){case 2401:H=O,V=2*z-B;break;case 2402:H=1,V=z+k[1]-k[0];break;default:H=O-1,V=B}let X=(z-B)*0.5,q=this.valueSize;this._weightPrev=X/(B-W),this._weightNext=X/(V-z),this._offsetPrev=G*q,this._offsetNext=H*q}interpolate_(O,B,z,k){let G=this.resultBuffer,H=this.sampleValues,W=this.valueSize,V=O*W,X=V-W,q=this._offsetPrev,Y=this._offsetNext,Z=this._weightPrev,Q=this._weightNext,ee=(z-B)/(k-B),ne=ee*ee,se=ne*ee,K=-Z*se+2*Z*ne-Z*ee,J=(1+Z)*se+(-1.5-2*Z)*ne+(-0.5+Z)*ee+1,ce=(-1-Q)*se+(1.5+Q)*ne+0.5*ee,oe=Q*se-Q*ne;for(let le=0;le!==W;++le)G[le]=K*H[q+le]+J*H[X+le]+ce*H[V+le]+oe*H[Y+le];return G}}class go extends Xi{constructor(O,B,z,k){super(O,B,z,k)}interpolate_(O,B,z,k){let G=this.resultBuffer,H=this.sampleValues,W=this.valueSize,V=O*W,X=V-W,q=(z-B)/(k-B),Y=1-q;for(let Z=0;Z!==W;++Z)G[Z]=H[X+Z]*Y+H[V+Z]*q;return G}}class _o extends Xi{constructor(O,B,z,k){super(O,B,z,k)}interpolate_(O){return this.copySampleValue_(O-1)}}class _n{constructor(O,B,z,k){if(O===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(B===void 0||B.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+O);this.name=O,this.times=Zs(B,this.TimeBufferType),this.values=Zs(z,this.ValueBufferType),this.setInterpolation(k||this.DefaultInterpolation)}static toJSON(O){let B=O.constructor,z;if(B.toJSON!==this.toJSON)z=B.toJSON(O);else{z={name:O.name,times:Zs(O.times,Array),values:Zs(O.values,Array)};let k=O.getInterpolation();if(k!==O.DefaultInterpolation)z.interpolation=k}return z.type=O.ValueTypeName,z}InterpolantFactoryMethodDiscrete(O){return new _o(this.times,this.values,this.getValueSize(),O)}InterpolantFactoryMethodLinear(O){return new go(this.times,this.values,this.getValueSize(),O)}InterpolantFactoryMethodSmooth(O){return new mo(this.times,this.values,this.getValueSize(),O)}setInterpolation(O){let B;switch(O){case 2300:B=this.InterpolantFactoryMethodDiscrete;break;case 2301:B=this.InterpolantFactoryMethodLinear;break;case 2302:B=this.InterpolantFactoryMethodSmooth;break}if(B===void 0){let z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(O!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(z);return ht("KeyframeTrack:",z),this}return this.createInterpolant=B,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(O){if(O!==0){let B=this.times;for(let z=0,k=B.length;z!==k;++z)B[z]+=O}return this}scale(O){if(O!==1){let B=this.times;for(let z=0,k=B.length;z!==k;++z)B[z]*=O}return this}trim(O,B){let z=this.times,k=z.length,G=0,H=k-1;while(G!==k&&z[G]<O)++G;while(H!==-1&&z[H]>B)--H;if(++H,G!==0||H!==k){if(G>=H)H=Math.max(H,1),G=H-1;let W=this.getValueSize();this.times=z.slice(G,H),this.values=this.values.slice(G*W,H*W)}return this}validate(){let O=!0,B=this.getValueSize();if(B-Math.floor(B)!==0)ct("KeyframeTrack: Invalid value size in track.",this),O=!1;let z=this.times,k=this.values,G=z.length;if(G===0)ct("KeyframeTrack: Track is empty.",this),O=!1;let H=null;for(let W=0;W!==G;W++){let V=z[W];if(typeof V==="number"&&isNaN(V)){ct("KeyframeTrack: Time is not a valid number.",this,W,V),O=!1;break}if(H!==null&&H>V){ct("KeyframeTrack: Out of order keys.",this,W,V,H),O=!1;break}H=V}if(k!==void 0){if(dh(k))for(let W=0,V=k.length;W!==V;++W){let X=k[W];if(isNaN(X)){ct("KeyframeTrack: Value is not a valid number.",this,W,X),O=!1;break}}}return O}optimize(){let O=this.times.slice(),B=this.values.slice(),z=this.getValueSize(),k=this.getInterpolation()===2302,G=O.length-1,H=1;for(let W=1;W<G;++W){let V=!1,X=O[W],q=O[W+1];if(X!==q&&(W!==1||X!==O[0]))if(!k){let Y=W*z,Z=Y-z,Q=Y+z;for(let ee=0;ee!==z;++ee){let ne=B[Y+ee];if(ne!==B[Z+ee]||ne!==B[Q+ee]){V=!0;break}}}else V=!0;if(V){if(W!==H){O[H]=O[W];let Y=W*z,Z=H*z;for(let Q=0;Q!==z;++Q)B[Z+Q]=B[Y+Q]}++H}}if(G>0){O[H]=O[G];for(let W=G*z,V=H*z,X=0;X!==z;++X)B[V+X]=B[W+X];++H}if(H!==O.length)this.times=O.slice(0,H),this.values=B.slice(0,H*z);else this.times=O,this.values=B;return this}clone(){let O=this.times.slice(),B=this.values.slice(),k=new this.constructor(this.name,O,B);return k.createInterpolant=this.createInterpolant,k}}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=2301;class di extends _n{constructor(O,B,z){super(O,B,z)}}di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=2300;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;class xo extends _n{constructor(O,B,z,k){super(O,B,z,k)}}xo.prototype.ValueTypeName="color";class vo extends _n{constructor(O,B,z,k){super(O,B,z,k)}}vo.prototype.ValueTypeName="number";class yo extends Xi{constructor(O,B,z,k){super(O,B,z,k)}interpolate_(O,B,z,k){let G=this.resultBuffer,H=this.sampleValues,W=this.valueSize,V=(z-B)/(k-B),X=O*W;for(let q=X+W;X!==q;X+=4)Kn.slerpFlat(G,0,H,X-W,H,X,V);return G}}class br extends _n{constructor(O,B,z,k){super(O,B,z,k)}InterpolantFactoryMethodLinear(O){return new yo(this.times,this.values,this.getValueSize(),O)}}br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;class fi extends _n{constructor(O,B,z){super(O,B,z)}}fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=2300;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends _n{constructor(O,B,z,k){super(O,B,z,k)}}So.prototype.ValueTypeName="vector";class Mo{constructor(O,B,z){let k=this,G=!1,H=0,W=0,V=void 0,X=[];this.onStart=void 0,this.onLoad=O,this.onProgress=B,this.onError=z,this._abortController=null,this.itemStart=function(q){if(W++,G===!1){if(k.onStart!==void 0)k.onStart(q,H,W)}G=!0},this.itemEnd=function(q){if(H++,k.onProgress!==void 0)k.onProgress(q,H,W);if(H===W){if(G=!1,k.onLoad!==void 0)k.onLoad()}},this.itemError=function(q){if(k.onError!==void 0)k.onError(q)},this.resolveURL=function(q){if(V)return V(q);return q},this.setURLModifier=function(q){return V=q,this},this.addHandler=function(q,Y){return X.push(q,Y),this},this.removeHandler=function(q){let Y=X.indexOf(q);if(Y!==-1)X.splice(Y,2);return this},this.getHandler=function(q){for(let Y=0,Z=X.length;Y<Z;Y+=2){let Q=X[Y],ee=X[Y+1];if(Q.global)Q.lastIndex=0;if(Q.test(q))return ee}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var vc=new Mo;class bo{constructor(O){this.manager=O!==void 0?O:vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(O,B){let z=this;return new Promise(function(k,G){z.load(O,k,B,G)})}parse(){}setCrossOrigin(O){return this.crossOrigin=O,this}setWithCredentials(O){return this.withCredentials=O,this}setPath(O){return this.path=O,this}setResourcePath(O){return this.resourcePath=O,this}setRequestHeader(O){return this.requestHeader=O,this}abort(){return this}}bo.DEFAULT_MATERIAL_NAME="__DEFAULT";class xs extends a{constructor(O,B=1){super();this.isLight=!0,this.type="Light",this.color=new t(O),this.intensity=B}dispose(){this.dispatchEvent({type:"dispose"})}copy(O,B){return super.copy(O,B),this.color.copy(O.color),this.intensity=O.intensity,this}toJSON(O){let B=super.toJSON(O);return B.object.color=this.color.getHex(),B.object.intensity=this.intensity,B}}var sa=new i,yl=new e,Sl=new e;class To{constructor(O){this.camera=O,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new n(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new i,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new n(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(O){let B=this.camera,z=this.matrix;if(yl.setFromMatrixPosition(O.matrixWorld),B.position.copy(yl),Sl.setFromMatrixPosition(O.target.matrixWorld),B.lookAt(Sl),B.updateMatrixWorld(),sa.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa,B.coordinateSystem,B.reversedDepth),B.reversedDepth)z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);z.multiply(sa)}getViewport(O){return this._viewports[O]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(O){return this.camera=O.camera.clone(),this.intensity=O.intensity,this.bias=O.bias,this.radius=O.radius,this.autoUpdate=O.autoUpdate,this.needsUpdate=O.needsUpdate,this.normalBias=O.normalBias,this.blurSamples=O.blurSamples,this.mapSize.copy(O.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let O={};if(this.intensity!==1)O.intensity=this.intensity;if(this.bias!==0)O.bias=this.bias;if(this.normalBias!==0)O.normalBias=this.normalBias;if(this.radius!==1)O.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)O.mapSize=this.mapSize.toArray();return O.camera=this.camera.toJSON(!1).object,delete O.camera.matrix,O}}class yc extends To{constructor(){super(new l(90,1,0.5,500));this.isPointLightShadow=!0}}class N extends xs{constructor(O,B,z=0,k=2){super(O,B);this.isPointLight=!0,this.type="PointLight",this.distance=z,this.decay=k,this.shadow=new yc}get power(){return this.intensity*4*Math.PI}set power(O){this.intensity=O/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(O,B){return super.copy(O,B),this.distance=O.distance,this.decay=O.decay,this.shadow=O.shadow.clone(),this}toJSON(O){let B=super.toJSON(O);return B.object.distance=this.distance,B.object.decay=this.decay,B.object.shadow=this.shadow.toJSON(),B}}class pi extends xr{constructor(O=-1,B=1,z=1,k=-1,G=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=O,this.right=B,this.top=z,this.bottom=k,this.near=G,this.far=H,this.updateProjectionMatrix()}copy(O,B){return super.copy(O,B),this.left=O.left,this.right=O.right,this.top=O.top,this.bottom=O.bottom,this.near=O.near,this.far=O.far,this.zoom=O.zoom,this.view=O.view===null?null:Object.assign({},O.view),this}setViewOffset(O,B,z,k,G,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=O,this.view.fullHeight=B,this.view.offsetX=z,this.view.offsetY=k,this.view.width=G,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let O=(this.right-this.left)/(2*this.zoom),B=(this.top-this.bottom)/(2*this.zoom),z=(this.right+this.left)/2,k=(this.top+this.bottom)/2,G=z-O,H=z+O,W=k+B,V=k-B;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;G+=X*this.view.offsetX,H=G+X*this.view.width,W-=q*this.view.offsetY,V=W-q*this.view.height}this.projectionMatrix.makeOrthographic(G,H,W,V,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(O){let B=super.toJSON(O);if(B.object.zoom=this.zoom,B.object.left=this.left,B.object.right=this.right,B.object.top=this.top,B.object.bottom=this.bottom,B.object.near=this.near,B.object.far=this.far,this.view!==null)B.object.view=Object.assign({},this.view);return B}}class Sc extends To{constructor(){super(new pi(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class T extends xs{constructor(O,B){super(O,B);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(a.DEFAULT_UP),this.updateMatrix(),this.target=new a,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(O){return super.copy(O),this.target=O.target.clone(),this.shadow=O.shadow.clone(),this}toJSON(O){let B=super.toJSON(O);return B.object.shadow=this.shadow.toJSON(),B.object.target=this.target.uuid,B}}class w extends xs{constructor(O,B){super(O,B);this.isAmbientLight=!0,this.type="AmbientLight"}}class Ao extends l{constructor(O=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=O}}class Tr{constructor(O=!0){this.autoStart=O,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let O=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let B=performance.now();O=(B-this.oldTime)/1000,this.oldTime=B,this.elapsedTime+=O}return O}}var Eo="\\[\\]\\.:\\/",Fh=new RegExp("["+Eo+"]","g"),wo="[^"+Eo+"]",Oh="[^"+Eo.replace("\\.","")+"]",Bh=/((?:WC+[\/:])*)/.source.replace("WC",wo),zh=/(WCOD+)?/.source.replace("WCOD",Oh),kh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wo),Gh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wo),Hh=new RegExp("^"+Bh+zh+kh+Gh+"$"),Vh=["material","materials","bones","map"];class Mc{constructor(O,B,z){let k=z||Rt.parseTrackName(B);this._targetGroup=O,this._bindings=O.subscribe_(B,k)}getValue(O,B){this.bind();let z=this._targetGroup.nCachedObjects_,k=this._bindings[z];if(k!==void 0)k.getValue(O,B)}setValue(O,B){let z=this._bindings;for(let k=this._targetGroup.nCachedObjects_,G=z.length;k!==G;++k)z[k].setValue(O,B)}bind(){let O=this._bindings;for(let B=this._targetGroup.nCachedObjects_,z=O.length;B!==z;++B)O[B].bind()}unbind(){let O=this._bindings;for(let B=this._targetGroup.nCachedObjects_,z=O.length;B!==z;++B)O[B].unbind()}}class Rt{constructor(O,B,z){this.path=B,this.parsedPath=z||Rt.parseTrackName(B),this.node=Rt.findNode(O,this.parsedPath.nodeName),this.rootNode=O,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(O,B,z){if(!(O&&O.isAnimationObjectGroup))return new Rt(O,B,z);else return new Rt.Composite(O,B,z)}static sanitizeNodeName(O){return O.replace(/\s/g,"_").replace(Fh,"")}static parseTrackName(O){let B=Hh.exec(O);if(B===null)throw Error("PropertyBinding: Cannot parse trackName: "+O);let z={nodeName:B[2],objectName:B[3],objectIndex:B[4],propertyName:B[5],propertyIndex:B[6]},k=z.nodeName&&z.nodeName.lastIndexOf(".");if(k!==void 0&&k!==-1){let G=z.nodeName.substring(k+1);if(Vh.indexOf(G)!==-1)z.nodeName=z.nodeName.substring(0,k),z.objectName=G}if(z.propertyName===null||z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+O);return z}static findNode(O,B){if(B===void 0||B===""||B==="."||B===-1||B===O.name||B===O.uuid)return O;if(O.skeleton){let z=O.skeleton.getBoneByName(B);if(z!==void 0)return z}if(O.children){let z=function(G){for(let H=0;H<G.length;H++){let W=G[H];if(W.name===B||W.uuid===B)return W;let V=z(W.children);if(V)return V}return null},k=z(O.children);if(k)return k}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(O,B){O[B]=this.targetObject[this.propertyName]}_getValue_array(O,B){let z=this.resolvedProperty;for(let k=0,G=z.length;k!==G;++k)O[B++]=z[k]}_getValue_arrayElement(O,B){O[B]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(O,B){this.resolvedProperty.toArray(O,B)}_setValue_direct(O,B){this.targetObject[this.propertyName]=O[B]}_setValue_direct_setNeedsUpdate(O,B){this.targetObject[this.propertyName]=O[B],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(O,B){this.targetObject[this.propertyName]=O[B],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(O,B){let z=this.resolvedProperty;for(let k=0,G=z.length;k!==G;++k)z[k]=O[B++]}_setValue_array_setNeedsUpdate(O,B){let z=this.resolvedProperty;for(let k=0,G=z.length;k!==G;++k)z[k]=O[B++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(O,B){let z=this.resolvedProperty;for(let k=0,G=z.length;k!==G;++k)z[k]=O[B++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(O,B){this.resolvedProperty[this.propertyIndex]=O[B]}_setValue_arrayElement_setNeedsUpdate(O,B){this.resolvedProperty[this.propertyIndex]=O[B],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(O,B){this.resolvedProperty[this.propertyIndex]=O[B],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(O,B){this.resolvedProperty.fromArray(O,B)}_setValue_fromArray_setNeedsUpdate(O,B){this.resolvedProperty.fromArray(O,B),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(O,B){this.resolvedProperty.fromArray(O,B),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(O,B){this.bind(),this.getValue(O,B)}_setValue_unbound(O,B){this.bind(),this.setValue(O,B)}bind(){let O=this.node,B=this.parsedPath,{objectName:z,propertyName:k,propertyIndex:G}=B;if(!O)O=Rt.findNode(this.rootNode,B.nodeName),this.node=O;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!O){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(z){let X=B.objectIndex;switch(z){case"materials":if(!O.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!O.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}O=O.material.materials;break;case"bones":if(!O.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}O=O.skeleton.bones;for(let q=0;q<O.length;q++)if(O[q].name===X){X=q;break}break;case"map":if("map"in O){O=O.map;break}if(!O.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!O.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}O=O.material.map;break;default:if(O[z]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}O=O[z]}if(X!==void 0){if(O[X]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,O);return}O=O[X]}}let H=O[k];if(H===void 0){let X=B.nodeName;ct("PropertyBinding: Trying to update property for track: "+X+"."+k+" but it wasn't found.",O);return}let W=this.Versioning.None;if(this.targetObject=O,O.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(O.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let V=this.BindingType.Direct;if(G!==void 0){if(k==="morphTargetInfluences"){if(!O.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!O.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(O.morphTargetDictionary[G]!==void 0)G=O.morphTargetDictionary[G]}V=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=G}else if(H.fromArray!==void 0&&H.toArray!==void 0)V=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))V=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=k;this.getValue=this.GetterByBindingType[V],this.setValue=this.SetterByBindingTypeAndVersioning[V][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Rt.Composite=Mc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bm=new Float32Array(1);var Ml=new i;class A{constructor(O,B,z=0,k=1/0){this.ray=new Vi(O,B),this.near=z,this.far=k,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(O,B){this.ray.set(O,B)}setFromCamera(O,B){if(B.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(B.matrixWorld),this.ray.direction.set(O.x,O.y,0.5).unproject(B).sub(this.ray.origin).normalize(),this.camera=B;else if(B.isOrthographicCamera)this.ray.origin.set(O.x,O.y,(B.near+B.far)/(B.near-B.far)).unproject(B),this.ray.direction.set(0,0,-1).transformDirection(B.matrixWorld),this.camera=B;else ct("Raycaster: Unsupported camera type: "+B.type)}setFromXRController(O){return Ml.identity().extractRotation(O.matrixWorld),this.ray.origin.setFromMatrixPosition(O.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ml),this}intersectObject(O,B=!0,z=[]){return aa(O,this,z,B),z.sort(bl),z}intersectObjects(O,B=!0,z=[]){for(let k=0,G=O.length;k<G;k++)aa(O[k],this,z,B);return z.sort(bl),z}}function bl(O,B){return O.distance-B.distance}function aa(O,B,z,k){let G=!0;if(O.layers.test(B.layers)){if(O.raycast(B,z)===!1)G=!1}if(G===!0&&k===!0){let H=O.children;for(let W=0,V=H.length;W<V;W++)aa(H[W],B,z,!0)}}function Co(O,B,z,k){let G=Wh(k);switch(z){case 1021:return O*B;case 1028:return O*B/G.components*G.byteLength;case 1029:return O*B/G.components*G.byteLength;case 1030:return O*B*2/G.components*G.byteLength;case 1031:return O*B*2/G.components*G.byteLength;case 1022:return O*B*3/G.components*G.byteLength;case 1023:return O*B*4/G.components*G.byteLength;case 1033:return O*B*4/G.components*G.byteLength;case 33776:case 33777:return Math.floor((O+3)/4)*Math.floor((B+3)/4)*8;case 33778:case 33779:return Math.floor((O+3)/4)*Math.floor((B+3)/4)*16;case 35841:case 35843:return Math.max(O,16)*Math.max(B,8)/4;case 35840:case 35842:return Math.max(O,8)*Math.max(B,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((O+3)/4)*Math.floor((B+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((O+3)/4)*Math.floor((B+3)/4)*16;case 37808:return Math.floor((O+3)/4)*Math.floor((B+3)/4)*16;case 37809:return Math.floor((O+4)/5)*Math.floor((B+3)/4)*16;case 37810:return Math.floor((O+4)/5)*Math.floor((B+4)/5)*16;case 37811:return Math.floor((O+5)/6)*Math.floor((B+4)/5)*16;case 37812:return Math.floor((O+5)/6)*Math.floor((B+5)/6)*16;case 37813:return Math.floor((O+7)/8)*Math.floor((B+4)/5)*16;case 37814:return Math.floor((O+7)/8)*Math.floor((B+5)/6)*16;case 37815:return Math.floor((O+7)/8)*Math.floor((B+7)/8)*16;case 37816:return Math.floor((O+9)/10)*Math.floor((B+4)/5)*16;case 37817:return Math.floor((O+9)/10)*Math.floor((B+5)/6)*16;case 37818:return Math.floor((O+9)/10)*Math.floor((B+7)/8)*16;case 37819:return Math.floor((O+9)/10)*Math.floor((B+9)/10)*16;case 37820:return Math.floor((O+11)/12)*Math.floor((B+9)/10)*16;case 37821:return Math.floor((O+11)/12)*Math.floor((B+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(O/4)*Math.ceil(B/4)*16;case 36283:case 36284:return Math.ceil(O/4)*Math.ceil(B/4)*8;case 36285:case 36286:return Math.ceil(O/4)*Math.ceil(B/4)*16}throw Error(`Unable to determine texture byte length for ${z} format.`)}function Wh(O){switch(O){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${O}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));if(typeof window<"u")if(window.__THREE__)ht("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="182";function Xc(){let O=null,B=!1,z=null,k=null;function G(H,W){z(H,W),k=O.requestAnimationFrame(G)}return{start:function(){if(B===!0)return;if(z===null)return;k=O.requestAnimationFrame(G),B=!0},stop:function(){O.cancelAnimationFrame(k),B=!1},setAnimationLoop:function(H){z=H},setContext:function(H){O=H}}}function Xh(O){let B=new WeakMap;function z(V,X){let{array:q,usage:Y}=V,Z=q.byteLength,Q=O.createBuffer();O.bindBuffer(X,Q),O.bufferData(X,q,Y),V.onUploadCallback();let ee;if(q instanceof Float32Array)ee=O.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)ee=O.HALF_FLOAT;else if(q instanceof Uint16Array)if(V.isFloat16BufferAttribute)ee=O.HALF_FLOAT;else ee=O.UNSIGNED_SHORT;else if(q instanceof Int16Array)ee=O.SHORT;else if(q instanceof Uint32Array)ee=O.UNSIGNED_INT;else if(q instanceof Int32Array)ee=O.INT;else if(q instanceof Int8Array)ee=O.BYTE;else if(q instanceof Uint8Array)ee=O.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)ee=O.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:Q,type:ee,bytesPerElement:q.BYTES_PER_ELEMENT,version:V.version,size:Z}}function k(V,X,q){let{array:Y,updateRanges:Z}=X;if(O.bindBuffer(q,V),Z.length===0)O.bufferSubData(q,0,Y);else{Z.sort((ee,ne)=>ee.start-ne.start);let Q=0;for(let ee=1;ee<Z.length;ee++){let ne=Z[Q],se=Z[ee];if(se.start<=ne.start+ne.count+1)ne.count=Math.max(ne.count,se.start+se.count-ne.start);else++Q,Z[Q]=se}Z.length=Q+1;for(let ee=0,ne=Z.length;ee<ne;ee++){let se=Z[ee];O.bufferSubData(q,se.start*Y.BYTES_PER_ELEMENT,Y,se.start,se.count)}X.clearUpdateRanges()}X.onUploadCallback()}function G(V){if(V.isInterleavedBufferAttribute)V=V.data;return B.get(V)}function H(V){if(V.isInterleavedBufferAttribute)V=V.data;let X=B.get(V);if(X)O.deleteBuffer(X.buffer),B.delete(V)}function W(V,X){if(V.isInterleavedBufferAttribute)V=V.data;if(V.isGLBufferAttribute){let Y=B.get(V);if(!Y||Y.version<V.version)B.set(V,{buffer:V.buffer,type:V.type,bytesPerElement:V.elementSize,version:V.version});return}let q=B.get(V);if(q===void 0)B.set(V,z(V,X));else if(q.version<V.version){if(q.size!==V.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");k(q.buffer,V,X),q.version=V.version}}return{get:G,remove:H,update:W}}var qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yh=`#ifdef USE_ALPHAHASH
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
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qh=`#ifdef USE_AOMAP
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
#endif`,jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eu=`#ifdef USE_BATCHING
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
#endif`,tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,su=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ru=`#ifdef USE_IRIDESCENCE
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
#endif`,au=`#ifdef USE_BUMPMAP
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mu=`#define PI 3.141592653589793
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
} // validated`,gu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_u=`vec3 transformedNormal = objectNormal;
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
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Du=`#ifdef USE_GRADIENTMAP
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
}`,Uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ou=`uniform bool receiveShadow;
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
#endif`,Bu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Wu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xu=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ju=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,td=`#if defined( USE_POINTS_UV )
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
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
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
#endif`,_d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ad=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,Zd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform samplerCube tCube;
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
}`,ef=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`uniform float scale;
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
}`,rf=`uniform vec3 diffuse;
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
}`,af=`#include <common>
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
}`;var of=`uniform vec3 diffuse;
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
}`,lf=`#define LAMBERT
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
}`,cf=`#define LAMBERT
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
}`,hf=`#define MATCAP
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
}`,uf=`#define MATCAP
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
}`,df=`#define NORMAL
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
}`,ff=`#define NORMAL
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
}`,pf=`#define PHONG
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
}`,mf=`#define PHONG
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
}`,gf=`#define STANDARD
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
}`,_f=`#define STANDARD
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
}`,xf=`#define TOON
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
}`,vf=`#define TOON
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
}`,yf=`uniform float size;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,Mf=`#include <common>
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
}`,bf=`uniform vec3 color;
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
}`,Tf=`uniform float rotation;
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
}`,Af=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:qh,alphahash_pars_fragment:Yh,alphamap_fragment:Zh,alphamap_pars_fragment:Jh,alphatest_fragment:$h,alphatest_pars_fragment:Kh,aomap_fragment:Qh,aomap_pars_fragment:jh,batching_pars_vertex:eu,batching_vertex:tu,begin_vertex:nu,beginnormal_vertex:iu,bsdfs:su,iridescence_fragment:ru,bumpmap_pars_fragment:au,clipping_planes_fragment:ou,clipping_planes_pars_fragment:lu,clipping_planes_pars_vertex:cu,clipping_planes_vertex:hu,color_fragment:uu,color_pars_fragment:du,color_pars_vertex:fu,color_vertex:pu,common:mu,cube_uv_reflection_fragment:gu,defaultnormal_vertex:_u,displacementmap_pars_vertex:xu,displacementmap_vertex:vu,emissivemap_fragment:yu,emissivemap_pars_fragment:Su,colorspace_fragment:Mu,colorspace_pars_fragment:bu,envmap_fragment:Tu,envmap_common_pars_fragment:Au,envmap_pars_fragment:Eu,envmap_pars_vertex:wu,envmap_physical_pars_fragment:Bu,envmap_vertex:Cu,fog_vertex:Ru,fog_pars_vertex:Iu,fog_fragment:Pu,fog_pars_fragment:Lu,gradientmap_pars_fragment:Du,lightmap_pars_fragment:Uu,lights_lambert_fragment:Nu,lights_lambert_pars_fragment:Fu,lights_pars_begin:Ou,lights_toon_fragment:zu,lights_toon_pars_fragment:ku,lights_phong_fragment:Gu,lights_phong_pars_fragment:Hu,lights_physical_fragment:Vu,lights_physical_pars_fragment:Wu,lights_fragment_begin:Xu,lights_fragment_maps:qu,lights_fragment_end:Yu,logdepthbuf_fragment:Zu,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:$u,logdepthbuf_vertex:Ku,map_fragment:Qu,map_pars_fragment:ju,map_particle_fragment:ed,map_particle_pars_fragment:td,metalnessmap_fragment:nd,metalnessmap_pars_fragment:id,morphinstance_vertex:sd,morphcolor_vertex:rd,morphnormal_vertex:ad,morphtarget_pars_vertex:od,morphtarget_vertex:ld,normal_fragment_begin:cd,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:dd,normal_vertex:fd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:_d,iridescence_pars_fragment:xd,opaque_fragment:vd,packing:yd,premultiplied_alpha_fragment:Sd,project_vertex:Md,dithering_fragment:bd,dithering_pars_fragment:Td,roughnessmap_fragment:Ad,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:wd,shadowmap_pars_vertex:Cd,shadowmap_vertex:Rd,shadowmask_pars_fragment:Id,skinbase_vertex:Pd,skinning_pars_vertex:Ld,skinning_vertex:Dd,skinnormal_vertex:Ud,specularmap_fragment:Nd,specularmap_pars_fragment:Fd,tonemapping_fragment:Od,tonemapping_pars_fragment:Bd,transmission_fragment:zd,transmission_pars_fragment:kd,uv_pars_fragment:Gd,uv_pars_vertex:Hd,uv_vertex:Vd,worldpos_vertex:Wd,background_vert:Xd,background_frag:qd,backgroundCube_vert:Yd,backgroundCube_frag:Zd,cube_vert:Jd,cube_frag:$d,depth_vert:Kd,depth_frag:Qd,distance_vert:jd,distance_frag:ef,equirect_vert:tf,equirect_frag:nf,linedashed_vert:sf,linedashed_frag:rf,meshbasic_vert:af,meshbasic_frag:of,meshlambert_vert:lf,meshlambert_frag:cf,meshmatcap_vert:hf,meshmatcap_frag:uf,meshnormal_vert:df,meshnormal_frag:ff,meshphong_vert:pf,meshphong_frag:mf,meshphysical_vert:gf,meshphysical_frag:_f,meshtoon_vert:xf,meshtoon_frag:vf,points_vert:yf,points_frag:Sf,shadow_vert:Mf,shadow_frag:bf,sprite_vert:Tf,sprite_frag:Af},We={common:{diffuse:{value:new t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new t(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},wn={basic:{uniforms:tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new t(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new t(0)},specular:{value:new t(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:tn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:tn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new t(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:tn([We.points,We.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:tn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:tn([We.common,We.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:tn([We.sprite,We.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:tn([We.common,We.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:tn([We.lights,We.fog,{color:{value:new t(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};wn.physical={uniforms:tn([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new t(0)},specularColor:{value:new t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Ar={r:0,b:0,g:0},mi=new Sn,Ef=new i;function wf(O,B,z,k,G,H,W){let V=new t(0),X=H===!0?0:1,q,Y,Z=null,Q=0,ee=null;function ne(oe){let le=oe.isScene===!0?oe.background:null;if(le&&le.isTexture)le=(oe.backgroundBlurriness>0?z:B).get(le);return le}function se(oe){let le=!1,pe=ne(oe);if(pe===null)J(V,X);else if(pe&&pe.isColor)J(pe,1),le=!0;let he=O.xr.getEnvironmentBlendMode();if(he==="additive")k.buffers.color.setClear(0,0,0,1,W);else if(he==="alpha-blend")k.buffers.color.setClear(0,0,0,0,W);if(O.autoClear||le)k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),O.clear(O.autoClearColor,O.autoClearDepth,O.autoClearStencil)}function K(oe,le){let pe=ne(le);if(pe&&(pe.isCubeTexture||pe.mapping===ls)){if(Y===void 0)Y=new c(new Wi(1,1,1),new o({name:"BackgroundCubeMaterial",uniforms:ci(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Y.geometry.deleteAttribute("uv"),Y.onBeforeRender=function(he,ge,_e){this.matrixWorld.copyPosition(_e.matrixWorld)},Object.defineProperty(Y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),G.update(Y);if(mi.copy(le.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,pe.isCubeTexture&&pe.isRenderTargetTexture===!1)mi.y*=-1,mi.z*=-1;if(Y.material.uniforms.envMap.value=pe,Y.material.uniforms.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1,Y.material.uniforms.backgroundBlurriness.value=le.backgroundBlurriness,Y.material.uniforms.backgroundIntensity.value=le.backgroundIntensity,Y.material.uniforms.backgroundRotation.value.setFromMatrix4(Ef.makeRotationFromEuler(mi)),Y.material.toneMapped=bt.getTransfer(pe.colorSpace)!==Ut,Z!==pe||Q!==pe.version||ee!==O.toneMapping)Y.material.needsUpdate=!0,Z=pe,Q=pe.version,ee=O.toneMapping;Y.layers.enableAll(),oe.unshift(Y,Y.geometry,Y.material,0,0,null)}else if(pe&&pe.isTexture){if(q===void 0)q=new c(new _s(2,2),new o({name:"BackgroundMaterial",uniforms:ci(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),G.update(q);if(q.material.uniforms.t2D.value=pe,q.material.uniforms.backgroundIntensity.value=le.backgroundIntensity,q.material.toneMapped=bt.getTransfer(pe.colorSpace)!==Ut,pe.matrixAutoUpdate===!0)pe.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(pe.matrix),Z!==pe||Q!==pe.version||ee!==O.toneMapping)q.material.needsUpdate=!0,Z=pe,Q=pe.version,ee=O.toneMapping;q.layers.enableAll(),oe.unshift(q,q.geometry,q.material,0,0,null)}}function J(oe,le){oe.getRGB(Ar,lo(O)),k.buffers.color.setClear(Ar.r,Ar.g,Ar.b,le,W)}function ce(){if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0}return{getClearColor:function(){return V},setClearColor:function(oe,le=1){V.set(oe),X=le,J(V,X)},getClearAlpha:function(){return X},setClearAlpha:function(oe){X=oe,J(V,X)},render:se,addToRenderList:K,dispose:ce}}function Cf(O,B){let z=O.getParameter(O.MAX_VERTEX_ATTRIBS),k={},G=Q(null),H=G,W=!1;function V(re,de,Me,Re,be){let De=!1,Ee=Z(Re,Me,de);if(H!==Ee)H=Ee,q(H.object);if(De=ee(re,Re,Me,be),De)ne(re,Re,Me,be);if(be!==null)B.update(be,O.ELEMENT_ARRAY_BUFFER);if(De||W){if(W=!1,le(re,de,Me,Re),be!==null)O.bindBuffer(O.ELEMENT_ARRAY_BUFFER,B.get(be).buffer)}}function X(){return O.createVertexArray()}function q(re){return O.bindVertexArray(re)}function Y(re){return O.deleteVertexArray(re)}function Z(re,de,Me){let Re=Me.wireframe===!0,be=k[re.id];if(be===void 0)be={},k[re.id]=be;let De=be[de.id];if(De===void 0)De={},be[de.id]=De;let Ee=De[Re];if(Ee===void 0)Ee=Q(X()),De[Re]=Ee;return Ee}function Q(re){let de=[],Me=[],Re=[];for(let be=0;be<z;be++)de[be]=0,Me[be]=0,Re[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:de,enabledAttributes:Me,attributeDivisors:Re,object:re,attributes:{},index:null}}function ee(re,de,Me,Re){let be=H.attributes,De=de.attributes,Ee=0,Te=Me.getAttributes();for(let Pe in Te)if(Te[Pe].location>=0){let Ge=be[Pe],Ke=De[Pe];if(Ke===void 0){if(Pe==="instanceMatrix"&&re.instanceMatrix)Ke=re.instanceMatrix;if(Pe==="instanceColor"&&re.instanceColor)Ke=re.instanceColor}if(Ge===void 0)return!0;if(Ge.attribute!==Ke)return!0;if(Ke&&Ge.data!==Ke.data)return!0;Ee++}if(H.attributesNum!==Ee)return!0;if(H.index!==Re)return!0;return!1}function ne(re,de,Me,Re){let be={},De=de.attributes,Ee=0,Te=Me.getAttributes();for(let Pe in Te)if(Te[Pe].location>=0){let Ge=De[Pe];if(Ge===void 0){if(Pe==="instanceMatrix"&&re.instanceMatrix)Ge=re.instanceMatrix;if(Pe==="instanceColor"&&re.instanceColor)Ge=re.instanceColor}let Ke={};if(Ke.attribute=Ge,Ge&&Ge.data)Ke.data=Ge.data;be[Pe]=Ke,Ee++}H.attributes=be,H.attributesNum=Ee,H.index=Re}function se(){let re=H.newAttributes;for(let de=0,Me=re.length;de<Me;de++)re[de]=0}function K(re){J(re,0)}function J(re,de){let Me=H.newAttributes,Re=H.enabledAttributes,be=H.attributeDivisors;if(Me[re]=1,Re[re]===0)O.enableVertexAttribArray(re),Re[re]=1;if(be[re]!==de)O.vertexAttribDivisor(re,de),be[re]=de}function ce(){let re=H.newAttributes,de=H.enabledAttributes;for(let Me=0,Re=de.length;Me<Re;Me++)if(de[Me]!==re[Me])O.disableVertexAttribArray(Me),de[Me]=0}function oe(re,de,Me,Re,be,De,Ee){if(Ee===!0)O.vertexAttribIPointer(re,de,Me,be,De);else O.vertexAttribPointer(re,de,Me,Re,be,De)}function le(re,de,Me,Re){se();let be=Re.attributes,De=Me.getAttributes(),Ee=de.defaultAttributeValues;for(let Te in De){let Pe=De[Te];if(Pe.location>=0){let qe=be[Te];if(qe===void 0){if(Te==="instanceMatrix"&&re.instanceMatrix)qe=re.instanceMatrix;if(Te==="instanceColor"&&re.instanceColor)qe=re.instanceColor}if(qe!==void 0){let Ge=qe.normalized,Ke=qe.itemSize,mt=B.get(qe);if(mt===void 0)continue;let{buffer:zt,type:Pt,bytesPerElement:Ie}=mt,Ve=Pt===O.INT||Pt===O.UNSIGNED_INT||qe.gpuType===ga;if(qe.isInterleavedBufferAttribute){let ze=qe.data,ot=ze.stride,lt=qe.offset;if(ze.isInstancedInterleavedBuffer){for(let ft=0;ft<Pe.locationSize;ft++)J(Pe.location+ft,ze.meshPerAttribute);if(re.isInstancedMesh!==!0&&Re._maxInstanceCount===void 0)Re._maxInstanceCount=ze.meshPerAttribute*ze.count}else for(let ft=0;ft<Pe.locationSize;ft++)K(Pe.location+ft);O.bindBuffer(O.ARRAY_BUFFER,zt);for(let ft=0;ft<Pe.locationSize;ft++)oe(Pe.location+ft,Ke/Pe.locationSize,Pt,Ge,ot*Ie,(lt+Ke/Pe.locationSize*ft)*Ie,Ve)}else{if(qe.isInstancedBufferAttribute){for(let ze=0;ze<Pe.locationSize;ze++)J(Pe.location+ze,qe.meshPerAttribute);if(re.isInstancedMesh!==!0&&Re._maxInstanceCount===void 0)Re._maxInstanceCount=qe.meshPerAttribute*qe.count}else for(let ze=0;ze<Pe.locationSize;ze++)K(Pe.location+ze);O.bindBuffer(O.ARRAY_BUFFER,zt);for(let ze=0;ze<Pe.locationSize;ze++)oe(Pe.location+ze,Ke/Pe.locationSize,Pt,Ge,Ke*Ie,Ke/Pe.locationSize*ze*Ie,Ve)}}else if(Ee!==void 0){let Ge=Ee[Te];if(Ge!==void 0)switch(Ge.length){case 2:O.vertexAttrib2fv(Pe.location,Ge);break;case 3:O.vertexAttrib3fv(Pe.location,Ge);break;case 4:O.vertexAttrib4fv(Pe.location,Ge);break;default:O.vertexAttrib1fv(Pe.location,Ge)}}}}ce()}function pe(){_e();for(let re in k){let de=k[re];for(let Me in de){let Re=de[Me];for(let be in Re)Y(Re[be].object),delete Re[be];delete de[Me]}delete k[re]}}function he(re){if(k[re.id]===void 0)return;let de=k[re.id];for(let Me in de){let Re=de[Me];for(let be in Re)Y(Re[be].object),delete Re[be];delete de[Me]}delete k[re.id]}function ge(re){for(let de in k){let Me=k[de];if(Me[re.id]===void 0)continue;let Re=Me[re.id];for(let be in Re)Y(Re[be].object),delete Re[be];delete Me[re.id]}}function _e(){if(ae(),W=!0,H===G)return;H=G,q(H.object)}function ae(){G.geometry=null,G.program=null,G.wireframe=!1}return{setup:V,reset:_e,resetDefaultState:ae,dispose:pe,releaseStatesOfGeometry:he,releaseStatesOfProgram:ge,initAttributes:se,enableAttribute:K,disableUnusedAttributes:ce}}function Rf(O,B,z){let k;function G(q){k=q}function H(q,Y){O.drawArrays(k,q,Y),z.update(Y,k,1)}function W(q,Y,Z){if(Z===0)return;O.drawArraysInstanced(k,q,Y,Z),z.update(Y,k,Z)}function V(q,Y,Z){if(Z===0)return;B.get("WEBGL_multi_draw").multiDrawArraysWEBGL(k,q,0,Y,0,Z);let ee=0;for(let ne=0;ne<Z;ne++)ee+=Y[ne];z.update(ee,k,1)}function X(q,Y,Z,Q){if(Z===0)return;let ee=B.get("WEBGL_multi_draw");if(ee===null)for(let ne=0;ne<q.length;ne++)W(q[ne],Y[ne],Q[ne]);else{ee.multiDrawArraysInstancedWEBGL(k,q,0,Y,0,Q,0,Z);let ne=0;for(let se=0;se<Z;se++)ne+=Y[se]*Q[se];z.update(ne,k,1)}}this.setMode=G,this.render=H,this.renderInstances=W,this.renderMultiDraw=V,this.renderMultiDrawInstances=X}function If(O,B,z,k){let G;function H(){if(G!==void 0)return G;if(B.has("EXT_texture_filter_anisotropic")===!0){let ge=B.get("EXT_texture_filter_anisotropic");G=O.getParameter(ge.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else G=0;return G}function W(ge){if(ge!==An&&k.convert(ge)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function V(ge){let _e=ge===sn&&(B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float"));if(ge!==Tn&&k.convert(ge)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&ge!==Bn&&!_e)return!1;return!0}function X(ge){if(ge==="highp"){if(O.getShaderPrecisionFormat(O.VERTEX_SHADER,O.HIGH_FLOAT).precision>0&&O.getShaderPrecisionFormat(O.FRAGMENT_SHADER,O.HIGH_FLOAT).precision>0)return"highp";ge="mediump"}if(ge==="mediump"){if(O.getShaderPrecisionFormat(O.VERTEX_SHADER,O.MEDIUM_FLOAT).precision>0&&O.getShaderPrecisionFormat(O.FRAGMENT_SHADER,O.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=z.precision!==void 0?z.precision:"highp",Y=X(q);if(Y!==q)ht("WebGLRenderer:",q,"not supported, using",Y,"instead."),q=Y;let Z=z.logarithmicDepthBuffer===!0,Q=z.reversedDepthBuffer===!0&&B.has("EXT_clip_control"),ee=O.getParameter(O.MAX_TEXTURE_IMAGE_UNITS),ne=O.getParameter(O.MAX_VERTEX_TEXTURE_IMAGE_UNITS),se=O.getParameter(O.MAX_TEXTURE_SIZE),K=O.getParameter(O.MAX_CUBE_MAP_TEXTURE_SIZE),J=O.getParameter(O.MAX_VERTEX_ATTRIBS),ce=O.getParameter(O.MAX_VERTEX_UNIFORM_VECTORS),oe=O.getParameter(O.MAX_VARYING_VECTORS),le=O.getParameter(O.MAX_FRAGMENT_UNIFORM_VECTORS),pe=O.getParameter(O.MAX_SAMPLES),he=O.getParameter(O.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:X,textureFormatReadable:W,textureTypeReadable:V,precision:q,logarithmicDepthBuffer:Z,reversedDepthBuffer:Q,maxTextures:ee,maxVertexTextures:ne,maxTextureSize:se,maxCubemapSize:K,maxAttributes:J,maxVertexUniforms:ce,maxVaryings:oe,maxFragmentUniforms:le,maxSamples:pe,samples:he}}function Pf(O){let B=this,z=null,k=0,G=!1,H=!1,W=new Fn,V=new gt,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(Z,Q){let ee=Z.length!==0||Q||k!==0||G;return G=Q,k=Z.length,ee},this.beginShadows=function(){H=!0,Y(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(Z,Q){z=Y(Z,Q,0)},this.setState=function(Z,Q,ee){let{clippingPlanes:ne,clipIntersection:se,clipShadows:K}=Z,J=O.get(Z);if(!G||ne===null||ne.length===0||H&&!K)if(H)Y(null);else q();else{let ce=H?0:k,oe=ce*4,le=J.clippingState||null;X.value=le,le=Y(ne,Q,oe,ee);for(let pe=0;pe!==oe;++pe)le[pe]=z[pe];J.clippingState=le,this.numIntersection=se?this.numPlanes:0,this.numPlanes+=ce}};function q(){if(X.value!==z)X.value=z,X.needsUpdate=k>0;B.numPlanes=k,B.numIntersection=0}function Y(Z,Q,ee,ne){let se=Z!==null?Z.length:0,K=null;if(se!==0){if(K=X.value,ne!==!0||K===null){let J=ee+se*4,ce=Q.matrixWorldInverse;if(V.getNormalMatrix(ce),K===null||K.length<J)K=new Float32Array(J);for(let oe=0,le=ee;oe!==se;++oe,le+=4)W.copy(Z[oe]).applyMatrix4(ce,V),W.normal.toArray(K,le),K[le+3]=W.constant}X.value=K,X.needsUpdate=!0}return B.numPlanes=se,B.numIntersection=0,K}}function Lf(O){let B=new WeakMap;function z(W,V){if(V===rr)W.mapping=zi;else if(V===ar)W.mapping=ri;return W}function k(W){if(W&&W.isTexture){let V=W.mapping;if(V===rr||V===ar)if(B.has(W)){let X=B.get(W).texture;return z(X,W.mapping)}else{let X=W.image;if(X&&X.height>0){let q=new yr(X.height);return q.fromEquirectangularTexture(O,W),B.set(W,q),W.addEventListener("dispose",G),z(q.texture,W.mapping)}else return null}}return W}function G(W){let V=W.target;V.removeEventListener("dispose",G);let X=B.get(V);if(X!==void 0)B.delete(V),X.dispose()}function H(){B=new WeakMap}return{get:k,dispose:H}}var Qn=4,bc=[0.125,0.215,0.35,0.446,0.526,0.582],_i=20,Df=256,vs=new pi,Tc=new t,Ro=null,Io=0,Po=0,Lo=!1,Uf=new e;class No{constructor(O){this._renderer=O,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(O,B=0,z=0.1,k=100,G={}){let{size:H=256,position:W=Uf}=G;Ro=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(H);let V=this._allocateTargets();if(V.depthBuffer=!0,this._sceneToCubeUV(O,z,k,V,W),B>0)this._blur(V,0,0,B);return this._applyPMREM(V),this._cleanup(V),V}fromEquirectangular(O,B=null){return this._fromTexture(O,B)}fromCubemap(O,B=null){return this._fromTexture(O,B)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._backgroundBox!==null)this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose()}_setSize(O){this._lodMax=Math.floor(Math.log2(O)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let O=0;O<this._lodMeshes.length;O++)this._lodMeshes[O].geometry.dispose()}_cleanup(O){this._renderer.setRenderTarget(Ro,Io,Po),this._renderer.xr.enabled=Lo,O.scissorTest=!1,qi(O,0,0,O.width,O.height)}_fromTexture(O,B){if(O.mapping===zi||O.mapping===ri)this._setSize(O.image.length===0?16:O.image[0].width||O.image[0].image.width);else this._setSize(O.image.width/4);Ro=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let z=B||this._allocateTargets();return this._textureToCubeUV(O,z),this._applyPMREM(z),this._cleanup(z),z}_allocateTargets(){let O=3*Math.max(this._cubeSize,112),B=4*this._cubeSize,z={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:sn,format:An,colorSpace:us,depthBuffer:!1},k=Ac(O,B,z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==O||this._pingPongRenderTarget.height!==B){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Ac(O,B,z);let{_lodMax:G}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Nf(G)),this._blurMaterial=Of(G,O,B),this._ggxMaterial=Ff(G,O,B)}return k}_compileMaterial(O){let B=new c(new r,O);this._renderer.compile(B,vs)}_sceneToCubeUV(O,B,z,k,G){let V=new l(90,1,B,z),X=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],Y=this._renderer,{autoClear:Z,toneMapping:Q}=Y;if(Y.getClearColor(Tc),Y.toneMapping=bn,Y.autoClear=!1,Y.state.buffers.depth.getReversed())Y.setRenderTarget(k),Y.clearDepth(),Y.setRenderTarget(null);if(this._backgroundBox===null)this._backgroundBox=new c(new Wi,new y({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}));let ne=this._backgroundBox,se=ne.material,K=!1,J=O.background;if(J){if(J.isColor)se.color.copy(J),O.background=null,K=!0}else se.color.copy(Tc),K=!0;for(let ce=0;ce<6;ce++){let oe=ce%3;if(oe===0)V.up.set(0,X[ce],0),V.position.set(G.x,G.y,G.z),V.lookAt(G.x+q[ce],G.y,G.z);else if(oe===1)V.up.set(0,0,X[ce]),V.position.set(G.x,G.y,G.z),V.lookAt(G.x,G.y+q[ce],G.z);else V.up.set(0,X[ce],0),V.position.set(G.x,G.y,G.z),V.lookAt(G.x,G.y,G.z+q[ce]);let le=this._cubeSize;if(qi(k,oe*le,ce>2?le:0,le,le),Y.setRenderTarget(k),K)Y.render(ne,V);Y.render(O,V)}Y.toneMapping=Q,Y.autoClear=Z,O.background=J}_textureToCubeUV(O,B){let z=this._renderer,k=O.mapping===zi||O.mapping===ri;if(k){if(this._cubemapMaterial===null)this._cubemapMaterial=wc();this._cubemapMaterial.uniforms.flipEnvMap.value=O.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Ec();let G=k?this._cubemapMaterial:this._equirectMaterial,H=this._lodMeshes[0];H.material=G;let W=G.uniforms;W.envMap.value=O;let V=this._cubeSize;qi(B,0,0,3*V,2*V),z.setRenderTarget(B),z.render(H,vs)}_applyPMREM(O){let B=this._renderer,z=B.autoClear;B.autoClear=!1;let k=this._lodMeshes.length;for(let G=1;G<k;G++)this._applyGGXFilter(O,G-1,G);B.autoClear=z}_applyGGXFilter(O,B,z){let k=this._renderer,G=this._pingPongRenderTarget,H=this._ggxMaterial,W=this._lodMeshes[z];W.material=H;let V=H.uniforms,X=z/(this._lodMeshes.length-1),q=B/(this._lodMeshes.length-1),Y=Math.sqrt(X*X-q*q),Z=0+X*1.25,Q=Y*Z,{_lodMax:ee}=this,ne=this._sizeLods[z],se=3*ne*(z>ee-Qn?z-ee+Qn:0),K=4*(this._cubeSize-ne);V.envMap.value=O.texture,V.roughness.value=Q,V.mipInt.value=ee-B,qi(G,se,K,3*ne,2*ne),k.setRenderTarget(G),k.render(W,vs),V.envMap.value=G.texture,V.roughness.value=0,V.mipInt.value=ee-z,qi(O,se,K,3*ne,2*ne),k.setRenderTarget(O),k.render(W,vs)}_blur(O,B,z,k,G){let H=this._pingPongRenderTarget;this._halfBlur(O,H,B,z,k,"latitudinal",G),this._halfBlur(H,O,z,z,k,"longitudinal",G)}_halfBlur(O,B,z,k,G,H,W){let V=this._renderer,X=this._blurMaterial;if(H!=="latitudinal"&&H!=="longitudinal")ct("blur direction must be either latitudinal or longitudinal!");let q=3,Y=this._lodMeshes[k];Y.material=X;let Z=X.uniforms,Q=this._sizeLods[z]-1,ee=isFinite(G)?Math.PI/(2*Q):2*Math.PI/(2*_i-1),ne=G/ee,se=isFinite(G)?1+Math.floor(q*ne):_i;if(se>_i)ht(`sigmaRadians, ${G}, is too large and will clip, as it requested ${se} samples when the maximum is set to ${_i}`);let K=[],J=0;for(let he=0;he<_i;++he){let ge=he/ne,_e=Math.exp(-ge*ge/2);if(K.push(_e),he===0)J+=_e;else if(he<se)J+=2*_e}for(let he=0;he<K.length;he++)K[he]=K[he]/J;if(Z.envMap.value=O.texture,Z.samples.value=se,Z.weights.value=K,Z.latitudinal.value=H==="latitudinal",W)Z.poleAxis.value=W;let{_lodMax:ce}=this;Z.dTheta.value=ee,Z.mipInt.value=ce-z;let oe=this._sizeLods[k],le=3*oe*(k>ce-Qn?k-ce+Qn:0),pe=4*(this._cubeSize-oe);qi(B,le,pe,3*oe,2*oe),V.setRenderTarget(B),V.render(Y,vs)}}function Nf(O){let B=[],z=[],k=[],G=O,H=O-Qn+1+bc.length;for(let W=0;W<H;W++){let V=Math.pow(2,G);B.push(V);let X=1/V;if(W>O-Qn)X=bc[W-O+Qn-1];else if(W===0)X=0;z.push(X);let q=1/(V-2),Y=-q,Z=1+q,Q=[Y,Y,Z,Y,Z,Z,Y,Y,Z,Z,Y,Z],ee=6,ne=6,se=3,K=2,J=1,ce=new Float32Array(se*ne*ee),oe=new Float32Array(K*ne*ee),le=new Float32Array(J*ne*ee);for(let he=0;he<ee;he++){let ge=he%3*2/3-1,_e=he>2?0:-1,ae=[ge,_e,0,ge+0.6666666666666666,_e,0,ge+0.6666666666666666,_e+1,0,ge,_e,0,ge+0.6666666666666666,_e+1,0,ge,_e+1,0];ce.set(ae,se*ne*he),oe.set(Q,K*ne*he);let re=[he,he,he,he,he,he];le.set(re,J*ne*he)}let pe=new r;if(pe.setAttribute("position",new s(ce,se)),pe.setAttribute("uv",new s(oe,K)),pe.setAttribute("faceIndex",new s(le,J)),k.push(new c(pe,null)),G>Qn)G--}return{lodMeshes:k,sizeLods:B,sigmas:z}}function Ac(O,B,z){let k=new $t(O,B,z);return k.texture.mapping=ls,k.texture.name="PMREM.cubeUv",k.scissorTest=!0,k}function qi(O,B,z,k,G){O.viewport.set(B,z,k,G),O.scissor.set(B,z,k,G)}function Ff(O,B,z){return new o({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Df,CUBEUV_TEXEL_WIDTH:1/B,CUBEUV_TEXEL_HEIGHT:1/z,CUBEUV_MAX_MIP:`${O}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Of(O,B,z){let k=new Float32Array(_i),G=new e(0,1,0);return new o({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/B,CUBEUV_TEXEL_HEIGHT:1/z,CUBEUV_MAX_MIP:`${O}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:k},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:G}},vertexShader:wr(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ec(){return new o({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wr(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function wc(){return new o({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function wr(){return`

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
	`}function Bf(O){let B=new WeakMap,z=null;function k(V){if(V&&V.isTexture){let X=V.mapping,q=X===rr||X===ar,Y=X===zi||X===ri;if(q||Y){let Z=B.get(V),Q=Z!==void 0?Z.texture.pmremVersion:0;if(V.isRenderTargetTexture&&V.pmremVersion!==Q){if(z===null)z=new No(O);return Z=q?z.fromEquirectangular(V,Z):z.fromCubemap(V,Z),Z.texture.pmremVersion=V.pmremVersion,B.set(V,Z),Z.texture}else if(Z!==void 0)return Z.texture;else{let ee=V.image;if(q&&ee&&ee.height>0||Y&&ee&&G(ee)){if(z===null)z=new No(O);return Z=q?z.fromEquirectangular(V):z.fromCubemap(V),Z.texture.pmremVersion=V.pmremVersion,B.set(V,Z),V.addEventListener("dispose",H),Z.texture}else return null}}}return V}function G(V){let X=0,q=6;for(let Y=0;Y<q;Y++)if(V[Y]!==void 0)X++;return X===q}function H(V){let X=V.target;X.removeEventListener("dispose",H);let q=B.get(X);if(q!==void 0)B.delete(X),q.dispose()}function W(){if(B=new WeakMap,z!==null)z.dispose(),z=null}return{get:k,dispose:W}}function zf(O){let B={};function z(k){if(B[k]!==void 0)return B[k];let G=O.getExtension(k);return B[k]=G,G}return{has:function(k){return z(k)!==null},init:function(){z("EXT_color_buffer_float"),z("WEBGL_clip_cull_distance"),z("OES_texture_float_linear"),z("EXT_color_buffer_half_float"),z("WEBGL_multisampled_render_to_texture"),z("WEBGL_render_shared_exponent")},get:function(k){let G=z(k);if(G===null)Ni("WebGLRenderer: "+k+" extension not supported.");return G}}}function kf(O,B,z,k){let G={},H=new WeakMap;function W(Z){let Q=Z.target;if(Q.index!==null)B.remove(Q.index);for(let ne in Q.attributes)B.remove(Q.attributes[ne]);Q.removeEventListener("dispose",W),delete G[Q.id];let ee=H.get(Q);if(ee)B.remove(ee),H.delete(Q);if(k.releaseStatesOfGeometry(Q),Q.isInstancedBufferGeometry===!0)delete Q._maxInstanceCount;z.memory.geometries--}function V(Z,Q){if(G[Q.id]===!0)return Q;return Q.addEventListener("dispose",W),G[Q.id]=!0,z.memory.geometries++,Q}function X(Z){let Q=Z.attributes;for(let ee in Q)B.update(Q[ee],O.ARRAY_BUFFER)}function q(Z){let Q=[],ee=Z.index,ne=Z.attributes.position,se=0;if(ee!==null){let ce=ee.array;se=ee.version;for(let oe=0,le=ce.length;oe<le;oe+=3){let pe=ce[oe+0],he=ce[oe+1],ge=ce[oe+2];Q.push(pe,he,he,ge,ge,pe)}}else if(ne!==void 0){let ce=ne.array;se=ne.version;for(let oe=0,le=ce.length/3-1;oe<le;oe+=3){let pe=oe+0,he=oe+1,ge=oe+2;Q.push(pe,he,he,ge,ge,pe)}}else return;let K=new((io(Q))?_r:gr)(Q,1);K.version=se;let J=H.get(Z);if(J)B.remove(J);H.set(Z,K)}function Y(Z){let Q=H.get(Z);if(Q){let ee=Z.index;if(ee!==null){if(Q.version<ee.version)q(Z)}}else q(Z);return H.get(Z)}return{get:V,update:X,getWireframeAttribute:Y}}function Gf(O,B,z){let k;function G(Q){k=Q}let H,W;function V(Q){H=Q.type,W=Q.bytesPerElement}function X(Q,ee){O.drawElements(k,ee,H,Q*W),z.update(ee,k,1)}function q(Q,ee,ne){if(ne===0)return;O.drawElementsInstanced(k,ee,H,Q*W,ne),z.update(ee,k,ne)}function Y(Q,ee,ne){if(ne===0)return;B.get("WEBGL_multi_draw").multiDrawElementsWEBGL(k,ee,0,H,Q,0,ne);let K=0;for(let J=0;J<ne;J++)K+=ee[J];z.update(K,k,1)}function Z(Q,ee,ne,se){if(ne===0)return;let K=B.get("WEBGL_multi_draw");if(K===null)for(let J=0;J<Q.length;J++)q(Q[J]/W,ee[J],se[J]);else{K.multiDrawElementsInstancedWEBGL(k,ee,0,H,Q,0,se,0,ne);let J=0;for(let ce=0;ce<ne;ce++)J+=ee[ce]*se[ce];z.update(J,k,1)}}this.setMode=G,this.setIndex=V,this.render=X,this.renderInstances=q,this.renderMultiDraw=Y,this.renderMultiDrawInstances=Z}function Hf(O){let B={geometries:0,textures:0},z={frame:0,calls:0,triangles:0,points:0,lines:0};function k(H,W,V){switch(z.calls++,W){case O.TRIANGLES:z.triangles+=V*(H/3);break;case O.LINES:z.lines+=V*(H/2);break;case O.LINE_STRIP:z.lines+=V*(H-1);break;case O.LINE_LOOP:z.lines+=V*H;break;case O.POINTS:z.points+=V*H;break;default:ct("WebGLInfo: Unknown draw mode:",W);break}}function G(){z.calls=0,z.triangles=0,z.points=0,z.lines=0}return{memory:B,render:z,programs:null,autoReset:!0,reset:G,update:k}}function Vf(O,B,z){let k=new WeakMap,G=new Gt;function H(W,V,X){let q=W.morphTargetInfluences,Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=Y!==void 0?Y.length:0,Q=k.get(V);if(Q===void 0||Q.count!==Z){let ae=function(){ge.dispose(),k.delete(V),V.removeEventListener("dispose",ae)};if(Q!==void 0)Q.texture.dispose();let ee=V.morphAttributes.position!==void 0,ne=V.morphAttributes.normal!==void 0,se=V.morphAttributes.color!==void 0,K=V.morphAttributes.position||[],J=V.morphAttributes.normal||[],ce=V.morphAttributes.color||[],oe=0;if(ee===!0)oe=1;if(ne===!0)oe=2;if(se===!0)oe=3;let le=V.attributes.position.count*oe,pe=1;if(le>B.maxTextureSize)pe=Math.ceil(le/B.maxTextureSize),le=B.maxTextureSize;let he=new Float32Array(le*pe*4*Z),ge=new mr(he,le,pe,Z);ge.type=Bn,ge.needsUpdate=!0;let _e=oe*4;for(let re=0;re<Z;re++){let de=K[re],Me=J[re],Re=ce[re],be=le*pe*4*re;for(let De=0;De<de.count;De++){let Ee=De*_e;if(ee===!0)G.fromBufferAttribute(de,De),he[be+Ee+0]=G.x,he[be+Ee+1]=G.y,he[be+Ee+2]=G.z,he[be+Ee+3]=0;if(ne===!0)G.fromBufferAttribute(Me,De),he[be+Ee+4]=G.x,he[be+Ee+5]=G.y,he[be+Ee+6]=G.z,he[be+Ee+7]=0;if(se===!0)G.fromBufferAttribute(Re,De),he[be+Ee+8]=G.x,he[be+Ee+9]=G.y,he[be+Ee+10]=G.z,he[be+Ee+11]=Re.itemSize===4?G.w:1}}Q={count:Z,texture:ge,size:new n(le,pe)},k.set(V,Q),V.addEventListener("dispose",ae)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)X.getUniforms().setValue(O,"morphTexture",W.morphTexture,z);else{let ee=0;for(let se=0;se<q.length;se++)ee+=q[se];let ne=V.morphTargetsRelative?1:1-ee;X.getUniforms().setValue(O,"morphTargetBaseInfluence",ne),X.getUniforms().setValue(O,"morphTargetInfluences",q)}X.getUniforms().setValue(O,"morphTargetsTexture",Q.texture,z),X.getUniforms().setValue(O,"morphTargetsTextureSize",Q.size)}return{update:H}}function Wf(O,B,z,k){let G=new WeakMap;function H(X){let q=k.render.frame,Y=X.geometry,Z=B.get(X,Y);if(G.get(Z)!==q)B.update(Z),G.set(Z,q);if(X.isInstancedMesh){if(X.hasEventListener("dispose",V)===!1)X.addEventListener("dispose",V);if(G.get(X)!==q){if(z.update(X.instanceMatrix,O.ARRAY_BUFFER),X.instanceColor!==null)z.update(X.instanceColor,O.ARRAY_BUFFER);G.set(X,q)}}if(X.isSkinnedMesh){let Q=X.skeleton;if(G.get(Q)!==q)Q.update(),G.set(Q,q)}return Z}function W(){G=new WeakMap}function V(X){let q=X.target;if(q.removeEventListener("dispose",V),z.remove(q.instanceMatrix),q.instanceColor!==null)z.remove(q.instanceColor)}return{update:H,dispose:W}}var Xf={[ha]:"LINEAR_TONE_MAPPING",[ua]:"REINHARD_TONE_MAPPING",[da]:"CINEON_TONE_MAPPING",[v]:"ACES_FILMIC_TONE_MAPPING",[pa]:"AGX_TONE_MAPPING",[ma]:"NEUTRAL_TONE_MAPPING",[fa]:"CUSTOM_TONE_MAPPING"};function qf(O,B,z,k,G){let H=new $t(B,z,{type:O,depthBuffer:k,stencilBuffer:G}),W=new $t(B,z,{type:sn,depthBuffer:!1,stencilBuffer:!1}),V=new r;V.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),V.setAttribute("uv",new kt([0,2,0,0,2,0],2));let X=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new c(V,X),Y=new pi(-1,1,1,-1,0,1),Z=null,Q=null,ee=!1,ne,se=null,K=[],J=!1;this.setSize=function(ce,oe){H.setSize(ce,oe),W.setSize(ce,oe);for(let le=0;le<K.length;le++){let pe=K[le];if(pe.setSize)pe.setSize(ce,oe)}},this.setEffects=function(ce){K=ce,J=K.length>0&&K[0].isRenderPass===!0;let{width:oe,height:le}=H;for(let pe=0;pe<K.length;pe++){let he=K[pe];if(he.setSize)he.setSize(oe,le)}},this.begin=function(ce,oe){if(ee)return!1;if(ce.toneMapping===bn&&K.length===0)return!1;if(se=oe,oe!==null){let{width:le,height:pe}=oe;if(H.width!==le||H.height!==pe)this.setSize(le,pe)}if(J===!1)ce.setRenderTarget(H);return ne=ce.toneMapping,ce.toneMapping=bn,!0},this.hasRenderPass=function(){return J},this.end=function(ce,oe){ce.toneMapping=ne,ee=!0;let le=H,pe=W;for(let he=0;he<K.length;he++){let ge=K[he];if(ge.enabled===!1)continue;if(ge.render(ce,pe,le,oe),ge.needsSwap!==!1){let _e=le;le=pe,pe=_e}}if(Z!==ce.outputColorSpace||Q!==ce.toneMapping){if(Z=ce.outputColorSpace,Q=ce.toneMapping,X.defines={},bt.getTransfer(Z)===Ut)X.defines.SRGB_TRANSFER="";let he=Xf[Q];if(he)X.defines[he]="";X.needsUpdate=!0}X.uniforms.tDiffuse.value=le.texture,ce.setRenderTarget(se),ce.render(q,Y),se=null,ee=!1},this.isCompositing=function(){return ee},this.dispose=function(){H.dispose(),W.dispose(),V.dispose(),X.dispose()}}var qc=new Qt,Fo=new ui(1,1),Yc=new mr,Zc=new oo,Jc=new vr,Cc=[],Rc=[],Ic=new Float32Array(16),Pc=new Float32Array(9),Lc=new Float32Array(4);function Yi(O,B,z){let k=O[0];if(k<=0||k>0)return O;let G=B*z,H=Cc[G];if(H===void 0)H=new Float32Array(G),Cc[G]=H;if(B!==0){k.toArray(H,0);for(let W=1,V=0;W!==B;++W)V+=z,O[W].toArray(H,V)}return H}function Yt(O,B){if(O.length!==B.length)return!1;for(let z=0,k=O.length;z<k;z++)if(O[z]!==B[z])return!1;return!0}function Zt(O,B){for(let z=0,k=B.length;z<k;z++)O[z]=B[z]}function Cr(O,B){let z=Rc[B];if(z===void 0)z=new Int32Array(B),Rc[B]=z;for(let k=0;k!==B;++k)z[k]=O.allocateTextureUnit();return z}function Yf(O,B){let z=this.cache;if(z[0]===B)return;O.uniform1f(this.addr,B),z[0]=B}function Zf(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y)O.uniform2f(this.addr,B.x,B.y),z[0]=B.x,z[1]=B.y}else{if(Yt(z,B))return;O.uniform2fv(this.addr,B),Zt(z,B)}}function Jf(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y||z[2]!==B.z)O.uniform3f(this.addr,B.x,B.y,B.z),z[0]=B.x,z[1]=B.y,z[2]=B.z}else if(B.r!==void 0){if(z[0]!==B.r||z[1]!==B.g||z[2]!==B.b)O.uniform3f(this.addr,B.r,B.g,B.b),z[0]=B.r,z[1]=B.g,z[2]=B.b}else{if(Yt(z,B))return;O.uniform3fv(this.addr,B),Zt(z,B)}}function $f(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y||z[2]!==B.z||z[3]!==B.w)O.uniform4f(this.addr,B.x,B.y,B.z,B.w),z[0]=B.x,z[1]=B.y,z[2]=B.z,z[3]=B.w}else{if(Yt(z,B))return;O.uniform4fv(this.addr,B),Zt(z,B)}}function Kf(O,B){let z=this.cache,k=B.elements;if(k===void 0){if(Yt(z,B))return;O.uniformMatrix2fv(this.addr,!1,B),Zt(z,B)}else{if(Yt(z,k))return;Lc.set(k),O.uniformMatrix2fv(this.addr,!1,Lc),Zt(z,k)}}function Qf(O,B){let z=this.cache,k=B.elements;if(k===void 0){if(Yt(z,B))return;O.uniformMatrix3fv(this.addr,!1,B),Zt(z,B)}else{if(Yt(z,k))return;Pc.set(k),O.uniformMatrix3fv(this.addr,!1,Pc),Zt(z,k)}}function jf(O,B){let z=this.cache,k=B.elements;if(k===void 0){if(Yt(z,B))return;O.uniformMatrix4fv(this.addr,!1,B),Zt(z,B)}else{if(Yt(z,k))return;Ic.set(k),O.uniformMatrix4fv(this.addr,!1,Ic),Zt(z,k)}}function ep(O,B){let z=this.cache;if(z[0]===B)return;O.uniform1i(this.addr,B),z[0]=B}function tp(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y)O.uniform2i(this.addr,B.x,B.y),z[0]=B.x,z[1]=B.y}else{if(Yt(z,B))return;O.uniform2iv(this.addr,B),Zt(z,B)}}function np(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y||z[2]!==B.z)O.uniform3i(this.addr,B.x,B.y,B.z),z[0]=B.x,z[1]=B.y,z[2]=B.z}else{if(Yt(z,B))return;O.uniform3iv(this.addr,B),Zt(z,B)}}function ip(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y||z[2]!==B.z||z[3]!==B.w)O.uniform4i(this.addr,B.x,B.y,B.z,B.w),z[0]=B.x,z[1]=B.y,z[2]=B.z,z[3]=B.w}else{if(Yt(z,B))return;O.uniform4iv(this.addr,B),Zt(z,B)}}function sp(O,B){let z=this.cache;if(z[0]===B)return;O.uniform1ui(this.addr,B),z[0]=B}function rp(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y)O.uniform2ui(this.addr,B.x,B.y),z[0]=B.x,z[1]=B.y}else{if(Yt(z,B))return;O.uniform2uiv(this.addr,B),Zt(z,B)}}function ap(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y||z[2]!==B.z)O.uniform3ui(this.addr,B.x,B.y,B.z),z[0]=B.x,z[1]=B.y,z[2]=B.z}else{if(Yt(z,B))return;O.uniform3uiv(this.addr,B),Zt(z,B)}}function op(O,B){let z=this.cache;if(B.x!==void 0){if(z[0]!==B.x||z[1]!==B.y||z[2]!==B.z||z[3]!==B.w)O.uniform4ui(this.addr,B.x,B.y,B.z,B.w),z[0]=B.x,z[1]=B.y,z[2]=B.z,z[3]=B.w}else{if(Yt(z,B))return;O.uniform4uiv(this.addr,B),Zt(z,B)}}function lp(O,B,z){let k=this.cache,G=z.allocateTextureUnit();if(k[0]!==G)O.uniform1i(this.addr,G),k[0]=G;let H;if(this.type===O.SAMPLER_2D_SHADOW)Fo.compareFunction=z.isReversedDepthBuffer()?pr:fr,H=Fo;else H=qc;z.setTexture2D(B||H,G)}function cp(O,B,z){let k=this.cache,G=z.allocateTextureUnit();if(k[0]!==G)O.uniform1i(this.addr,G),k[0]=G;z.setTexture3D(B||Zc,G)}function hp(O,B,z){let k=this.cache,G=z.allocateTextureUnit();if(k[0]!==G)O.uniform1i(this.addr,G),k[0]=G;z.setTextureCube(B||Jc,G)}function up(O,B,z){let k=this.cache,G=z.allocateTextureUnit();if(k[0]!==G)O.uniform1i(this.addr,G),k[0]=G;z.setTexture2DArray(B||Yc,G)}function dp(O){switch(O){case 5126:return Yf;case 35664:return Zf;case 35665:return Jf;case 35666:return $f;case 35674:return Kf;case 35675:return Qf;case 35676:return jf;case 5124:case 35670:return ep;case 35667:case 35671:return tp;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return ap;case 36296:return op;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return up}}function fp(O,B){O.uniform1fv(this.addr,B)}function pp(O,B){let z=Yi(B,this.size,2);O.uniform2fv(this.addr,z)}function mp(O,B){let z=Yi(B,this.size,3);O.uniform3fv(this.addr,z)}function gp(O,B){let z=Yi(B,this.size,4);O.uniform4fv(this.addr,z)}function _p(O,B){let z=Yi(B,this.size,4);O.uniformMatrix2fv(this.addr,!1,z)}function xp(O,B){let z=Yi(B,this.size,9);O.uniformMatrix3fv(this.addr,!1,z)}function vp(O,B){let z=Yi(B,this.size,16);O.uniformMatrix4fv(this.addr,!1,z)}function yp(O,B){O.uniform1iv(this.addr,B)}function Sp(O,B){O.uniform2iv(this.addr,B)}function Mp(O,B){O.uniform3iv(this.addr,B)}function bp(O,B){O.uniform4iv(this.addr,B)}function Tp(O,B){O.uniform1uiv(this.addr,B)}function Ap(O,B){O.uniform2uiv(this.addr,B)}function Ep(O,B){O.uniform3uiv(this.addr,B)}function wp(O,B){O.uniform4uiv(this.addr,B)}function Cp(O,B,z){let k=this.cache,G=B.length,H=Cr(z,G);if(!Yt(k,H))O.uniform1iv(this.addr,H),Zt(k,H);let W;if(this.type===O.SAMPLER_2D_SHADOW)W=Fo;else W=qc;for(let V=0;V!==G;++V)z.setTexture2D(B[V]||W,H[V])}function Rp(O,B,z){let k=this.cache,G=B.length,H=Cr(z,G);if(!Yt(k,H))O.uniform1iv(this.addr,H),Zt(k,H);for(let W=0;W!==G;++W)z.setTexture3D(B[W]||Zc,H[W])}function Ip(O,B,z){let k=this.cache,G=B.length,H=Cr(z,G);if(!Yt(k,H))O.uniform1iv(this.addr,H),Zt(k,H);for(let W=0;W!==G;++W)z.setTextureCube(B[W]||Jc,H[W])}function Pp(O,B,z){let k=this.cache,G=B.length,H=Cr(z,G);if(!Yt(k,H))O.uniform1iv(this.addr,H),Zt(k,H);for(let W=0;W!==G;++W)z.setTexture2DArray(B[W]||Yc,H[W])}function Lp(O){switch(O){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return _p;case 35675:return xp;case 35676:return vp;case 5124:case 35670:return yp;case 35667:case 35671:return Sp;case 35668:case 35672:return Mp;case 35669:case 35673:return bp;case 5125:return Tp;case 36294:return Ap;case 36295:return Ep;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Pp}}class $c{constructor(O,B,z){this.id=O,this.addr=z,this.cache=[],this.type=B.type,this.setValue=dp(B.type)}}class Kc{constructor(O,B,z){this.id=O,this.addr=z,this.cache=[],this.type=B.type,this.size=B.size,this.setValue=Lp(B.type)}}class Qc{constructor(O){this.id=O,this.seq=[],this.map={}}setValue(O,B,z){let k=this.seq;for(let G=0,H=k.length;G!==H;++G){let W=k[G];W.setValue(O,B[W.id],z)}}}var Do=/(\w+)(\])?(\[|\.)?/g;function Dc(O,B){O.seq.push(B),O.map[B.id]=B}function Dp(O,B,z){let k=O.name,G=k.length;Do.lastIndex=0;while(!0){let H=Do.exec(k),W=Do.lastIndex,V=H[1],X=H[2]==="]",q=H[3];if(X)V=V|0;if(q===void 0||q==="["&&W+2===G){Dc(z,q===void 0?new $c(V,O,B):new Kc(V,O,B));break}else{let Z=z.map[V];if(Z===void 0)Z=new Qc(V),Dc(z,Z);z=Z}}}class Ms{constructor(O,B){this.seq=[],this.map={};let z=O.getProgramParameter(B,O.ACTIVE_UNIFORMS);for(let H=0;H<z;++H){let W=O.getActiveUniform(B,H),V=O.getUniformLocation(B,W.name);Dp(W,V,this)}let k=[],G=[];for(let H of this.seq)if(H.type===O.SAMPLER_2D_SHADOW||H.type===O.SAMPLER_CUBE_SHADOW||H.type===O.SAMPLER_2D_ARRAY_SHADOW)k.push(H);else G.push(H);if(k.length>0)this.seq=k.concat(G)}setValue(O,B,z,k){let G=this.map[B];if(G!==void 0)G.setValue(O,z,k)}setOptional(O,B,z){let k=B[z];if(k!==void 0)this.setValue(O,z,k)}static upload(O,B,z,k){for(let G=0,H=B.length;G!==H;++G){let W=B[G],V=z[W.id];if(V.needsUpdate!==!1)W.setValue(O,V.value,k)}}static seqWithValue(O,B){let z=[];for(let k=0,G=O.length;k!==G;++k){let H=O[k];if(H.id in B)z.push(H)}return z}}function Uc(O,B,z){let k=O.createShader(B);return O.shaderSource(k,z),O.compileShader(k),k}var Up=37297,Np=0;function Fp(O,B){let z=O.split(`
`),k=[],G=Math.max(B-6,0),H=Math.min(B+6,z.length);for(let W=G;W<H;W++){let V=W+1;k.push(`${V===B?">":" "} ${V}: ${z[W]}`)}return k.join(`
`)}var Nc=new gt;function Op(O){bt._getMatrix(Nc,bt.workingColorSpace,O);let B=`mat3( ${Nc.elements.map((z)=>z.toFixed(4))} )`;switch(bt.getTransfer(O)){case eo:return[B,"LinearTransferOETF"];case Ut:return[B,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",O),[B,"LinearTransferOETF"]}}function Fc(O,B,z){let k=O.getShaderParameter(B,O.COMPILE_STATUS),H=(O.getShaderInfoLog(B)||"").trim();if(k&&H==="")return"";let W=/ERROR: 0:(\d+)/.exec(H);if(W){let V=parseInt(W[1]);return z.toUpperCase()+`

`+H+`

`+Fp(O.getShaderSource(B),V)}else return H}function Bp(O,B){let z=Op(B);return[`vec4 ${O}( vec4 value ) {`,`	return ${z[1]}( vec4( value.rgb * ${z[0]}, value.a ) );`,"}"].join(`
`)}var zp={[ha]:"Linear",[ua]:"Reinhard",[da]:"Cineon",[v]:"ACESFilmic",[pa]:"AgX",[ma]:"Neutral",[fa]:"Custom"};function kp(O,B){let z=zp[B];if(z===void 0)return ht("WebGLProgram: Unsupported toneMapping:",B),"vec3 "+O+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+O+"( vec3 color ) { return "+z+"ToneMapping( color ); }"}var Er=new e;function Gp(){bt.getLuminanceCoefficients(Er);let O=Er.x.toFixed(4),B=Er.y.toFixed(4),z=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${O}, ${B}, ${z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Hp(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Vp(O){let B=[];for(let z in O){let k=O[z];if(k===!1)continue;B.push("#define "+z+" "+k)}return B.join(`
`)}function Wp(O,B){let z={},k=O.getProgramParameter(B,O.ACTIVE_ATTRIBUTES);for(let G=0;G<k;G++){let H=O.getActiveAttrib(B,G),W=H.name,V=1;if(H.type===O.FLOAT_MAT2)V=2;if(H.type===O.FLOAT_MAT3)V=3;if(H.type===O.FLOAT_MAT4)V=4;z[W]={type:H.type,location:O.getAttribLocation(B,W),locationSize:V}}return z}function Ss(O){return O!==""}function Oc(O,B){let z=B.numSpotLightShadows+B.numSpotLightMaps-B.numSpotLightShadowsWithMaps;return O.replace(/NUM_DIR_LIGHTS/g,B.numDirLights).replace(/NUM_SPOT_LIGHTS/g,B.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,B.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,z).replace(/NUM_RECT_AREA_LIGHTS/g,B.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,B.numPointLights).replace(/NUM_HEMI_LIGHTS/g,B.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,B.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,B.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,B.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,B.numPointLightShadows)}function Bc(O,B){return O.replace(/NUM_CLIPPING_PLANES/g,B.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,B.numClippingPlanes-B.numClipIntersection)}var Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(O){return O.replace(Xp,Yp)}var qp=new Map;function Yp(O,B){let z=_t[B];if(z===void 0){let k=qp.get(B);if(k!==void 0)z=_t[k],ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',B,k);else throw Error("Can not resolve #include <"+B+">")}return Oo(z)}var Zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(O){return O.replace(Zp,Jp)}function Jp(O,B,z,k){let G="";for(let H=parseInt(B);H<parseInt(z);H++)G+=k.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return G}function kc(O){let B=`precision ${O.precision} float;
	precision ${O.precision} int;
	precision ${O.precision} sampler2D;
	precision ${O.precision} samplerCube;
	precision ${O.precision} sampler3D;
	precision ${O.precision} sampler2DArray;
	precision ${O.precision} sampler2DShadow;
	precision ${O.precision} samplerCubeShadow;
	precision ${O.precision} sampler2DArrayShadow;
	precision ${O.precision} isampler2D;
	precision ${O.precision} isampler3D;
	precision ${O.precision} isamplerCube;
	precision ${O.precision} isampler2DArray;
	precision ${O.precision} usampler2D;
	precision ${O.precision} usampler3D;
	precision ${O.precision} usamplerCube;
	precision ${O.precision} usampler2DArray;
	`;if(O.precision==="highp")B+=`
#define HIGH_PRECISION`;else if(O.precision==="mediump")B+=`
#define MEDIUM_PRECISION`;else if(O.precision==="lowp")B+=`
#define LOW_PRECISION`;return B}var $p={[rs]:"SHADOWMAP_TYPE_PCF",[Fi]:"SHADOWMAP_TYPE_VSM"};function Kp(O){return $p[O.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qp={[zi]:"ENVMAP_TYPE_CUBE",[ri]:"ENVMAP_TYPE_CUBE",[ls]:"ENVMAP_TYPE_CUBE_UV"};function jp(O){if(O.envMap===!1)return"ENVMAP_TYPE_CUBE";return Qp[O.envMapMode]||"ENVMAP_TYPE_CUBE"}var em={[ri]:"ENVMAP_MODE_REFRACTION"};function tm(O){if(O.envMap===!1)return"ENVMAP_MODE_REFLECTION";return em[O.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nm={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[Jl]:"ENVMAP_BLENDING_MIX",[$l]:"ENVMAP_BLENDING_ADD"};function im(O){if(O.envMap===!1)return"ENVMAP_BLENDING_NONE";return nm[O.combine]||"ENVMAP_BLENDING_NONE"}function sm(O){let B=O.envMapCubeUVHeight;if(B===null)return null;let z=Math.log2(B)-2,k=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,z),112)),texelHeight:k,maxMip:z}}function rm(O,B,z,k){let G=O.getContext(),{defines:H,vertexShader:W,fragmentShader:V}=z,X=Kp(z),q=jp(z),Y=tm(z),Z=im(z),Q=sm(z),ee=Hp(z),ne=Vp(H),se=G.createProgram(),K,J,ce=z.glslVersion?"#version "+z.glslVersion+`
`:"";if(z.isRawShaderMaterial){if(K=["#define SHADER_TYPE "+z.shaderType,"#define SHADER_NAME "+z.shaderName,ne].filter(Ss).join(`
`),K.length>0)K+=`
`;if(J=["#define SHADER_TYPE "+z.shaderType,"#define SHADER_NAME "+z.shaderName,ne].filter(Ss).join(`
`),J.length>0)J+=`
`}else K=[kc(z),"#define SHADER_TYPE "+z.shaderType,"#define SHADER_NAME "+z.shaderName,ne,z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",z.batching?"#define USE_BATCHING":"",z.batchingColor?"#define USE_BATCHING_COLOR":"",z.instancing?"#define USE_INSTANCING":"",z.instancingColor?"#define USE_INSTANCING_COLOR":"",z.instancingMorph?"#define USE_INSTANCING_MORPH":"",z.useFog&&z.fog?"#define USE_FOG":"",z.useFog&&z.fogExp2?"#define FOG_EXP2":"",z.map?"#define USE_MAP":"",z.envMap?"#define USE_ENVMAP":"",z.envMap?"#define "+Y:"",z.lightMap?"#define USE_LIGHTMAP":"",z.aoMap?"#define USE_AOMAP":"",z.bumpMap?"#define USE_BUMPMAP":"",z.normalMap?"#define USE_NORMALMAP":"",z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",z.displacementMap?"#define USE_DISPLACEMENTMAP":"",z.emissiveMap?"#define USE_EMISSIVEMAP":"",z.anisotropy?"#define USE_ANISOTROPY":"",z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",z.clearcoatMap?"#define USE_CLEARCOATMAP":"",z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",z.specularMap?"#define USE_SPECULARMAP":"",z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",z.roughnessMap?"#define USE_ROUGHNESSMAP":"",z.metalnessMap?"#define USE_METALNESSMAP":"",z.alphaMap?"#define USE_ALPHAMAP":"",z.alphaHash?"#define USE_ALPHAHASH":"",z.transmission?"#define USE_TRANSMISSION":"",z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",z.thicknessMap?"#define USE_THICKNESSMAP":"",z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",z.mapUv?"#define MAP_UV "+z.mapUv:"",z.alphaMapUv?"#define ALPHAMAP_UV "+z.alphaMapUv:"",z.lightMapUv?"#define LIGHTMAP_UV "+z.lightMapUv:"",z.aoMapUv?"#define AOMAP_UV "+z.aoMapUv:"",z.emissiveMapUv?"#define EMISSIVEMAP_UV "+z.emissiveMapUv:"",z.bumpMapUv?"#define BUMPMAP_UV "+z.bumpMapUv:"",z.normalMapUv?"#define NORMALMAP_UV "+z.normalMapUv:"",z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+z.displacementMapUv:"",z.metalnessMapUv?"#define METALNESSMAP_UV "+z.metalnessMapUv:"",z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+z.roughnessMapUv:"",z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+z.anisotropyMapUv:"",z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+z.clearcoatMapUv:"",z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+z.clearcoatNormalMapUv:"",z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+z.clearcoatRoughnessMapUv:"",z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+z.iridescenceMapUv:"",z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+z.iridescenceThicknessMapUv:"",z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+z.sheenColorMapUv:"",z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+z.sheenRoughnessMapUv:"",z.specularMapUv?"#define SPECULARMAP_UV "+z.specularMapUv:"",z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+z.specularColorMapUv:"",z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+z.specularIntensityMapUv:"",z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+z.transmissionMapUv:"",z.thicknessMapUv?"#define THICKNESSMAP_UV "+z.thicknessMapUv:"",z.vertexTangents&&z.flatShading===!1?"#define USE_TANGENT":"",z.vertexColors?"#define USE_COLOR":"",z.vertexAlphas?"#define USE_COLOR_ALPHA":"",z.vertexUv1s?"#define USE_UV1":"",z.vertexUv2s?"#define USE_UV2":"",z.vertexUv3s?"#define USE_UV3":"",z.pointsUvs?"#define USE_POINTS_UV":"",z.flatShading?"#define FLAT_SHADED":"",z.skinning?"#define USE_SKINNING":"",z.morphTargets?"#define USE_MORPHTARGETS":"",z.morphNormals&&z.flatShading===!1?"#define USE_MORPHNORMALS":"",z.morphColors?"#define USE_MORPHCOLORS":"",z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+z.morphTextureStride:"",z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+z.morphTargetsCount:"",z.doubleSided?"#define DOUBLE_SIDED":"",z.flipSided?"#define FLIP_SIDED":"",z.shadowMapEnabled?"#define USE_SHADOWMAP":"",z.shadowMapEnabled?"#define "+X:"",z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),J=[kc(z),"#define SHADER_TYPE "+z.shaderType,"#define SHADER_NAME "+z.shaderName,ne,z.useFog&&z.fog?"#define USE_FOG":"",z.useFog&&z.fogExp2?"#define FOG_EXP2":"",z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",z.map?"#define USE_MAP":"",z.matcap?"#define USE_MATCAP":"",z.envMap?"#define USE_ENVMAP":"",z.envMap?"#define "+q:"",z.envMap?"#define "+Y:"",z.envMap?"#define "+Z:"",Q?"#define CUBEUV_TEXEL_WIDTH "+Q.texelWidth:"",Q?"#define CUBEUV_TEXEL_HEIGHT "+Q.texelHeight:"",Q?"#define CUBEUV_MAX_MIP "+Q.maxMip+".0":"",z.lightMap?"#define USE_LIGHTMAP":"",z.aoMap?"#define USE_AOMAP":"",z.bumpMap?"#define USE_BUMPMAP":"",z.normalMap?"#define USE_NORMALMAP":"",z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",z.emissiveMap?"#define USE_EMISSIVEMAP":"",z.anisotropy?"#define USE_ANISOTROPY":"",z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",z.clearcoat?"#define USE_CLEARCOAT":"",z.clearcoatMap?"#define USE_CLEARCOATMAP":"",z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",z.dispersion?"#define USE_DISPERSION":"",z.iridescence?"#define USE_IRIDESCENCE":"",z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",z.specularMap?"#define USE_SPECULARMAP":"",z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",z.roughnessMap?"#define USE_ROUGHNESSMAP":"",z.metalnessMap?"#define USE_METALNESSMAP":"",z.alphaMap?"#define USE_ALPHAMAP":"",z.alphaTest?"#define USE_ALPHATEST":"",z.alphaHash?"#define USE_ALPHAHASH":"",z.sheen?"#define USE_SHEEN":"",z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",z.transmission?"#define USE_TRANSMISSION":"",z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",z.thicknessMap?"#define USE_THICKNESSMAP":"",z.vertexTangents&&z.flatShading===!1?"#define USE_TANGENT":"",z.vertexColors||z.instancingColor||z.batchingColor?"#define USE_COLOR":"",z.vertexAlphas?"#define USE_COLOR_ALPHA":"",z.vertexUv1s?"#define USE_UV1":"",z.vertexUv2s?"#define USE_UV2":"",z.vertexUv3s?"#define USE_UV3":"",z.pointsUvs?"#define USE_POINTS_UV":"",z.gradientMap?"#define USE_GRADIENTMAP":"",z.flatShading?"#define FLAT_SHADED":"",z.doubleSided?"#define DOUBLE_SIDED":"",z.flipSided?"#define FLIP_SIDED":"",z.shadowMapEnabled?"#define USE_SHADOWMAP":"",z.shadowMapEnabled?"#define "+X:"",z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",z.toneMapping!==bn?"#define TONE_MAPPING":"",z.toneMapping!==bn?_t.tonemapping_pars_fragment:"",z.toneMapping!==bn?kp("toneMapping",z.toneMapping):"",z.dithering?"#define DITHERING":"",z.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Bp("linearToOutputTexel",z.outputColorSpace),Gp(),z.useDepthPacking?"#define DEPTH_PACKING "+z.depthPacking:"",`
`].filter(Ss).join(`
`);if(W=Oo(W),W=Oc(W,z),W=Bc(W,z),V=Oo(V),V=Oc(V,z),V=Bc(V,z),W=zc(W),V=zc(V),z.isRawShaderMaterial!==!0)ce=`#version 300 es
`,K=[ee,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+K,J=["#define varying in",z.glslVersion===to?"":"layout(location = 0) out highp vec4 pc_fragColor;",z.glslVersion===to?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+J;let oe=ce+K+W,le=ce+J+V,pe=Uc(G,G.VERTEX_SHADER,oe),he=Uc(G,G.FRAGMENT_SHADER,le);if(G.attachShader(se,pe),G.attachShader(se,he),z.index0AttributeName!==void 0)G.bindAttribLocation(se,0,z.index0AttributeName);else if(z.morphTargets===!0)G.bindAttribLocation(se,0,"position");G.linkProgram(se);function ge(de){if(O.debug.checkShaderErrors){let Me=G.getProgramInfoLog(se)||"",Re=G.getShaderInfoLog(pe)||"",be=G.getShaderInfoLog(he)||"",De=Me.trim(),Ee=Re.trim(),Te=be.trim(),Pe=!0,qe=!0;if(G.getProgramParameter(se,G.LINK_STATUS)===!1)if(Pe=!1,typeof O.debug.onShaderError==="function")O.debug.onShaderError(G,se,pe,he);else{let Ge=Fc(G,pe,"vertex"),Ke=Fc(G,he,"fragment");ct("THREE.WebGLProgram: Shader Error "+G.getError()+" - VALIDATE_STATUS "+G.getProgramParameter(se,G.VALIDATE_STATUS)+`

Material Name: `+de.name+`
Material Type: `+de.type+`

Program Info Log: `+De+`
`+Ge+`
`+Ke)}else if(De!=="")ht("WebGLProgram: Program Info Log:",De);else if(Ee===""||Te==="")qe=!1;if(qe)de.diagnostics={runnable:Pe,programLog:De,vertexShader:{log:Ee,prefix:K},fragmentShader:{log:Te,prefix:J}}}G.deleteShader(pe),G.deleteShader(he),_e=new Ms(G,se),ae=Wp(G,se)}let _e;this.getUniforms=function(){if(_e===void 0)ge(this);return _e};let ae;this.getAttributes=function(){if(ae===void 0)ge(this);return ae};let re=z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(re===!1)re=G.getProgramParameter(se,Up);return re},this.destroy=function(){k.releaseStatesOfProgram(this),G.deleteProgram(se),this.program=void 0},this.type=z.shaderType,this.name=z.shaderName,this.id=Np++,this.cacheKey=B,this.usedTimes=1,this.program=se,this.vertexShader=pe,this.fragmentShader=he,this}var am=0;class jc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(O){let{vertexShader:B,fragmentShader:z}=O,k=this._getShaderStage(B),G=this._getShaderStage(z),H=this._getShaderCacheForMaterial(O);if(H.has(k)===!1)H.add(k),k.usedTimes++;if(H.has(G)===!1)H.add(G),G.usedTimes++;return this}remove(O){let B=this.materialCache.get(O);for(let z of B)if(z.usedTimes--,z.usedTimes===0)this.shaderCache.delete(z.code);return this.materialCache.delete(O),this}getVertexShaderID(O){return this._getShaderStage(O.vertexShader).id}getFragmentShaderID(O){return this._getShaderStage(O.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(O){let B=this.materialCache,z=B.get(O);if(z===void 0)z=new Set,B.set(O,z);return z}_getShaderStage(O){let B=this.shaderCache,z=B.get(O);if(z===void 0)z=new eh(O),B.set(O,z);return z}}class eh{constructor(O){this.id=am++,this.code=O,this.usedTimes=0}}function om(O,B,z,k,G,H,W){let V=new ps,X=new jc,q=new Set,Y=[],Z=new Map,{logarithmicDepthBuffer:Q,precision:ee}=G,ne={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function se(ae){if(q.add(ae),ae===0)return"uv";return`uv${ae}`}function K(ae,re,de,Me,Re){let be=Me.fog,De=Re.geometry,Ee=ae.isMeshStandardMaterial?Me.environment:null,Te=(ae.isMeshStandardMaterial?z:B).get(ae.envMap||Ee),Pe=!!Te&&Te.mapping===ls?Te.image.height:null,qe=ne[ae.type];if(ae.precision!==null){if(ee=G.getMaxPrecision(ae.precision),ee!==ae.precision)ht("WebGLProgram.getParameters:",ae.precision,"not supported, using",ee,"instead.")}let Ge=De.morphAttributes.position||De.morphAttributes.normal||De.morphAttributes.color,Ke=Ge!==void 0?Ge.length:0,mt=0;if(De.morphAttributes.position!==void 0)mt=1;if(De.morphAttributes.normal!==void 0)mt=2;if(De.morphAttributes.color!==void 0)mt=3;let zt,Pt,Ie,Ve;if(qe){let wt=wn[qe];zt=wt.vertexShader,Pt=wt.fragmentShader}else zt=ae.vertexShader,Pt=ae.fragmentShader,X.update(ae),Ie=X.getVertexShaderID(ae),Ve=X.getFragmentShaderID(ae);let ze=O.getRenderTarget(),ot=O.state.buffers.depth.getReversed(),lt=Re.isInstancedMesh===!0,ft=Re.isBatchedMesh===!0,Wt=!!ae.map,Tt=!!ae.matcap,Et=!!Te,Lt=!!ae.aoMap,yt=!!ae.lightMap,Xt=!!ae.bumpMap,ue=!!ae.normalMap,Kt=!!ae.displacementMap,xt=!!ae.emissiveMap,Bt=!!ae.metalnessMap,it=!!ae.roughnessMap,Nt=ae.anisotropy>0,ie=ae.clearcoat>0,j=ae.dispersion>0,ve=ae.iridescence>0,Ce=ae.sheen>0,Le=ae.transmission>0,we=Nt&&!!ae.anisotropyMap,Qe=ie&&!!ae.clearcoatMap,Be=ie&&!!ae.clearcoatNormalMap,st=ie&&!!ae.clearcoatRoughnessMap,ut=ve&&!!ae.iridescenceMap,Ue=ve&&!!ae.iridescenceThicknessMap,Fe=Ce&&!!ae.sheenColorMap,je=Ce&&!!ae.sheenRoughnessMap,tt=!!ae.specularMap,Ye=!!ae.specularColorMap,vt=!!ae.specularIntensityMap,fe=Le&&!!ae.transmissionMap,ke=Le&&!!ae.thicknessMap,Oe=!!ae.gradientMap,Je=!!ae.alphaMap,Ne=ae.alphaTest>0,Ae=!!ae.alphaHash,et=!!ae.extensions,pt=bn;if(ae.toneMapped){if(ze===null||ze.isXRRenderTarget===!0)pt=O.toneMapping}let Ft={shaderID:qe,shaderType:ae.type,shaderName:ae.name,vertexShader:zt,fragmentShader:Pt,defines:ae.defines,customVertexShaderID:Ie,customFragmentShaderID:Ve,isRawShaderMaterial:ae.isRawShaderMaterial===!0,glslVersion:ae.glslVersion,precision:ee,batching:ft,batchingColor:ft&&Re._colorsTexture!==null,instancing:lt,instancingColor:lt&&Re.instanceColor!==null,instancingMorph:lt&&Re.morphTexture!==null,outputColorSpace:ze===null?O.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:us,alphaToCoverage:!!ae.alphaToCoverage,map:Wt,matcap:Tt,envMap:Et,envMapMode:Et&&Te.mapping,envMapCubeUVHeight:Pe,aoMap:Lt,lightMap:yt,bumpMap:Xt,normalMap:ue,displacementMap:Kt,emissiveMap:xt,normalMapObjectSpace:ue&&ae.normalMapType===lc,normalMapTangentSpace:ue&&ae.normalMapType===oc,metalnessMap:Bt,roughnessMap:it,anisotropy:Nt,anisotropyMap:we,clearcoat:ie,clearcoatMap:Qe,clearcoatNormalMap:Be,clearcoatRoughnessMap:st,dispersion:j,iridescence:ve,iridescenceMap:ut,iridescenceThicknessMap:Ue,sheen:Ce,sheenColorMap:Fe,sheenRoughnessMap:je,specularMap:tt,specularColorMap:Ye,specularIntensityMap:vt,transmission:Le,transmissionMap:fe,thicknessMap:ke,gradientMap:Oe,opaque:ae.transparent===!1&&ae.blending===as&&ae.alphaToCoverage===!1,alphaMap:Je,alphaTest:Ne,alphaHash:Ae,combine:ae.combine,mapUv:Wt&&se(ae.map.channel),aoMapUv:Lt&&se(ae.aoMap.channel),lightMapUv:yt&&se(ae.lightMap.channel),bumpMapUv:Xt&&se(ae.bumpMap.channel),normalMapUv:ue&&se(ae.normalMap.channel),displacementMapUv:Kt&&se(ae.displacementMap.channel),emissiveMapUv:xt&&se(ae.emissiveMap.channel),metalnessMapUv:Bt&&se(ae.metalnessMap.channel),roughnessMapUv:it&&se(ae.roughnessMap.channel),anisotropyMapUv:we&&se(ae.anisotropyMap.channel),clearcoatMapUv:Qe&&se(ae.clearcoatMap.channel),clearcoatNormalMapUv:Be&&se(ae.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&se(ae.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&se(ae.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&se(ae.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&se(ae.sheenColorMap.channel),sheenRoughnessMapUv:je&&se(ae.sheenRoughnessMap.channel),specularMapUv:tt&&se(ae.specularMap.channel),specularColorMapUv:Ye&&se(ae.specularColorMap.channel),specularIntensityMapUv:vt&&se(ae.specularIntensityMap.channel),transmissionMapUv:fe&&se(ae.transmissionMap.channel),thicknessMapUv:ke&&se(ae.thicknessMap.channel),alphaMapUv:Je&&se(ae.alphaMap.channel),vertexTangents:!!De.attributes.tangent&&(ue||Nt),vertexColors:ae.vertexColors,vertexAlphas:ae.vertexColors===!0&&!!De.attributes.color&&De.attributes.color.itemSize===4,pointsUvs:Re.isPoints===!0&&!!De.attributes.uv&&(Wt||Je),fog:!!be,useFog:ae.fog===!0,fogExp2:!!be&&be.isFogExp2,flatShading:ae.flatShading===!0&&ae.wireframe===!1,sizeAttenuation:ae.sizeAttenuation===!0,logarithmicDepthBuffer:Q,reversedDepthBuffer:ot,skinning:Re.isSkinnedMesh===!0,morphTargets:De.morphAttributes.position!==void 0,morphNormals:De.morphAttributes.normal!==void 0,morphColors:De.morphAttributes.color!==void 0,morphTargetsCount:Ke,morphTextureStride:mt,numDirLights:re.directional.length,numPointLights:re.point.length,numSpotLights:re.spot.length,numSpotLightMaps:re.spotLightMap.length,numRectAreaLights:re.rectArea.length,numHemiLights:re.hemi.length,numDirLightShadows:re.directionalShadowMap.length,numPointLightShadows:re.pointShadowMap.length,numSpotLightShadows:re.spotShadowMap.length,numSpotLightShadowsWithMaps:re.numSpotLightShadowsWithMaps,numLightProbes:re.numLightProbes,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:ae.dithering,shadowMapEnabled:O.shadowMap.enabled&&de.length>0,shadowMapType:O.shadowMap.type,toneMapping:pt,decodeVideoTexture:Wt&&ae.map.isVideoTexture===!0&&bt.getTransfer(ae.map.colorSpace)===Ut,decodeVideoTextureEmissive:xt&&ae.emissiveMap.isVideoTexture===!0&&bt.getTransfer(ae.emissiveMap.colorSpace)===Ut,premultipliedAlpha:ae.premultipliedAlpha,doubleSided:ae.side===h,flipSided:ae.side===dn,useDepthPacking:ae.depthPacking>=0,depthPacking:ae.depthPacking||0,index0AttributeName:ae.index0AttributeName,extensionClipCullDistance:et&&ae.extensions.clipCullDistance===!0&&k.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&ae.extensions.multiDraw===!0||ft)&&k.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:k.has("KHR_parallel_shader_compile"),customProgramCacheKey:ae.customProgramCacheKey()};return Ft.vertexUv1s=q.has(1),Ft.vertexUv2s=q.has(2),Ft.vertexUv3s=q.has(3),q.clear(),Ft}function J(ae){let re=[];if(ae.shaderID)re.push(ae.shaderID);else re.push(ae.customVertexShaderID),re.push(ae.customFragmentShaderID);if(ae.defines!==void 0)for(let de in ae.defines)re.push(de),re.push(ae.defines[de]);if(ae.isRawShaderMaterial===!1)ce(re,ae),oe(re,ae),re.push(O.outputColorSpace);return re.push(ae.customProgramCacheKey),re.join()}function ce(ae,re){ae.push(re.precision),ae.push(re.outputColorSpace),ae.push(re.envMapMode),ae.push(re.envMapCubeUVHeight),ae.push(re.mapUv),ae.push(re.alphaMapUv),ae.push(re.lightMapUv),ae.push(re.aoMapUv),ae.push(re.bumpMapUv),ae.push(re.normalMapUv),ae.push(re.displacementMapUv),ae.push(re.emissiveMapUv),ae.push(re.metalnessMapUv),ae.push(re.roughnessMapUv),ae.push(re.anisotropyMapUv),ae.push(re.clearcoatMapUv),ae.push(re.clearcoatNormalMapUv),ae.push(re.clearcoatRoughnessMapUv),ae.push(re.iridescenceMapUv),ae.push(re.iridescenceThicknessMapUv),ae.push(re.sheenColorMapUv),ae.push(re.sheenRoughnessMapUv),ae.push(re.specularMapUv),ae.push(re.specularColorMapUv),ae.push(re.specularIntensityMapUv),ae.push(re.transmissionMapUv),ae.push(re.thicknessMapUv),ae.push(re.combine),ae.push(re.fogExp2),ae.push(re.sizeAttenuation),ae.push(re.morphTargetsCount),ae.push(re.morphAttributeCount),ae.push(re.numDirLights),ae.push(re.numPointLights),ae.push(re.numSpotLights),ae.push(re.numSpotLightMaps),ae.push(re.numHemiLights),ae.push(re.numRectAreaLights),ae.push(re.numDirLightShadows),ae.push(re.numPointLightShadows),ae.push(re.numSpotLightShadows),ae.push(re.numSpotLightShadowsWithMaps),ae.push(re.numLightProbes),ae.push(re.shadowMapType),ae.push(re.toneMapping),ae.push(re.numClippingPlanes),ae.push(re.numClipIntersection),ae.push(re.depthPacking)}function oe(ae,re){if(V.disableAll(),re.instancing)V.enable(0);if(re.instancingColor)V.enable(1);if(re.instancingMorph)V.enable(2);if(re.matcap)V.enable(3);if(re.envMap)V.enable(4);if(re.normalMapObjectSpace)V.enable(5);if(re.normalMapTangentSpace)V.enable(6);if(re.clearcoat)V.enable(7);if(re.iridescence)V.enable(8);if(re.alphaTest)V.enable(9);if(re.vertexColors)V.enable(10);if(re.vertexAlphas)V.enable(11);if(re.vertexUv1s)V.enable(12);if(re.vertexUv2s)V.enable(13);if(re.vertexUv3s)V.enable(14);if(re.vertexTangents)V.enable(15);if(re.anisotropy)V.enable(16);if(re.alphaHash)V.enable(17);if(re.batching)V.enable(18);if(re.dispersion)V.enable(19);if(re.batchingColor)V.enable(20);if(re.gradientMap)V.enable(21);if(ae.push(V.mask),V.disableAll(),re.fog)V.enable(0);if(re.useFog)V.enable(1);if(re.flatShading)V.enable(2);if(re.logarithmicDepthBuffer)V.enable(3);if(re.reversedDepthBuffer)V.enable(4);if(re.skinning)V.enable(5);if(re.morphTargets)V.enable(6);if(re.morphNormals)V.enable(7);if(re.morphColors)V.enable(8);if(re.premultipliedAlpha)V.enable(9);if(re.shadowMapEnabled)V.enable(10);if(re.doubleSided)V.enable(11);if(re.flipSided)V.enable(12);if(re.useDepthPacking)V.enable(13);if(re.dithering)V.enable(14);if(re.transmission)V.enable(15);if(re.sheen)V.enable(16);if(re.opaque)V.enable(17);if(re.pointsUvs)V.enable(18);if(re.decodeVideoTexture)V.enable(19);if(re.decodeVideoTextureEmissive)V.enable(20);if(re.alphaToCoverage)V.enable(21);ae.push(V.mask)}function le(ae){let re=ne[ae.type],de;if(re){let Me=wn[re];de=hi.clone(Me.uniforms)}else de=ae.uniforms;return de}function pe(ae,re){let de=Z.get(re);if(de!==void 0)++de.usedTimes;else de=new rm(O,re,ae,H),Y.push(de),Z.set(re,de);return de}function he(ae){if(--ae.usedTimes===0){let re=Y.indexOf(ae);Y[re]=Y[Y.length-1],Y.pop(),Z.delete(ae.cacheKey),ae.destroy()}}function ge(ae){X.remove(ae)}function _e(){X.dispose()}return{getParameters:K,getProgramCacheKey:J,getUniforms:le,acquireProgram:pe,releaseProgram:he,releaseShaderCache:ge,programs:Y,dispose:_e}}function lm(){let O=new WeakMap;function B(W){return O.has(W)}function z(W){let V=O.get(W);if(V===void 0)V={},O.set(W,V);return V}function k(W){O.delete(W)}function G(W,V,X){O.get(W)[V]=X}function H(){O=new WeakMap}return{has:B,get:z,remove:k,update:G,dispose:H}}function cm(O,B){if(O.groupOrder!==B.groupOrder)return O.groupOrder-B.groupOrder;else if(O.renderOrder!==B.renderOrder)return O.renderOrder-B.renderOrder;else if(O.material.id!==B.material.id)return O.material.id-B.material.id;else if(O.z!==B.z)return O.z-B.z;else return O.id-B.id}function Gc(O,B){if(O.groupOrder!==B.groupOrder)return O.groupOrder-B.groupOrder;else if(O.renderOrder!==B.renderOrder)return O.renderOrder-B.renderOrder;else if(O.z!==B.z)return B.z-O.z;else return O.id-B.id}function Hc(){let O=[],B=0,z=[],k=[],G=[];function H(){B=0,z.length=0,k.length=0,G.length=0}function W(Z,Q,ee,ne,se,K){let J=O[B];if(J===void 0)J={id:Z.id,object:Z,geometry:Q,material:ee,groupOrder:ne,renderOrder:Z.renderOrder,z:se,group:K},O[B]=J;else J.id=Z.id,J.object=Z,J.geometry=Q,J.material=ee,J.groupOrder=ne,J.renderOrder=Z.renderOrder,J.z=se,J.group=K;return B++,J}function V(Z,Q,ee,ne,se,K){let J=W(Z,Q,ee,ne,se,K);if(ee.transmission>0)k.push(J);else if(ee.transparent===!0)G.push(J);else z.push(J)}function X(Z,Q,ee,ne,se,K){let J=W(Z,Q,ee,ne,se,K);if(ee.transmission>0)k.unshift(J);else if(ee.transparent===!0)G.unshift(J);else z.unshift(J)}function q(Z,Q){if(z.length>1)z.sort(Z||cm);if(k.length>1)k.sort(Q||Gc);if(G.length>1)G.sort(Q||Gc)}function Y(){for(let Z=B,Q=O.length;Z<Q;Z++){let ee=O[Z];if(ee.id===null)break;ee.id=null,ee.object=null,ee.geometry=null,ee.material=null,ee.group=null}}return{opaque:z,transmissive:k,transparent:G,init:H,push:V,unshift:X,finish:Y,sort:q}}function hm(){let O=new WeakMap;function B(k,G){let H=O.get(k),W;if(H===void 0)W=new Hc,O.set(k,[W]);else if(G>=H.length)W=new Hc,H.push(W);else W=H[G];return W}function z(){O=new WeakMap}return{get:B,dispose:z}}function um(){let O={};return{get:function(B){if(O[B.id]!==void 0)return O[B.id];let z;switch(B.type){case"DirectionalLight":z={direction:new e,color:new t};break;case"SpotLight":z={position:new e,direction:new e,color:new t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":z={position:new e,color:new t,distance:0,decay:0};break;case"HemisphereLight":z={direction:new e,skyColor:new t,groundColor:new t};break;case"RectAreaLight":z={color:new t,position:new e,halfWidth:new e,halfHeight:new e};break}return O[B.id]=z,z}}}function dm(){let O={};return{get:function(B){if(O[B.id]!==void 0)return O[B.id];let z;switch(B.type){case"DirectionalLight":z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return O[B.id]=z,z}}}var fm=0;function pm(O,B){return(B.castShadow?2:0)-(O.castShadow?2:0)+(B.map?1:0)-(O.map?1:0)}function mm(O){let B=new um,z=dm(),k={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)k.probe.push(new e);let G=new e,H=new i,W=new i;function V(q){let Y=0,Z=0,Q=0;for(let ae=0;ae<9;ae++)k.probe[ae].set(0,0,0);let ee=0,ne=0,se=0,K=0,J=0,ce=0,oe=0,le=0,pe=0,he=0,ge=0;q.sort(pm);for(let ae=0,re=q.length;ae<re;ae++){let de=q[ae],{color:Me,intensity:Re,distance:be}=de,De=null;if(de.shadow&&de.shadow.map)if(de.shadow.map.texture.format===Hi)De=de.shadow.map.texture;else De=de.shadow.map.depthTexture||de.shadow.map.texture;if(de.isAmbientLight)Y+=Me.r*Re,Z+=Me.g*Re,Q+=Me.b*Re;else if(de.isLightProbe){for(let Ee=0;Ee<9;Ee++)k.probe[Ee].addScaledVector(de.sh.coefficients[Ee],Re);ge++}else if(de.isDirectionalLight){let Ee=B.get(de);if(Ee.color.copy(de.color).multiplyScalar(de.intensity),de.castShadow){let Te=de.shadow,Pe=z.get(de);Pe.shadowIntensity=Te.intensity,Pe.shadowBias=Te.bias,Pe.shadowNormalBias=Te.normalBias,Pe.shadowRadius=Te.radius,Pe.shadowMapSize=Te.mapSize,k.directionalShadow[ee]=Pe,k.directionalShadowMap[ee]=De,k.directionalShadowMatrix[ee]=de.shadow.matrix,ce++}k.directional[ee]=Ee,ee++}else if(de.isSpotLight){let Ee=B.get(de);Ee.position.setFromMatrixPosition(de.matrixWorld),Ee.color.copy(Me).multiplyScalar(Re),Ee.distance=be,Ee.coneCos=Math.cos(de.angle),Ee.penumbraCos=Math.cos(de.angle*(1-de.penumbra)),Ee.decay=de.decay,k.spot[se]=Ee;let Te=de.shadow;if(de.map){if(k.spotLightMap[pe]=de.map,pe++,Te.updateMatrices(de),de.castShadow)he++}if(k.spotLightMatrix[se]=Te.matrix,de.castShadow){let Pe=z.get(de);Pe.shadowIntensity=Te.intensity,Pe.shadowBias=Te.bias,Pe.shadowNormalBias=Te.normalBias,Pe.shadowRadius=Te.radius,Pe.shadowMapSize=Te.mapSize,k.spotShadow[se]=Pe,k.spotShadowMap[se]=De,le++}se++}else if(de.isRectAreaLight){let Ee=B.get(de);Ee.color.copy(Me).multiplyScalar(Re),Ee.halfWidth.set(de.width*0.5,0,0),Ee.halfHeight.set(0,de.height*0.5,0),k.rectArea[K]=Ee,K++}else if(de.isPointLight){let Ee=B.get(de);if(Ee.color.copy(de.color).multiplyScalar(de.intensity),Ee.distance=de.distance,Ee.decay=de.decay,de.castShadow){let Te=de.shadow,Pe=z.get(de);Pe.shadowIntensity=Te.intensity,Pe.shadowBias=Te.bias,Pe.shadowNormalBias=Te.normalBias,Pe.shadowRadius=Te.radius,Pe.shadowMapSize=Te.mapSize,Pe.shadowCameraNear=Te.camera.near,Pe.shadowCameraFar=Te.camera.far,k.pointShadow[ne]=Pe,k.pointShadowMap[ne]=De,k.pointShadowMatrix[ne]=de.shadow.matrix,oe++}k.point[ne]=Ee,ne++}else if(de.isHemisphereLight){let Ee=B.get(de);Ee.skyColor.copy(de.color).multiplyScalar(Re),Ee.groundColor.copy(de.groundColor).multiplyScalar(Re),k.hemi[J]=Ee,J++}}if(K>0)if(O.has("OES_texture_float_linear")===!0)k.rectAreaLTC1=We.LTC_FLOAT_1,k.rectAreaLTC2=We.LTC_FLOAT_2;else k.rectAreaLTC1=We.LTC_HALF_1,k.rectAreaLTC2=We.LTC_HALF_2;k.ambient[0]=Y,k.ambient[1]=Z,k.ambient[2]=Q;let _e=k.hash;if(_e.directionalLength!==ee||_e.pointLength!==ne||_e.spotLength!==se||_e.rectAreaLength!==K||_e.hemiLength!==J||_e.numDirectionalShadows!==ce||_e.numPointShadows!==oe||_e.numSpotShadows!==le||_e.numSpotMaps!==pe||_e.numLightProbes!==ge)k.directional.length=ee,k.spot.length=se,k.rectArea.length=K,k.point.length=ne,k.hemi.length=J,k.directionalShadow.length=ce,k.directionalShadowMap.length=ce,k.pointShadow.length=oe,k.pointShadowMap.length=oe,k.spotShadow.length=le,k.spotShadowMap.length=le,k.directionalShadowMatrix.length=ce,k.pointShadowMatrix.length=oe,k.spotLightMatrix.length=le+pe-he,k.spotLightMap.length=pe,k.numSpotLightShadowsWithMaps=he,k.numLightProbes=ge,_e.directionalLength=ee,_e.pointLength=ne,_e.spotLength=se,_e.rectAreaLength=K,_e.hemiLength=J,_e.numDirectionalShadows=ce,_e.numPointShadows=oe,_e.numSpotShadows=le,_e.numSpotMaps=pe,_e.numLightProbes=ge,k.version=fm++}function X(q,Y){let Z=0,Q=0,ee=0,ne=0,se=0,K=Y.matrixWorldInverse;for(let J=0,ce=q.length;J<ce;J++){let oe=q[J];if(oe.isDirectionalLight){let le=k.directional[Z];le.direction.setFromMatrixPosition(oe.matrixWorld),G.setFromMatrixPosition(oe.target.matrixWorld),le.direction.sub(G),le.direction.transformDirection(K),Z++}else if(oe.isSpotLight){let le=k.spot[ee];le.position.setFromMatrixPosition(oe.matrixWorld),le.position.applyMatrix4(K),le.direction.setFromMatrixPosition(oe.matrixWorld),G.setFromMatrixPosition(oe.target.matrixWorld),le.direction.sub(G),le.direction.transformDirection(K),ee++}else if(oe.isRectAreaLight){let le=k.rectArea[ne];le.position.setFromMatrixPosition(oe.matrixWorld),le.position.applyMatrix4(K),W.identity(),H.copy(oe.matrixWorld),H.premultiply(K),W.extractRotation(H),le.halfWidth.set(oe.width*0.5,0,0),le.halfHeight.set(0,oe.height*0.5,0),le.halfWidth.applyMatrix4(W),le.halfHeight.applyMatrix4(W),ne++}else if(oe.isPointLight){let le=k.point[Q];le.position.setFromMatrixPosition(oe.matrixWorld),le.position.applyMatrix4(K),Q++}else if(oe.isHemisphereLight){let le=k.hemi[se];le.direction.setFromMatrixPosition(oe.matrixWorld),le.direction.transformDirection(K),se++}}}return{setup:V,setupView:X,state:k}}function Vc(O){let B=new mm(O),z=[],k=[];function G(Y){q.camera=Y,z.length=0,k.length=0}function H(Y){z.push(Y)}function W(Y){k.push(Y)}function V(){B.setup(z)}function X(Y){B.setupView(z,Y)}let q={lightsArray:z,shadowsArray:k,camera:null,lights:B,transmissionRenderTarget:{}};return{init:G,state:q,setupLights:V,setupLightsView:X,pushLight:H,pushShadow:W}}function gm(O){let B=new WeakMap;function z(G,H=0){let W=B.get(G),V;if(W===void 0)V=new Vc(O),B.set(G,[V]);else if(H>=W.length)V=new Vc(O),W.push(V);else V=W[H];return V}function k(){B=new WeakMap}return{get:z,dispose:k}}var _m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vm=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],ym=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],Wc=new i,ys=new e,Uo=new e;function Sm(O,B,z){let k=new gs,G=new n,H=new n,W=new Gt,V=new fo,X=new po,q={},Y=z.maxTextureSize,Z={[Oi]:dn,[dn]:Oi,[h]:h},Q=new o({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:_m,fragmentShader:xm}),ee=Q.clone();ee.defines.HORIZONTAL_PASS=1;let ne=new r;ne.setAttribute("position",new s(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let se=new c(ne,Q),K=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let J=this.type;this.render=function(he,ge,_e){if(K.enabled===!1)return;if(K.autoUpdate===!1&&K.needsUpdate===!1)return;if(he.length===0)return;if(he.type===wl)ht("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),he.type=rs;let ae=O.getRenderTarget(),re=O.getActiveCubeFace(),de=O.getActiveMipmapLevel(),Me=O.state;if(Me.setBlending(Mn),Me.buffers.depth.getReversed()===!0)Me.buffers.color.setClear(0,0,0,0);else Me.buffers.color.setClear(1,1,1,1);Me.buffers.depth.setTest(!0),Me.setScissorTest(!1);let Re=J!==this.type;if(Re)ge.traverse(function(be){if(be.material)if(Array.isArray(be.material))be.material.forEach((De)=>De.needsUpdate=!0);else be.material.needsUpdate=!0});for(let be=0,De=he.length;be<De;be++){let Ee=he[be],Te=Ee.shadow;if(Te===void 0){ht("WebGLShadowMap:",Ee,"has no shadow.");continue}if(Te.autoUpdate===!1&&Te.needsUpdate===!1)continue;G.copy(Te.mapSize);let Pe=Te.getFrameExtents();if(G.multiply(Pe),H.copy(Te.mapSize),G.x>Y||G.y>Y){if(G.x>Y)H.x=Math.floor(Y/Pe.x),G.x=H.x*Pe.x,Te.mapSize.x=H.x;if(G.y>Y)H.y=Math.floor(Y/Pe.y),G.y=H.y*Pe.y,Te.mapSize.y=H.y}if(Te.map===null||Re===!0){if(Te.map!==null){if(Te.map.depthTexture!==null)Te.map.depthTexture.dispose(),Te.map.depthTexture=null;Te.map.dispose()}if(this.type===Fi){if(Ee.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Te.map=new $t(G.x,G.y,{format:Hi,type:sn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Te.map.texture.name=Ee.name+".shadowMap",Te.map.depthTexture=new ui(G.x,G.y,Bn),Te.map.depthTexture.name=Ee.name+".shadowMapDepth",Te.map.depthTexture.format=ai,Te.map.depthTexture.compareFunction=null,Te.map.depthTexture.minFilter=Zn,Te.map.depthTexture.magFilter=Zn}else{if(Ee.isPointLight)Te.map=new yr(G.x),Te.map.depthTexture=new ho(G.x,Jn);else Te.map=new $t(G.x,G.y),Te.map.depthTexture=new ui(G.x,G.y,Jn);Te.map.depthTexture.name=Ee.name+".shadowMap",Te.map.depthTexture.format=ai;let Ge=O.state.buffers.depth.getReversed();if(this.type===rs)Te.map.depthTexture.compareFunction=Ge?pr:fr,Te.map.depthTexture.minFilter=fn,Te.map.depthTexture.magFilter=fn;else Te.map.depthTexture.compareFunction=null,Te.map.depthTexture.minFilter=Zn,Te.map.depthTexture.magFilter=Zn}Te.camera.updateProjectionMatrix()}let qe=Te.map.isWebGLCubeRenderTarget?6:1;for(let Ge=0;Ge<qe;Ge++){if(Te.map.isWebGLCubeRenderTarget)O.setRenderTarget(Te.map,Ge),O.clear();else{if(Ge===0)O.setRenderTarget(Te.map),O.clear();let Ke=Te.getViewport(Ge);W.set(H.x*Ke.x,H.y*Ke.y,H.x*Ke.z,H.y*Ke.w),Me.viewport(W)}if(Ee.isPointLight){let{camera:Ke,matrix:mt}=Te,zt=Ee.distance||Ke.far;if(zt!==Ke.far)Ke.far=zt,Ke.updateProjectionMatrix();ys.setFromMatrixPosition(Ee.matrixWorld),Ke.position.copy(ys),Uo.copy(Ke.position),Uo.add(vm[Ge]),Ke.up.copy(ym[Ge]),Ke.lookAt(Uo),Ke.updateMatrixWorld(),mt.makeTranslation(-ys.x,-ys.y,-ys.z),Wc.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),Te._frustum.setFromProjectionMatrix(Wc,Ke.coordinateSystem,Ke.reversedDepth)}else Te.updateMatrices(Ee);k=Te.getFrustum(),le(ge,_e,Te.camera,Ee,this.type)}if(Te.isPointLightShadow!==!0&&this.type===Fi)ce(Te,_e);Te.needsUpdate=!1}J=this.type,K.needsUpdate=!1,O.setRenderTarget(ae,re,de)};function ce(he,ge){let _e=B.update(se);if(Q.defines.VSM_SAMPLES!==he.blurSamples)Q.defines.VSM_SAMPLES=he.blurSamples,ee.defines.VSM_SAMPLES=he.blurSamples,Q.needsUpdate=!0,ee.needsUpdate=!0;if(he.mapPass===null)he.mapPass=new $t(G.x,G.y,{format:Hi,type:sn});Q.uniforms.shadow_pass.value=he.map.depthTexture,Q.uniforms.resolution.value=he.mapSize,Q.uniforms.radius.value=he.radius,O.setRenderTarget(he.mapPass),O.clear(),O.renderBufferDirect(ge,null,_e,Q,se,null),ee.uniforms.shadow_pass.value=he.mapPass.texture,ee.uniforms.resolution.value=he.mapSize,ee.uniforms.radius.value=he.radius,O.setRenderTarget(he.map),O.clear(),O.renderBufferDirect(ge,null,_e,ee,se,null)}function oe(he,ge,_e,ae){let re=null,de=_e.isPointLight===!0?he.customDistanceMaterial:he.customDepthMaterial;if(de!==void 0)re=de;else if(re=_e.isPointLight===!0?X:V,O.localClippingEnabled&&ge.clipShadows===!0&&Array.isArray(ge.clippingPlanes)&&ge.clippingPlanes.length!==0||ge.displacementMap&&ge.displacementScale!==0||ge.alphaMap&&ge.alphaTest>0||ge.map&&ge.alphaTest>0||ge.alphaToCoverage===!0){let Me=re.uuid,Re=ge.uuid,be=q[Me];if(be===void 0)be={},q[Me]=be;let De=be[Re];if(De===void 0)De=re.clone(),be[Re]=De,ge.addEventListener("dispose",pe);re=De}if(re.visible=ge.visible,re.wireframe=ge.wireframe,ae===Fi)re.side=ge.shadowSide!==null?ge.shadowSide:ge.side;else re.side=ge.shadowSide!==null?ge.shadowSide:Z[ge.side];if(re.alphaMap=ge.alphaMap,re.alphaTest=ge.alphaToCoverage===!0?0.5:ge.alphaTest,re.map=ge.map,re.clipShadows=ge.clipShadows,re.clippingPlanes=ge.clippingPlanes,re.clipIntersection=ge.clipIntersection,re.displacementMap=ge.displacementMap,re.displacementScale=ge.displacementScale,re.displacementBias=ge.displacementBias,re.wireframeLinewidth=ge.wireframeLinewidth,re.linewidth=ge.linewidth,_e.isPointLight===!0&&re.isMeshDistanceMaterial===!0){let Me=O.properties.get(re);Me.light=_e}return re}function le(he,ge,_e,ae,re){if(he.visible===!1)return;if(he.layers.test(ge.layers)&&(he.isMesh||he.isLine||he.isPoints)){if((he.castShadow||he.receiveShadow&&re===Fi)&&(!he.frustumCulled||k.intersectsObject(he))){he.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,he.matrixWorld);let Re=B.update(he),be=he.material;if(Array.isArray(be)){let De=Re.groups;for(let Ee=0,Te=De.length;Ee<Te;Ee++){let Pe=De[Ee],qe=be[Pe.materialIndex];if(qe&&qe.visible){let Ge=oe(he,qe,ae,re);he.onBeforeShadow(O,he,ge,_e,Re,Ge,Pe),O.renderBufferDirect(_e,null,Re,Ge,he,Pe),he.onAfterShadow(O,he,ge,_e,Re,Ge,Pe)}}}else if(be.visible){let De=oe(he,be,ae,re);he.onBeforeShadow(O,he,ge,_e,Re,De,null),O.renderBufferDirect(_e,null,Re,De,he,null),he.onAfterShadow(O,he,ge,_e,Re,De,null)}}}let Me=he.children;for(let Re=0,be=Me.length;Re<be;Re++)le(Me[Re],ge,_e,ae,re)}function pe(he){he.target.removeEventListener("dispose",pe);for(let _e in q){let ae=q[_e],re=he.target.uuid;if(re in ae)ae[re].dispose(),delete ae[re]}}}var Mm={[Qs]:js,[er]:ir,[tr]:sr,[os]:nr,[js]:Qs,[ir]:er,[sr]:tr,[nr]:os};function bm(O,B){function z(){let fe=!1,ke=new Gt,Oe=null,Je=new Gt(0,0,0,0);return{setMask:function(Ne){if(Oe!==Ne&&!fe)O.colorMask(Ne,Ne,Ne,Ne),Oe=Ne},setLocked:function(Ne){fe=Ne},setClear:function(Ne,Ae,et,pt,Ft){if(Ft===!0)Ne*=pt,Ae*=pt,et*=pt;if(ke.set(Ne,Ae,et,pt),Je.equals(ke)===!1)O.clearColor(Ne,Ae,et,pt),Je.copy(ke)},reset:function(){fe=!1,Oe=null,Je.set(-1,0,0,0)}}}function k(){let fe=!1,ke=!1,Oe=null,Je=null,Ne=null;return{setReversed:function(Ae){if(ke!==Ae){let et=B.get("EXT_clip_control");if(Ae)et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT);else et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);ke=Ae;let pt=Ne;Ne=null,this.setClear(pt)}},getReversed:function(){return ke},setTest:function(Ae){if(Ae)ze(O.DEPTH_TEST);else ot(O.DEPTH_TEST)},setMask:function(Ae){if(Oe!==Ae&&!fe)O.depthMask(Ae),Oe=Ae},setFunc:function(Ae){if(ke)Ae=Mm[Ae];if(Je!==Ae){switch(Ae){case Qs:O.depthFunc(O.NEVER);break;case js:O.depthFunc(O.ALWAYS);break;case er:O.depthFunc(O.LESS);break;case os:O.depthFunc(O.LEQUAL);break;case tr:O.depthFunc(O.EQUAL);break;case nr:O.depthFunc(O.GEQUAL);break;case ir:O.depthFunc(O.GREATER);break;case sr:O.depthFunc(O.NOTEQUAL);break;default:O.depthFunc(O.LEQUAL)}Je=Ae}},setLocked:function(Ae){fe=Ae},setClear:function(Ae){if(Ne!==Ae){if(ke)Ae=1-Ae;O.clearDepth(Ae),Ne=Ae}},reset:function(){fe=!1,Oe=null,Je=null,Ne=null,ke=!1}}}function G(){let fe=!1,ke=null,Oe=null,Je=null,Ne=null,Ae=null,et=null,pt=null,Ft=null;return{setTest:function(wt){if(!fe)if(wt)ze(O.STENCIL_TEST);else ot(O.STENCIL_TEST)},setMask:function(wt){if(ke!==wt&&!fe)O.stencilMask(wt),ke=wt},setFunc:function(wt,Rn,In){if(Oe!==wt||Je!==Rn||Ne!==In)O.stencilFunc(wt,Rn,In),Oe=wt,Je=Rn,Ne=In},setOp:function(wt,Rn,In){if(Ae!==wt||et!==Rn||pt!==In)O.stencilOp(wt,Rn,In),Ae=wt,et=Rn,pt=In},setLocked:function(wt){fe=wt},setClear:function(wt){if(Ft!==wt)O.clearStencil(wt),Ft=wt},reset:function(){fe=!1,ke=null,Oe=null,Je=null,Ne=null,Ae=null,et=null,pt=null,Ft=null}}}let H=new z,W=new k,V=new G,X=new WeakMap,q=new WeakMap,Y={},Z={},Q=new WeakMap,ee=[],ne=null,se=!1,K=null,J=null,ce=null,oe=null,le=null,pe=null,he=null,ge=new t(0,0,0),_e=0,ae=!1,re=null,de=null,Me=null,Re=null,be=null,De=O.getParameter(O.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Ee=!1,Te=0,Pe=O.getParameter(O.VERSION);if(Pe.indexOf("WebGL")!==-1)Te=parseFloat(/^WebGL (\d)/.exec(Pe)[1]),Ee=Te>=1;else if(Pe.indexOf("OpenGL ES")!==-1)Te=parseFloat(/^OpenGL ES (\d)/.exec(Pe)[1]),Ee=Te>=2;let qe=null,Ge={},Ke=O.getParameter(O.SCISSOR_BOX),mt=O.getParameter(O.VIEWPORT),zt=new Gt().fromArray(Ke),Pt=new Gt().fromArray(mt);function Ie(fe,ke,Oe,Je){let Ne=new Uint8Array(4),Ae=O.createTexture();O.bindTexture(fe,Ae),O.texParameteri(fe,O.TEXTURE_MIN_FILTER,O.NEAREST),O.texParameteri(fe,O.TEXTURE_MAG_FILTER,O.NEAREST);for(let et=0;et<Oe;et++)if(fe===O.TEXTURE_3D||fe===O.TEXTURE_2D_ARRAY)O.texImage3D(ke,0,O.RGBA,1,1,Je,0,O.RGBA,O.UNSIGNED_BYTE,Ne);else O.texImage2D(ke+et,0,O.RGBA,1,1,0,O.RGBA,O.UNSIGNED_BYTE,Ne);return Ae}let Ve={};Ve[O.TEXTURE_2D]=Ie(O.TEXTURE_2D,O.TEXTURE_2D,1),Ve[O.TEXTURE_CUBE_MAP]=Ie(O.TEXTURE_CUBE_MAP,O.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[O.TEXTURE_2D_ARRAY]=Ie(O.TEXTURE_2D_ARRAY,O.TEXTURE_2D_ARRAY,1,1),Ve[O.TEXTURE_3D]=Ie(O.TEXTURE_3D,O.TEXTURE_3D,1,1),H.setClear(0,0,0,1),W.setClear(1),V.setClear(0),ze(O.DEPTH_TEST),W.setFunc(os),Xt(!1),ue(oa),ze(O.CULL_FACE),Lt(Mn);function ze(fe){if(Y[fe]!==!0)O.enable(fe),Y[fe]=!0}function ot(fe){if(Y[fe]!==!1)O.disable(fe),Y[fe]=!1}function lt(fe,ke){if(Z[fe]!==ke){if(O.bindFramebuffer(fe,ke),Z[fe]=ke,fe===O.DRAW_FRAMEBUFFER)Z[O.FRAMEBUFFER]=ke;if(fe===O.FRAMEBUFFER)Z[O.DRAW_FRAMEBUFFER]=ke;return!0}return!1}function ft(fe,ke){let Oe=ee,Je=!1;if(fe){if(Oe=Q.get(ke),Oe===void 0)Oe=[],Q.set(ke,Oe);let Ne=fe.textures;if(Oe.length!==Ne.length||Oe[0]!==O.COLOR_ATTACHMENT0){for(let Ae=0,et=Ne.length;Ae<et;Ae++)Oe[Ae]=O.COLOR_ATTACHMENT0+Ae;Oe.length=Ne.length,Je=!0}}else if(Oe[0]!==O.BACK)Oe[0]=O.BACK,Je=!0;if(Je)O.drawBuffers(Oe)}function Wt(fe){if(ne!==fe)return O.useProgram(fe),ne=fe,!0;return!1}let Tt={[Bi]:O.FUNC_ADD,[Rl]:O.FUNC_SUBTRACT,[Il]:O.FUNC_REVERSE_SUBTRACT};Tt[Pl]=O.MIN,Tt[Ll]=O.MAX;let Et={[Dl]:O.ZERO,[Ul]:O.ONE,[Nl]:O.SRC_COLOR,[Ol]:O.SRC_ALPHA,[Vl]:O.SRC_ALPHA_SATURATE,[Gl]:O.DST_COLOR,[zl]:O.DST_ALPHA,[Fl]:O.ONE_MINUS_SRC_COLOR,[Bl]:O.ONE_MINUS_SRC_ALPHA,[Hl]:O.ONE_MINUS_DST_COLOR,[kl]:O.ONE_MINUS_DST_ALPHA,[Wl]:O.CONSTANT_COLOR,[Xl]:O.ONE_MINUS_CONSTANT_COLOR,[ql]:O.CONSTANT_ALPHA,[Yl]:O.ONE_MINUS_CONSTANT_ALPHA};function Lt(fe,ke,Oe,Je,Ne,Ae,et,pt,Ft,wt){if(fe===Mn){if(se===!0)ot(O.BLEND),se=!1;return}if(se===!1)ze(O.BLEND),se=!0;if(fe!==Cl){if(fe!==K||wt!==ae){if(J!==Bi||le!==Bi)O.blendEquation(O.FUNC_ADD),J=Bi,le=Bi;if(wt)switch(fe){case as:O.blendFuncSeparate(O.ONE,O.ONE_MINUS_SRC_ALPHA,O.ONE,O.ONE_MINUS_SRC_ALPHA);break;case m:O.blendFunc(O.ONE,O.ONE);break;case la:O.blendFuncSeparate(O.ZERO,O.ONE_MINUS_SRC_COLOR,O.ZERO,O.ONE);break;case ca:O.blendFuncSeparate(O.DST_COLOR,O.ONE_MINUS_SRC_ALPHA,O.ZERO,O.ONE);break;default:ct("WebGLState: Invalid blending: ",fe);break}else switch(fe){case as:O.blendFuncSeparate(O.SRC_ALPHA,O.ONE_MINUS_SRC_ALPHA,O.ONE,O.ONE_MINUS_SRC_ALPHA);break;case m:O.blendFuncSeparate(O.SRC_ALPHA,O.ONE,O.ONE,O.ONE);break;case la:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ca:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",fe);break}ce=null,oe=null,pe=null,he=null,ge.set(0,0,0),_e=0,K=fe,ae=wt}return}if(Ne=Ne||ke,Ae=Ae||Oe,et=et||Je,ke!==J||Ne!==le)O.blendEquationSeparate(Tt[ke],Tt[Ne]),J=ke,le=Ne;if(Oe!==ce||Je!==oe||Ae!==pe||et!==he)O.blendFuncSeparate(Et[Oe],Et[Je],Et[Ae],Et[et]),ce=Oe,oe=Je,pe=Ae,he=et;if(pt.equals(ge)===!1||Ft!==_e)O.blendColor(pt.r,pt.g,pt.b,Ft),ge.copy(pt),_e=Ft;K=fe,ae=!1}function yt(fe,ke){fe.side===h?ot(O.CULL_FACE):ze(O.CULL_FACE);let Oe=fe.side===dn;if(ke)Oe=!Oe;Xt(Oe),fe.blending===as&&fe.transparent===!1?Lt(Mn):Lt(fe.blending,fe.blendEquation,fe.blendSrc,fe.blendDst,fe.blendEquationAlpha,fe.blendSrcAlpha,fe.blendDstAlpha,fe.blendColor,fe.blendAlpha,fe.premultipliedAlpha),W.setFunc(fe.depthFunc),W.setTest(fe.depthTest),W.setMask(fe.depthWrite),H.setMask(fe.colorWrite);let Je=fe.stencilWrite;if(V.setTest(Je),Je)V.setMask(fe.stencilWriteMask),V.setFunc(fe.stencilFunc,fe.stencilRef,fe.stencilFuncMask),V.setOp(fe.stencilFail,fe.stencilZFail,fe.stencilZPass);xt(fe.polygonOffset,fe.polygonOffsetFactor,fe.polygonOffsetUnits),fe.alphaToCoverage===!0?ze(O.SAMPLE_ALPHA_TO_COVERAGE):ot(O.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(fe){if(re!==fe){if(fe)O.frontFace(O.CW);else O.frontFace(O.CCW);re=fe}}function ue(fe){if(fe!==Al){if(ze(O.CULL_FACE),fe!==de)if(fe===oa)O.cullFace(O.BACK);else if(fe===El)O.cullFace(O.FRONT);else O.cullFace(O.FRONT_AND_BACK)}else ot(O.CULL_FACE);de=fe}function Kt(fe){if(fe!==Me){if(Ee)O.lineWidth(fe);Me=fe}}function xt(fe,ke,Oe){if(fe){if(ze(O.POLYGON_OFFSET_FILL),Re!==ke||be!==Oe)O.polygonOffset(ke,Oe),Re=ke,be=Oe}else ot(O.POLYGON_OFFSET_FILL)}function Bt(fe){if(fe)ze(O.SCISSOR_TEST);else ot(O.SCISSOR_TEST)}function it(fe){if(fe===void 0)fe=O.TEXTURE0+De-1;if(qe!==fe)O.activeTexture(fe),qe=fe}function Nt(fe,ke,Oe){if(Oe===void 0)if(qe===null)Oe=O.TEXTURE0+De-1;else Oe=qe;let Je=Ge[Oe];if(Je===void 0)Je={type:void 0,texture:void 0},Ge[Oe]=Je;if(Je.type!==fe||Je.texture!==ke){if(qe!==Oe)O.activeTexture(Oe),qe=Oe;O.bindTexture(fe,ke||Ve[fe]),Je.type=fe,Je.texture=ke}}function ie(){let fe=Ge[qe];if(fe!==void 0&&fe.type!==void 0)O.bindTexture(fe.type,null),fe.type=void 0,fe.texture=void 0}function j(){try{O.compressedTexImage2D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function ve(){try{O.compressedTexImage3D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function Ce(){try{O.texSubImage2D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function Le(){try{O.texSubImage3D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function we(){try{O.compressedTexSubImage2D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function Qe(){try{O.compressedTexSubImage3D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function Be(){try{O.texStorage2D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function st(){try{O.texStorage3D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function ut(){try{O.texImage2D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function Ue(){try{O.texImage3D(...arguments)}catch(fe){ct("WebGLState:",fe)}}function Fe(fe){if(zt.equals(fe)===!1)O.scissor(fe.x,fe.y,fe.z,fe.w),zt.copy(fe)}function je(fe){if(Pt.equals(fe)===!1)O.viewport(fe.x,fe.y,fe.z,fe.w),Pt.copy(fe)}function tt(fe,ke){let Oe=q.get(ke);if(Oe===void 0)Oe=new WeakMap,q.set(ke,Oe);let Je=Oe.get(fe);if(Je===void 0)Je=O.getUniformBlockIndex(ke,fe.name),Oe.set(fe,Je)}function Ye(fe,ke){let Je=q.get(ke).get(fe);if(X.get(ke)!==Je)O.uniformBlockBinding(ke,Je,fe.__bindingPointIndex),X.set(ke,Je)}function vt(){O.disable(O.BLEND),O.disable(O.CULL_FACE),O.disable(O.DEPTH_TEST),O.disable(O.POLYGON_OFFSET_FILL),O.disable(O.SCISSOR_TEST),O.disable(O.STENCIL_TEST),O.disable(O.SAMPLE_ALPHA_TO_COVERAGE),O.blendEquation(O.FUNC_ADD),O.blendFunc(O.ONE,O.ZERO),O.blendFuncSeparate(O.ONE,O.ZERO,O.ONE,O.ZERO),O.blendColor(0,0,0,0),O.colorMask(!0,!0,!0,!0),O.clearColor(0,0,0,0),O.depthMask(!0),O.depthFunc(O.LESS),W.setReversed(!1),O.clearDepth(1),O.stencilMask(4294967295),O.stencilFunc(O.ALWAYS,0,4294967295),O.stencilOp(O.KEEP,O.KEEP,O.KEEP),O.clearStencil(0),O.cullFace(O.BACK),O.frontFace(O.CCW),O.polygonOffset(0,0),O.activeTexture(O.TEXTURE0),O.bindFramebuffer(O.FRAMEBUFFER,null),O.bindFramebuffer(O.DRAW_FRAMEBUFFER,null),O.bindFramebuffer(O.READ_FRAMEBUFFER,null),O.useProgram(null),O.lineWidth(1),O.scissor(0,0,O.canvas.width,O.canvas.height),O.viewport(0,0,O.canvas.width,O.canvas.height),Y={},qe=null,Ge={},Z={},Q=new WeakMap,ee=[],ne=null,se=!1,K=null,J=null,ce=null,oe=null,le=null,pe=null,he=null,ge=new t(0,0,0),_e=0,ae=!1,re=null,de=null,Me=null,Re=null,be=null,zt.set(0,0,O.canvas.width,O.canvas.height),Pt.set(0,0,O.canvas.width,O.canvas.height),H.reset(),W.reset(),V.reset()}return{buffers:{color:H,depth:W,stencil:V},enable:ze,disable:ot,bindFramebuffer:lt,drawBuffers:ft,useProgram:Wt,setBlending:Lt,setMaterial:yt,setFlipSided:Xt,setCullFace:ue,setLineWidth:Kt,setPolygonOffset:xt,setScissorTest:Bt,activeTexture:it,bindTexture:Nt,unbindTexture:ie,compressedTexImage2D:j,compressedTexImage3D:ve,texImage2D:ut,texImage3D:Ue,updateUBOMapping:tt,uniformBlockBinding:Ye,texStorage2D:Be,texStorage3D:st,texSubImage2D:Ce,texSubImage3D:Le,compressedTexSubImage2D:we,compressedTexSubImage3D:Qe,scissor:Fe,viewport:je,reset:vt}}function Tm(O,B,z,k,G,H,W){let V=B.has("WEBGL_multisampled_render_to_texture")?B.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new n,Y=new WeakMap,Z,Q=new WeakMap,ee=!1;try{ee=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(ie){}function ne(ie,j){return ee?new OffscreenCanvas(ie,j):ss("canvas")}function se(ie,j,ve){let Ce=1,Le=Nt(ie);if(Le.width>ve||Le.height>ve)Ce=ve/Math.max(Le.width,Le.height);if(Ce<1)if(typeof HTMLImageElement<"u"&&ie instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ie instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ie instanceof ImageBitmap||typeof VideoFrame<"u"&&ie instanceof VideoFrame){let we=Math.floor(Ce*Le.width),Qe=Math.floor(Ce*Le.height);if(Z===void 0)Z=ne(we,Qe);let Be=j?ne(we,Qe):Z;return Be.width=we,Be.height=Qe,Be.getContext("2d").drawImage(ie,0,0,we,Qe),ht("WebGLRenderer: Texture has been resized from ("+Le.width+"x"+Le.height+") to ("+we+"x"+Qe+")."),Be}else{if("data"in ie)ht("WebGLRenderer: Image in DataTexture is too big ("+Le.width+"x"+Le.height+").");return ie}return ie}function K(ie){return ie.generateMipmaps}function J(ie){O.generateMipmap(ie)}function ce(ie){if(ie.isWebGLCubeRenderTarget)return O.TEXTURE_CUBE_MAP;if(ie.isWebGL3DRenderTarget)return O.TEXTURE_3D;if(ie.isWebGLArrayRenderTarget||ie.isCompressedArrayTexture)return O.TEXTURE_2D_ARRAY;return O.TEXTURE_2D}function oe(ie,j,ve,Ce,Le=!1){if(ie!==null){if(O[ie]!==void 0)return O[ie];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+ie+"'")}let we=j;if(j===O.RED){if(ve===O.FLOAT)we=O.R32F;if(ve===O.HALF_FLOAT)we=O.R16F;if(ve===O.UNSIGNED_BYTE)we=O.R8}if(j===O.RED_INTEGER){if(ve===O.UNSIGNED_BYTE)we=O.R8UI;if(ve===O.UNSIGNED_SHORT)we=O.R16UI;if(ve===O.UNSIGNED_INT)we=O.R32UI;if(ve===O.BYTE)we=O.R8I;if(ve===O.SHORT)we=O.R16I;if(ve===O.INT)we=O.R32I}if(j===O.RG){if(ve===O.FLOAT)we=O.RG32F;if(ve===O.HALF_FLOAT)we=O.RG16F;if(ve===O.UNSIGNED_BYTE)we=O.RG8}if(j===O.RG_INTEGER){if(ve===O.UNSIGNED_BYTE)we=O.RG8UI;if(ve===O.UNSIGNED_SHORT)we=O.RG16UI;if(ve===O.UNSIGNED_INT)we=O.RG32UI;if(ve===O.BYTE)we=O.RG8I;if(ve===O.SHORT)we=O.RG16I;if(ve===O.INT)we=O.RG32I}if(j===O.RGB_INTEGER){if(ve===O.UNSIGNED_BYTE)we=O.RGB8UI;if(ve===O.UNSIGNED_SHORT)we=O.RGB16UI;if(ve===O.UNSIGNED_INT)we=O.RGB32UI;if(ve===O.BYTE)we=O.RGB8I;if(ve===O.SHORT)we=O.RGB16I;if(ve===O.INT)we=O.RGB32I}if(j===O.RGBA_INTEGER){if(ve===O.UNSIGNED_BYTE)we=O.RGBA8UI;if(ve===O.UNSIGNED_SHORT)we=O.RGBA16UI;if(ve===O.UNSIGNED_INT)we=O.RGBA32UI;if(ve===O.BYTE)we=O.RGBA8I;if(ve===O.SHORT)we=O.RGBA16I;if(ve===O.INT)we=O.RGBA32I}if(j===O.RGB){if(ve===O.UNSIGNED_INT_5_9_9_9_REV)we=O.RGB9_E5;if(ve===O.UNSIGNED_INT_10F_11F_11F_REV)we=O.R11F_G11F_B10F}if(j===O.RGBA){let Qe=Le?eo:bt.getTransfer(Ce);if(ve===O.FLOAT)we=O.RGBA32F;if(ve===O.HALF_FLOAT)we=O.RGBA16F;if(ve===O.UNSIGNED_BYTE)we=Qe===Ut?O.SRGB8_ALPHA8:O.RGBA8;if(ve===O.UNSIGNED_SHORT_4_4_4_4)we=O.RGBA4;if(ve===O.UNSIGNED_SHORT_5_5_5_1)we=O.RGB5_A1}if(we===O.R16F||we===O.R32F||we===O.RG16F||we===O.RG32F||we===O.RGBA16F||we===O.RGBA32F)B.get("EXT_color_buffer_float");return we}function le(ie,j){let ve;if(ie){if(j===null||j===Jn||j===Gi)ve=O.DEPTH24_STENCIL8;else if(j===Bn)ve=O.DEPTH32F_STENCIL8;else if(j===hs)ve=O.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(j===null||j===Jn||j===Gi)ve=O.DEPTH_COMPONENT24;else if(j===Bn)ve=O.DEPTH_COMPONENT32F;else if(j===hs)ve=O.DEPTH_COMPONENT16;return ve}function pe(ie,j){if(K(ie)===!0||ie.isFramebufferTexture&&ie.minFilter!==Zn&&ie.minFilter!==fn)return Math.log2(Math.max(j.width,j.height))+1;else if(ie.mipmaps!==void 0&&ie.mipmaps.length>0)return ie.mipmaps.length;else if(ie.isCompressedTexture&&Array.isArray(ie.image))return j.mipmaps.length;else return 1}function he(ie){let j=ie.target;if(j.removeEventListener("dispose",he),_e(j),j.isVideoTexture)Y.delete(j)}function ge(ie){let j=ie.target;j.removeEventListener("dispose",ge),re(j)}function _e(ie){let j=k.get(ie);if(j.__webglInit===void 0)return;let ve=ie.source,Ce=Q.get(ve);if(Ce){let Le=Ce[j.__cacheKey];if(Le.usedTimes--,Le.usedTimes===0)ae(ie);if(Object.keys(Ce).length===0)Q.delete(ve)}k.remove(ie)}function ae(ie){let j=k.get(ie);O.deleteTexture(j.__webglTexture);let ve=ie.source,Ce=Q.get(ve);delete Ce[j.__cacheKey],W.memory.textures--}function re(ie){let j=k.get(ie);if(ie.depthTexture)ie.depthTexture.dispose(),k.remove(ie.depthTexture);if(ie.isWebGLCubeRenderTarget)for(let Ce=0;Ce<6;Ce++){if(Array.isArray(j.__webglFramebuffer[Ce]))for(let Le=0;Le<j.__webglFramebuffer[Ce].length;Le++)O.deleteFramebuffer(j.__webglFramebuffer[Ce][Le]);else O.deleteFramebuffer(j.__webglFramebuffer[Ce]);if(j.__webglDepthbuffer)O.deleteRenderbuffer(j.__webglDepthbuffer[Ce])}else{if(Array.isArray(j.__webglFramebuffer))for(let Ce=0;Ce<j.__webglFramebuffer.length;Ce++)O.deleteFramebuffer(j.__webglFramebuffer[Ce]);else O.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer)O.deleteRenderbuffer(j.__webglDepthbuffer);if(j.__webglMultisampledFramebuffer)O.deleteFramebuffer(j.__webglMultisampledFramebuffer);if(j.__webglColorRenderbuffer){for(let Ce=0;Ce<j.__webglColorRenderbuffer.length;Ce++)if(j.__webglColorRenderbuffer[Ce])O.deleteRenderbuffer(j.__webglColorRenderbuffer[Ce])}if(j.__webglDepthRenderbuffer)O.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let ve=ie.textures;for(let Ce=0,Le=ve.length;Ce<Le;Ce++){let we=k.get(ve[Ce]);if(we.__webglTexture)O.deleteTexture(we.__webglTexture),W.memory.textures--;k.remove(ve[Ce])}k.remove(ie)}let de=0;function Me(){de=0}function Re(){let ie=de;if(ie>=G.maxTextures)ht("WebGLTextures: Trying to use "+ie+" texture units while this GPU supports only "+G.maxTextures);return de+=1,ie}function be(ie){let j=[];return j.push(ie.wrapS),j.push(ie.wrapT),j.push(ie.wrapR||0),j.push(ie.magFilter),j.push(ie.minFilter),j.push(ie.anisotropy),j.push(ie.internalFormat),j.push(ie.format),j.push(ie.type),j.push(ie.generateMipmaps),j.push(ie.premultiplyAlpha),j.push(ie.flipY),j.push(ie.unpackAlignment),j.push(ie.colorSpace),j.join()}function De(ie,j){let ve=k.get(ie);if(ie.isVideoTexture)Bt(ie);if(ie.isRenderTargetTexture===!1&&ie.isExternalTexture!==!0&&ie.version>0&&ve.__version!==ie.version){let Ce=ie.image;if(Ce===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(ve,ie,j);return}}else if(ie.isExternalTexture)ve.__webglTexture=ie.sourceTexture?ie.sourceTexture:null;z.bindTexture(O.TEXTURE_2D,ve.__webglTexture,O.TEXTURE0+j)}function Ee(ie,j){let ve=k.get(ie);if(ie.isRenderTargetTexture===!1&&ie.version>0&&ve.__version!==ie.version){Ve(ve,ie,j);return}else if(ie.isExternalTexture)ve.__webglTexture=ie.sourceTexture?ie.sourceTexture:null;z.bindTexture(O.TEXTURE_2D_ARRAY,ve.__webglTexture,O.TEXTURE0+j)}function Te(ie,j){let ve=k.get(ie);if(ie.isRenderTargetTexture===!1&&ie.version>0&&ve.__version!==ie.version){Ve(ve,ie,j);return}z.bindTexture(O.TEXTURE_3D,ve.__webglTexture,O.TEXTURE0+j)}function Pe(ie,j){let ve=k.get(ie);if(ie.isCubeDepthTexture!==!0&&ie.version>0&&ve.__version!==ie.version){ze(ve,ie,j);return}z.bindTexture(O.TEXTURE_CUBE_MAP,ve.__webglTexture,O.TEXTURE0+j)}let qe={[Kl]:O.REPEAT,[or]:O.CLAMP_TO_EDGE,[Ql]:O.MIRRORED_REPEAT},Ge={[Zn]:O.NEAREST,[jl]:O.NEAREST_MIPMAP_NEAREST,[cs]:O.NEAREST_MIPMAP_LINEAR,[fn]:O.LINEAR,[lr]:O.LINEAR_MIPMAP_NEAREST,[ki]:O.LINEAR_MIPMAP_LINEAR},Ke={[hc]:O.NEVER,[mc]:O.ALWAYS,[uc]:O.LESS,[fr]:O.LEQUAL,[dc]:O.EQUAL,[pr]:O.GEQUAL,[fc]:O.GREATER,[pc]:O.NOTEQUAL};function mt(ie,j){if(j.type===Bn&&B.has("OES_texture_float_linear")===!1&&(j.magFilter===fn||j.magFilter===lr||j.magFilter===cs||j.magFilter===ki||j.minFilter===fn||j.minFilter===lr||j.minFilter===cs||j.minFilter===ki))ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(O.texParameteri(ie,O.TEXTURE_WRAP_S,qe[j.wrapS]),O.texParameteri(ie,O.TEXTURE_WRAP_T,qe[j.wrapT]),ie===O.TEXTURE_3D||ie===O.TEXTURE_2D_ARRAY)O.texParameteri(ie,O.TEXTURE_WRAP_R,qe[j.wrapR]);if(O.texParameteri(ie,O.TEXTURE_MAG_FILTER,Ge[j.magFilter]),O.texParameteri(ie,O.TEXTURE_MIN_FILTER,Ge[j.minFilter]),j.compareFunction)O.texParameteri(ie,O.TEXTURE_COMPARE_MODE,O.COMPARE_REF_TO_TEXTURE),O.texParameteri(ie,O.TEXTURE_COMPARE_FUNC,Ke[j.compareFunction]);if(B.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===Zn)return;if(j.minFilter!==cs&&j.minFilter!==ki)return;if(j.type===Bn&&B.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||k.get(j).__currentAnisotropy){let ve=B.get("EXT_texture_filter_anisotropic");O.texParameterf(ie,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,G.getMaxAnisotropy())),k.get(j).__currentAnisotropy=j.anisotropy}}}function zt(ie,j){let ve=!1;if(ie.__webglInit===void 0)ie.__webglInit=!0,j.addEventListener("dispose",he);let Ce=j.source,Le=Q.get(Ce);if(Le===void 0)Le={},Q.set(Ce,Le);let we=be(j);if(we!==ie.__cacheKey){if(Le[we]===void 0)Le[we]={texture:O.createTexture(),usedTimes:0},W.memory.textures++,ve=!0;Le[we].usedTimes++;let Qe=Le[ie.__cacheKey];if(Qe!==void 0){if(Le[ie.__cacheKey].usedTimes--,Qe.usedTimes===0)ae(j)}ie.__cacheKey=we,ie.__webglTexture=Le[we].texture}return ve}function Pt(ie,j,ve){return Math.floor(Math.floor(ie/ve)/j)}function Ie(ie,j,ve,Ce){let we=ie.updateRanges;if(we.length===0)z.texSubImage2D(O.TEXTURE_2D,0,0,0,j.width,j.height,ve,Ce,j.data);else{we.sort((Ue,Fe)=>Ue.start-Fe.start);let Qe=0;for(let Ue=1;Ue<we.length;Ue++){let Fe=we[Qe],je=we[Ue],tt=Fe.start+Fe.count,Ye=Pt(je.start,j.width,4),vt=Pt(Fe.start,j.width,4);if(je.start<=tt+1&&Ye===vt&&Pt(je.start+je.count-1,j.width,4)===Ye)Fe.count=Math.max(Fe.count,je.start+je.count-Fe.start);else++Qe,we[Qe]=je}we.length=Qe+1;let Be=O.getParameter(O.UNPACK_ROW_LENGTH),st=O.getParameter(O.UNPACK_SKIP_PIXELS),ut=O.getParameter(O.UNPACK_SKIP_ROWS);O.pixelStorei(O.UNPACK_ROW_LENGTH,j.width);for(let Ue=0,Fe=we.length;Ue<Fe;Ue++){let je=we[Ue],tt=Math.floor(je.start/4),Ye=Math.ceil(je.count/4),vt=tt%j.width,fe=Math.floor(tt/j.width),ke=Ye,Oe=1;O.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,fe),z.texSubImage2D(O.TEXTURE_2D,0,vt,fe,ke,1,ve,Ce,j.data)}ie.clearUpdateRanges(),O.pixelStorei(O.UNPACK_ROW_LENGTH,Be),O.pixelStorei(O.UNPACK_SKIP_PIXELS,st),O.pixelStorei(O.UNPACK_SKIP_ROWS,ut)}}function Ve(ie,j,ve){let Ce=O.TEXTURE_2D;if(j.isDataArrayTexture||j.isCompressedArrayTexture)Ce=O.TEXTURE_2D_ARRAY;if(j.isData3DTexture)Ce=O.TEXTURE_3D;let Le=zt(ie,j),we=j.source;z.bindTexture(Ce,ie.__webglTexture,O.TEXTURE0+ve);let Qe=k.get(we);if(we.version!==Qe.__version||Le===!0){z.activeTexture(O.TEXTURE0+ve);let Be=bt.getPrimaries(bt.workingColorSpace),st=j.colorSpace===li?null:bt.getPrimaries(j.colorSpace),ut=j.colorSpace===li||Be===st?O.NONE:O.BROWSER_DEFAULT_WEBGL;O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment),O.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ue=se(j.image,!1,G.maxTextureSize);Ue=it(j,Ue);let Fe=H.convert(j.format,j.colorSpace),je=H.convert(j.type),tt=oe(j.internalFormat,Fe,je,j.colorSpace,j.isVideoTexture);mt(Ce,j);let Ye,vt=j.mipmaps,fe=j.isVideoTexture!==!0,ke=Qe.__version===void 0||Le===!0,Oe=we.dataReady,Je=pe(j,Ue);if(j.isDepthTexture){if(tt=le(j.format===oi,j.type),ke)if(fe)z.texStorage2D(O.TEXTURE_2D,1,tt,Ue.width,Ue.height);else z.texImage2D(O.TEXTURE_2D,0,tt,Ue.width,Ue.height,0,Fe,je,null)}else if(j.isDataTexture)if(vt.length>0){if(fe&&ke)z.texStorage2D(O.TEXTURE_2D,Je,tt,vt[0].width,vt[0].height);for(let Ne=0,Ae=vt.length;Ne<Ae;Ne++)if(Ye=vt[Ne],fe){if(Oe)z.texSubImage2D(O.TEXTURE_2D,Ne,0,0,Ye.width,Ye.height,Fe,je,Ye.data)}else z.texImage2D(O.TEXTURE_2D,Ne,tt,Ye.width,Ye.height,0,Fe,je,Ye.data);j.generateMipmaps=!1}else if(fe){if(ke)z.texStorage2D(O.TEXTURE_2D,Je,tt,Ue.width,Ue.height);if(Oe)Ie(j,Ue,Fe,je)}else z.texImage2D(O.TEXTURE_2D,0,tt,Ue.width,Ue.height,0,Fe,je,Ue.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){if(fe&&ke)z.texStorage3D(O.TEXTURE_2D_ARRAY,Je,tt,vt[0].width,vt[0].height,Ue.depth);for(let Ne=0,Ae=vt.length;Ne<Ae;Ne++)if(Ye=vt[Ne],j.format!==An)if(Fe!==null)if(fe){if(Oe)if(j.layerUpdates.size>0){let et=Co(Ye.width,Ye.height,j.format,j.type);for(let pt of j.layerUpdates){let Ft=Ye.data.subarray(pt*et/Ye.data.BYTES_PER_ELEMENT,(pt+1)*et/Ye.data.BYTES_PER_ELEMENT);z.compressedTexSubImage3D(O.TEXTURE_2D_ARRAY,Ne,0,0,pt,Ye.width,Ye.height,1,Fe,Ft)}j.clearLayerUpdates()}else z.compressedTexSubImage3D(O.TEXTURE_2D_ARRAY,Ne,0,0,0,Ye.width,Ye.height,Ue.depth,Fe,Ye.data)}else z.compressedTexImage3D(O.TEXTURE_2D_ARRAY,Ne,tt,Ye.width,Ye.height,Ue.depth,0,Ye.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Oe)z.texSubImage3D(O.TEXTURE_2D_ARRAY,Ne,0,0,0,Ye.width,Ye.height,Ue.depth,Fe,je,Ye.data)}else z.texImage3D(O.TEXTURE_2D_ARRAY,Ne,tt,Ye.width,Ye.height,Ue.depth,0,Fe,je,Ye.data)}else{if(fe&&ke)z.texStorage2D(O.TEXTURE_2D,Je,tt,vt[0].width,vt[0].height);for(let Ne=0,Ae=vt.length;Ne<Ae;Ne++)if(Ye=vt[Ne],j.format!==An)if(Fe!==null)if(fe){if(Oe)z.compressedTexSubImage2D(O.TEXTURE_2D,Ne,0,0,Ye.width,Ye.height,Fe,Ye.data)}else z.compressedTexImage2D(O.TEXTURE_2D,Ne,tt,Ye.width,Ye.height,0,Ye.data);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Oe)z.texSubImage2D(O.TEXTURE_2D,Ne,0,0,Ye.width,Ye.height,Fe,je,Ye.data)}else z.texImage2D(O.TEXTURE_2D,Ne,tt,Ye.width,Ye.height,0,Fe,je,Ye.data)}else if(j.isDataArrayTexture)if(fe){if(ke)z.texStorage3D(O.TEXTURE_2D_ARRAY,Je,tt,Ue.width,Ue.height,Ue.depth);if(Oe)if(j.layerUpdates.size>0){let Ne=Co(Ue.width,Ue.height,j.format,j.type);for(let Ae of j.layerUpdates){let et=Ue.data.subarray(Ae*Ne/Ue.data.BYTES_PER_ELEMENT,(Ae+1)*Ne/Ue.data.BYTES_PER_ELEMENT);z.texSubImage3D(O.TEXTURE_2D_ARRAY,0,0,0,Ae,Ue.width,Ue.height,1,Fe,je,et)}j.clearLayerUpdates()}else z.texSubImage3D(O.TEXTURE_2D_ARRAY,0,0,0,0,Ue.width,Ue.height,Ue.depth,Fe,je,Ue.data)}else z.texImage3D(O.TEXTURE_2D_ARRAY,0,tt,Ue.width,Ue.height,Ue.depth,0,Fe,je,Ue.data);else if(j.isData3DTexture)if(fe){if(ke)z.texStorage3D(O.TEXTURE_3D,Je,tt,Ue.width,Ue.height,Ue.depth);if(Oe)z.texSubImage3D(O.TEXTURE_3D,0,0,0,0,Ue.width,Ue.height,Ue.depth,Fe,je,Ue.data)}else z.texImage3D(O.TEXTURE_3D,0,tt,Ue.width,Ue.height,Ue.depth,0,Fe,je,Ue.data);else if(j.isFramebufferTexture){if(ke)if(fe)z.texStorage2D(O.TEXTURE_2D,Je,tt,Ue.width,Ue.height);else{let Ne=Ue.width,Ae=Ue.height;for(let et=0;et<Je;et++)z.texImage2D(O.TEXTURE_2D,et,tt,Ne,Ae,0,Fe,je,null),Ne>>=1,Ae>>=1}}else if(vt.length>0){if(fe&&ke){let Ne=Nt(vt[0]);z.texStorage2D(O.TEXTURE_2D,Je,tt,Ne.width,Ne.height)}for(let Ne=0,Ae=vt.length;Ne<Ae;Ne++)if(Ye=vt[Ne],fe){if(Oe)z.texSubImage2D(O.TEXTURE_2D,Ne,0,0,Fe,je,Ye)}else z.texImage2D(O.TEXTURE_2D,Ne,tt,Fe,je,Ye);j.generateMipmaps=!1}else if(fe){if(ke){let Ne=Nt(Ue);z.texStorage2D(O.TEXTURE_2D,Je,tt,Ne.width,Ne.height)}if(Oe)z.texSubImage2D(O.TEXTURE_2D,0,0,0,Fe,je,Ue)}else z.texImage2D(O.TEXTURE_2D,0,tt,Fe,je,Ue);if(K(j))J(Ce);if(Qe.__version=we.version,j.onUpdate)j.onUpdate(j)}ie.__version=j.version}function ze(ie,j,ve){if(j.image.length!==6)return;let Ce=zt(ie,j),Le=j.source;z.bindTexture(O.TEXTURE_CUBE_MAP,ie.__webglTexture,O.TEXTURE0+ve);let we=k.get(Le);if(Le.version!==we.__version||Ce===!0){z.activeTexture(O.TEXTURE0+ve);let Qe=bt.getPrimaries(bt.workingColorSpace),Be=j.colorSpace===li?null:bt.getPrimaries(j.colorSpace),st=j.colorSpace===li||Qe===Be?O.NONE:O.BROWSER_DEFAULT_WEBGL;O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment),O.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ut=j.isCompressedTexture||j.image[0].isCompressedTexture,Ue=j.image[0]&&j.image[0].isDataTexture,Fe=[];for(let Ae=0;Ae<6;Ae++){if(!ut&&!Ue)Fe[Ae]=se(j.image[Ae],!0,G.maxCubemapSize);else Fe[Ae]=Ue?j.image[Ae].image:j.image[Ae];Fe[Ae]=it(j,Fe[Ae])}let je=Fe[0],tt=H.convert(j.format,j.colorSpace),Ye=H.convert(j.type),vt=oe(j.internalFormat,tt,Ye,j.colorSpace),fe=j.isVideoTexture!==!0,ke=we.__version===void 0||Ce===!0,Oe=Le.dataReady,Je=pe(j,je);mt(O.TEXTURE_CUBE_MAP,j);let Ne;if(ut){if(fe&&ke)z.texStorage2D(O.TEXTURE_CUBE_MAP,Je,vt,je.width,je.height);for(let Ae=0;Ae<6;Ae++){Ne=Fe[Ae].mipmaps;for(let et=0;et<Ne.length;et++){let pt=Ne[et];if(j.format!==An)if(tt!==null)if(fe){if(Oe)z.compressedTexSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,pt.width,pt.height,tt,pt.data)}else z.compressedTexImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,vt,pt.width,pt.height,0,pt.data);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(fe){if(Oe)z.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,pt.width,pt.height,tt,Ye,pt.data)}else z.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,vt,pt.width,pt.height,0,tt,Ye,pt.data)}}}else{if(Ne=j.mipmaps,fe&&ke){if(Ne.length>0)Je++;let Ae=Nt(Fe[0]);z.texStorage2D(O.TEXTURE_CUBE_MAP,Je,vt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ue){if(fe){if(Oe)z.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Fe[Ae].width,Fe[Ae].height,tt,Ye,Fe[Ae].data)}else z.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,vt,Fe[Ae].width,Fe[Ae].height,0,tt,Ye,Fe[Ae].data);for(let et=0;et<Ne.length;et++){let Ft=Ne[et].image[Ae].image;if(fe){if(Oe)z.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,Ft.width,Ft.height,tt,Ye,Ft.data)}else z.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,vt,Ft.width,Ft.height,0,tt,Ye,Ft.data)}}else{if(fe){if(Oe)z.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,tt,Ye,Fe[Ae])}else z.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,vt,tt,Ye,Fe[Ae]);for(let et=0;et<Ne.length;et++){let pt=Ne[et];if(fe){if(Oe)z.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,tt,Ye,pt.image[Ae])}else z.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,vt,tt,Ye,pt.image[Ae])}}}if(K(j))J(O.TEXTURE_CUBE_MAP);if(we.__version=Le.version,j.onUpdate)j.onUpdate(j)}ie.__version=j.version}function ot(ie,j,ve,Ce,Le,we){let Qe=H.convert(ve.format,ve.colorSpace),Be=H.convert(ve.type),st=oe(ve.internalFormat,Qe,Be,ve.colorSpace),ut=k.get(j),Ue=k.get(ve);if(Ue.__renderTarget=j,!ut.__hasExternalTextures){let Fe=Math.max(1,j.width>>we),je=Math.max(1,j.height>>we);if(Le===O.TEXTURE_3D||Le===O.TEXTURE_2D_ARRAY)z.texImage3D(Le,we,st,Fe,je,j.depth,0,Qe,Be,null);else z.texImage2D(Le,we,st,Fe,je,0,Qe,Be,null)}if(z.bindFramebuffer(O.FRAMEBUFFER,ie),xt(j))V.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,Ce,Le,Ue.__webglTexture,0,Kt(j));else if(Le===O.TEXTURE_2D||Le>=O.TEXTURE_CUBE_MAP_POSITIVE_X&&Le<=O.TEXTURE_CUBE_MAP_NEGATIVE_Z)O.framebufferTexture2D(O.FRAMEBUFFER,Ce,Le,Ue.__webglTexture,we);z.bindFramebuffer(O.FRAMEBUFFER,null)}function lt(ie,j,ve){if(O.bindRenderbuffer(O.RENDERBUFFER,ie),j.depthBuffer){let Ce=j.depthTexture,Le=Ce&&Ce.isDepthTexture?Ce.type:null,we=le(j.stencilBuffer,Le),Qe=j.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;if(xt(j))V.renderbufferStorageMultisampleEXT(O.RENDERBUFFER,Kt(j),we,j.width,j.height);else if(ve)O.renderbufferStorageMultisample(O.RENDERBUFFER,Kt(j),we,j.width,j.height);else O.renderbufferStorage(O.RENDERBUFFER,we,j.width,j.height);O.framebufferRenderbuffer(O.FRAMEBUFFER,Qe,O.RENDERBUFFER,ie)}else{let Ce=j.textures;for(let Le=0;Le<Ce.length;Le++){let we=Ce[Le],Qe=H.convert(we.format,we.colorSpace),Be=H.convert(we.type),st=oe(we.internalFormat,Qe,Be,we.colorSpace);if(xt(j))V.renderbufferStorageMultisampleEXT(O.RENDERBUFFER,Kt(j),st,j.width,j.height);else if(ve)O.renderbufferStorageMultisample(O.RENDERBUFFER,Kt(j),st,j.width,j.height);else O.renderbufferStorage(O.RENDERBUFFER,st,j.width,j.height)}}O.bindRenderbuffer(O.RENDERBUFFER,null)}function ft(ie,j,ve){let Ce=j.isWebGLCubeRenderTarget===!0;if(z.bindFramebuffer(O.FRAMEBUFFER,ie),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Le=k.get(j.depthTexture);if(Le.__renderTarget=j,!Le.__webglTexture||j.depthTexture.image.width!==j.width||j.depthTexture.image.height!==j.height)j.depthTexture.image.width=j.width,j.depthTexture.image.height=j.height,j.depthTexture.needsUpdate=!0;if(Ce){if(Le.__webglInit===void 0)Le.__webglInit=!0,j.depthTexture.addEventListener("dispose",he);if(Le.__webglTexture===void 0){Le.__webglTexture=O.createTexture(),z.bindTexture(O.TEXTURE_CUBE_MAP,Le.__webglTexture),mt(O.TEXTURE_CUBE_MAP,j.depthTexture);let ut=H.convert(j.depthTexture.format),Ue=H.convert(j.depthTexture.type),Fe;if(j.depthTexture.format===ai)Fe=O.DEPTH_COMPONENT24;else if(j.depthTexture.format===oi)Fe=O.DEPTH24_STENCIL8;for(let je=0;je<6;je++)O.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Fe,j.width,j.height,0,ut,Ue,null)}}else De(j.depthTexture,0);let we=Le.__webglTexture,Qe=Kt(j),Be=Ce?O.TEXTURE_CUBE_MAP_POSITIVE_X+ve:O.TEXTURE_2D,st=j.depthTexture.format===oi?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;if(j.depthTexture.format===ai)if(xt(j))V.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,st,Be,we,0,Qe);else O.framebufferTexture2D(O.FRAMEBUFFER,st,Be,we,0);else if(j.depthTexture.format===oi)if(xt(j))V.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,st,Be,we,0,Qe);else O.framebufferTexture2D(O.FRAMEBUFFER,st,Be,we,0);else throw Error("Unknown depthTexture format")}function Wt(ie){let j=k.get(ie),ve=ie.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==ie.depthTexture){let Ce=ie.depthTexture;if(j.__depthDisposeCallback)j.__depthDisposeCallback();if(Ce){let Le=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,Ce.removeEventListener("dispose",Le)};Ce.addEventListener("dispose",Le),j.__depthDisposeCallback=Le}j.__boundDepthTexture=Ce}if(ie.depthTexture&&!j.__autoAllocateDepthBuffer)if(ve)for(let Ce=0;Ce<6;Ce++)ft(j.__webglFramebuffer[Ce],ie,Ce);else{let Ce=ie.texture.mipmaps;if(Ce&&Ce.length>0)ft(j.__webglFramebuffer[0],ie,0);else ft(j.__webglFramebuffer,ie,0)}else if(ve){j.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(z.bindFramebuffer(O.FRAMEBUFFER,j.__webglFramebuffer[Ce]),j.__webglDepthbuffer[Ce]===void 0)j.__webglDepthbuffer[Ce]=O.createRenderbuffer(),lt(j.__webglDepthbuffer[Ce],ie,!1);else{let Le=ie.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,we=j.__webglDepthbuffer[Ce];O.bindRenderbuffer(O.RENDERBUFFER,we),O.framebufferRenderbuffer(O.FRAMEBUFFER,Le,O.RENDERBUFFER,we)}}else{let Ce=ie.texture.mipmaps;if(Ce&&Ce.length>0)z.bindFramebuffer(O.FRAMEBUFFER,j.__webglFramebuffer[0]);else z.bindFramebuffer(O.FRAMEBUFFER,j.__webglFramebuffer);if(j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=O.createRenderbuffer(),lt(j.__webglDepthbuffer,ie,!1);else{let Le=ie.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,we=j.__webglDepthbuffer;O.bindRenderbuffer(O.RENDERBUFFER,we),O.framebufferRenderbuffer(O.FRAMEBUFFER,Le,O.RENDERBUFFER,we)}}z.bindFramebuffer(O.FRAMEBUFFER,null)}function Tt(ie,j,ve){let Ce=k.get(ie);if(j!==void 0)ot(Ce.__webglFramebuffer,ie,ie.texture,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,0);if(ve!==void 0)Wt(ie)}function Et(ie){let j=ie.texture,ve=k.get(ie),Ce=k.get(j);ie.addEventListener("dispose",ge);let Le=ie.textures,we=ie.isWebGLCubeRenderTarget===!0,Qe=Le.length>1;if(!Qe){if(Ce.__webglTexture===void 0)Ce.__webglTexture=O.createTexture();Ce.__version=j.version,W.memory.textures++}if(we){ve.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(j.mipmaps&&j.mipmaps.length>0){ve.__webglFramebuffer[Be]=[];for(let st=0;st<j.mipmaps.length;st++)ve.__webglFramebuffer[Be][st]=O.createFramebuffer()}else ve.__webglFramebuffer[Be]=O.createFramebuffer()}else{if(j.mipmaps&&j.mipmaps.length>0){ve.__webglFramebuffer=[];for(let Be=0;Be<j.mipmaps.length;Be++)ve.__webglFramebuffer[Be]=O.createFramebuffer()}else ve.__webglFramebuffer=O.createFramebuffer();if(Qe)for(let Be=0,st=Le.length;Be<st;Be++){let ut=k.get(Le[Be]);if(ut.__webglTexture===void 0)ut.__webglTexture=O.createTexture(),W.memory.textures++}if(ie.samples>0&&xt(ie)===!1){ve.__webglMultisampledFramebuffer=O.createFramebuffer(),ve.__webglColorRenderbuffer=[],z.bindFramebuffer(O.FRAMEBUFFER,ve.__webglMultisampledFramebuffer);for(let Be=0;Be<Le.length;Be++){let st=Le[Be];ve.__webglColorRenderbuffer[Be]=O.createRenderbuffer(),O.bindRenderbuffer(O.RENDERBUFFER,ve.__webglColorRenderbuffer[Be]);let ut=H.convert(st.format,st.colorSpace),Ue=H.convert(st.type),Fe=oe(st.internalFormat,ut,Ue,st.colorSpace,ie.isXRRenderTarget===!0),je=Kt(ie);O.renderbufferStorageMultisample(O.RENDERBUFFER,je,Fe,ie.width,ie.height),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Be,O.RENDERBUFFER,ve.__webglColorRenderbuffer[Be])}if(O.bindRenderbuffer(O.RENDERBUFFER,null),ie.depthBuffer)ve.__webglDepthRenderbuffer=O.createRenderbuffer(),lt(ve.__webglDepthRenderbuffer,ie,!0);z.bindFramebuffer(O.FRAMEBUFFER,null)}}if(we){z.bindTexture(O.TEXTURE_CUBE_MAP,Ce.__webglTexture),mt(O.TEXTURE_CUBE_MAP,j);for(let Be=0;Be<6;Be++)if(j.mipmaps&&j.mipmaps.length>0)for(let st=0;st<j.mipmaps.length;st++)ot(ve.__webglFramebuffer[Be][st],ie,j,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st);else ot(ve.__webglFramebuffer[Be],ie,j,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);if(K(j))J(O.TEXTURE_CUBE_MAP);z.unbindTexture()}else if(Qe){for(let Be=0,st=Le.length;Be<st;Be++){let ut=Le[Be],Ue=k.get(ut),Fe=O.TEXTURE_2D;if(ie.isWebGL3DRenderTarget||ie.isWebGLArrayRenderTarget)Fe=ie.isWebGL3DRenderTarget?O.TEXTURE_3D:O.TEXTURE_2D_ARRAY;if(z.bindTexture(Fe,Ue.__webglTexture),mt(Fe,ut),ot(ve.__webglFramebuffer,ie,ut,O.COLOR_ATTACHMENT0+Be,Fe,0),K(ut))J(Fe)}z.unbindTexture()}else{let Be=O.TEXTURE_2D;if(ie.isWebGL3DRenderTarget||ie.isWebGLArrayRenderTarget)Be=ie.isWebGL3DRenderTarget?O.TEXTURE_3D:O.TEXTURE_2D_ARRAY;if(z.bindTexture(Be,Ce.__webglTexture),mt(Be,j),j.mipmaps&&j.mipmaps.length>0)for(let st=0;st<j.mipmaps.length;st++)ot(ve.__webglFramebuffer[st],ie,j,O.COLOR_ATTACHMENT0,Be,st);else ot(ve.__webglFramebuffer,ie,j,O.COLOR_ATTACHMENT0,Be,0);if(K(j))J(Be);z.unbindTexture()}if(ie.depthBuffer)Wt(ie)}function Lt(ie){let j=ie.textures;for(let ve=0,Ce=j.length;ve<Ce;ve++){let Le=j[ve];if(K(Le)){let we=ce(ie),Qe=k.get(Le).__webglTexture;z.bindTexture(we,Qe),J(we),z.unbindTexture()}}}let yt=[],Xt=[];function ue(ie){if(ie.samples>0){if(xt(ie)===!1){let{textures:j,width:ve,height:Ce}=ie,Le=O.COLOR_BUFFER_BIT,we=ie.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,Qe=k.get(ie),Be=j.length>1;if(Be)for(let ut=0;ut<j.length;ut++)z.bindFramebuffer(O.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ut,O.RENDERBUFFER,null),z.bindFramebuffer(O.FRAMEBUFFER,Qe.__webglFramebuffer),O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0+ut,O.TEXTURE_2D,null,0);z.bindFramebuffer(O.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer);let st=ie.texture.mipmaps;if(st&&st.length>0)z.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer[0]);else z.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let ut=0;ut<j.length;ut++){if(ie.resolveDepthBuffer){if(ie.depthBuffer)Le|=O.DEPTH_BUFFER_BIT;if(ie.stencilBuffer&&ie.resolveStencilBuffer)Le|=O.STENCIL_BUFFER_BIT}if(Be){O.framebufferRenderbuffer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.RENDERBUFFER,Qe.__webglColorRenderbuffer[ut]);let Ue=k.get(j[ut]).__webglTexture;O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue,0)}if(O.blitFramebuffer(0,0,ve,Ce,0,0,ve,Ce,Le,O.NEAREST),X===!0){if(yt.length=0,Xt.length=0,yt.push(O.COLOR_ATTACHMENT0+ut),ie.depthBuffer&&ie.resolveDepthBuffer===!1)yt.push(we),Xt.push(we),O.invalidateFramebuffer(O.DRAW_FRAMEBUFFER,Xt);O.invalidateFramebuffer(O.READ_FRAMEBUFFER,yt)}}if(z.bindFramebuffer(O.READ_FRAMEBUFFER,null),z.bindFramebuffer(O.DRAW_FRAMEBUFFER,null),Be)for(let ut=0;ut<j.length;ut++){z.bindFramebuffer(O.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ut,O.RENDERBUFFER,Qe.__webglColorRenderbuffer[ut]);let Ue=k.get(j[ut]).__webglTexture;z.bindFramebuffer(O.FRAMEBUFFER,Qe.__webglFramebuffer),O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0+ut,O.TEXTURE_2D,Ue,0)}z.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(ie.depthBuffer&&ie.resolveDepthBuffer===!1&&X){let j=ie.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;O.invalidateFramebuffer(O.DRAW_FRAMEBUFFER,[j])}}}function Kt(ie){return Math.min(G.maxSamples,ie.samples)}function xt(ie){let j=k.get(ie);return ie.samples>0&&B.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function Bt(ie){let j=W.render.frame;if(Y.get(ie)!==j)Y.set(ie,j),ie.update()}function it(ie,j){let{colorSpace:ve,format:Ce,type:Le}=ie;if(ie.isCompressedTexture===!0||ie.isVideoTexture===!0)return j;if(ve!==us&&ve!==li)if(bt.getTransfer(ve)===Ut){if(Ce!==An||Le!==Tn)ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ct("WebGLTextures: Unsupported texture color space:",ve);return j}function Nt(ie){if(typeof HTMLImageElement<"u"&&ie instanceof HTMLImageElement)q.width=ie.naturalWidth||ie.width,q.height=ie.naturalHeight||ie.height;else if(typeof VideoFrame<"u"&&ie instanceof VideoFrame)q.width=ie.displayWidth,q.height=ie.displayHeight;else q.width=ie.width,q.height=ie.height;return q}this.allocateTextureUnit=Re,this.resetTextureUnits=Me,this.setTexture2D=De,this.setTexture2DArray=Ee,this.setTexture3D=Te,this.setTextureCube=Pe,this.rebindTextures=Tt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return z.buffers.depth.getReversed()}}function Am(O,B){function z(k,G=li){let H,W=bt.getTransfer(G);if(k===Tn)return O.UNSIGNED_BYTE;if(k===_a)return O.UNSIGNED_SHORT_4_4_4_4;if(k===xa)return O.UNSIGNED_SHORT_5_5_5_1;if(k===nc)return O.UNSIGNED_INT_5_9_9_9_REV;if(k===ic)return O.UNSIGNED_INT_10F_11F_11F_REV;if(k===ec)return O.BYTE;if(k===tc)return O.SHORT;if(k===hs)return O.UNSIGNED_SHORT;if(k===ga)return O.INT;if(k===Jn)return O.UNSIGNED_INT;if(k===Bn)return O.FLOAT;if(k===sn)return O.HALF_FLOAT;if(k===sc)return O.ALPHA;if(k===rc)return O.RGB;if(k===An)return O.RGBA;if(k===ai)return O.DEPTH_COMPONENT;if(k===oi)return O.DEPTH_STENCIL;if(k===ac)return O.RED;if(k===va)return O.RED_INTEGER;if(k===Hi)return O.RG;if(k===ya)return O.RG_INTEGER;if(k===Sa)return O.RGBA_INTEGER;if(k===cr||k===hr||k===ur||k===dr)if(W===Ut)if(H=B.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(k===cr)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(k===hr)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(k===ur)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(k===dr)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=B.get("WEBGL_compressed_texture_s3tc"),H!==null){if(k===cr)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(k===hr)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(k===ur)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(k===dr)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(k===Ma||k===ba||k===Ta||k===Aa)if(H=B.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(k===Ma)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(k===ba)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(k===Ta)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(k===Aa)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(k===Ea||k===wa||k===Ca||k===Ra||k===Ia||k===Pa||k===La)if(H=B.get("WEBGL_compressed_texture_etc"),H!==null){if(k===Ea||k===wa)return W===Ut?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(k===Ca)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if(k===Ra)return H.COMPRESSED_R11_EAC;if(k===Ia)return H.COMPRESSED_SIGNED_R11_EAC;if(k===Pa)return H.COMPRESSED_RG11_EAC;if(k===La)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if(k===Da||k===Ua||k===Na||k===Fa||k===Oa||k===Ba||k===za||k===ka||k===Ga||k===Ha||k===Va||k===Wa||k===Xa||k===qa)if(H=B.get("WEBGL_compressed_texture_astc"),H!==null){if(k===Da)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(k===Ua)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(k===Na)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(k===Fa)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(k===Oa)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(k===Ba)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(k===za)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(k===ka)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(k===Ga)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(k===Ha)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(k===Va)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(k===Wa)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(k===Xa)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(k===qa)return W===Ut?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(k===Ya||k===Za||k===Ja)if(H=B.get("EXT_texture_compression_bptc"),H!==null){if(k===Ya)return W===Ut?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(k===Za)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(k===Ja)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(k===$a||k===Ka||k===Qa||k===ja)if(H=B.get("EXT_texture_compression_rgtc"),H!==null){if(k===$a)return H.COMPRESSED_RED_RGTC1_EXT;if(k===Ka)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(k===Qa)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(k===ja)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(k===Gi)return O.UNSIGNED_INT_24_8;return O[k]!==void 0?O[k]:null}return{convert:z}}var Em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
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

}`;class th{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(O,B){if(this.texture===null){let z=new Mr(O.texture);if(O.depthNear!==B.depthNear||O.depthFar!==B.depthFar)this.depthNear=O.depthNear,this.depthFar=O.depthFar;this.texture=z}}getMesh(O){if(this.texture!==null){if(this.mesh===null){let B=O.cameras[0].viewport,z=new o({vertexShader:Em,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:B.z},depthHeight:{value:B.w}}});this.mesh=new c(new _s(20,20),z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nh extends $n{constructor(O,B){super();let z=this,k=null,G=1,H=null,W="local-floor",V=1,X=null,q=null,Y=null,Z=null,Q=null,ee=null,ne=typeof XRWebGLBinding<"u",se=new th,K={},J=B.getContextAttributes(),ce=null,oe=null,le=[],pe=[],he=new n,ge=null,_e=new l;_e.viewport=new Gt;let ae=new l;ae.viewport=new Gt;let re=[_e,ae],de=new Ao,Me=null,Re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ie){let Ve=le[Ie];if(Ve===void 0)Ve=new ms,le[Ie]=Ve;return Ve.getTargetRaySpace()},this.getControllerGrip=function(Ie){let Ve=le[Ie];if(Ve===void 0)Ve=new ms,le[Ie]=Ve;return Ve.getGripSpace()},this.getHand=function(Ie){let Ve=le[Ie];if(Ve===void 0)Ve=new ms,le[Ie]=Ve;return Ve.getHandSpace()};function be(Ie){let Ve=pe.indexOf(Ie.inputSource);if(Ve===-1)return;let ze=le[Ve];if(ze!==void 0)ze.update(Ie.inputSource,Ie.frame,X||H),ze.dispatchEvent({type:Ie.type,data:Ie.inputSource})}function De(){k.removeEventListener("select",be),k.removeEventListener("selectstart",be),k.removeEventListener("selectend",be),k.removeEventListener("squeeze",be),k.removeEventListener("squeezestart",be),k.removeEventListener("squeezeend",be),k.removeEventListener("end",De),k.removeEventListener("inputsourceschange",Ee);for(let Ie=0;Ie<le.length;Ie++){let Ve=pe[Ie];if(Ve===null)continue;pe[Ie]=null,le[Ie].disconnect(Ve)}Me=null,Re=null,se.reset();for(let Ie in K)delete K[Ie];O.setRenderTarget(ce),Q=null,Z=null,Y=null,k=null,oe=null,Pt.stop(),z.isPresenting=!1,O.setPixelRatio(ge),O.setSize(he.width,he.height,!1),z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ie){if(G=Ie,z.isPresenting===!0)ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ie){if(W=Ie,z.isPresenting===!0)ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||H},this.setReferenceSpace=function(Ie){X=Ie},this.getBaseLayer=function(){return Z!==null?Z:Q},this.getBinding=function(){if(Y===null&&ne)Y=new XRWebGLBinding(k,B);return Y},this.getFrame=function(){return ee},this.getSession=function(){return k},this.setSession=async function(Ie){if(k=Ie,k!==null){if(ce=O.getRenderTarget(),k.addEventListener("select",be),k.addEventListener("selectstart",be),k.addEventListener("selectend",be),k.addEventListener("squeeze",be),k.addEventListener("squeezestart",be),k.addEventListener("squeezeend",be),k.addEventListener("end",De),k.addEventListener("inputsourceschange",Ee),J.xrCompatible!==!0)await B.makeXRCompatible();if(ge=O.getPixelRatio(),O.getSize(he),!(ne&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ze={antialias:J.antialias,alpha:!0,depth:J.depth,stencil:J.stencil,framebufferScaleFactor:G};Q=new XRWebGLLayer(k,B,ze),k.updateRenderState({baseLayer:Q}),O.setPixelRatio(1),O.setSize(Q.framebufferWidth,Q.framebufferHeight,!1),oe=new $t(Q.framebufferWidth,Q.framebufferHeight,{format:An,type:Tn,colorSpace:O.outputColorSpace,stencilBuffer:J.stencil,resolveDepthBuffer:Q.ignoreDepthValues===!1,resolveStencilBuffer:Q.ignoreDepthValues===!1})}else{let ze=null,ot=null,lt=null;if(J.depth)lt=J.stencil?B.DEPTH24_STENCIL8:B.DEPTH_COMPONENT24,ze=J.stencil?oi:ai,ot=J.stencil?Gi:Jn;let ft={colorFormat:B.RGBA8,depthFormat:lt,scaleFactor:G};Y=this.getBinding(),Z=Y.createProjectionLayer(ft),k.updateRenderState({layers:[Z]}),O.setPixelRatio(1),O.setSize(Z.textureWidth,Z.textureHeight,!1),oe=new $t(Z.textureWidth,Z.textureHeight,{format:An,type:Tn,depthTexture:new ui(Z.textureWidth,Z.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:J.stencil,colorSpace:O.outputColorSpace,samples:J.antialias?4:0,resolveDepthBuffer:Z.ignoreDepthValues===!1,resolveStencilBuffer:Z.ignoreDepthValues===!1})}oe.isXRRenderTarget=!0,this.setFoveation(V),X=null,H=await k.requestReferenceSpace(W),Pt.setContext(k),Pt.start(),z.isPresenting=!0,z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(k!==null)return k.environmentBlendMode},this.getDepthTexture=function(){return se.getDepthTexture()};function Ee(Ie){for(let Ve=0;Ve<Ie.removed.length;Ve++){let ze=Ie.removed[Ve],ot=pe.indexOf(ze);if(ot>=0)pe[ot]=null,le[ot].disconnect(ze)}for(let Ve=0;Ve<Ie.added.length;Ve++){let ze=Ie.added[Ve],ot=pe.indexOf(ze);if(ot===-1){for(let ft=0;ft<le.length;ft++)if(ft>=pe.length){pe.push(ze),ot=ft;break}else if(pe[ft]===null){pe[ft]=ze,ot=ft;break}if(ot===-1)break}let lt=le[ot];if(lt)lt.connect(ze)}}let Te=new e,Pe=new e;function qe(Ie,Ve,ze){Te.setFromMatrixPosition(Ve.matrixWorld),Pe.setFromMatrixPosition(ze.matrixWorld);let ot=Te.distanceTo(Pe),lt=Ve.projectionMatrix.elements,ft=ze.projectionMatrix.elements,Wt=lt[14]/(lt[10]-1),Tt=lt[14]/(lt[10]+1),Et=(lt[9]+1)/lt[5],Lt=(lt[9]-1)/lt[5],yt=(lt[8]-1)/lt[0],Xt=(ft[8]+1)/ft[0],ue=Wt*yt,Kt=Wt*Xt,xt=ot/(-yt+Xt),Bt=xt*-yt;if(Ve.matrixWorld.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.translateX(Bt),Ie.translateZ(xt),Ie.matrixWorld.compose(Ie.position,Ie.quaternion,Ie.scale),Ie.matrixWorldInverse.copy(Ie.matrixWorld).invert(),lt[10]===-1)Ie.projectionMatrix.copy(Ve.projectionMatrix),Ie.projectionMatrixInverse.copy(Ve.projectionMatrixInverse);else{let it=Wt+xt,Nt=Tt+xt,ie=ue-Bt,j=Kt+(ot-Bt),ve=Et*Tt/Nt*it,Ce=Lt*Tt/Nt*it;Ie.projectionMatrix.makePerspective(ie,j,ve,Ce,it,Nt),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert()}}function Ge(Ie,Ve){if(Ve===null)Ie.matrixWorld.copy(Ie.matrix);else Ie.matrixWorld.multiplyMatrices(Ve.matrixWorld,Ie.matrix);Ie.matrixWorldInverse.copy(Ie.matrixWorld).invert()}this.updateCamera=function(Ie){if(k===null)return;let{near:Ve,far:ze}=Ie;if(se.texture!==null){if(se.depthNear>0)Ve=se.depthNear;if(se.depthFar>0)ze=se.depthFar}if(de.near=ae.near=_e.near=Ve,de.far=ae.far=_e.far=ze,Me!==de.near||Re!==de.far)k.updateRenderState({depthNear:de.near,depthFar:de.far}),Me=de.near,Re=de.far;de.layers.mask=Ie.layers.mask|6,_e.layers.mask=de.layers.mask&3,ae.layers.mask=de.layers.mask&5;let ot=Ie.parent,lt=de.cameras;Ge(de,ot);for(let ft=0;ft<lt.length;ft++)Ge(lt[ft],ot);if(lt.length===2)qe(de,_e,ae);else de.projectionMatrix.copy(_e.projectionMatrix);Ke(Ie,de,ot)};function Ke(Ie,Ve,ze){if(ze===null)Ie.matrix.copy(Ve.matrixWorld);else Ie.matrix.copy(ze.matrixWorld),Ie.matrix.invert(),Ie.matrix.multiply(Ve.matrixWorld);if(Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.updateMatrixWorld(!0),Ie.projectionMatrix.copy(Ve.projectionMatrix),Ie.projectionMatrixInverse.copy(Ve.projectionMatrixInverse),Ie.isPerspectiveCamera)Ie.fov=Js*2*Math.atan(1/Ie.projectionMatrix.elements[5]),Ie.zoom=1}this.getCamera=function(){return de},this.getFoveation=function(){if(Z===null&&Q===null)return;return V},this.setFoveation=function(Ie){if(V=Ie,Z!==null)Z.fixedFoveation=Ie;if(Q!==null&&Q.fixedFoveation!==void 0)Q.fixedFoveation=Ie},this.hasDepthSensing=function(){return se.texture!==null},this.getDepthSensingMesh=function(){return se.getMesh(de)},this.getCameraTexture=function(Ie){return K[Ie]};let mt=null;function zt(Ie,Ve){if(q=Ve.getViewerPose(X||H),ee=Ve,q!==null){let ze=q.views;if(Q!==null)O.setRenderTargetFramebuffer(oe,Q.framebuffer),O.setRenderTarget(oe);let ot=!1;if(ze.length!==de.cameras.length)de.cameras.length=0,ot=!0;for(let Tt=0;Tt<ze.length;Tt++){let Et=ze[Tt],Lt=null;if(Q!==null)Lt=Q.getViewport(Et);else{let Xt=Y.getViewSubImage(Z,Et);if(Lt=Xt.viewport,Tt===0)O.setRenderTargetTextures(oe,Xt.colorTexture,Xt.depthStencilTexture),O.setRenderTarget(oe)}let yt=re[Tt];if(yt===void 0)yt=new l,yt.layers.enable(Tt),yt.viewport=new Gt,re[Tt]=yt;if(yt.matrix.fromArray(Et.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Et.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Tt===0)de.matrix.copy(yt.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale);if(ot===!0)de.cameras.push(yt)}let lt=k.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&k.depthUsage=="gpu-optimized"&&ne){Y=z.getBinding();let Tt=Y.getDepthInformation(ze[0]);if(Tt&&Tt.isValid&&Tt.texture)se.init(Tt,k.renderState)}if(lt&&lt.includes("camera-access")&&ne){O.state.unbindTexture(),Y=z.getBinding();for(let Tt=0;Tt<ze.length;Tt++){let Et=ze[Tt].camera;if(Et){let Lt=K[Et];if(!Lt)Lt=new Mr,K[Et]=Lt;let yt=Y.getCameraImage(Et);Lt.sourceTexture=yt}}}}for(let ze=0;ze<le.length;ze++){let ot=pe[ze],lt=le[ze];if(ot!==null&&lt!==void 0)lt.update(ot,Ve,X||H)}if(mt)mt(Ie,Ve);if(Ve.detectedPlanes)z.dispatchEvent({type:"planesdetected",data:Ve});ee=null}let Pt=new Xc;Pt.setAnimationLoop(zt),this.setAnimationLoop=function(Ie){mt=Ie},this.dispose=function(){}}}var gi=new Sn,Cm=new i;function Rm(O,B){function z(K,J){if(K.matrixAutoUpdate===!0)K.updateMatrix();J.value.copy(K.matrix)}function k(K,J){if(J.color.getRGB(K.fogColor.value,lo(O)),J.isFog)K.fogNear.value=J.near,K.fogFar.value=J.far;else if(J.isFogExp2)K.fogDensity.value=J.density}function G(K,J,ce,oe,le){if(J.isMeshBasicMaterial)H(K,J);else if(J.isMeshLambertMaterial)H(K,J);else if(J.isMeshToonMaterial)H(K,J),Z(K,J);else if(J.isMeshPhongMaterial)H(K,J),Y(K,J);else if(J.isMeshStandardMaterial){if(H(K,J),Q(K,J),J.isMeshPhysicalMaterial)ee(K,J,le)}else if(J.isMeshMatcapMaterial)H(K,J),ne(K,J);else if(J.isMeshDepthMaterial)H(K,J);else if(J.isMeshDistanceMaterial)H(K,J),se(K,J);else if(J.isMeshNormalMaterial)H(K,J);else if(J.isLineBasicMaterial){if(W(K,J),J.isLineDashedMaterial)V(K,J)}else if(J.isPointsMaterial)X(K,J,ce,oe);else if(J.isSpriteMaterial)q(K,J);else if(J.isShadowMaterial)K.color.value.copy(J.color),K.opacity.value=J.opacity;else if(J.isShaderMaterial)J.uniformsNeedUpdate=!1}function H(K,J){if(K.opacity.value=J.opacity,J.color)K.diffuse.value.copy(J.color);if(J.emissive)K.emissive.value.copy(J.emissive).multiplyScalar(J.emissiveIntensity);if(J.map)K.map.value=J.map,z(J.map,K.mapTransform);if(J.alphaMap)K.alphaMap.value=J.alphaMap,z(J.alphaMap,K.alphaMapTransform);if(J.bumpMap){if(K.bumpMap.value=J.bumpMap,z(J.bumpMap,K.bumpMapTransform),K.bumpScale.value=J.bumpScale,J.side===dn)K.bumpScale.value*=-1}if(J.normalMap){if(K.normalMap.value=J.normalMap,z(J.normalMap,K.normalMapTransform),K.normalScale.value.copy(J.normalScale),J.side===dn)K.normalScale.value.negate()}if(J.displacementMap)K.displacementMap.value=J.displacementMap,z(J.displacementMap,K.displacementMapTransform),K.displacementScale.value=J.displacementScale,K.displacementBias.value=J.displacementBias;if(J.emissiveMap)K.emissiveMap.value=J.emissiveMap,z(J.emissiveMap,K.emissiveMapTransform);if(J.specularMap)K.specularMap.value=J.specularMap,z(J.specularMap,K.specularMapTransform);if(J.alphaTest>0)K.alphaTest.value=J.alphaTest;let ce=B.get(J),{envMap:oe,envMapRotation:le}=ce;if(oe){if(K.envMap.value=oe,gi.copy(le),gi.x*=-1,gi.y*=-1,gi.z*=-1,oe.isCubeTexture&&oe.isRenderTargetTexture===!1)gi.y*=-1,gi.z*=-1;K.envMapRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(gi)),K.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1,K.reflectivity.value=J.reflectivity,K.ior.value=J.ior,K.refractionRatio.value=J.refractionRatio}if(J.lightMap)K.lightMap.value=J.lightMap,K.lightMapIntensity.value=J.lightMapIntensity,z(J.lightMap,K.lightMapTransform);if(J.aoMap)K.aoMap.value=J.aoMap,K.aoMapIntensity.value=J.aoMapIntensity,z(J.aoMap,K.aoMapTransform)}function W(K,J){if(K.diffuse.value.copy(J.color),K.opacity.value=J.opacity,J.map)K.map.value=J.map,z(J.map,K.mapTransform)}function V(K,J){K.dashSize.value=J.dashSize,K.totalSize.value=J.dashSize+J.gapSize,K.scale.value=J.scale}function X(K,J,ce,oe){if(K.diffuse.value.copy(J.color),K.opacity.value=J.opacity,K.size.value=J.size*ce,K.scale.value=oe*0.5,J.map)K.map.value=J.map,z(J.map,K.uvTransform);if(J.alphaMap)K.alphaMap.value=J.alphaMap,z(J.alphaMap,K.alphaMapTransform);if(J.alphaTest>0)K.alphaTest.value=J.alphaTest}function q(K,J){if(K.diffuse.value.copy(J.color),K.opacity.value=J.opacity,K.rotation.value=J.rotation,J.map)K.map.value=J.map,z(J.map,K.mapTransform);if(J.alphaMap)K.alphaMap.value=J.alphaMap,z(J.alphaMap,K.alphaMapTransform);if(J.alphaTest>0)K.alphaTest.value=J.alphaTest}function Y(K,J){K.specular.value.copy(J.specular),K.shininess.value=Math.max(J.shininess,0.0001)}function Z(K,J){if(J.gradientMap)K.gradientMap.value=J.gradientMap}function Q(K,J){if(K.metalness.value=J.metalness,J.metalnessMap)K.metalnessMap.value=J.metalnessMap,z(J.metalnessMap,K.metalnessMapTransform);if(K.roughness.value=J.roughness,J.roughnessMap)K.roughnessMap.value=J.roughnessMap,z(J.roughnessMap,K.roughnessMapTransform);if(J.envMap)K.envMapIntensity.value=J.envMapIntensity}function ee(K,J,ce){if(K.ior.value=J.ior,J.sheen>0){if(K.sheenColor.value.copy(J.sheenColor).multiplyScalar(J.sheen),K.sheenRoughness.value=J.sheenRoughness,J.sheenColorMap)K.sheenColorMap.value=J.sheenColorMap,z(J.sheenColorMap,K.sheenColorMapTransform);if(J.sheenRoughnessMap)K.sheenRoughnessMap.value=J.sheenRoughnessMap,z(J.sheenRoughnessMap,K.sheenRoughnessMapTransform)}if(J.clearcoat>0){if(K.clearcoat.value=J.clearcoat,K.clearcoatRoughness.value=J.clearcoatRoughness,J.clearcoatMap)K.clearcoatMap.value=J.clearcoatMap,z(J.clearcoatMap,K.clearcoatMapTransform);if(J.clearcoatRoughnessMap)K.clearcoatRoughnessMap.value=J.clearcoatRoughnessMap,z(J.clearcoatRoughnessMap,K.clearcoatRoughnessMapTransform);if(J.clearcoatNormalMap){if(K.clearcoatNormalMap.value=J.clearcoatNormalMap,z(J.clearcoatNormalMap,K.clearcoatNormalMapTransform),K.clearcoatNormalScale.value.copy(J.clearcoatNormalScale),J.side===dn)K.clearcoatNormalScale.value.negate()}}if(J.dispersion>0)K.dispersion.value=J.dispersion;if(J.iridescence>0){if(K.iridescence.value=J.iridescence,K.iridescenceIOR.value=J.iridescenceIOR,K.iridescenceThicknessMinimum.value=J.iridescenceThicknessRange[0],K.iridescenceThicknessMaximum.value=J.iridescenceThicknessRange[1],J.iridescenceMap)K.iridescenceMap.value=J.iridescenceMap,z(J.iridescenceMap,K.iridescenceMapTransform);if(J.iridescenceThicknessMap)K.iridescenceThicknessMap.value=J.iridescenceThicknessMap,z(J.iridescenceThicknessMap,K.iridescenceThicknessMapTransform)}if(J.transmission>0){if(K.transmission.value=J.transmission,K.transmissionSamplerMap.value=ce.texture,K.transmissionSamplerSize.value.set(ce.width,ce.height),J.transmissionMap)K.transmissionMap.value=J.transmissionMap,z(J.transmissionMap,K.transmissionMapTransform);if(K.thickness.value=J.thickness,J.thicknessMap)K.thicknessMap.value=J.thicknessMap,z(J.thicknessMap,K.thicknessMapTransform);K.attenuationDistance.value=J.attenuationDistance,K.attenuationColor.value.copy(J.attenuationColor)}if(J.anisotropy>0){if(K.anisotropyVector.value.set(J.anisotropy*Math.cos(J.anisotropyRotation),J.anisotropy*Math.sin(J.anisotropyRotation)),J.anisotropyMap)K.anisotropyMap.value=J.anisotropyMap,z(J.anisotropyMap,K.anisotropyMapTransform)}if(K.specularIntensity.value=J.specularIntensity,K.specularColor.value.copy(J.specularColor),J.specularColorMap)K.specularColorMap.value=J.specularColorMap,z(J.specularColorMap,K.specularColorMapTransform);if(J.specularIntensityMap)K.specularIntensityMap.value=J.specularIntensityMap,z(J.specularIntensityMap,K.specularIntensityMapTransform)}function ne(K,J){if(J.matcap)K.matcap.value=J.matcap}function se(K,J){let ce=B.get(J).light;K.referencePosition.value.setFromMatrixPosition(ce.matrixWorld),K.nearDistance.value=ce.shadow.camera.near,K.farDistance.value=ce.shadow.camera.far}return{refreshFogUniforms:k,refreshMaterialUniforms:G}}function Im(O,B,z,k){let G={},H={},W=[],V=O.getParameter(O.MAX_UNIFORM_BUFFER_BINDINGS);function X(ce,oe){let le=oe.program;k.uniformBlockBinding(ce,le)}function q(ce,oe){let le=G[ce.id];if(le===void 0)ne(ce),le=Y(ce),G[ce.id]=le,ce.addEventListener("dispose",K);let pe=oe.program;k.updateUBOMapping(ce,pe);let he=B.render.frame;if(H[ce.id]!==he)Q(ce),H[ce.id]=he}function Y(ce){let oe=Z();ce.__bindingPointIndex=oe;let le=O.createBuffer(),{__size:pe,usage:he}=ce;return O.bindBuffer(O.UNIFORM_BUFFER,le),O.bufferData(O.UNIFORM_BUFFER,pe,he),O.bindBuffer(O.UNIFORM_BUFFER,null),O.bindBufferBase(O.UNIFORM_BUFFER,oe,le),le}function Z(){for(let ce=0;ce<V;ce++)if(W.indexOf(ce)===-1)return W.push(ce),ce;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function Q(ce){let oe=G[ce.id],{uniforms:le,__cache:pe}=ce;O.bindBuffer(O.UNIFORM_BUFFER,oe);for(let he=0,ge=le.length;he<ge;he++){let _e=Array.isArray(le[he])?le[he]:[le[he]];for(let ae=0,re=_e.length;ae<re;ae++){let de=_e[ae];if(ee(de,he,ae,pe)===!0){let Me=de.__offset,Re=Array.isArray(de.value)?de.value:[de.value],be=0;for(let De=0;De<Re.length;De++){let Ee=Re[De],Te=se(Ee);if(typeof Ee==="number"||typeof Ee==="boolean")de.__data[0]=Ee,O.bufferSubData(O.UNIFORM_BUFFER,Me+be,de.__data);else if(Ee.isMatrix3)de.__data[0]=Ee.elements[0],de.__data[1]=Ee.elements[1],de.__data[2]=Ee.elements[2],de.__data[3]=0,de.__data[4]=Ee.elements[3],de.__data[5]=Ee.elements[4],de.__data[6]=Ee.elements[5],de.__data[7]=0,de.__data[8]=Ee.elements[6],de.__data[9]=Ee.elements[7],de.__data[10]=Ee.elements[8],de.__data[11]=0;else Ee.toArray(de.__data,be),be+=Te.storage/Float32Array.BYTES_PER_ELEMENT}O.bufferSubData(O.UNIFORM_BUFFER,Me,de.__data)}}}O.bindBuffer(O.UNIFORM_BUFFER,null)}function ee(ce,oe,le,pe){let he=ce.value,ge=oe+"_"+le;if(pe[ge]===void 0){if(typeof he==="number"||typeof he==="boolean")pe[ge]=he;else pe[ge]=he.clone();return!0}else{let _e=pe[ge];if(typeof he==="number"||typeof he==="boolean"){if(_e!==he)return pe[ge]=he,!0}else if(_e.equals(he)===!1)return _e.copy(he),!0}return!1}function ne(ce){let oe=ce.uniforms,le=0,pe=16;for(let ge=0,_e=oe.length;ge<_e;ge++){let ae=Array.isArray(oe[ge])?oe[ge]:[oe[ge]];for(let re=0,de=ae.length;re<de;re++){let Me=ae[re],Re=Array.isArray(Me.value)?Me.value:[Me.value];for(let be=0,De=Re.length;be<De;be++){let Ee=Re[be],Te=se(Ee),Pe=le%pe,qe=Pe%Te.boundary,Ge=Pe+qe;if(le+=qe,Ge!==0&&pe-Ge<Te.storage)le+=pe-Ge;Me.__data=new Float32Array(Te.storage/Float32Array.BYTES_PER_ELEMENT),Me.__offset=le,le+=Te.storage}}}let he=le%pe;if(he>0)le+=pe-he;return ce.__size=le,ce.__cache={},this}function se(ce){let oe={boundary:0,storage:0};if(typeof ce==="number"||typeof ce==="boolean")oe.boundary=4,oe.storage=4;else if(ce.isVector2)oe.boundary=8,oe.storage=8;else if(ce.isVector3||ce.isColor)oe.boundary=16,oe.storage=12;else if(ce.isVector4)oe.boundary=16,oe.storage=16;else if(ce.isMatrix3)oe.boundary=48,oe.storage=48;else if(ce.isMatrix4)oe.boundary=64,oe.storage=64;else if(ce.isTexture)ht("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else ht("WebGLRenderer: Unsupported uniform value type.",ce);return oe}function K(ce){let oe=ce.target;oe.removeEventListener("dispose",K);let le=W.indexOf(oe.__bindingPointIndex);W.splice(le,1),O.deleteBuffer(G[oe.id]),delete G[oe.id],delete H[oe.id]}function J(){for(let ce in G)O.deleteBuffer(G[ce]);W=[],G={},H={}}return{bind:X,update:q,dispose:J}}var Pm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function Lm(){if(En===null)En=new Sr(Pm,16,16,Hi,sn),En.name="DFG_LUT",En.minFilter=fn,En.magFilter=fn,En.wrapS=or,En.wrapT=or,En.generateMipmaps=!1,En.needsUpdate=!0;return En}class C{constructor(O={}){let{canvas:B=gc(),context:z=null,depth:k=!0,stencil:G=!1,alpha:H=!1,antialias:W=!1,premultipliedAlpha:V=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:Y=!1,reversedDepthBuffer:Z=!1,outputBufferType:Q=Tn}=O;this.isWebGLRenderer=!0;let ee;if(z!==null){if(typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");ee=z.getContextAttributes().alpha}else ee=H;let ne=Q,se=new Set([Sa,ya,va]),K=new Set([Tn,Jn,hs,Gi,_a,xa]),J=new Uint32Array(4),ce=new Int32Array(4),oe=null,le=null,pe=[],he=[],ge=null;this.domElement=B,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _e=this,ae=!1;this._outputColorSpace=cc;let re=0,de=0,Me=null,Re=-1,be=null,De=new Gt,Ee=new Gt,Te=null,Pe=new t(0),qe=0,{width:Ge,height:Ke}=B,mt=1,zt=null,Pt=null,Ie=new Gt(0,0,Ge,Ke),Ve=new Gt(0,0,Ge,Ke),ze=!1,ot=new gs,lt=!1,ft=!1,Wt=new i,Tt=new e,Et=new Gt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Xt(){return Me===null?mt:1}let ue=z;function Kt(te,me){return B.getContext(te,me)}try{let te={alpha:!0,depth:k,stencil:G,antialias:W,premultipliedAlpha:V,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:Y};if("setAttribute"in B)B.setAttribute("data-engine",`three.js r${Tl}`);if(B.addEventListener("webglcontextlost",et,!1),B.addEventListener("webglcontextrestored",pt,!1),B.addEventListener("webglcontextcreationerror",Ft,!1),ue===null){if(ue=Kt("webgl2",te),ue===null)if(Kt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(te){throw ct("WebGLRenderer: "+te.message),te}let xt,Bt,it,Nt,ie,j,ve,Ce,Le,we,Qe,Be,st,ut,Ue,Fe,je,tt,Ye,vt,fe,ke,Oe,Je;function Ne(){if(xt=new zf(ue),xt.init(),ke=new Am(ue,xt),Bt=new If(ue,xt,O,ke),it=new bm(ue,xt),Bt.reversedDepthBuffer&&Z)it.buffers.depth.setReversed(!0);Nt=new Hf(ue),ie=new lm,j=new Tm(ue,xt,it,ie,Bt,ke,Nt),ve=new Lf(_e),Ce=new Bf(_e),Le=new Xh(ue),Oe=new Cf(ue,Le),we=new kf(ue,Le,Nt,Oe),Qe=new Wf(ue,we,Le,Nt),Ye=new Vf(ue,Bt,j),Fe=new Pf(ie),Be=new om(_e,ve,Ce,xt,Bt,Oe,Fe),st=new Rm(_e,ie),ut=new hm,Ue=new gm(xt),tt=new wf(_e,ve,Ce,it,Qe,ee,V),je=new Sm(_e,Qe,Bt),Je=new Im(ue,Nt,Bt,it),vt=new Rf(ue,xt,Nt),fe=new Gf(ue,xt,Nt),Nt.programs=Be.programs,_e.capabilities=Bt,_e.extensions=xt,_e.properties=ie,_e.renderLists=ut,_e.shadowMap=je,_e.state=it,_e.info=Nt}if(Ne(),ne!==Tn)ge=new qf(ne,B.width,B.height,k,G);let Ae=new nh(_e,ue);this.xr=Ae,this.getContext=function(){return ue},this.getContextAttributes=function(){return ue.getContextAttributes()},this.forceContextLoss=function(){let te=xt.get("WEBGL_lose_context");if(te)te.loseContext()},this.forceContextRestore=function(){let te=xt.get("WEBGL_lose_context");if(te)te.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(te){if(te===void 0)return;mt=te,this.setSize(Ge,Ke,!1)},this.getSize=function(te){return te.set(Ge,Ke)},this.setSize=function(te,me,Se=!0){if(Ae.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ge=te,Ke=me,B.width=Math.floor(te*mt),B.height=Math.floor(me*mt),Se===!0)B.style.width=te+"px",B.style.height=me+"px";if(ge!==null)ge.setSize(B.width,B.height);this.setViewport(0,0,te,me)},this.getDrawingBufferSize=function(te){return te.set(Ge*mt,Ke*mt).floor()},this.setDrawingBufferSize=function(te,me,Se){Ge=te,Ke=me,mt=Se,B.width=Math.floor(te*Se),B.height=Math.floor(me*Se),this.setViewport(0,0,te,me)},this.setEffects=function(te){if(ne===Tn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(te){for(let me=0;me<te.length;me++)if(te[me].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ge.setEffects(te||[])},this.getCurrentViewport=function(te){return te.copy(De)},this.getViewport=function(te){return te.copy(Ie)},this.setViewport=function(te,me,Se,ye){if(te.isVector4)Ie.set(te.x,te.y,te.z,te.w);else Ie.set(te,me,Se,ye);it.viewport(De.copy(Ie).multiplyScalar(mt).round())},this.getScissor=function(te){return te.copy(Ve)},this.setScissor=function(te,me,Se,ye){if(te.isVector4)Ve.set(te.x,te.y,te.z,te.w);else Ve.set(te,me,Se,ye);it.scissor(Ee.copy(Ve).multiplyScalar(mt).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(te){it.setScissorTest(ze=te)},this.setOpaqueSort=function(te){zt=te},this.setTransparentSort=function(te){Pt=te},this.getClearColor=function(te){return te.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(te=!0,me=!0,Se=!0){let ye=0;if(te){let xe=!1;if(Me!==null){let He=Me.texture.format;xe=se.has(He)}if(xe){let He=Me.texture.type,Ze=K.has(He),Xe=tt.getClearColor(),$e=tt.getClearAlpha(),{r:nt,g:dt,b:rt}=Xe;if(Ze)J[0]=nt,J[1]=dt,J[2]=rt,J[3]=$e,ue.clearBufferuiv(ue.COLOR,0,J);else ce[0]=nt,ce[1]=dt,ce[2]=rt,ce[3]=$e,ue.clearBufferiv(ue.COLOR,0,ce)}else ye|=ue.COLOR_BUFFER_BIT}if(me)ye|=ue.DEPTH_BUFFER_BIT;if(Se)ye|=ue.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);ue.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){B.removeEventListener("webglcontextlost",et,!1),B.removeEventListener("webglcontextrestored",pt,!1),B.removeEventListener("webglcontextcreationerror",Ft,!1),tt.dispose(),ut.dispose(),Ue.dispose(),ie.dispose(),ve.dispose(),Ce.dispose(),Qe.dispose(),Oe.dispose(),Je.dispose(),Be.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Go),Ae.removeEventListener("sessionend",Ho),jn.stop()};function et(te){te.preventDefault(),so("WebGLRenderer: Context Lost."),ae=!0}function pt(){so("WebGLRenderer: Context Restored."),ae=!1;let te=Nt.autoReset,me=je.enabled,Se=je.autoUpdate,ye=je.needsUpdate,xe=je.type;Ne(),Nt.autoReset=te,je.enabled=me,je.autoUpdate=Se,je.needsUpdate=ye,je.type=xe}function Ft(te){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",te.statusMessage)}function wt(te){let me=te.target;me.removeEventListener("dispose",wt),Rn(me)}function Rn(te){In(te),ie.remove(te)}function In(te){let me=ie.get(te).programs;if(me!==void 0){if(me.forEach(function(Se){Be.releaseProgram(Se)}),te.isShaderMaterial)Be.releaseShaderCache(te)}}this.renderBufferDirect=function(te,me,Se,ye,xe,He){if(me===null)me=Lt;let Ze=xe.isMesh&&xe.matrixWorld.determinant()<0,Xe=ah(te,me,Se,ye,xe);it.setMaterial(ye,Ze);let $e=Se.index,nt=1;if(ye.wireframe===!0){if($e=we.getWireframeAttribute(Se),$e===void 0)return;nt=2}let dt=Se.drawRange,rt=Se.attributes.position,St=dt.start*nt,It=(dt.start+dt.count)*nt;if(He!==null)St=Math.max(St,He.start*nt),It=Math.min(It,(He.start+He.count)*nt);if($e!==null)St=Math.max(St,0),It=Math.min(It,$e.count);else if(rt!==void 0&&rt!==null)St=Math.max(St,0),It=Math.min(It,rt.count);let Ht=It-St;if(Ht<0||Ht===1/0)return;Oe.setup(xe,ye,Xe,Se,$e);let Vt,Dt=vt;if($e!==null)Vt=Le.get($e),Dt=fe,Dt.setIndex(Vt);if(xe.isMesh)if(ye.wireframe===!0)it.setLineWidth(ye.wireframeLinewidth*Xt()),Dt.setMode(ue.LINES);else Dt.setMode(ue.TRIANGLES);else if(xe.isLine){let at=ye.linewidth;if(at===void 0)at=1;if(it.setLineWidth(at*Xt()),xe.isLineSegments)Dt.setMode(ue.LINES);else if(xe.isLineLoop)Dt.setMode(ue.LINE_LOOP);else Dt.setMode(ue.LINE_STRIP)}else if(xe.isPoints)Dt.setMode(ue.POINTS);else if(xe.isSprite)Dt.setMode(ue.TRIANGLES);if(xe.isBatchedMesh)if(xe._multiDrawInstances!==null)Ni("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(xe._multiDrawStarts,xe._multiDrawCounts,xe._multiDrawCount,xe._multiDrawInstances);else if(!xt.get("WEBGL_multi_draw")){let{_multiDrawStarts:at,_multiDrawCounts:Ct,_multiDrawCount:At}=xe,ln=$e?Le.get($e).bytesPerElement:1,xi=ie.get(ye).currentProgram.getUniforms();for(let cn=0;cn<At;cn++)xi.setValue(ue,"_gl_DrawID",cn),Dt.render(at[cn]/ln,Ct[cn])}else Dt.renderMultiDraw(xe._multiDrawStarts,xe._multiDrawCounts,xe._multiDrawCount);else if(xe.isInstancedMesh)Dt.renderInstances(St,Ht,xe.count);else if(Se.isInstancedBufferGeometry){let at=Se._maxInstanceCount!==void 0?Se._maxInstanceCount:1/0,Ct=Math.min(Se.instanceCount,at);Dt.renderInstances(St,Ht,Ct)}else Dt.render(St,Ht)};function ko(te,me,Se){if(te.transparent===!0&&te.side===h&&te.forceSinglePass===!1)te.side=dn,te.needsUpdate=!0,As(te,me,Se),te.side=Oi,te.needsUpdate=!0,As(te,me,Se),te.side=h;else As(te,me,Se)}this.compile=function(te,me,Se=null){if(Se===null)Se=te;if(le=Ue.get(Se),le.init(me),he.push(le),Se.traverseVisible(function(xe){if(xe.isLight&&xe.layers.test(me.layers)){if(le.pushLight(xe),xe.castShadow)le.pushShadow(xe)}}),te!==Se)te.traverseVisible(function(xe){if(xe.isLight&&xe.layers.test(me.layers)){if(le.pushLight(xe),xe.castShadow)le.pushShadow(xe)}});le.setupLights();let ye=new Set;return te.traverse(function(xe){if(!(xe.isMesh||xe.isPoints||xe.isLine||xe.isSprite))return;let He=xe.material;if(He)if(Array.isArray(He))for(let Ze=0;Ze<He.length;Ze++){let Xe=He[Ze];ko(Xe,Se,xe),ye.add(Xe)}else ko(He,Se,xe),ye.add(He)}),le=he.pop(),ye},this.compileAsync=function(te,me,Se=null){let ye=this.compile(te,me,Se);return new Promise((xe)=>{function He(){if(ye.forEach(function(Ze){if(ie.get(Ze).currentProgram.isReady())ye.delete(Ze)}),ye.size===0){xe(te);return}setTimeout(He,10)}if(xt.get("KHR_parallel_shader_compile")!==null)He();else setTimeout(He,10)})};let Ir=null;function rh(te){if(Ir)Ir(te)}function Go(){jn.stop()}function Ho(){jn.start()}let jn=new Xc;if(jn.setAnimationLoop(rh),typeof self<"u")jn.setContext(self);this.setAnimationLoop=function(te){Ir=te,Ae.setAnimationLoop(te),te===null?jn.stop():jn.start()},Ae.addEventListener("sessionstart",Go),Ae.addEventListener("sessionend",Ho),this.render=function(te,me){if(me!==void 0&&me.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ae===!0)return;let Se=Ae.enabled===!0&&Ae.isPresenting===!0,ye=ge!==null&&(Me===null||Se)&&ge.begin(_e,Me);if(te.matrixWorldAutoUpdate===!0)te.updateMatrixWorld();if(me.parent===null&&me.matrixWorldAutoUpdate===!0)me.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0&&(ge===null||ge.isCompositing()===!1)){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(me);me=Ae.getCamera()}if(te.isScene===!0)te.onBeforeRender(_e,te,me,Me);if(le=Ue.get(te,he.length),le.init(me),he.push(le),Wt.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),ot.setFromProjectionMatrix(Wt,no,me.reversedDepth),ft=this.localClippingEnabled,lt=Fe.init(this.clippingPlanes,ft),oe=ut.get(te,pe.length),oe.init(),pe.push(oe),Ae.enabled===!0&&Ae.isPresenting===!0){let Ze=_e.xr.getDepthSensingMesh();if(Ze!==null)Pr(Ze,me,-1/0,_e.sortObjects)}if(Pr(te,me,0,_e.sortObjects),oe.finish(),_e.sortObjects===!0)oe.sort(zt,Pt);if(yt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,yt)tt.addToRenderList(oe,te);if(this.info.render.frame++,lt===!0)Fe.beginShadows();let xe=le.state.shadowsArray;if(je.render(xe,te,me),lt===!0)Fe.endShadows();if(this.info.autoReset===!0)this.info.reset();if((ye&&ge.hasRenderPass())===!1){let Ze=oe.opaque,Xe=oe.transmissive;if(le.setupLights(),me.isArrayCamera){let $e=me.cameras;if(Xe.length>0)for(let nt=0,dt=$e.length;nt<dt;nt++){let rt=$e[nt];Wo(Ze,Xe,te,rt)}if(yt)tt.render(te);for(let nt=0,dt=$e.length;nt<dt;nt++){let rt=$e[nt];Vo(oe,te,rt,rt.viewport)}}else{if(Xe.length>0)Wo(Ze,Xe,te,me);if(yt)tt.render(te);Vo(oe,te,me)}}if(Me!==null&&de===0)j.updateMultisampleRenderTarget(Me),j.updateRenderTargetMipmap(Me);if(ye)ge.end(_e);if(te.isScene===!0)te.onAfterRender(_e,te,me);if(Oe.resetDefaultState(),Re=-1,be=null,he.pop(),he.length>0){if(le=he[he.length-1],lt===!0)Fe.setGlobalState(_e.clippingPlanes,le.state.camera)}else le=null;if(pe.pop(),pe.length>0)oe=pe[pe.length-1];else oe=null};function Pr(te,me,Se,ye){if(te.visible===!1)return;if(te.layers.test(me.layers)){if(te.isGroup)Se=te.renderOrder;else if(te.isLOD){if(te.autoUpdate===!0)te.update(me)}else if(te.isLight){if(le.pushLight(te),te.castShadow)le.pushShadow(te)}else if(te.isSprite){if(!te.frustumCulled||ot.intersectsSprite(te)){if(ye)Et.setFromMatrixPosition(te.matrixWorld).applyMatrix4(Wt);let Ze=Qe.update(te),Xe=te.material;if(Xe.visible)oe.push(te,Ze,Xe,Se,Et.z,null)}}else if(te.isMesh||te.isLine||te.isPoints){if(!te.frustumCulled||ot.intersectsObject(te)){let Ze=Qe.update(te),Xe=te.material;if(ye){if(te.boundingSphere!==void 0){if(te.boundingSphere===null)te.computeBoundingSphere();Et.copy(te.boundingSphere.center)}else{if(Ze.boundingSphere===null)Ze.computeBoundingSphere();Et.copy(Ze.boundingSphere.center)}Et.applyMatrix4(te.matrixWorld).applyMatrix4(Wt)}if(Array.isArray(Xe)){let $e=Ze.groups;for(let nt=0,dt=$e.length;nt<dt;nt++){let rt=$e[nt],St=Xe[rt.materialIndex];if(St&&St.visible)oe.push(te,Ze,St,Se,Et.z,rt)}}else if(Xe.visible)oe.push(te,Ze,Xe,Se,Et.z,null)}}}let He=te.children;for(let Ze=0,Xe=He.length;Ze<Xe;Ze++)Pr(He[Ze],me,Se,ye)}function Vo(te,me,Se,ye){let{opaque:xe,transmissive:He,transparent:Ze}=te;if(le.setupLightsView(Se),lt===!0)Fe.setGlobalState(_e.clippingPlanes,Se);if(ye)it.viewport(De.copy(ye));if(xe.length>0)Ts(xe,me,Se);if(He.length>0)Ts(He,me,Se);if(Ze.length>0)Ts(Ze,me,Se);it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Wo(te,me,Se,ye){if((Se.isScene===!0?Se.overrideMaterial:null)!==null)return;if(le.state.transmissionRenderTarget[ye.id]===void 0){let St=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");le.state.transmissionRenderTarget[ye.id]=new $t(1,1,{generateMipmaps:!0,type:St?sn:Tn,minFilter:ki,samples:Bt.samples,stencilBuffer:G,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let He=le.state.transmissionRenderTarget[ye.id],Ze=ye.viewport||De;He.setSize(Ze.z*_e.transmissionResolutionScale,Ze.w*_e.transmissionResolutionScale);let Xe=_e.getRenderTarget(),$e=_e.getActiveCubeFace(),nt=_e.getActiveMipmapLevel();if(_e.setRenderTarget(He),_e.getClearColor(Pe),qe=_e.getClearAlpha(),qe<1)_e.setClearColor(16777215,0.5);if(_e.clear(),yt)tt.render(Se);let dt=_e.toneMapping;_e.toneMapping=bn;let rt=ye.viewport;if(ye.viewport!==void 0)ye.viewport=void 0;if(le.setupLightsView(ye),lt===!0)Fe.setGlobalState(_e.clippingPlanes,ye);if(Ts(te,Se,ye),j.updateMultisampleRenderTarget(He),j.updateRenderTargetMipmap(He),xt.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let It=0,Ht=me.length;It<Ht;It++){let Vt=me[It],{object:Dt,geometry:at,material:Ct,group:At}=Vt;if(Ct.side===h&&Dt.layers.test(ye.layers)){let ln=Ct.side;Ct.side=dn,Ct.needsUpdate=!0,Xo(Dt,Se,ye,at,Ct,At),Ct.side=ln,Ct.needsUpdate=!0,St=!0}}if(St===!0)j.updateMultisampleRenderTarget(He),j.updateRenderTargetMipmap(He)}if(_e.setRenderTarget(Xe,$e,nt),_e.setClearColor(Pe,qe),rt!==void 0)ye.viewport=rt;_e.toneMapping=dt}function Ts(te,me,Se){let ye=me.isScene===!0?me.overrideMaterial:null;for(let xe=0,He=te.length;xe<He;xe++){let Ze=te[xe],{object:Xe,geometry:$e,group:nt}=Ze,dt=Ze.material;if(dt.allowOverride===!0&&ye!==null)dt=ye;if(Xe.layers.test(Se.layers))Xo(Xe,me,Se,$e,dt,nt)}}function Xo(te,me,Se,ye,xe,He){if(te.onBeforeRender(_e,me,Se,ye,xe,He),te.modelViewMatrix.multiplyMatrices(Se.matrixWorldInverse,te.matrixWorld),te.normalMatrix.getNormalMatrix(te.modelViewMatrix),xe.onBeforeRender(_e,me,Se,ye,te,He),xe.transparent===!0&&xe.side===h&&xe.forceSinglePass===!1)xe.side=dn,xe.needsUpdate=!0,_e.renderBufferDirect(Se,me,ye,xe,te,He),xe.side=Oi,xe.needsUpdate=!0,_e.renderBufferDirect(Se,me,ye,xe,te,He),xe.side=h;else _e.renderBufferDirect(Se,me,ye,xe,te,He);te.onAfterRender(_e,me,Se,ye,xe,He)}function As(te,me,Se){if(me.isScene!==!0)me=Lt;let ye=ie.get(te),xe=le.state.lights,He=le.state.shadowsArray,Ze=xe.state.version,Xe=Be.getParameters(te,xe.state,He,me,Se),$e=Be.getProgramCacheKey(Xe),nt=ye.programs;if(ye.environment=te.isMeshStandardMaterial?me.environment:null,ye.fog=me.fog,ye.envMap=(te.isMeshStandardMaterial?Ce:ve).get(te.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&te.envMap===null?me.environmentRotation:te.envMapRotation,nt===void 0)te.addEventListener("dispose",wt),nt=new Map,ye.programs=nt;let dt=nt.get($e);if(dt!==void 0){if(ye.currentProgram===dt&&ye.lightsStateVersion===Ze)return Yo(te,Xe),dt}else Xe.uniforms=Be.getUniforms(te),te.onBeforeCompile(Xe,_e),dt=Be.acquireProgram(Xe,$e),nt.set($e,dt),ye.uniforms=Xe.uniforms;let rt=ye.uniforms;if(!te.isShaderMaterial&&!te.isRawShaderMaterial||te.clipping===!0)rt.clippingPlanes=Fe.uniform;if(Yo(te,Xe),ye.needsLights=lh(te),ye.lightsStateVersion=Ze,ye.needsLights)rt.ambientLightColor.value=xe.state.ambient,rt.lightProbe.value=xe.state.probe,rt.directionalLights.value=xe.state.directional,rt.directionalLightShadows.value=xe.state.directionalShadow,rt.spotLights.value=xe.state.spot,rt.spotLightShadows.value=xe.state.spotShadow,rt.rectAreaLights.value=xe.state.rectArea,rt.ltc_1.value=xe.state.rectAreaLTC1,rt.ltc_2.value=xe.state.rectAreaLTC2,rt.pointLights.value=xe.state.point,rt.pointLightShadows.value=xe.state.pointShadow,rt.hemisphereLights.value=xe.state.hemi,rt.directionalShadowMap.value=xe.state.directionalShadowMap,rt.directionalShadowMatrix.value=xe.state.directionalShadowMatrix,rt.spotShadowMap.value=xe.state.spotShadowMap,rt.spotLightMatrix.value=xe.state.spotLightMatrix,rt.spotLightMap.value=xe.state.spotLightMap,rt.pointShadowMap.value=xe.state.pointShadowMap,rt.pointShadowMatrix.value=xe.state.pointShadowMatrix;return ye.currentProgram=dt,ye.uniformsList=null,dt}function qo(te){if(te.uniformsList===null){let me=te.currentProgram.getUniforms();te.uniformsList=Ms.seqWithValue(me.seq,te.uniforms)}return te.uniformsList}function Yo(te,me){let Se=ie.get(te);Se.outputColorSpace=me.outputColorSpace,Se.batching=me.batching,Se.batchingColor=me.batchingColor,Se.instancing=me.instancing,Se.instancingColor=me.instancingColor,Se.instancingMorph=me.instancingMorph,Se.skinning=me.skinning,Se.morphTargets=me.morphTargets,Se.morphNormals=me.morphNormals,Se.morphColors=me.morphColors,Se.morphTargetsCount=me.morphTargetsCount,Se.numClippingPlanes=me.numClippingPlanes,Se.numIntersection=me.numClipIntersection,Se.vertexAlphas=me.vertexAlphas,Se.vertexTangents=me.vertexTangents,Se.toneMapping=me.toneMapping}function ah(te,me,Se,ye,xe){if(me.isScene!==!0)me=Lt;j.resetTextureUnits();let He=me.fog,Ze=ye.isMeshStandardMaterial?me.environment:null,Xe=Me===null?_e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:us,$e=(ye.isMeshStandardMaterial?Ce:ve).get(ye.envMap||Ze),nt=ye.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,dt=!!Se.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),rt=!!Se.morphAttributes.position,St=!!Se.morphAttributes.normal,It=!!Se.morphAttributes.color,Ht=bn;if(ye.toneMapped){if(Me===null||Me.isXRRenderTarget===!0)Ht=_e.toneMapping}let Vt=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,Dt=Vt!==void 0?Vt.length:0,at=ie.get(ye),Ct=le.state.lights;if(lt===!0){if(ft===!0||te!==be){let nn=te===be&&ye.id===Re;Fe.setState(ye,te,nn)}}let At=!1;if(ye.version===at.__version){if(at.needsLights&&at.lightsStateVersion!==Ct.state.version)At=!0;else if(at.outputColorSpace!==Xe)At=!0;else if(xe.isBatchedMesh&&at.batching===!1)At=!0;else if(!xe.isBatchedMesh&&at.batching===!0)At=!0;else if(xe.isBatchedMesh&&at.batchingColor===!0&&xe.colorTexture===null)At=!0;else if(xe.isBatchedMesh&&at.batchingColor===!1&&xe.colorTexture!==null)At=!0;else if(xe.isInstancedMesh&&at.instancing===!1)At=!0;else if(!xe.isInstancedMesh&&at.instancing===!0)At=!0;else if(xe.isSkinnedMesh&&at.skinning===!1)At=!0;else if(!xe.isSkinnedMesh&&at.skinning===!0)At=!0;else if(xe.isInstancedMesh&&at.instancingColor===!0&&xe.instanceColor===null)At=!0;else if(xe.isInstancedMesh&&at.instancingColor===!1&&xe.instanceColor!==null)At=!0;else if(xe.isInstancedMesh&&at.instancingMorph===!0&&xe.morphTexture===null)At=!0;else if(xe.isInstancedMesh&&at.instancingMorph===!1&&xe.morphTexture!==null)At=!0;else if(at.envMap!==$e)At=!0;else if(ye.fog===!0&&at.fog!==He)At=!0;else if(at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Fe.numPlanes||at.numIntersection!==Fe.numIntersection))At=!0;else if(at.vertexAlphas!==nt)At=!0;else if(at.vertexTangents!==dt)At=!0;else if(at.morphTargets!==rt)At=!0;else if(at.morphNormals!==St)At=!0;else if(at.morphColors!==It)At=!0;else if(at.toneMapping!==Ht)At=!0;else if(at.morphTargetsCount!==Dt)At=!0}else At=!0,at.__version=ye.version;let ln=at.currentProgram;if(At===!0)ln=As(ye,me,xe);let xi=!1,cn=!1,Ji=!1,Ot=ln.getUniforms(),rn=at.uniforms;if(it.useProgram(ln.program))xi=!0,cn=!0,Ji=!0;if(ye.id!==Re)Re=ye.id,cn=!0;if(xi||be!==te){if(it.buffers.depth.getReversed()&&te.reversedDepth!==!0)te._reversedDepth=!0,te.updateProjectionMatrix();Ot.setValue(ue,"projectionMatrix",te.projectionMatrix),Ot.setValue(ue,"viewMatrix",te.matrixWorldInverse);let an=Ot.map.cameraPosition;if(an!==void 0)an.setValue(ue,Tt.setFromMatrixPosition(te.matrixWorld));if(Bt.logarithmicDepthBuffer)Ot.setValue(ue,"logDepthBufFC",2/(Math.log(te.far+1)/Math.LN2));if(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)Ot.setValue(ue,"isOrthographic",te.isOrthographicCamera===!0);if(be!==te)be=te,cn=!0,Ji=!0}if(at.needsLights){if(Ct.state.directionalShadowMap.length>0)Ot.setValue(ue,"directionalShadowMap",Ct.state.directionalShadowMap,j);if(Ct.state.spotShadowMap.length>0)Ot.setValue(ue,"spotShadowMap",Ct.state.spotShadowMap,j);if(Ct.state.pointShadowMap.length>0)Ot.setValue(ue,"pointShadowMap",Ct.state.pointShadowMap,j)}if(xe.isSkinnedMesh){Ot.setOptional(ue,xe,"bindMatrix"),Ot.setOptional(ue,xe,"bindMatrixInverse");let nn=xe.skeleton;if(nn){if(nn.boneTexture===null)nn.computeBoneTexture();Ot.setValue(ue,"boneTexture",nn.boneTexture,j)}}if(xe.isBatchedMesh){if(Ot.setOptional(ue,xe,"batchingTexture"),Ot.setValue(ue,"batchingTexture",xe._matricesTexture,j),Ot.setOptional(ue,xe,"batchingIdTexture"),Ot.setValue(ue,"batchingIdTexture",xe._indirectTexture,j),Ot.setOptional(ue,xe,"batchingColorTexture"),xe._colorsTexture!==null)Ot.setValue(ue,"batchingColorTexture",xe._colorsTexture,j)}let pn=Se.morphAttributes;if(pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)Ye.update(xe,Se,ln);if(cn||at.receiveShadow!==xe.receiveShadow)at.receiveShadow=xe.receiveShadow,Ot.setValue(ue,"receiveShadow",xe.receiveShadow);if(ye.isMeshGouraudMaterial&&ye.envMap!==null)rn.envMap.value=$e,rn.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1;if(ye.isMeshStandardMaterial&&ye.envMap===null&&me.environment!==null)rn.envMapIntensity.value=me.environmentIntensity;if(rn.dfgLUT!==void 0)rn.dfgLUT.value=Lm();if(cn){if(Ot.setValue(ue,"toneMappingExposure",_e.toneMappingExposure),at.needsLights)oh(rn,Ji);if(He&&ye.fog===!0)st.refreshFogUniforms(rn,He);st.refreshMaterialUniforms(rn,ye,mt,Ke,le.state.transmissionRenderTarget[te.id]),Ms.upload(ue,qo(at),rn,j)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0)Ms.upload(ue,qo(at),rn,j),ye.uniformsNeedUpdate=!1;if(ye.isSpriteMaterial)Ot.setValue(ue,"center",xe.center);if(Ot.setValue(ue,"modelViewMatrix",xe.modelViewMatrix),Ot.setValue(ue,"normalMatrix",xe.normalMatrix),Ot.setValue(ue,"modelMatrix",xe.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let nn=ye.uniformsGroups;for(let an=0,Lr=nn.length;an<Lr;an++){let ei=nn[an];Je.update(ei,ln),Je.bind(ei,ln)}}return ln}function oh(te,me){te.ambientLightColor.needsUpdate=me,te.lightProbe.needsUpdate=me,te.directionalLights.needsUpdate=me,te.directionalLightShadows.needsUpdate=me,te.pointLights.needsUpdate=me,te.pointLightShadows.needsUpdate=me,te.spotLights.needsUpdate=me,te.spotLightShadows.needsUpdate=me,te.rectAreaLights.needsUpdate=me,te.hemisphereLights.needsUpdate=me}function lh(te){return te.isMeshLambertMaterial||te.isMeshToonMaterial||te.isMeshPhongMaterial||te.isMeshStandardMaterial||te.isShadowMaterial||te.isShaderMaterial&&te.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(te,me,Se){let ye=ie.get(te);if(ye.__autoAllocateDepthBuffer=te.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1)ye.__useRenderToTexture=!1;ie.get(te.texture).__webglTexture=me,ie.get(te.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Se,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(te,me){let Se=ie.get(te);Se.__webglFramebuffer=me,Se.__useDefaultFramebuffer=me===void 0};let ch=ue.createFramebuffer();this.setRenderTarget=function(te,me=0,Se=0){Me=te,re=me,de=Se;let ye=null,xe=!1,He=!1;if(te){let Xe=ie.get(te);if(Xe.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(ue.FRAMEBUFFER,Xe.__webglFramebuffer),De.copy(te.viewport),Ee.copy(te.scissor),Te=te.scissorTest,it.viewport(De),it.scissor(Ee),it.setScissorTest(Te),Re=-1;return}else if(Xe.__webglFramebuffer===void 0)j.setupRenderTarget(te);else if(Xe.__hasExternalTextures)j.rebindTextures(te,ie.get(te.texture).__webglTexture,ie.get(te.depthTexture).__webglTexture);else if(te.depthBuffer){let dt=te.depthTexture;if(Xe.__boundDepthTexture!==dt){if(dt!==null&&ie.has(dt)&&(te.width!==dt.image.width||te.height!==dt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(te)}}let $e=te.texture;if($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)He=!0;let nt=ie.get(te).__webglFramebuffer;if(te.isWebGLCubeRenderTarget){if(Array.isArray(nt[me]))ye=nt[me][Se];else ye=nt[me];xe=!0}else if(te.samples>0&&j.useMultisampledRTT(te)===!1)ye=ie.get(te).__webglMultisampledFramebuffer;else if(Array.isArray(nt))ye=nt[Se];else ye=nt;De.copy(te.viewport),Ee.copy(te.scissor),Te=te.scissorTest}else De.copy(Ie).multiplyScalar(mt).floor(),Ee.copy(Ve).multiplyScalar(mt).floor(),Te=ze;if(Se!==0)ye=ch;if(it.bindFramebuffer(ue.FRAMEBUFFER,ye))it.drawBuffers(te,ye);if(it.viewport(De),it.scissor(Ee),it.setScissorTest(Te),xe){let Xe=ie.get(te.texture);ue.framebufferTexture2D(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ue.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe.__webglTexture,Se)}else if(He){let Xe=me;for(let $e=0;$e<te.textures.length;$e++){let nt=ie.get(te.textures[$e]);ue.framebufferTextureLayer(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0+$e,nt.__webglTexture,Se,Xe)}}else if(te!==null&&Se!==0){let Xe=ie.get(te.texture);ue.framebufferTexture2D(ue.FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ue.TEXTURE_2D,Xe.__webglTexture,Se)}Re=-1},this.readRenderTargetPixels=function(te,me,Se,ye,xe,He,Ze,Xe=0){if(!(te&&te.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=ie.get(te).__webglFramebuffer;if(te.isWebGLCubeRenderTarget&&Ze!==void 0)$e=$e[Ze];if($e){it.bindFramebuffer(ue.FRAMEBUFFER,$e);try{let nt=te.textures[Xe],{format:dt,type:rt}=nt;if(!Bt.textureFormatReadable(dt)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(rt)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(me>=0&&me<=te.width-ye&&(Se>=0&&Se<=te.height-xe)){if(te.textures.length>1)ue.readBuffer(ue.COLOR_ATTACHMENT0+Xe);ue.readPixels(me,Se,ye,xe,ke.convert(dt),ke.convert(rt),He)}}finally{let nt=Me!==null?ie.get(Me).__webglFramebuffer:null;it.bindFramebuffer(ue.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(te,me,Se,ye,xe,He,Ze,Xe=0){if(!(te&&te.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=ie.get(te).__webglFramebuffer;if(te.isWebGLCubeRenderTarget&&Ze!==void 0)$e=$e[Ze];if($e)if(me>=0&&me<=te.width-ye&&(Se>=0&&Se<=te.height-xe)){it.bindFramebuffer(ue.FRAMEBUFFER,$e);let nt=te.textures[Xe],{format:dt,type:rt}=nt;if(!Bt.textureFormatReadable(dt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(rt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=ue.createBuffer();if(ue.bindBuffer(ue.PIXEL_PACK_BUFFER,St),ue.bufferData(ue.PIXEL_PACK_BUFFER,He.byteLength,ue.STREAM_READ),te.textures.length>1)ue.readBuffer(ue.COLOR_ATTACHMENT0+Xe);ue.readPixels(me,Se,ye,xe,ke.convert(dt),ke.convert(rt),0);let It=Me!==null?ie.get(Me).__webglFramebuffer:null;it.bindFramebuffer(ue.FRAMEBUFFER,It);let Ht=ue.fenceSync(ue.SYNC_GPU_COMMANDS_COMPLETE,0);return ue.flush(),await _c(ue,Ht,4),ue.bindBuffer(ue.PIXEL_PACK_BUFFER,St),ue.getBufferSubData(ue.PIXEL_PACK_BUFFER,0,He),ue.deleteBuffer(St),ue.deleteSync(Ht),He}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(te,me=null,Se=0){let ye=Math.pow(2,-Se),xe=Math.floor(te.image.width*ye),He=Math.floor(te.image.height*ye),Ze=me!==null?me.x:0,Xe=me!==null?me.y:0;j.setTexture2D(te,0),ue.copyTexSubImage2D(ue.TEXTURE_2D,Se,0,0,Ze,Xe,xe,He),it.unbindTexture()};let hh=ue.createFramebuffer(),uh=ue.createFramebuffer();if(this.copyTextureToTexture=function(te,me,Se=null,ye=null,xe=0,He=null){if(He===null)if(xe!==0)Ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),He=xe,xe=0;else He=0;let Ze,Xe,$e,nt,dt,rt,St,It,Ht,Vt=te.isCompressedTexture?te.mipmaps[He]:te.image;if(Se!==null)Ze=Se.max.x-Se.min.x,Xe=Se.max.y-Se.min.y,$e=Se.isBox3?Se.max.z-Se.min.z:1,nt=Se.min.x,dt=Se.min.y,rt=Se.isBox3?Se.min.z:0;else{let pn=Math.pow(2,-xe);if(Ze=Math.floor(Vt.width*pn),Xe=Math.floor(Vt.height*pn),te.isDataArrayTexture)$e=Vt.depth;else if(te.isData3DTexture)$e=Math.floor(Vt.depth*pn);else $e=1;nt=0,dt=0,rt=0}if(ye!==null)St=ye.x,It=ye.y,Ht=ye.z;else St=0,It=0,Ht=0;let Dt=ke.convert(me.format),at=ke.convert(me.type),Ct;if(me.isData3DTexture)j.setTexture3D(me,0),Ct=ue.TEXTURE_3D;else if(me.isDataArrayTexture||me.isCompressedArrayTexture)j.setTexture2DArray(me,0),Ct=ue.TEXTURE_2D_ARRAY;else j.setTexture2D(me,0),Ct=ue.TEXTURE_2D;ue.pixelStorei(ue.UNPACK_FLIP_Y_WEBGL,me.flipY),ue.pixelStorei(ue.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),ue.pixelStorei(ue.UNPACK_ALIGNMENT,me.unpackAlignment);let At=ue.getParameter(ue.UNPACK_ROW_LENGTH),ln=ue.getParameter(ue.UNPACK_IMAGE_HEIGHT),xi=ue.getParameter(ue.UNPACK_SKIP_PIXELS),cn=ue.getParameter(ue.UNPACK_SKIP_ROWS),Ji=ue.getParameter(ue.UNPACK_SKIP_IMAGES);ue.pixelStorei(ue.UNPACK_ROW_LENGTH,Vt.width),ue.pixelStorei(ue.UNPACK_IMAGE_HEIGHT,Vt.height),ue.pixelStorei(ue.UNPACK_SKIP_PIXELS,nt),ue.pixelStorei(ue.UNPACK_SKIP_ROWS,dt),ue.pixelStorei(ue.UNPACK_SKIP_IMAGES,rt);let Ot=te.isDataArrayTexture||te.isData3DTexture,rn=me.isDataArrayTexture||me.isData3DTexture;if(te.isDepthTexture){let pn=ie.get(te),nn=ie.get(me),an=ie.get(pn.__renderTarget),Lr=ie.get(nn.__renderTarget);it.bindFramebuffer(ue.READ_FRAMEBUFFER,an.__webglFramebuffer),it.bindFramebuffer(ue.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let ei=0;ei<$e;ei++){if(Ot)ue.framebufferTextureLayer(ue.READ_FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ie.get(te).__webglTexture,xe,rt+ei),ue.framebufferTextureLayer(ue.DRAW_FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ie.get(me).__webglTexture,He,Ht+ei);ue.blitFramebuffer(nt,dt,Ze,Xe,St,It,Ze,Xe,ue.DEPTH_BUFFER_BIT,ue.NEAREST)}it.bindFramebuffer(ue.READ_FRAMEBUFFER,null),it.bindFramebuffer(ue.DRAW_FRAMEBUFFER,null)}else if(xe!==0||te.isRenderTargetTexture||ie.has(te)){let pn=ie.get(te),nn=ie.get(me);it.bindFramebuffer(ue.READ_FRAMEBUFFER,hh),it.bindFramebuffer(ue.DRAW_FRAMEBUFFER,uh);for(let an=0;an<$e;an++){if(Ot)ue.framebufferTextureLayer(ue.READ_FRAMEBUFFER,ue.COLOR_ATTACHMENT0,pn.__webglTexture,xe,rt+an);else ue.framebufferTexture2D(ue.READ_FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ue.TEXTURE_2D,pn.__webglTexture,xe);if(rn)ue.framebufferTextureLayer(ue.DRAW_FRAMEBUFFER,ue.COLOR_ATTACHMENT0,nn.__webglTexture,He,Ht+an);else ue.framebufferTexture2D(ue.DRAW_FRAMEBUFFER,ue.COLOR_ATTACHMENT0,ue.TEXTURE_2D,nn.__webglTexture,He);if(xe!==0)ue.blitFramebuffer(nt,dt,Ze,Xe,St,It,Ze,Xe,ue.COLOR_BUFFER_BIT,ue.NEAREST);else if(rn)ue.copyTexSubImage3D(Ct,He,St,It,Ht+an,nt,dt,Ze,Xe);else ue.copyTexSubImage2D(Ct,He,St,It,nt,dt,Ze,Xe)}it.bindFramebuffer(ue.READ_FRAMEBUFFER,null),it.bindFramebuffer(ue.DRAW_FRAMEBUFFER,null)}else if(rn)if(te.isDataTexture||te.isData3DTexture)ue.texSubImage3D(Ct,He,St,It,Ht,Ze,Xe,$e,Dt,at,Vt.data);else if(me.isCompressedArrayTexture)ue.compressedTexSubImage3D(Ct,He,St,It,Ht,Ze,Xe,$e,Dt,Vt.data);else ue.texSubImage3D(Ct,He,St,It,Ht,Ze,Xe,$e,Dt,at,Vt);else if(te.isDataTexture)ue.texSubImage2D(ue.TEXTURE_2D,He,St,It,Ze,Xe,Dt,at,Vt.data);else if(te.isCompressedTexture)ue.compressedTexSubImage2D(ue.TEXTURE_2D,He,St,It,Vt.width,Vt.height,Dt,Vt.data);else ue.texSubImage2D(ue.TEXTURE_2D,He,St,It,Ze,Xe,Dt,at,Vt);if(ue.pixelStorei(ue.UNPACK_ROW_LENGTH,At),ue.pixelStorei(ue.UNPACK_IMAGE_HEIGHT,ln),ue.pixelStorei(ue.UNPACK_SKIP_PIXELS,xi),ue.pixelStorei(ue.UNPACK_SKIP_ROWS,cn),ue.pixelStorei(ue.UNPACK_SKIP_IMAGES,Ji),He===0&&me.generateMipmaps)ue.generateMipmap(Ct);it.unbindTexture()},this.initRenderTarget=function(te){if(ie.get(te).__webglFramebuffer===void 0)j.setupRenderTarget(te)},this.initTexture=function(te){if(te.isCubeTexture)j.setTextureCube(te,0);else if(te.isData3DTexture)j.setTexture3D(te,0);else if(te.isDataArrayTexture||te.isCompressedArrayTexture)j.setTexture2DArray(te,0);else j.setTexture2D(te,0);it.unbindTexture()},this.resetState=function(){re=0,de=0,Me=null,it.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return no}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(O){this._outputColorSpace=O;let B=this.getContext();B.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(O),B.unpackColorSpace=bt._getUnpackColorSpace()}}var Zi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Cn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Dm=new pi(-1,1,1,-1,0,1);class ih extends r{constructor(){super();this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}var Um=new ih;class bs{constructor(O){this._mesh=new c(Um,O)}dispose(){this._mesh.geometry.dispose()}render(O){O.render(this._mesh,Dm)}get material(){return this._mesh.material}set material(O){this._mesh.material=O}}class Bo extends Cn{constructor(O,B="tDiffuse"){super();if(this.textureID=B,this.uniforms=null,this.material=null,O instanceof o)this.uniforms=O.uniforms,this.material=O;else if(O)this.uniforms=hi.clone(O.uniforms),this.material=new o({name:O.name!==void 0?O.name:"unspecified",defines:Object.assign({},O.defines),uniforms:this.uniforms,vertexShader:O.vertexShader,fragmentShader:O.fragmentShader});this._fsQuad=new bs(this.material)}render(O,B,z){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=z.texture;if(this._fsQuad.material=this.material,this.renderToScreen)O.setRenderTarget(null),this._fsQuad.render(O);else{if(O.setRenderTarget(B),this.clear)O.clear(O.autoClearColor,O.autoClearDepth,O.autoClearStencil);this._fsQuad.render(O)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Rr extends Cn{constructor(O,B){super();this.scene=O,this.camera=B,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(O,B,z){let k=O.getContext(),G=O.state;G.buffers.color.setMask(!1),G.buffers.depth.setMask(!1),G.buffers.color.setLocked(!0),G.buffers.depth.setLocked(!0);let H,W;if(this.inverse)H=0,W=1;else H=1,W=0;if(G.buffers.stencil.setTest(!0),G.buffers.stencil.setOp(k.REPLACE,k.REPLACE,k.REPLACE),G.buffers.stencil.setFunc(k.ALWAYS,H,4294967295),G.buffers.stencil.setClear(W),G.buffers.stencil.setLocked(!0),O.setRenderTarget(z),this.clear)O.clear();if(O.render(this.scene,this.camera),O.setRenderTarget(B),this.clear)O.clear();O.render(this.scene,this.camera),G.buffers.color.setLocked(!1),G.buffers.depth.setLocked(!1),G.buffers.color.setMask(!0),G.buffers.depth.setMask(!0),G.buffers.stencil.setLocked(!1),G.buffers.stencil.setFunc(k.EQUAL,1,4294967295),G.buffers.stencil.setOp(k.KEEP,k.KEEP,k.KEEP),G.buffers.stencil.setLocked(!0)}}class zo extends Cn{constructor(){super();this.needsSwap=!1}render(O){O.state.buffers.stencil.setLocked(!1),O.state.buffers.stencil.setTest(!1)}}class R{constructor(O,B){if(this.renderer=O,this._pixelRatio=O.getPixelRatio(),B===void 0){let z=O.getSize(new n);this._width=z.width,this._height=z.height,B=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),B.texture.name="EffectComposer.rt1"}else this._width=B.width,this._height=B.height;this.renderTarget1=B,this.renderTarget2=B.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bo(Zi),this.copyPass.material.blending=Mn,this.clock=new Tr}swapBuffers(){let O=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=O}addPass(O){this.passes.push(O),O.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(O,B){this.passes.splice(B,0,O),O.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(O){let B=this.passes.indexOf(O);if(B!==-1)this.passes.splice(B,1)}isLastEnabledPass(O){for(let B=O+1;B<this.passes.length;B++)if(this.passes[B].enabled)return!1;return!0}render(O){if(O===void 0)O=this.clock.getDelta();let B=this.renderer.getRenderTarget(),z=!1;for(let k=0,G=this.passes.length;k<G;k++){let H=this.passes[k];if(H.enabled===!1)continue;if(H.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(k),H.render(this.renderer,this.writeBuffer,this.readBuffer,O,z),H.needsSwap){if(z){let W=this.renderer.getContext(),V=this.renderer.state.buffers.stencil;V.setFunc(W.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,O),V.setFunc(W.EQUAL,1,4294967295)}this.swapBuffers()}if(Rr!==void 0){if(H instanceof Rr)z=!0;else if(H instanceof zo)z=!1}}this.renderer.setRenderTarget(B)}reset(O){if(O===void 0){let B=this.renderer.getSize(new n);this._pixelRatio=this.renderer.getPixelRatio(),this._width=B.width,this._height=B.height,O=this.renderTarget1.clone(),O.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=O,this.renderTarget2=O.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(O,B){this._width=O,this._height=B;let z=this._width*this._pixelRatio,k=this._height*this._pixelRatio;this.renderTarget1.setSize(z,k),this.renderTarget2.setSize(z,k);for(let G=0;G<this.passes.length;G++)this.passes[G].setSize(z,k)}setPixelRatio(O){this._pixelRatio=O,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class I extends Cn{constructor(O,B,z=null,k=null,G=null){super();this.scene=O,this.camera=B,this.overrideMaterial=z,this.clearColor=k,this.clearAlpha=G,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new t}render(O,B,z){let k=O.autoClear;O.autoClear=!1;let G,H;if(this.overrideMaterial!==null)H=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)O.getClearColor(this._oldClearColor),O.setClearColor(this.clearColor,O.getClearAlpha());if(this.clearAlpha!==null)G=O.getClearAlpha(),O.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)O.clearDepth();if(O.setRenderTarget(this.renderToScreen?null:z),this.clear===!0)O.clear(O.autoClearColor,O.autoClearDepth,O.autoClearStencil);if(O.render(this.scene,this.camera),this.clearColor!==null)O.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)O.setClearAlpha(G);if(this.overrideMaterial!==null)this.scene.overrideMaterial=H;O.autoClear=k}}var sh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new t(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class g extends Cn{constructor(O,B=1,z,k){super();this.strength=B,this.radius=z,this.threshold=k,this.resolution=O!==void 0?new n(O.x,O.y):new n(256,256),this.clearColor=new t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let G=Math.round(this.resolution.x/2),H=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(G,H,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let q=0;q<this.nMips;q++){let Y=new $t(G,H,{type:sn});Y.texture.name="UnrealBloomPass.h"+q,Y.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(Y);let Z=new $t(G,H,{type:sn});Z.texture.name="UnrealBloomPass.v"+q,Z.texture.generateMipmaps=!1,this.renderTargetsVertical.push(Z),G=Math.round(G/2),H=Math.round(H/2)}let W=sh;this.highPassUniforms=hi.clone(W.uniforms),this.highPassUniforms.luminosityThreshold.value=k,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new o({uniforms:this.highPassUniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this.separableBlurMaterials=[];let V=[6,10,14,18,22];G=Math.round(this.resolution.x/2),H=Math.round(this.resolution.y/2);for(let q=0;q<this.nMips;q++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(V[q])),this.separableBlurMaterials[q].uniforms.invSize.value=new n(1/G,1/H),G=Math.round(G/2),H=Math.round(H/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=B,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let X=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=X,this.bloomTintColors=[new e(1,1,1),new e(1,1,1),new e(1,1,1),new e(1,1,1),new e(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hi.clone(Zi.uniforms),this.blendMaterial=new o({uniforms:this.copyUniforms,vertexShader:Zi.vertexShader,fragmentShader:Zi.fragmentShader,premultipliedAlpha:!0,blending:m,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new t,this._oldClearAlpha=1,this._basic=new y,this._fsQuad=new bs(null)}dispose(){for(let O=0;O<this.renderTargetsHorizontal.length;O++)this.renderTargetsHorizontal[O].dispose();for(let O=0;O<this.renderTargetsVertical.length;O++)this.renderTargetsVertical[O].dispose();this.renderTargetBright.dispose();for(let O=0;O<this.separableBlurMaterials.length;O++)this.separableBlurMaterials[O].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(O,B){let z=Math.round(O/2),k=Math.round(B/2);this.renderTargetBright.setSize(z,k);for(let G=0;G<this.nMips;G++)this.renderTargetsHorizontal[G].setSize(z,k),this.renderTargetsVertical[G].setSize(z,k),this.separableBlurMaterials[G].uniforms.invSize.value=new n(1/z,1/k),z=Math.round(z/2),k=Math.round(k/2)}render(O,B,z,k,G){O.getClearColor(this._oldClearColor),this._oldClearAlpha=O.getClearAlpha();let H=O.autoClear;if(O.autoClear=!1,O.setClearColor(this.clearColor,0),G)O.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=z.texture,O.setRenderTarget(null),O.clear(),this._fsQuad.render(O);this.highPassUniforms.tDiffuse.value=z.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,O.setRenderTarget(this.renderTargetBright),O.clear(),this._fsQuad.render(O);let W=this.renderTargetBright;for(let V=0;V<this.nMips;V++)this._fsQuad.material=this.separableBlurMaterials[V],this.separableBlurMaterials[V].uniforms.colorTexture.value=W.texture,this.separableBlurMaterials[V].uniforms.direction.value=g.BlurDirectionX,O.setRenderTarget(this.renderTargetsHorizontal[V]),O.clear(),this._fsQuad.render(O),this.separableBlurMaterials[V].uniforms.colorTexture.value=this.renderTargetsHorizontal[V].texture,this.separableBlurMaterials[V].uniforms.direction.value=g.BlurDirectionY,O.setRenderTarget(this.renderTargetsVertical[V]),O.clear(),this._fsQuad.render(O),W=this.renderTargetsVertical[V];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,O.setRenderTarget(this.renderTargetsHorizontal[0]),O.clear(),this._fsQuad.render(O),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,G)O.state.buffers.stencil.setTest(!0);if(this.renderToScreen)O.setRenderTarget(null),this._fsQuad.render(O);else O.setRenderTarget(z),this._fsQuad.render(O);O.setClearColor(this._oldClearColor,this._oldClearAlpha),O.autoClear=H}_getSeparableBlurMaterial(O){let B=[],z=O/3;for(let k=0;k<O;k++)B.push(0.39894*Math.exp(-0.5*k*k/(z*z))/z);return new o({defines:{KERNEL_RADIUS:O},uniforms:{colorTexture:{value:null},invSize:{value:new n(0.5,0.5)},direction:{value:new n(0.5,0.5)},gaussianCoefficients:{value:B}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(O){return new o({defines:{NUM_MIPS:O},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}g.BlurDirectionX=new n(1,0);g.BlurDirectionY=new n(0,1);
export{P,h,m,v,x,n,e,i,a,t,y,s,r,c,o,l,S,u,E,_,b,U,p,d,L,D,f,F,M,N,T,w,A,C,R,I,g};
