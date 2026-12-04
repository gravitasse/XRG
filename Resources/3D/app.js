import{$ as Vn,$a as Ei,$b as it,$c as Ir,A as Bo,Aa as kt,Ab as Cr,Ad as za,B as Ho,Ba as ua,Bb as Pr,C as Go,Ca as da,Cb as wr,Cd as Wa,D as Vo,Da as Wn,E as ko,Ea as Qi,Ed as xi,F as zo,Fa as Rn,Fd as bt,G as Wo,Ga as Zt,Gd as Je,Ge as Yr,H as Xo,Ha as Ft,Hd as sn,Hg as jn,I as Yo,Ia as Ji,Ic as Lr,Id as Br,Ig as Jr,J as Ko,Ja as er,Jc as La,Jd as xt,K as qo,Ka as bn,Kd as Hr,L as $o,La as pa,Ld as ln,M as Zo,Ma as ha,Mc as Ua,Md as vt,N as jo,Na as ma,Nc as Ia,Ne as $n,O as ai,Oa as It,Oc as Ur,Od as Xt,P as si,Pa as _a,Pc as Be,Q as li,Qa as ga,Qc as Ye,Qd as Xa,Qe as Kr,R as Gn,Ra as _i,Rc as Na,Rd as Ya,Re as qr,Rg as eo,S as ci,Sa as Xn,Sb as Ma,Sc as Oa,Sd as mt,Sf as Zr,Sg as to,T as fi,Ta as va,Tc as Fa,Td as Ri,Tf as Ci,U as ui,Ua as tr,Uc as jt,Ud as Gr,Uf as cn,V as di,Va as Ea,Vb as Ta,Vc as Ba,Ve as $r,Vf as fn,W as Qo,Wa as nr,Wb as xa,Wc as Ha,Wd as Kn,We as Zn,X as Jo,Xb as on,Xc as Ga,Xe as Cn,Y as ea,Ya as ir,Yb as Ra,Yc as st,Z as Wt,Za as gi,Zb as Yn,_ as ta,_a as vi,_b as yr,a as Po,aa as na,ab as Si,ad as Tt,af as Ai,b as qt,ba as ia,bb as rr,c as $t,ca as ra,cb as or,cd as Dt,ce as Vr,d as wo,da as oa,db as ar,dd as Nr,e as qi,ea as aa,eb as sr,f as yo,fb as lr,fd as Va,gb as cr,ge as bi,gg as $a,hb as fr,hd as Ti,he as kr,hg as jr,i as $i,ia as Mn,ib as ur,id as Ae,if as Pn,j as Do,ja as rn,jb as dr,je as Yt,k as Ht,ka as pi,kb as pr,ke as qn,l as En,la as hi,lb as hr,ld as Or,le as An,m as yt,ma as kn,mb as mr,md as an,mf as Ka,n as Mt,na as sa,nb as _r,nd as Fr,ne as zr,nf as qa,o as Gt,oa as la,ob as gr,od as ka,oe as Wr,p as Hn,pa as ca,pb as vr,q as nn,qa as Tn,qb as Er,qc as ba,r as Zi,ra as fa,rb as Sr,rc as Aa,rd as De,s as ji,sb as Mr,sc as Ca,t as Lo,ta as zn,tb as Tr,tc as Dr,td as Nt,u as Sn,ub as xr,uc as Pa,v as Uo,va as Vt,vb as Rr,vc as wa,vd as gt,w as Io,wa as mi,wb as Mi,wc as ya,we as Xr,x as No,xb as br,xc as Da,xg as Qr,y as Oo,ya as xn,yb as Ar,yg as Pi,z as Fo,zb as Sa}from"./chunks/chunk-HWBBULFK.js";function Es(){let e=null,n=!1,t=null,i=null;function o(r,u){t(r,u),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function ks(e){let n=new WeakMap;function t(l,S){let M=l.array,D=l.usage,T=M.byteLength,m=e.createBuffer();e.bindBuffer(S,m),e.bufferData(S,M,D),l.onUploadCallback();let v;if(M instanceof Float32Array)v=e.FLOAT;else if(M instanceof Uint16Array)l.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(M instanceof Int16Array)v=e.SHORT;else if(M instanceof Uint32Array)v=e.UNSIGNED_INT;else if(M instanceof Int32Array)v=e.INT;else if(M instanceof Int8Array)v=e.BYTE;else if(M instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(M instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+M);return{buffer:m,type:v,bytesPerElement:M.BYTES_PER_ELEMENT,version:l.version,size:T}}function i(l,S,M){let D=S.array,T=S.updateRanges;if(e.bindBuffer(M,l),T.length===0)e.bufferSubData(M,0,D);else{T.sort((v,U)=>v.start-U.start);let m=0;for(let v=1;v<T.length;v++){let U=T[m],C=T[v];C.start<=U.start+U.count+1?U.count=Math.max(U.count,C.start+C.count-U.start):(++m,T[m]=C)}T.length=m+1;for(let v=0,U=T.length;v<U;v++){let C=T[v];e.bufferSubData(M,C.start*D.BYTES_PER_ELEMENT,D,C.start,C.count)}S.clearUpdateRanges()}S.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let S=n.get(l);S&&(e.deleteBuffer(S.buffer),n.delete(l))}function u(l,S){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let D=n.get(l);(!D||D.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let M=n.get(l);if(M===void 0)n.set(l,t(l,S));else if(M.version<l.version){if(M.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(M.buffer,l,S),M.version=l.version}}return{get:o,remove:r,update:u}}var zs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ws=`#ifdef USE_ALPHAHASH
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
#endif`,Xs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ys=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ks=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$s=`#ifdef USE_AOMAP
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
#endif`,Zs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,js=`#ifdef USE_BATCHING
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
#endif`,Qs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Js=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,el=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nl=`#ifdef USE_IRIDESCENCE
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
#endif`,il=`#ifdef USE_BUMPMAP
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
#endif`,rl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ol=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,al=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ll=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ul=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dl=`#define PI 3.141592653589793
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
} // validated`,pl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hl=`vec3 transformedNormal = objectNormal;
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
#endif`,ml=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_l=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,El="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ml=`#ifdef USE_ENVMAP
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
#endif`,Tl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xl=`#ifdef USE_ENVMAP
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
#endif`,Rl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bl=`#ifdef USE_ENVMAP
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
#endif`,Al=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yl=`#ifdef USE_GRADIENTMAP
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
}`,Dl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ll=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ul=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Il=`uniform bool receiveShadow;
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
#endif`,Nl=`#ifdef USE_ENVMAP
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
#endif`,Ol=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gl=`PhysicalMaterial material;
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
#endif`,Vl=`struct PhysicalMaterial {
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
}`,kl=`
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
#endif`,zl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ql=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$l=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ql=`#if defined( USE_POINTS_UV )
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
#endif`,Jl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ec=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ic=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rc=`#ifdef USE_MORPHTARGETS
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
#endif`,oc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ac=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uc=`#ifdef USE_NORMALMAP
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
#endif`,dc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_c=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ec=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ac=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cc=`float getShadowMask() {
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
}`,Pc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wc=`#ifdef USE_SKINNING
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
#endif`,yc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dc=`#ifdef USE_SKINNING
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
#endif`,Lc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ic=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oc=`#ifdef USE_TRANSMISSION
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
#endif`,Fc=`#ifdef USE_TRANSMISSION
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
#endif`,Bc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zc=`uniform sampler2D t2D;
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
}`,Wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qc=`#include <common>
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
}`,$c=`#if DEPTH_PACKING == 3200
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
}`,Zc=`#define DISTANCE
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
}`,jc=`#define DISTANCE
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
}`,Qc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`uniform float scale;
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
}`,tf=`uniform vec3 diffuse;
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
}`,nf=`#include <common>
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
}`,rf=`uniform vec3 diffuse;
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
}`,of=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,sf=`#define MATCAP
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
}`,lf=`#define MATCAP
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
}`,cf=`#define NORMAL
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
}`,uf=`#define PHONG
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
}`,df=`#define PHONG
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
}`,pf=`#define STANDARD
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
}`,hf=`#define STANDARD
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
}`,mf=`#define TOON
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
}`,_f=`#define TOON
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
}`,gf=`uniform float size;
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
}`,vf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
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
}`,Sf=`uniform vec3 color;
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
}`,Mf=`uniform float rotation;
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:zs,alphahash_pars_fragment:Ws,alphamap_fragment:Xs,alphamap_pars_fragment:Ys,alphatest_fragment:Ks,alphatest_pars_fragment:qs,aomap_fragment:$s,aomap_pars_fragment:Zs,batching_pars_vertex:js,batching_vertex:Qs,begin_vertex:Js,beginnormal_vertex:el,bsdfs:tl,iridescence_fragment:nl,bumpmap_pars_fragment:il,clipping_planes_fragment:rl,clipping_planes_pars_fragment:ol,clipping_planes_pars_vertex:al,clipping_planes_vertex:sl,color_fragment:ll,color_pars_fragment:cl,color_pars_vertex:fl,color_vertex:ul,common:dl,cube_uv_reflection_fragment:pl,defaultnormal_vertex:hl,displacementmap_pars_vertex:ml,displacementmap_vertex:_l,emissivemap_fragment:gl,emissivemap_pars_fragment:vl,colorspace_fragment:El,colorspace_pars_fragment:Sl,envmap_fragment:Ml,envmap_common_pars_fragment:Tl,envmap_pars_fragment:xl,envmap_pars_vertex:Rl,envmap_physical_pars_fragment:Nl,envmap_vertex:bl,fog_vertex:Al,fog_pars_vertex:Cl,fog_fragment:Pl,fog_pars_fragment:wl,gradientmap_pars_fragment:yl,lightmap_pars_fragment:Dl,lights_lambert_fragment:Ll,lights_lambert_pars_fragment:Ul,lights_pars_begin:Il,lights_toon_fragment:Ol,lights_toon_pars_fragment:Fl,lights_phong_fragment:Bl,lights_phong_pars_fragment:Hl,lights_physical_fragment:Gl,lights_physical_pars_fragment:Vl,lights_fragment_begin:kl,lights_fragment_maps:zl,lights_fragment_end:Wl,logdepthbuf_fragment:Xl,logdepthbuf_pars_fragment:Yl,logdepthbuf_pars_vertex:Kl,logdepthbuf_vertex:ql,map_fragment:$l,map_pars_fragment:Zl,map_particle_fragment:jl,map_particle_pars_fragment:Ql,metalnessmap_fragment:Jl,metalnessmap_pars_fragment:ec,morphinstance_vertex:tc,morphcolor_vertex:nc,morphnormal_vertex:ic,morphtarget_pars_vertex:rc,morphtarget_vertex:oc,normal_fragment_begin:ac,normal_fragment_maps:sc,normal_pars_fragment:lc,normal_pars_vertex:cc,normal_vertex:fc,normalmap_pars_fragment:uc,clearcoat_normal_fragment_begin:dc,clearcoat_normal_fragment_maps:pc,clearcoat_pars_fragment:hc,iridescence_pars_fragment:mc,opaque_fragment:_c,packing:gc,premultiplied_alpha_fragment:vc,project_vertex:Ec,dithering_fragment:Sc,dithering_pars_fragment:Mc,roughnessmap_fragment:Tc,roughnessmap_pars_fragment:xc,shadowmap_pars_fragment:Rc,shadowmap_pars_vertex:bc,shadowmap_vertex:Ac,shadowmask_pars_fragment:Cc,skinbase_vertex:Pc,skinning_pars_vertex:wc,skinning_vertex:yc,skinnormal_vertex:Dc,specularmap_fragment:Lc,specularmap_pars_fragment:Uc,tonemapping_fragment:Ic,tonemapping_pars_fragment:Nc,transmission_fragment:Oc,transmission_pars_fragment:Fc,uv_pars_fragment:Bc,uv_pars_vertex:Hc,uv_vertex:Gc,worldpos_vertex:Vc,background_vert:kc,background_frag:zc,backgroundCube_vert:Wc,backgroundCube_frag:Xc,cube_vert:Yc,cube_frag:Kc,depth_vert:qc,depth_frag:$c,distanceRGBA_vert:Zc,distanceRGBA_frag:jc,equirect_vert:Qc,equirect_frag:Jc,linedashed_vert:ef,linedashed_frag:tf,meshbasic_vert:nf,meshbasic_frag:rf,meshlambert_vert:of,meshlambert_frag:af,meshmatcap_vert:sf,meshmatcap_frag:lf,meshnormal_vert:cf,meshnormal_frag:ff,meshphong_vert:uf,meshphong_frag:df,meshphysical_vert:pf,meshphysical_frag:hf,meshtoon_vert:mf,meshtoon_frag:_f,points_vert:gf,points_frag:vf,shadow_vert:Ef,shadow_frag:Sf,sprite_vert:Mf,sprite_frag:Tf},ce={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},zt={basic:{uniforms:xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new De(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:xt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:xt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new De(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:xt([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:xt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:xt([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:xt([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:xt([ce.common,ce.displacementmap,{referencePosition:{value:new Ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:xt([ce.lights,ce.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};zt.physical={uniforms:xt([zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var wi={r:0,b:0,g:0},un=new Fr,xf=new an;function Rf(e,n,t,i,o,r,u){let l=new De(0),S=r===!0?0:1,M,D,T=null,m=0,v=null;function U(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?t:n).get(E)),E}function C(b){let E=!1,H=U(b);H===null?a(l,S):H&&H.isColor&&(a(H,1),E=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,u):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function c(b,E){let H=U(E);H&&(H.isCubeTexture||H.mapping===kn)?(D===void 0&&(D=new Je(new sn(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Br(zt.backgroundCube.uniforms),vertexShader:zt.backgroundCube.vertexShader,fragmentShader:zt.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1})),D.geometry.deleteAttribute("normal"),D.geometry.deleteAttribute("uv"),D.onBeforeRender=function(w,g,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(D.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(D)),un.copy(E.backgroundRotation),un.x*=-1,un.y*=-1,un.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),D.material.uniforms.envMap.value=H,D.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,D.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,D.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,D.material.uniforms.backgroundRotation.value.setFromMatrix4(xf.makeRotationFromEuler(un)),D.material.toneMapped=st.getTransfer(H.colorSpace)!==it,(T!==H||m!==H.version||v!==e.toneMapping)&&(D.material.needsUpdate=!0,T=H,m=H.version,v=e.toneMapping),D.layers.enableAll(),b.unshift(D,D.geometry,D.material,0,0,null)):H&&H.isTexture&&(M===void 0&&(M=new Je(new Cn(2,2),new vt({name:"BackgroundMaterial",uniforms:Br(zt.background.uniforms),vertexShader:zt.background.vertexShader,fragmentShader:zt.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),M.geometry.deleteAttribute("normal"),Object.defineProperty(M.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(M)),M.material.uniforms.t2D.value=H,M.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,M.material.toneMapped=st.getTransfer(H.colorSpace)!==it,H.matrixAutoUpdate===!0&&H.updateMatrix(),M.material.uniforms.uvTransform.value.copy(H.matrix),(T!==H||m!==H.version||v!==e.toneMapping)&&(M.material.needsUpdate=!0,T=H,m=H.version,v=e.toneMapping),M.layers.enableAll(),b.unshift(M,M.geometry,M.material,0,0,null))}function a(b,E){b.getRGB(wi,Hr(e)),i.buffers.color.setClear(wi.r,wi.g,wi.b,E,u)}function P(){D!==void 0&&(D.geometry.dispose(),D.material.dispose(),D=void 0),M!==void 0&&(M.geometry.dispose(),M.material.dispose(),M=void 0)}return{getClearColor:function(){return l},setClearColor:function(b,E=1){l.set(b),S=E,a(l,S)},getClearAlpha:function(){return S},setClearAlpha:function(b){S=b,a(l,S)},render:C,addToRenderList:c,dispose:P}}function bf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=m(null),r=o,u=!1;function l(d,A,$,k,X){let ne=!1,q=T(k,$,A);r!==q&&(r=q,M(r.object)),ne=v(d,k,$,X),ne&&U(d,k,$,X),X!==null&&n.update(X,e.ELEMENT_ARRAY_BUFFER),(ne||u)&&(u=!1,E(d,A,$,k),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(X).buffer))}function S(){return e.createVertexArray()}function M(d){return e.bindVertexArray(d)}function D(d){return e.deleteVertexArray(d)}function T(d,A,$){let k=$.wireframe===!0,X=i[d.id];X===void 0&&(X={},i[d.id]=X);let ne=X[A.id];ne===void 0&&(ne={},X[A.id]=ne);let q=ne[k];return q===void 0&&(q=m(S()),ne[k]=q),q}function m(d){let A=[],$=[],k=[];for(let X=0;X<t;X++)A[X]=0,$[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:$,attributeDivisors:k,object:d,attributes:{},index:null}}function v(d,A,$,k){let X=r.attributes,ne=A.attributes,q=0,oe=$.getAttributes();for(let W in oe)if(oe[W].location>=0){let Le=X[W],Ne=ne[W];if(Ne===void 0&&(W==="instanceMatrix"&&d.instanceMatrix&&(Ne=d.instanceMatrix),W==="instanceColor"&&d.instanceColor&&(Ne=d.instanceColor)),Le===void 0||Le.attribute!==Ne||Ne&&Le.data!==Ne.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function U(d,A,$,k){let X={},ne=A.attributes,q=0,oe=$.getAttributes();for(let W in oe)if(oe[W].location>=0){let Le=ne[W];Le===void 0&&(W==="instanceMatrix"&&d.instanceMatrix&&(Le=d.instanceMatrix),W==="instanceColor"&&d.instanceColor&&(Le=d.instanceColor));let Ne={};Ne.attribute=Le,Le&&Le.data&&(Ne.data=Le.data),X[W]=Ne,q++}r.attributes=X,r.attributesNum=q,r.index=k}function C(){let d=r.newAttributes;for(let A=0,$=d.length;A<$;A++)d[A]=0}function c(d){a(d,0)}function a(d,A){let $=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;$[d]=1,k[d]===0&&(e.enableVertexAttribArray(d),k[d]=1),X[d]!==A&&(e.vertexAttribDivisor(d,A),X[d]=A)}function P(){let d=r.newAttributes,A=r.enabledAttributes;for(let $=0,k=A.length;$<k;$++)A[$]!==d[$]&&(e.disableVertexAttribArray($),A[$]=0)}function b(d,A,$,k,X,ne,q){q===!0?e.vertexAttribIPointer(d,A,$,X,ne):e.vertexAttribPointer(d,A,$,k,X,ne)}function E(d,A,$,k){C();let X=k.attributes,ne=$.getAttributes(),q=A.defaultAttributeValues;for(let oe in ne){let W=ne[oe];if(W.location>=0){let Me=X[oe];if(Me===void 0&&(oe==="instanceMatrix"&&d.instanceMatrix&&(Me=d.instanceMatrix),oe==="instanceColor"&&d.instanceColor&&(Me=d.instanceColor)),Me!==void 0){let Le=Me.normalized,Ne=Me.itemSize,Ve=n.get(Me);if(Ve===void 0)continue;let tt=Ve.buffer,V=Ve.type,Q=Ve.bytesPerElement,de=V===e.INT||V===e.UNSIGNED_INT||Me.gpuType===Qi;if(Me.isInterleavedBufferAttribute){let j=Me.data,Te=j.stride,ke=Me.offset;if(j.isInstancedInterleavedBuffer){for(let be=0;be<W.locationSize;be++)a(W.location+be,j.meshPerAttribute);d.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<W.locationSize;be++)c(W.location+be);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let be=0;be<W.locationSize;be++)b(W.location+be,Ne/W.locationSize,V,Le,Te*Q,(ke+Ne/W.locationSize*be)*Q,de)}else{if(Me.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)a(W.location+j,Me.meshPerAttribute);d.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let j=0;j<W.locationSize;j++)c(W.location+j);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let j=0;j<W.locationSize;j++)b(W.location+j,Ne/W.locationSize,V,Le,Ne*Q,Ne/W.locationSize*j*Q,de)}}else if(q!==void 0){let Le=q[oe];if(Le!==void 0)switch(Le.length){case 2:e.vertexAttrib2fv(W.location,Le);break;case 3:e.vertexAttrib3fv(W.location,Le);break;case 4:e.vertexAttrib4fv(W.location,Le);break;default:e.vertexAttrib1fv(W.location,Le)}}}}P()}function H(){x();for(let d in i){let A=i[d];for(let $ in A){let k=A[$];for(let X in k)D(k[X].object),delete k[X];delete A[$]}delete i[d]}}function w(d){if(i[d.id]===void 0)return;let A=i[d.id];for(let $ in A){let k=A[$];for(let X in k)D(k[X].object),delete k[X];delete A[$]}delete i[d.id]}function g(d){for(let A in i){let $=i[A];if($[d.id]===void 0)continue;let k=$[d.id];for(let X in k)D(k[X].object),delete k[X];delete $[d.id]}}function x(){p(),u=!0,r!==o&&(r=o,M(r.object))}function p(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:l,reset:x,resetDefaultState:p,dispose:H,releaseStatesOfGeometry:w,releaseStatesOfProgram:g,initAttributes:C,enableAttribute:c,disableUnusedAttributes:P}}function Af(e,n,t){let i;function o(M){i=M}function r(M,D){e.drawArrays(i,M,D),t.update(D,i,1)}function u(M,D,T){T!==0&&(e.drawArraysInstanced(i,M,D,T),t.update(D,i,T))}function l(M,D,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,M,0,D,0,T);let v=0;for(let U=0;U<T;U++)v+=D[U];t.update(v,i,1)}function S(M,D,T,m){if(T===0)return;let v=n.get("WEBGL_multi_draw");if(v===null)for(let U=0;U<M.length;U++)u(M[U],D[U],m[U]);else{v.multiDrawArraysInstancedWEBGL(i,M,0,D,0,m,0,T);let U=0;for(let C=0;C<T;C++)U+=D[C]*m[C];t.update(U,i,1)}}this.setMode=o,this.render=r,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=S}function Cf(e,n,t,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let g=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(g){return!(g!==It&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let x=g===Ft&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(g!==kt&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&g!==Zt&&!x)}function S(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let M=t.precision!==void 0?t.precision:"highp",D=S(M);D!==M&&(console.warn("THREE.WebGLRenderer:",M,"not supported, using",D,"instead."),M=D);let T=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),U=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),a=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),H=U>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:S,textureFormatReadable:u,textureTypeReadable:l,precision:M,logarithmicDepthBuffer:T,reverseDepthBuffer:m,maxTextures:v,maxVertexTextures:U,maxTextureSize:C,maxCubemapSize:c,maxAttributes:a,maxVertexUniforms:P,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:H,maxSamples:w}}function Pf(e){let n=this,t=null,i=0,o=!1,r=!1,u=new bi,l=new Ye,S={value:null,needsUpdate:!1};this.uniform=S,this.numPlanes=0,this.numIntersection=0,this.init=function(T,m){let v=T.length!==0||m||i!==0||o;return o=m,i=T.length,v},this.beginShadows=function(){r=!0,D(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(T,m){t=D(T,m,0)},this.setState=function(T,m,v){let U=T.clippingPlanes,C=T.clipIntersection,c=T.clipShadows,a=e.get(T);if(!o||U===null||U.length===0||r&&!c)r?D(null):M();else{let P=r?0:i,b=P*4,E=a.clippingState||null;S.value=E,E=D(U,m,b,v);for(let H=0;H!==b;++H)E[H]=t[H];a.clippingState=E,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function M(){S.value!==t&&(S.value=t,S.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function D(T,m,v,U){let C=T!==null?T.length:0,c=null;if(C!==0){if(c=S.value,U!==!0||c===null){let a=v+C*4,P=m.matrixWorldInverse;l.getNormalMatrix(P),(c===null||c.length<a)&&(c=new Float32Array(a));for(let b=0,E=v;b!==C;++b,E+=4)u.copy(T[b]).applyMatrix4(P,l),u.normal.toArray(c,E),c[E+3]=u.constant}S.value=c,S.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,c}}function wf(e){let n=new WeakMap;function t(u,l){return l===pi?u.mapping=Mn:l===hi&&(u.mapping=rn),u}function i(u){if(u&&u.isTexture){let l=u.mapping;if(l===pi||l===hi)if(n.has(u)){let S=n.get(u).texture;return t(S,u.mapping)}else{let S=u.image;if(S&&S.height>0){let M=new Ya(S.height);return M.fromEquirectangularTexture(e,u),n.set(u,M),u.addEventListener("dispose",o),t(M.texture,u.mapping)}else return null}}return u}function o(u){let l=u.target;l.removeEventListener("dispose",o);let S=n.get(l);S!==void 0&&(n.delete(l),S.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}var yn=4,Za=[.125,.215,.35,.446,.526,.582],hn=20,no=new Ci,ja=new De,io=null,ro=0,oo=0,ao=!1,pn=(1+Math.sqrt(5))/2,wn=1/pn,Qa=[new Ae(-pn,wn,0),new Ae(pn,wn,0),new Ae(-wn,0,pn),new Ae(wn,0,pn),new Ae(0,pn,-wn),new Ae(0,pn,wn),new Ae(-1,1,-1),new Ae(1,1,-1),new Ae(-1,1,1),new Ae(1,1,1)],yf=new Ae,Li=class{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,r={}){let{size:u=256,position:l=yf}=r;io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);let S=this._allocateTargets();return S.depthBuffer=!0,this._sceneToCubeUV(n,i,o,S,l),t>0&&this._blur(S,0,0,t),this._applyPMREM(S),this._cleanup(S),S}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ts(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=es(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(io,ro,oo),this._renderer.xr.enabled=ao,n.scissorTest=!1,yi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Mn||n.mapping===rn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ft,format:It,colorSpace:Yn,depthBuffer:!1},o=Ja(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ja(n,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Df(r)),this._blurMaterial=Lf(r,n,t)}return o}_compileMaterial(n){let t=new Je(this._lodPlanes[0],n);this._renderer.compile(t,no)}_sceneToCubeUV(n,t,i,o,r){let S=new Xt(90,1,t,i),M=[1,-1,1,1,1,1],D=[1,1,1,-1,-1,-1],T=this._renderer,m=T.autoClear,v=T.toneMapping;T.getClearColor(ja),T.toneMapping=Wt,T.autoClear=!1;let U=new Nt({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1}),C=new Je(new sn,U),c=!1,a=n.background;a?a.isColor&&(U.color.copy(a),n.background=null,c=!0):(U.color.copy(ja),c=!0);for(let P=0;P<6;P++){let b=P%3;b===0?(S.up.set(0,M[P],0),S.position.set(r.x,r.y,r.z),S.lookAt(r.x+D[P],r.y,r.z)):b===1?(S.up.set(0,0,M[P]),S.position.set(r.x,r.y,r.z),S.lookAt(r.x,r.y+D[P],r.z)):(S.up.set(0,M[P],0),S.position.set(r.x,r.y,r.z),S.lookAt(r.x,r.y,r.z+D[P]));let E=this._cubeSize;yi(o,b*E,P>2?E:0,E,E),T.setRenderTarget(o),c&&T.render(C,S),T.render(n,S)}C.geometry.dispose(),C.material.dispose(),T.toneMapping=v,T.autoClear=m,n.background=a}_textureToCubeUV(n,t){let i=this._renderer,o=n.mapping===Mn||n.mapping===rn;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ts()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=es());let r=o?this._cubemapMaterial:this._equirectMaterial,u=new Je(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=n;let S=this._cubeSize;yi(t,0,0,3*S,2*S),i.setRenderTarget(t),i.render(u,no)}_applyPMREM(n){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let o=this._lodPlanes.length;for(let r=1;r<o;r++){let u=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Qa[(o-r-1)%Qa.length];this._blur(n,r-1,r,u,l)}t.autoClear=i}_blur(n,t,i,o,r){let u=this._pingPongRenderTarget;this._halfBlur(n,u,t,i,o,"latitudinal",r),this._halfBlur(u,n,i,i,o,"longitudinal",r)}_halfBlur(n,t,i,o,r,u,l){let S=this._renderer,M=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let D=3,T=new Je(this._lodPlanes[o],M),m=M.uniforms,v=this._sizeLods[i]-1,U=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*hn-1),C=r/U,c=isFinite(r)?1+Math.floor(D*C):hn;c>hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${hn}`);let a=[],P=0;for(let g=0;g<hn;++g){let x=g/C,p=Math.exp(-x*x/2);a.push(p),g===0?P+=p:g<c&&(P+=2*p)}for(let g=0;g<a.length;g++)a[g]=a[g]/P;m.envMap.value=n.texture,m.samples.value=c,m.weights.value=a,m.latitudinal.value=u==="latitudinal",l&&(m.poleAxis.value=l);let{_lodMax:b}=this;m.dTheta.value=U,m.mipInt.value=b-i;let E=this._sizeLods[o],H=3*E*(o>b-yn?o-b+yn:0),w=4*(this._cubeSize-E);yi(t,H,w,3*E,2*E),S.setRenderTarget(t),S.render(T,no)}};function Df(e){let n=[],t=[],i=[],o=e,r=e-yn+1+Za.length;for(let u=0;u<r;u++){let l=Math.pow(2,o);t.push(l);let S=1/l;u>e-yn?S=Za[u-e+yn-1]:u===0&&(S=0),i.push(S);let M=1/(l-2),D=-M,T=1+M,m=[D,D,T,D,T,T,D,D,T,T,D,T],v=6,U=6,C=3,c=2,a=1,P=new Float32Array(C*U*v),b=new Float32Array(c*U*v),E=new Float32Array(a*U*v);for(let w=0;w<v;w++){let g=w%3*2/3-1,x=w>2?0:-1,p=[g,x,0,g+2/3,x,0,g+2/3,x+1,0,g,x,0,g+2/3,x+1,0,g,x+1,0];P.set(p,C*U*w),b.set(m,c*U*w);let d=[w,w,w,w,w,w];E.set(d,a*U*w)}let H=new bt;H.setAttribute("position",new gt(P,C)),H.setAttribute("uv",new gt(b,c)),H.setAttribute("faceIndex",new gt(E,a)),n.push(H),o>yn&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Ja(e,n,t){let i=new Dt(e,n,t);return i.texture.mapping=kn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yi(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function Lf(e,n,t){let i=new Float32Array(hn),o=new Ae(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:hn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:go(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function es(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:go(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function ts(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function go(){return`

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
	`}function Uf(e){let n=new WeakMap,t=null;function i(l){if(l&&l.isTexture){let S=l.mapping,M=S===pi||S===hi,D=S===Mn||S===rn;if(M||D){let T=n.get(l),m=T!==void 0?T.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return t===null&&(t=new Li(e)),T=M?t.fromEquirectangular(l,T):t.fromCubemap(l,T),T.texture.pmremVersion=l.pmremVersion,n.set(l,T),T.texture;if(T!==void 0)return T.texture;{let v=l.image;return M&&v&&v.height>0||D&&v&&o(v)?(t===null&&(t=new Li(e)),T=M?t.fromEquirectangular(l):t.fromCubemap(l),T.texture.pmremVersion=l.pmremVersion,n.set(l,T),l.addEventListener("dispose",r),T.texture):null}}}return l}function o(l){let S=0,M=6;for(let D=0;D<M;D++)l[D]!==void 0&&S++;return S===M}function r(l){let S=l.target;S.removeEventListener("dispose",r);let M=n.get(S);M!==void 0&&(n.delete(S),M.dispose())}function u(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function If(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let o=t(i);return o===null&&jt("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Nf(e,n,t,i){let o={},r=new WeakMap;function u(T){let m=T.target;m.index!==null&&n.remove(m.index);for(let U in m.attributes)n.remove(m.attributes[U]);m.removeEventListener("dispose",u),delete o[m.id];let v=r.get(m);v&&(n.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(T,m){return o[m.id]===!0||(m.addEventListener("dispose",u),o[m.id]=!0,t.memory.geometries++),m}function S(T){let m=T.attributes;for(let v in m)n.update(m[v],e.ARRAY_BUFFER)}function M(T){let m=[],v=T.index,U=T.attributes.position,C=0;if(v!==null){let P=v.array;C=v.version;for(let b=0,E=P.length;b<E;b+=3){let H=P[b+0],w=P[b+1],g=P[b+2];m.push(H,w,w,g,g,H)}}else if(U!==void 0){let P=U.array;C=U.version;for(let b=0,E=P.length/3-1;b<E;b+=3){let H=b+0,w=b+1,g=b+2;m.push(H,w,w,g,g,H)}}else return;let c=new(Na(m)?Wa:za)(m,1);c.version=C;let a=r.get(T);a&&n.remove(a),r.set(T,c)}function D(T){let m=r.get(T);if(m){let v=T.index;v!==null&&m.version<v.version&&M(T)}else M(T);return r.get(T)}return{get:l,update:S,getWireframeAttribute:D}}function Of(e,n,t){let i;function o(m){i=m}let r,u;function l(m){r=m.type,u=m.bytesPerElement}function S(m,v){e.drawElements(i,v,r,m*u),t.update(v,i,1)}function M(m,v,U){U!==0&&(e.drawElementsInstanced(i,v,r,m*u,U),t.update(v,i,U))}function D(m,v,U){if(U===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,r,m,0,U);let c=0;for(let a=0;a<U;a++)c+=v[a];t.update(c,i,1)}function T(m,v,U,C){if(U===0)return;let c=n.get("WEBGL_multi_draw");if(c===null)for(let a=0;a<m.length;a++)M(m[a]/u,v[a],C[a]);else{c.multiDrawElementsInstancedWEBGL(i,v,0,r,m,0,C,0,U);let a=0;for(let P=0;P<U;P++)a+=v[P]*C[P];t.update(a,i,1)}}this.setMode=o,this.setIndex=l,this.render=S,this.renderInstances=M,this.renderMultiDraw=D,this.renderMultiDrawInstances=T}function Ff(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,u,l){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=l*(r/3);break;case e.LINES:t.lines+=l*(r/2);break;case e.LINE_STRIP:t.lines+=l*(r-1);break;case e.LINE_LOOP:t.lines+=l*r;break;case e.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Bf(e,n,t){let i=new WeakMap,o=new Tt;function r(u,l,S){let M=u.morphTargetInfluences,D=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,T=D!==void 0?D.length:0,m=i.get(l);if(m===void 0||m.count!==T){let p=function(){g.dispose(),i.delete(l),l.removeEventListener("dispose",p)};m!==void 0&&m.texture.dispose();let v=l.morphAttributes.position!==void 0,U=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],a=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],b=0;v===!0&&(b=1),U===!0&&(b=2),C===!0&&(b=3);let E=l.attributes.position.count*b,H=1;E>n.maxTextureSize&&(H=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize);let w=new Float32Array(E*H*4*T),g=new Nr(w,E,H,T);g.type=Zt,g.needsUpdate=!0;let x=b*4;for(let d=0;d<T;d++){let A=c[d],$=a[d],k=P[d],X=E*H*4*d;for(let ne=0;ne<A.count;ne++){let q=ne*x;v===!0&&(o.fromBufferAttribute(A,ne),w[X+q+0]=o.x,w[X+q+1]=o.y,w[X+q+2]=o.z,w[X+q+3]=0),U===!0&&(o.fromBufferAttribute($,ne),w[X+q+4]=o.x,w[X+q+5]=o.y,w[X+q+6]=o.z,w[X+q+7]=0),C===!0&&(o.fromBufferAttribute(k,ne),w[X+q+8]=o.x,w[X+q+9]=o.y,w[X+q+10]=o.z,w[X+q+11]=k.itemSize===4?o.w:1)}}m={count:T,texture:g,size:new Be(E,H)},i.set(l,m),l.addEventListener("dispose",p)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)S.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let v=0;for(let C=0;C<M.length;C++)v+=M[C];let U=l.morphTargetsRelative?1:1-v;S.getUniforms().setValue(e,"morphTargetBaseInfluence",U),S.getUniforms().setValue(e,"morphTargetInfluences",M)}S.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),S.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:r}}function Hf(e,n,t,i){let o=new WeakMap;function r(S){let M=i.render.frame,D=S.geometry,T=n.get(S,D);if(o.get(T)!==M&&(n.update(T),o.set(T,M)),S.isInstancedMesh&&(S.hasEventListener("dispose",l)===!1&&S.addEventListener("dispose",l),o.get(S)!==M&&(t.update(S.instanceMatrix,e.ARRAY_BUFFER),S.instanceColor!==null&&t.update(S.instanceColor,e.ARRAY_BUFFER),o.set(S,M))),S.isSkinnedMesh){let m=S.skeleton;o.get(m)!==M&&(m.update(),o.set(m,M))}return T}function u(){o=new WeakMap}function l(S){let M=S.target;M.removeEventListener("dispose",l),t.remove(M.instanceMatrix),M.instanceColor!==null&&t.remove(M.instanceColor)}return{update:r,dispose:u}}var Ss=new Ir,ns=new Xr(1,1),Ms=new Nr,Ts=new Va,xs=new Xa,is=[],rs=[],os=new Float32Array(16),as=new Float32Array(9),ss=new Float32Array(4);function Ln(e,n,t){let i=e[0];if(i<=0||i>0)return e;let o=n*t,r=is[o];if(r===void 0&&(r=new Float32Array(o),is[o]=r),n!==0){i.toArray(r,0);for(let u=1,l=0;u!==n;++u)l+=t,e[u].toArray(r,l)}return r}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ii(e,n){let t=rs[n];t===void 0&&(t=new Int32Array(n),rs[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Gf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Vf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function kf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function zf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function Wf(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;ss.set(i),e.uniformMatrix2fv(this.addr,!1,ss),ft(t,i)}}function Xf(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;as.set(i),e.uniformMatrix3fv(this.addr,!1,as),ft(t,i)}}function Yf(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;os.set(i),e.uniformMatrix4fv(this.addr,!1,os),ft(t,i)}}function Kf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function qf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function $f(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function Zf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function jf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Qf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function Jf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function eu(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function tu(e,n,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(ns.compareFunction=Dr,r=ns):r=Ss,t.setTexture2D(n||r,o)}function nu(e,n,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||Ts,o)}function iu(e,n,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||xs,o)}function ru(e,n,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||Ms,o)}function ou(e){switch(e){case 5126:return Gf;case 35664:return Vf;case 35665:return kf;case 35666:return zf;case 35674:return Wf;case 35675:return Xf;case 35676:return Yf;case 5124:case 35670:return Kf;case 35667:case 35671:return qf;case 35668:case 35672:return $f;case 35669:case 35673:return Zf;case 5125:return jf;case 36294:return Qf;case 36295:return Jf;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return tu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return ru}}function au(e,n){e.uniform1fv(this.addr,n)}function su(e,n){let t=Ln(n,this.size,2);e.uniform2fv(this.addr,t)}function lu(e,n){let t=Ln(n,this.size,3);e.uniform3fv(this.addr,t)}function cu(e,n){let t=Ln(n,this.size,4);e.uniform4fv(this.addr,t)}function fu(e,n){let t=Ln(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function uu(e,n){let t=Ln(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function du(e,n){let t=Ln(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function pu(e,n){e.uniform1iv(this.addr,n)}function hu(e,n){e.uniform2iv(this.addr,n)}function mu(e,n){e.uniform3iv(this.addr,n)}function _u(e,n){e.uniform4iv(this.addr,n)}function gu(e,n){e.uniform1uiv(this.addr,n)}function vu(e,n){e.uniform2uiv(this.addr,n)}function Eu(e,n){e.uniform3uiv(this.addr,n)}function Su(e,n){e.uniform4uiv(this.addr,n)}function Mu(e,n,t){let i=this.cache,o=n.length,r=Ii(t,o);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==o;++u)t.setTexture2D(n[u]||Ss,r[u])}function Tu(e,n,t){let i=this.cache,o=n.length,r=Ii(t,o);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==o;++u)t.setTexture3D(n[u]||Ts,r[u])}function xu(e,n,t){let i=this.cache,o=n.length,r=Ii(t,o);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==o;++u)t.setTextureCube(n[u]||xs,r[u])}function Ru(e,n,t){let i=this.cache,o=n.length,r=Ii(t,o);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==o;++u)t.setTexture2DArray(n[u]||Ms,r[u])}function bu(e){switch(e){case 5126:return au;case 35664:return su;case 35665:return lu;case 35666:return cu;case 35674:return fu;case 35675:return uu;case 35676:return du;case 5124:case 35670:return pu;case 35667:case 35671:return hu;case 35668:case 35672:return mu;case 35669:case 35673:return _u;case 5125:return gu;case 36294:return vu;case 36295:return Eu;case 36296:return Su;case 35678:case 36198:case 36298:case 36306:case 35682:return Mu;case 35679:case 36299:case 36307:return Tu;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return Ru}}var lo=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ou(t.type)}},co=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bu(t.type)}},fo=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let o=this.seq;for(let r=0,u=o.length;r!==u;++r){let l=o[r];l.setValue(n,t[l.id],i)}}},so=/(\w+)(\])?(\[|\.)?/g;function ls(e,n){e.seq.push(n),e.map[n.id]=n}function Au(e,n,t){let i=e.name,o=i.length;for(so.lastIndex=0;;){let r=so.exec(i),u=so.lastIndex,l=r[1],S=r[2]==="]",M=r[3];if(S&&(l=l|0),M===void 0||M==="["&&u+2===o){ls(t,M===void 0?new lo(l,e,n):new co(l,e,n));break}else{let T=t.map[l];T===void 0&&(T=new fo(l),ls(t,T)),t=T}}}var Dn=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let r=n.getActiveUniform(t,o),u=n.getUniformLocation(t,r.name);Au(r,u,this)}}setValue(n,t,i,o){let r=this.map[t];r!==void 0&&r.setValue(n,i,o)}setOptional(n,t,i){let o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let r=0,u=t.length;r!==u;++r){let l=t[r],S=i[l.id];S.needsUpdate!==!1&&l.setValue(n,S.value,o)}}static seqWithValue(n,t){let i=[];for(let o=0,r=n.length;o!==r;++o){let u=n[o];u.id in t&&i.push(u)}return i}};function cs(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var Cu=37297,Pu=0;function wu(e,n){let t=e.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let u=o;u<r;u++){let l=u+1;i.push(`${l===n?">":" "} ${l}: ${t[u]}`)}return i.join(`
`)}var fs=new Ye;function yu(e){st._getMatrix(fs,st.workingColorSpace,e);let n=`mat3( ${fs.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(e)){case yr:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function us(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),o=e.getShaderInfoLog(n).trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let u=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+wu(e.getShaderSource(n),u)}else return o}function Du(e,n){let t=yu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lu(e,n){let t;switch(n){case ta:t="Linear";break;case Vn:t="Reinhard";break;case na:t="Cineon";break;case ia:t="ACESFilmic";break;case oa:t="AgX";break;case aa:t="Neutral";break;case ra:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Di=new Ae;function Uu(){st.getLuminanceCoefficients(Di);let e=Di.x.toFixed(4),n=Di.y.toFixed(4),t=Di.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qn).join(`
`)}function Nu(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Ou(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){let r=e.getActiveAttrib(n,o),u=r.name,l=1;r.type===e.FLOAT_MAT2&&(l=2),r.type===e.FLOAT_MAT3&&(l=3),r.type===e.FLOAT_MAT4&&(l=4),t[u]={type:r.type,location:e.getAttribLocation(n,u),locationSize:l}}return t}function Qn(e){return e!==""}function ds(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ps(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(e){return e.replace(Fu,Hu)}var Bu=new Map;function Hu(e,n){let t=Ge[n];if(t===void 0){let i=Bu.get(n);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return uo(t)}var Gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hs(e){return e.replace(Gu,Vu)}function Vu(e,n,t,i){let o="";for(let r=parseInt(n);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function ms(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function ku(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===$i?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Do?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ht&&(n="SHADOWMAP_TYPE_VSM"),n}function zu(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Mn:case rn:n="ENVMAP_TYPE_CUBE";break;case kn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Wu(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case rn:n="ENVMAP_MODE_REFRACTION";break}return n}function Xu(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Qo:n="ENVMAP_BLENDING_MULTIPLY";break;case Jo:n="ENVMAP_BLENDING_MIX";break;case ea:n="ENVMAP_BLENDING_ADD";break}return n}function Yu(e){let n=e.envMapCubeUVHeight;if(n===null)return null;let t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ku(e,n,t,i){let o=e.getContext(),r=t.defines,u=t.vertexShader,l=t.fragmentShader,S=ku(t),M=zu(t),D=Wu(t),T=Xu(t),m=Yu(t),v=Iu(t),U=Nu(r),C=o.createProgram(),c,a,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U].filter(Qn).join(`
`),c.length>0&&(c+=`
`),a=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U].filter(Qn).join(`
`),a.length>0&&(a+=`
`)):(c=[ms(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+D:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qn).join(`
`),a=[ms(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.envMap?"#define "+D:"",t.envMap?"#define "+T:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wt?"#define TONE_MAPPING":"",t.toneMapping!==Wt?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Wt?Lu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Du("linearToOutputTexel",t.outputColorSpace),Uu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qn).join(`
`)),u=uo(u),u=ds(u,t),u=ps(u,t),l=uo(l),l=ds(l,t),l=ps(l,t),u=hs(u),l=hs(l),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,c=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,a=["#define varying in",t.glslVersion===Lr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+a);let b=P+c+u,E=P+a+l,H=cs(o,o.VERTEX_SHADER,b),w=cs(o,o.FRAGMENT_SHADER,E);o.attachShader(C,H),o.attachShader(C,w),t.index0AttributeName!==void 0?o.bindAttribLocation(C,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(C,0,"position"),o.linkProgram(C);function g(A){if(e.debug.checkShaderErrors){let $=o.getProgramInfoLog(C).trim(),k=o.getShaderInfoLog(H).trim(),X=o.getShaderInfoLog(w).trim(),ne=!0,q=!0;if(o.getProgramParameter(C,o.LINK_STATUS)===!1)if(ne=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,C,H,w);else{let oe=us(o,H,"vertex"),W=us(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(C,o.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+$+`
`+oe+`
`+W)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(k===""||X==="")&&(q=!1);q&&(A.diagnostics={runnable:ne,programLog:$,vertexShader:{log:k,prefix:c},fragmentShader:{log:X,prefix:a}})}o.deleteShader(H),o.deleteShader(w),x=new Dn(o,C),p=Ou(o,C)}let x;this.getUniforms=function(){return x===void 0&&g(this),x};let p;this.getAttributes=function(){return p===void 0&&g(this),p};let d=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=o.getProgramParameter(C,Cu)),d},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pu++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=H,this.fragmentShader=w,this}var qu=0,po=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){let t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),u=this._getShaderCacheForMaterial(n);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new ho(n),t.set(n,i)),i}},ho=class{constructor(n){this.id=qu++,this.code=n,this.usedTimes=0}};function $u(e,n,t,i,o,r,u){let l=new ka,S=new po,M=new Set,D=[],T=o.logarithmicDepthBuffer,m=o.vertexTextures,v=o.precision,U={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(p){return M.add(p),p===0?"uv":`uv${p}`}function c(p,d,A,$,k){let X=$.fog,ne=k.geometry,q=p.isMeshStandardMaterial?$.environment:null,oe=(p.isMeshStandardMaterial?t:n).get(p.envMap||q),W=oe&&oe.mapping===kn?oe.image.height:null,Me=U[p.type];p.precision!==null&&(v=o.getMaxPrecision(p.precision),v!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",v,"instead."));let Le=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ne=Le!==void 0?Le.length:0,Ve=0;ne.morphAttributes.position!==void 0&&(Ve=1),ne.morphAttributes.normal!==void 0&&(Ve=2),ne.morphAttributes.color!==void 0&&(Ve=3);let tt,V,Q,de;if(Me){let We=zt[Me];tt=We.vertexShader,V=We.fragmentShader}else tt=p.vertexShader,V=p.fragmentShader,S.update(p),Q=S.getVertexShaderID(p),de=S.getFragmentShaderID(p);let j=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,be=k.isBatchedMesh===!0,je=!!p.map,ze=!!p.matcap,He=!!oe,_=!!p.aoMap,rt=!!p.lightMap,Re=!!p.bumpMap,Ce=!!p.normalMap,ge=!!p.displacementMap,Oe=!!p.emissiveMap,fe=!!p.metalnessMap,h=!!p.roughnessMap,s=p.anisotropy>0,I=p.clearcoat>0,K=p.dispersion>0,Z=p.iridescence>0,G=p.sheen>0,Se=p.transmission>0,se=s&&!!p.anisotropyMap,pe=I&&!!p.clearcoatMap,J=I&&!!p.clearcoatNormalMap,N=I&&!!p.clearcoatRoughnessMap,z=Z&&!!p.iridescenceMap,ee=Z&&!!p.iridescenceThicknessMap,ve=G&&!!p.sheenColorMap,re=G&&!!p.sheenRoughnessMap,he=!!p.specularMap,_e=!!p.specularColorMap,xe=!!p.specularIntensityMap,R=Se&&!!p.transmissionMap,ie=Se&&!!p.thicknessMap,B=!!p.gradientMap,Y=!!p.alphaMap,ae=p.alphaTest>0,le=!!p.alphaHash,Fe=!!p.extensions,nt=Wt;p.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let pt={shaderID:Me,shaderType:p.type,shaderName:p.name,vertexShader:tt,fragmentShader:V,defines:p.defines,customVertexShaderID:Q,customFragmentShaderID:de,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:v,batching:be,batchingColor:be&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Yn,alphaToCoverage:!!p.alphaToCoverage,map:je,matcap:ze,envMap:He,envMapMode:He&&oe.mapping,envMapCubeUVHeight:W,aoMap:_,lightMap:rt,bumpMap:Re,normalMap:Ce,displacementMap:m&&ge,emissiveMap:Oe,normalMapObjectSpace:Ce&&p.normalMapType===xa,normalMapTangentSpace:Ce&&p.normalMapType===Ta,metalnessMap:fe,roughnessMap:h,anisotropy:s,anisotropyMap:se,clearcoat:I,clearcoatMap:pe,clearcoatNormalMap:J,clearcoatRoughnessMap:N,dispersion:K,iridescence:Z,iridescenceMap:z,iridescenceThicknessMap:ee,sheen:G,sheenColorMap:ve,sheenRoughnessMap:re,specularMap:he,specularColorMap:_e,specularIntensityMap:xe,transmission:Se,transmissionMap:R,thicknessMap:ie,gradientMap:B,opaque:p.transparent===!1&&p.blending===Hn&&p.alphaToCoverage===!1,alphaMap:Y,alphaTest:ae,alphaHash:le,combine:p.combine,mapUv:je&&C(p.map.channel),aoMapUv:_&&C(p.aoMap.channel),lightMapUv:rt&&C(p.lightMap.channel),bumpMapUv:Re&&C(p.bumpMap.channel),normalMapUv:Ce&&C(p.normalMap.channel),displacementMapUv:ge&&C(p.displacementMap.channel),emissiveMapUv:Oe&&C(p.emissiveMap.channel),metalnessMapUv:fe&&C(p.metalnessMap.channel),roughnessMapUv:h&&C(p.roughnessMap.channel),anisotropyMapUv:se&&C(p.anisotropyMap.channel),clearcoatMapUv:pe&&C(p.clearcoatMap.channel),clearcoatNormalMapUv:J&&C(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&C(p.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&C(p.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&C(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&C(p.sheenColorMap.channel),sheenRoughnessMapUv:re&&C(p.sheenRoughnessMap.channel),specularMapUv:he&&C(p.specularMap.channel),specularColorMapUv:_e&&C(p.specularColorMap.channel),specularIntensityMapUv:xe&&C(p.specularIntensityMap.channel),transmissionMapUv:R&&C(p.transmissionMap.channel),thicknessMapUv:ie&&C(p.thicknessMap.channel),alphaMapUv:Y&&C(p.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Ce||s),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!ne.attributes.uv&&(je||Y),fog:!!X,useFog:p.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:T,reverseDepthBuffer:Te,skinning:k.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ve,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:je&&p.map.isVideoTexture===!0&&st.getTransfer(p.map.colorSpace)===it,decodeVideoTextureEmissive:Oe&&p.emissiveMap.isVideoTexture===!0&&st.getTransfer(p.emissiveMap.colorSpace)===it,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Mt,flipSided:p.side===yt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Fe&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&p.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return pt.vertexUv1s=M.has(1),pt.vertexUv2s=M.has(2),pt.vertexUv3s=M.has(3),M.clear(),pt}function a(p){let d=[];if(p.shaderID?d.push(p.shaderID):(d.push(p.customVertexShaderID),d.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)d.push(A),d.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(P(d,p),b(d,p),d.push(e.outputColorSpace)),d.push(p.customProgramCacheKey),d.join()}function P(p,d){p.push(d.precision),p.push(d.outputColorSpace),p.push(d.envMapMode),p.push(d.envMapCubeUVHeight),p.push(d.mapUv),p.push(d.alphaMapUv),p.push(d.lightMapUv),p.push(d.aoMapUv),p.push(d.bumpMapUv),p.push(d.normalMapUv),p.push(d.displacementMapUv),p.push(d.emissiveMapUv),p.push(d.metalnessMapUv),p.push(d.roughnessMapUv),p.push(d.anisotropyMapUv),p.push(d.clearcoatMapUv),p.push(d.clearcoatNormalMapUv),p.push(d.clearcoatRoughnessMapUv),p.push(d.iridescenceMapUv),p.push(d.iridescenceThicknessMapUv),p.push(d.sheenColorMapUv),p.push(d.sheenRoughnessMapUv),p.push(d.specularMapUv),p.push(d.specularColorMapUv),p.push(d.specularIntensityMapUv),p.push(d.transmissionMapUv),p.push(d.thicknessMapUv),p.push(d.combine),p.push(d.fogExp2),p.push(d.sizeAttenuation),p.push(d.morphTargetsCount),p.push(d.morphAttributeCount),p.push(d.numDirLights),p.push(d.numPointLights),p.push(d.numSpotLights),p.push(d.numSpotLightMaps),p.push(d.numHemiLights),p.push(d.numRectAreaLights),p.push(d.numDirLightShadows),p.push(d.numPointLightShadows),p.push(d.numSpotLightShadows),p.push(d.numSpotLightShadowsWithMaps),p.push(d.numLightProbes),p.push(d.shadowMapType),p.push(d.toneMapping),p.push(d.numClippingPlanes),p.push(d.numClipIntersection),p.push(d.depthPacking)}function b(p,d){l.disableAll(),d.supportsVertexTextures&&l.enable(0),d.instancing&&l.enable(1),d.instancingColor&&l.enable(2),d.instancingMorph&&l.enable(3),d.matcap&&l.enable(4),d.envMap&&l.enable(5),d.normalMapObjectSpace&&l.enable(6),d.normalMapTangentSpace&&l.enable(7),d.clearcoat&&l.enable(8),d.iridescence&&l.enable(9),d.alphaTest&&l.enable(10),d.vertexColors&&l.enable(11),d.vertexAlphas&&l.enable(12),d.vertexUv1s&&l.enable(13),d.vertexUv2s&&l.enable(14),d.vertexUv3s&&l.enable(15),d.vertexTangents&&l.enable(16),d.anisotropy&&l.enable(17),d.alphaHash&&l.enable(18),d.batching&&l.enable(19),d.dispersion&&l.enable(20),d.batchingColor&&l.enable(21),p.push(l.mask),l.disableAll(),d.fog&&l.enable(0),d.useFog&&l.enable(1),d.flatShading&&l.enable(2),d.logarithmicDepthBuffer&&l.enable(3),d.reverseDepthBuffer&&l.enable(4),d.skinning&&l.enable(5),d.morphTargets&&l.enable(6),d.morphNormals&&l.enable(7),d.morphColors&&l.enable(8),d.premultipliedAlpha&&l.enable(9),d.shadowMapEnabled&&l.enable(10),d.doubleSided&&l.enable(11),d.flipSided&&l.enable(12),d.useDepthPacking&&l.enable(13),d.dithering&&l.enable(14),d.transmission&&l.enable(15),d.sheen&&l.enable(16),d.opaque&&l.enable(17),d.pointsUvs&&l.enable(18),d.decodeVideoTexture&&l.enable(19),d.decodeVideoTextureEmissive&&l.enable(20),d.alphaToCoverage&&l.enable(21),p.push(l.mask)}function E(p){let d=U[p.type],A;if(d){let $=zt[d];A=ln.clone($.uniforms)}else A=p.uniforms;return A}function H(p,d){let A;for(let $=0,k=D.length;$<k;$++){let X=D[$];if(X.cacheKey===d){A=X,++A.usedTimes;break}}return A===void 0&&(A=new Ku(e,d,p,r),D.push(A)),A}function w(p){if(--p.usedTimes===0){let d=D.indexOf(p);D[d]=D[D.length-1],D.pop(),p.destroy()}}function g(p){S.remove(p)}function x(){S.dispose()}return{getParameters:c,getProgramCacheKey:a,getUniforms:E,acquireProgram:H,releaseProgram:w,releaseShaderCache:g,programs:D,dispose:x}}function Zu(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let l=e.get(u);return l===void 0&&(l={},e.set(u,l)),l}function i(u){e.delete(u)}function o(u,l,S){e.get(u)[l]=S}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:r}}function ju(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function _s(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function gs(){let e=[],n=0,t=[],i=[],o=[];function r(){n=0,t.length=0,i.length=0,o.length=0}function u(T,m,v,U,C,c){let a=e[n];return a===void 0?(a={id:T.id,object:T,geometry:m,material:v,groupOrder:U,renderOrder:T.renderOrder,z:C,group:c},e[n]=a):(a.id=T.id,a.object=T,a.geometry=m,a.material=v,a.groupOrder=U,a.renderOrder=T.renderOrder,a.z=C,a.group=c),n++,a}function l(T,m,v,U,C,c){let a=u(T,m,v,U,C,c);v.transmission>0?i.push(a):v.transparent===!0?o.push(a):t.push(a)}function S(T,m,v,U,C,c){let a=u(T,m,v,U,C,c);v.transmission>0?i.unshift(a):v.transparent===!0?o.unshift(a):t.unshift(a)}function M(T,m){t.length>1&&t.sort(T||ju),i.length>1&&i.sort(m||_s),o.length>1&&o.sort(m||_s)}function D(){for(let T=n,m=e.length;T<m;T++){let v=e[T];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:l,unshift:S,finish:D,sort:M}}function Qu(){let e=new WeakMap;function n(i,o){let r=e.get(i),u;return r===void 0?(u=new gs,e.set(i,[u])):o>=r.length?(u=new gs,r.push(u)):u=r[o],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ju(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ae,color:new De};break;case"SpotLight":t={position:new Ae,direction:new Ae,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ae,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ae,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new Ae,halfWidth:new Ae,halfHeight:new Ae};break}return e[n.id]=t,t}}}function ed(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var td=0;function nd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function id(e){let n=new Ju,t=ed(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let M=0;M<9;M++)i.probe.push(new Ae);let o=new Ae,r=new an,u=new an;function l(M){let D=0,T=0,m=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let v=0,U=0,C=0,c=0,a=0,P=0,b=0,E=0,H=0,w=0,g=0;M.sort(nd);for(let p=0,d=M.length;p<d;p++){let A=M[p],$=A.color,k=A.intensity,X=A.distance,ne=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)D+=$.r*k,T+=$.g*k,m+=$.b*k;else if(A.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(A.sh.coefficients[q],k);g++}else if(A.isDirectionalLight){let q=n.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let oe=A.shadow,W=t.get(A);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.directionalShadow[v]=W,i.directionalShadowMap[v]=ne,i.directionalShadowMatrix[v]=A.shadow.matrix,P++}i.directional[v]=q,v++}else if(A.isSpotLight){let q=n.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy($).multiplyScalar(k),q.distance=X,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,i.spot[C]=q;let oe=A.shadow;if(A.map&&(i.spotLightMap[H]=A.map,H++,oe.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[C]=oe.matrix,A.castShadow){let W=t.get(A);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.spotShadow[C]=W,i.spotShadowMap[C]=ne,E++}C++}else if(A.isRectAreaLight){let q=n.get(A);q.color.copy($).multiplyScalar(k),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),i.rectArea[c]=q,c++}else if(A.isPointLight){let q=n.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){let oe=A.shadow,W=t.get(A);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,W.shadowCameraNear=oe.camera.near,W.shadowCameraFar=oe.camera.far,i.pointShadow[U]=W,i.pointShadowMap[U]=ne,i.pointShadowMatrix[U]=A.shadow.matrix,b++}i.point[U]=q,U++}else if(A.isHemisphereLight){let q=n.get(A);q.skyColor.copy(A.color).multiplyScalar(k),q.groundColor.copy(A.groundColor).multiplyScalar(k),i.hemi[a]=q,a++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=D,i.ambient[1]=T,i.ambient[2]=m;let x=i.hash;(x.directionalLength!==v||x.pointLength!==U||x.spotLength!==C||x.rectAreaLength!==c||x.hemiLength!==a||x.numDirectionalShadows!==P||x.numPointShadows!==b||x.numSpotShadows!==E||x.numSpotMaps!==H||x.numLightProbes!==g)&&(i.directional.length=v,i.spot.length=C,i.rectArea.length=c,i.point.length=U,i.hemi.length=a,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=E+H-w,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=g,x.directionalLength=v,x.pointLength=U,x.spotLength=C,x.rectAreaLength=c,x.hemiLength=a,x.numDirectionalShadows=P,x.numPointShadows=b,x.numSpotShadows=E,x.numSpotMaps=H,x.numLightProbes=g,i.version=td++)}function S(M,D){let T=0,m=0,v=0,U=0,C=0,c=D.matrixWorldInverse;for(let a=0,P=M.length;a<P;a++){let b=M[a];if(b.isDirectionalLight){let E=i.directional[T];E.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(c),T++}else if(b.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(c),E.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(c),v++}else if(b.isRectAreaLight){let E=i.rectArea[U];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(c),u.identity(),r.copy(b.matrixWorld),r.premultiply(c),u.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(u),E.halfHeight.applyMatrix4(u),U++}else if(b.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(c),m++}else if(b.isHemisphereLight){let E=i.hemi[C];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(c),C++}}}return{setup:l,setupView:S,state:i}}function vs(e){let n=new id(e),t=[],i=[];function o(D){M.camera=D,t.length=0,i.length=0}function r(D){t.push(D)}function u(D){i.push(D)}function l(){n.setup(t)}function S(D){n.setupView(t,D)}let M={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:M,setupLights:l,setupLightsView:S,pushLight:r,pushShadow:u}}function rd(e){let n=new WeakMap;function t(o,r=0){let u=n.get(o),l;return u===void 0?(l=new vs(e),n.set(o,[l])):r>=u.length?(l=new vs(e),u.push(l)):l=u[r],l}function i(){n=new WeakMap}return{get:t,dispose:i}}var od=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ad=`uniform sampler2D shadow_pass;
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
}`;function sd(e,n,t){let i=new kr,o=new Be,r=new Be,u=new Tt,l=new Ka({depthPacking:Ma}),S=new qa,M={},D=t.maxTextureSize,T={[En]:yt,[yt]:En,[Mt]:Mt},m=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:od,fragmentShader:ad}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let U=new bt;U.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Je(U,m),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let a=this.type;this.render=function(w,g,x){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||w.length===0)return;let p=e.getRenderTarget(),d=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),$=e.state;$.setBlending(Gt),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=a!==Ht&&this.type===Ht,X=a===Ht&&this.type!==Ht;for(let ne=0,q=w.length;ne<q;ne++){let oe=w[ne],W=oe.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);let Me=W.getFrameExtents();if(o.multiply(Me),r.copy(W.mapSize),(o.x>D||o.y>D)&&(o.x>D&&(r.x=Math.floor(D/Me.x),o.x=r.x*Me.x,W.mapSize.x=r.x),o.y>D&&(r.y=Math.floor(D/Me.y),o.y=r.y*Me.y,W.mapSize.y=r.y)),W.map===null||k===!0||X===!0){let Ne=this.type!==Ht?{minFilter:Tn,magFilter:Tn}:{};W.map!==null&&W.map.dispose(),W.map=new Dt(o.x,o.y,Ne),W.map.texture.name=oe.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let Le=W.getViewportCount();for(let Ne=0;Ne<Le;Ne++){let Ve=W.getViewport(Ne);u.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),$.viewport(u),W.updateMatrices(oe,Ne),i=W.getFrustum(),E(g,x,W.camera,oe,this.type)}W.isPointLightShadow!==!0&&this.type===Ht&&P(W,x),W.needsUpdate=!1}a=this.type,c.needsUpdate=!1,e.setRenderTarget(p,d,A)};function P(w,g){let x=n.update(C);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,v.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Dt(o.x,o.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(g,null,x,m,C,null),v.uniforms.shadow_pass.value=w.mapPass.texture,v.uniforms.resolution.value=w.mapSize,v.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(g,null,x,v,C,null)}function b(w,g,x,p){let d=null,A=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)d=A;else if(d=x.isPointLight===!0?S:l,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0){let $=d.uuid,k=g.uuid,X=M[$];X===void 0&&(X={},M[$]=X);let ne=X[k];ne===void 0&&(ne=d.clone(),X[k]=ne,g.addEventListener("dispose",H)),d=ne}if(d.visible=g.visible,d.wireframe=g.wireframe,p===Ht?d.side=g.shadowSide!==null?g.shadowSide:g.side:d.side=g.shadowSide!==null?g.shadowSide:T[g.side],d.alphaMap=g.alphaMap,d.alphaTest=g.alphaTest,d.map=g.map,d.clipShadows=g.clipShadows,d.clippingPlanes=g.clippingPlanes,d.clipIntersection=g.clipIntersection,d.displacementMap=g.displacementMap,d.displacementScale=g.displacementScale,d.displacementBias=g.displacementBias,d.wireframeLinewidth=g.wireframeLinewidth,d.linewidth=g.linewidth,x.isPointLight===!0&&d.isMeshDistanceMaterial===!0){let $=e.properties.get(d);$.light=x}return d}function E(w,g,x,p,d){if(w.visible===!1)return;if(w.layers.test(g.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&d===Ht)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let k=n.update(w),X=w.material;if(Array.isArray(X)){let ne=k.groups;for(let q=0,oe=ne.length;q<oe;q++){let W=ne[q],Me=X[W.materialIndex];if(Me&&Me.visible){let Le=b(w,Me,p,d);w.onBeforeShadow(e,w,g,x,k,Le,W),e.renderBufferDirect(x,null,k,Le,w,W),w.onAfterShadow(e,w,g,x,k,Le,W)}}}else if(X.visible){let ne=b(w,X,p,d);w.onBeforeShadow(e,w,g,x,k,ne,null),e.renderBufferDirect(x,null,k,ne,w,null),w.onAfterShadow(e,w,g,x,k,ne,null)}}let $=w.children;for(let k=0,X=$.length;k<X;k++)E($[k],g,x,p,d)}function H(w){w.target.removeEventListener("dispose",H);for(let x in M){let p=M[x],d=w.target.uuid;d in p&&(p[d].dispose(),delete p[d])}}}var ld={[ai]:si,[li]:ui,[ci]:di,[Gn]:fi,[si]:ai,[ui]:li,[di]:ci,[fi]:Gn};function cd(e,n){function t(){let R=!1,ie=new Tt,B=null,Y=new Tt(0,0,0,0);return{setMask:function(ae){B!==ae&&!R&&(e.colorMask(ae,ae,ae,ae),B=ae)},setLocked:function(ae){R=ae},setClear:function(ae,le,Fe,nt,pt){pt===!0&&(ae*=nt,le*=nt,Fe*=nt),ie.set(ae,le,Fe,nt),Y.equals(ie)===!1&&(e.clearColor(ae,le,Fe,nt),Y.copy(ie))},reset:function(){R=!1,B=null,Y.set(-1,0,0,0)}}}function i(){let R=!1,ie=!1,B=null,Y=null,ae=null;return{setReversed:function(le){if(ie!==le){let Fe=n.get("EXT_clip_control");ie?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let nt=ae;ae=null,this.setClear(nt)}ie=le},getReversed:function(){return ie},setTest:function(le){le?j(e.DEPTH_TEST):Te(e.DEPTH_TEST)},setMask:function(le){B!==le&&!R&&(e.depthMask(le),B=le)},setFunc:function(le){if(ie&&(le=ld[le]),Y!==le){switch(le){case ai:e.depthFunc(e.NEVER);break;case si:e.depthFunc(e.ALWAYS);break;case li:e.depthFunc(e.LESS);break;case Gn:e.depthFunc(e.LEQUAL);break;case ci:e.depthFunc(e.EQUAL);break;case fi:e.depthFunc(e.GEQUAL);break;case ui:e.depthFunc(e.GREATER);break;case di:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Y=le}},setLocked:function(le){R=le},setClear:function(le){ae!==le&&(ie&&(le=1-le),e.clearDepth(le),ae=le)},reset:function(){R=!1,B=null,Y=null,ae=null,ie=!1}}}function o(){let R=!1,ie=null,B=null,Y=null,ae=null,le=null,Fe=null,nt=null,pt=null;return{setTest:function(We){R||(We?j(e.STENCIL_TEST):Te(e.STENCIL_TEST))},setMask:function(We){ie!==We&&!R&&(e.stencilMask(We),ie=We)},setFunc:function(We,Pt,Pe){(B!==We||Y!==Pt||ae!==Pe)&&(e.stencilFunc(We,Pt,Pe),B=We,Y=Pt,ae=Pe)},setOp:function(We,Pt,Pe){(le!==We||Fe!==Pt||nt!==Pe)&&(e.stencilOp(We,Pt,Pe),le=We,Fe=Pt,nt=Pe)},setLocked:function(We){R=We},setClear:function(We){pt!==We&&(e.clearStencil(We),pt=We)},reset:function(){R=!1,ie=null,B=null,Y=null,ae=null,le=null,Fe=null,nt=null,pt=null}}}let r=new t,u=new i,l=new o,S=new WeakMap,M=new WeakMap,D={},T={},m=new WeakMap,v=[],U=null,C=!1,c=null,a=null,P=null,b=null,E=null,H=null,w=null,g=new De(0,0,0),x=0,p=!1,d=null,A=null,$=null,k=null,X=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,oe=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=oe>=1):W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=oe>=2);let Me=null,Le={},Ne=e.getParameter(e.SCISSOR_BOX),Ve=e.getParameter(e.VIEWPORT),tt=new Tt().fromArray(Ne),V=new Tt().fromArray(Ve);function Q(R,ie,B,Y){let ae=new Uint8Array(4),le=e.createTexture();e.bindTexture(R,le),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Fe=0;Fe<B;Fe++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ie,0,e.RGBA,1,1,Y,0,e.RGBA,e.UNSIGNED_BYTE,ae):e.texImage2D(ie+Fe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return le}let de={};de[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),u.setClear(1),l.setClear(0),j(e.DEPTH_TEST),u.setFunc(Gn),Re(!1),Ce(qi),j(e.CULL_FACE),_(Gt);function j(R){D[R]!==!0&&(e.enable(R),D[R]=!0)}function Te(R){D[R]!==!1&&(e.disable(R),D[R]=!1)}function ke(R,ie){return T[R]!==ie?(e.bindFramebuffer(R,ie),T[R]=ie,R===e.DRAW_FRAMEBUFFER&&(T[e.FRAMEBUFFER]=ie),R===e.FRAMEBUFFER&&(T[e.DRAW_FRAMEBUFFER]=ie),!0):!1}function be(R,ie){let B=v,Y=!1;if(R){B=m.get(ie),B===void 0&&(B=[],m.set(ie,B));let ae=R.textures;if(B.length!==ae.length||B[0]!==e.COLOR_ATTACHMENT0){for(let le=0,Fe=ae.length;le<Fe;le++)B[le]=e.COLOR_ATTACHMENT0+le;B.length=ae.length,Y=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,Y=!0);Y&&e.drawBuffers(B)}function je(R){return U!==R?(e.useProgram(R),U=R,!0):!1}let ze={[Sn]:e.FUNC_ADD,[Uo]:e.FUNC_SUBTRACT,[Io]:e.FUNC_REVERSE_SUBTRACT};ze[No]=e.MIN,ze[Oo]=e.MAX;let He={[Fo]:e.ZERO,[Bo]:e.ONE,[Ho]:e.SRC_COLOR,[Vo]:e.SRC_ALPHA,[Ko]:e.SRC_ALPHA_SATURATE,[Xo]:e.DST_COLOR,[zo]:e.DST_ALPHA,[Go]:e.ONE_MINUS_SRC_COLOR,[ko]:e.ONE_MINUS_SRC_ALPHA,[Yo]:e.ONE_MINUS_DST_COLOR,[Wo]:e.ONE_MINUS_DST_ALPHA,[qo]:e.CONSTANT_COLOR,[$o]:e.ONE_MINUS_CONSTANT_COLOR,[Zo]:e.CONSTANT_ALPHA,[jo]:e.ONE_MINUS_CONSTANT_ALPHA};function _(R,ie,B,Y,ae,le,Fe,nt,pt,We){if(R===Gt){C===!0&&(Te(e.BLEND),C=!1);return}if(C===!1&&(j(e.BLEND),C=!0),R!==Lo){if(R!==c||We!==p){if((a!==Sn||E!==Sn)&&(e.blendEquation(e.FUNC_ADD),a=Sn,E=Sn),We)switch(R){case Hn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nn:e.blendFunc(e.ONE,e.ONE);break;case Zi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ji:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Hn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nn:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Zi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ji:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}P=null,b=null,H=null,w=null,g.set(0,0,0),x=0,c=R,p=We}return}ae=ae||ie,le=le||B,Fe=Fe||Y,(ie!==a||ae!==E)&&(e.blendEquationSeparate(ze[ie],ze[ae]),a=ie,E=ae),(B!==P||Y!==b||le!==H||Fe!==w)&&(e.blendFuncSeparate(He[B],He[Y],He[le],He[Fe]),P=B,b=Y,H=le,w=Fe),(nt.equals(g)===!1||pt!==x)&&(e.blendColor(nt.r,nt.g,nt.b,pt),g.copy(nt),x=pt),c=R,p=!1}function rt(R,ie){R.side===Mt?Te(e.CULL_FACE):j(e.CULL_FACE);let B=R.side===yt;ie&&(B=!B),Re(B),R.blending===Hn&&R.transparent===!1?_(Gt):_(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),u.setFunc(R.depthFunc),u.setTest(R.depthTest),u.setMask(R.depthWrite),r.setMask(R.colorWrite);let Y=R.stencilWrite;l.setTest(Y),Y&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Oe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):Te(e.SAMPLE_ALPHA_TO_COVERAGE)}function Re(R){d!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),d=R)}function Ce(R){R!==wo?(j(e.CULL_FACE),R!==A&&(R===qi?e.cullFace(e.BACK):R===yo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Te(e.CULL_FACE),A=R}function ge(R){R!==$&&(q&&e.lineWidth(R),$=R)}function Oe(R,ie,B){R?(j(e.POLYGON_OFFSET_FILL),(k!==ie||X!==B)&&(e.polygonOffset(ie,B),k=ie,X=B)):Te(e.POLYGON_OFFSET_FILL)}function fe(R){R?j(e.SCISSOR_TEST):Te(e.SCISSOR_TEST)}function h(R){R===void 0&&(R=e.TEXTURE0+ne-1),Me!==R&&(e.activeTexture(R),Me=R)}function s(R,ie,B){B===void 0&&(Me===null?B=e.TEXTURE0+ne-1:B=Me);let Y=Le[B];Y===void 0&&(Y={type:void 0,texture:void 0},Le[B]=Y),(Y.type!==R||Y.texture!==ie)&&(Me!==B&&(e.activeTexture(B),Me=B),e.bindTexture(R,ie||de[R]),Y.type=R,Y.texture=ie)}function I(){let R=Le[Me];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function K(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function G(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Se(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pe(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function N(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function z(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ve(R){tt.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),tt.copy(R))}function re(R){V.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),V.copy(R))}function he(R,ie){let B=M.get(ie);B===void 0&&(B=new WeakMap,M.set(ie,B));let Y=B.get(R);Y===void 0&&(Y=e.getUniformBlockIndex(ie,R.name),B.set(R,Y))}function _e(R,ie){let Y=M.get(ie).get(R);S.get(ie)!==Y&&(e.uniformBlockBinding(ie,Y,R.__bindingPointIndex),S.set(ie,Y))}function xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),D={},Me=null,Le={},T={},m=new WeakMap,v=[],U=null,C=!1,c=null,a=null,P=null,b=null,E=null,H=null,w=null,g=new De(0,0,0),x=0,p=!1,d=null,A=null,$=null,k=null,X=null,tt.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),r.reset(),u.reset(),l.reset()}return{buffers:{color:r,depth:u,stencil:l},enable:j,disable:Te,bindFramebuffer:ke,drawBuffers:be,useProgram:je,setBlending:_,setMaterial:rt,setFlipSided:Re,setCullFace:Ce,setLineWidth:ge,setPolygonOffset:Oe,setScissorTest:fe,activeTexture:h,bindTexture:s,unbindTexture:I,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:z,texImage3D:ee,updateUBOMapping:he,uniformBlockBinding:_e,texStorage2D:J,texStorage3D:N,texSubImage2D:G,texSubImage3D:Se,compressedTexSubImage2D:se,compressedTexSubImage3D:pe,scissor:ve,viewport:re,reset:xe}}function fd(e,n,t,i,o,r,u){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,S=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),M=new Be,D=new WeakMap,T,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function U(h,s){return v?new OffscreenCanvas(h,s):Oa("canvas")}function C(h,s,I){let K=1,Z=fe(h);if((Z.width>I||Z.height>I)&&(K=I/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){let G=Math.floor(K*Z.width),Se=Math.floor(K*Z.height);T===void 0&&(T=U(G,Se));let se=s?U(G,Se):T;return se.width=G,se.height=Se,se.getContext("2d").drawImage(h,0,0,G,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+G+"x"+Se+")."),se}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),h;return h}function c(h){return h.generateMipmaps}function a(h){e.generateMipmap(h)}function P(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(h,s,I,K,Z=!1){if(h!==null){if(e[h]!==void 0)return e[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let G=s;if(s===e.RED&&(I===e.FLOAT&&(G=e.R32F),I===e.HALF_FLOAT&&(G=e.R16F),I===e.UNSIGNED_BYTE&&(G=e.R8)),s===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(G=e.R8UI),I===e.UNSIGNED_SHORT&&(G=e.R16UI),I===e.UNSIGNED_INT&&(G=e.R32UI),I===e.BYTE&&(G=e.R8I),I===e.SHORT&&(G=e.R16I),I===e.INT&&(G=e.R32I)),s===e.RG&&(I===e.FLOAT&&(G=e.RG32F),I===e.HALF_FLOAT&&(G=e.RG16F),I===e.UNSIGNED_BYTE&&(G=e.RG8)),s===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(G=e.RG8UI),I===e.UNSIGNED_SHORT&&(G=e.RG16UI),I===e.UNSIGNED_INT&&(G=e.RG32UI),I===e.BYTE&&(G=e.RG8I),I===e.SHORT&&(G=e.RG16I),I===e.INT&&(G=e.RG32I)),s===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(G=e.RGB8UI),I===e.UNSIGNED_SHORT&&(G=e.RGB16UI),I===e.UNSIGNED_INT&&(G=e.RGB32UI),I===e.BYTE&&(G=e.RGB8I),I===e.SHORT&&(G=e.RGB16I),I===e.INT&&(G=e.RGB32I)),s===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),I===e.UNSIGNED_INT&&(G=e.RGBA32UI),I===e.BYTE&&(G=e.RGBA8I),I===e.SHORT&&(G=e.RGBA16I),I===e.INT&&(G=e.RGBA32I)),s===e.RGB&&I===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),s===e.RGBA){let Se=Z?yr:st.getTransfer(K);I===e.FLOAT&&(G=e.RGBA32F),I===e.HALF_FLOAT&&(G=e.RGBA16F),I===e.UNSIGNED_BYTE&&(G=Se===it?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function E(h,s){let I;return h?s===null||s===Rn||s===bn?I=e.DEPTH24_STENCIL8:s===Zt?I=e.DEPTH32F_STENCIL8:s===Wn&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===Rn||s===bn?I=e.DEPTH_COMPONENT24:s===Zt?I=e.DEPTH_COMPONENT32F:s===Wn&&(I=e.DEPTH_COMPONENT16),I}function H(h,s){return c(h)===!0||h.isFramebufferTexture&&h.minFilter!==Tn&&h.minFilter!==Vt?Math.log2(Math.max(s.width,s.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?s.mipmaps.length:1}function w(h){let s=h.target;s.removeEventListener("dispose",w),x(s),s.isVideoTexture&&D.delete(s)}function g(h){let s=h.target;s.removeEventListener("dispose",g),d(s)}function x(h){let s=i.get(h);if(s.__webglInit===void 0)return;let I=h.source,K=m.get(I);if(K){let Z=K[s.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&p(h),Object.keys(K).length===0&&m.delete(I)}i.remove(h)}function p(h){let s=i.get(h);e.deleteTexture(s.__webglTexture);let I=h.source,K=m.get(I);delete K[s.__cacheKey],u.memory.textures--}function d(h){let s=i.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),i.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(s.__webglFramebuffer[K]))for(let Z=0;Z<s.__webglFramebuffer[K].length;Z++)e.deleteFramebuffer(s.__webglFramebuffer[K][Z]);else e.deleteFramebuffer(s.__webglFramebuffer[K]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[K])}else{if(Array.isArray(s.__webglFramebuffer))for(let K=0;K<s.__webglFramebuffer.length;K++)e.deleteFramebuffer(s.__webglFramebuffer[K]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let K=0;K<s.__webglColorRenderbuffer.length;K++)s.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[K]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}let I=h.textures;for(let K=0,Z=I.length;K<Z;K++){let G=i.get(I[K]);G.__webglTexture&&(e.deleteTexture(G.__webglTexture),u.memory.textures--),i.remove(I[K])}i.remove(h)}let A=0;function $(){A=0}function k(){let h=A;return h>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+o.maxTextures),A+=1,h}function X(h){let s=[];return s.push(h.wrapS),s.push(h.wrapT),s.push(h.wrapR||0),s.push(h.magFilter),s.push(h.minFilter),s.push(h.anisotropy),s.push(h.internalFormat),s.push(h.format),s.push(h.type),s.push(h.generateMipmaps),s.push(h.premultiplyAlpha),s.push(h.flipY),s.push(h.unpackAlignment),s.push(h.colorSpace),s.join()}function ne(h,s){let I=i.get(h);if(h.isVideoTexture&&ge(h),h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){let K=h.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(I,h,s);return}}t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+s)}function q(h,s){let I=i.get(h);if(h.version>0&&I.__version!==h.version){V(I,h,s);return}t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+s)}function oe(h,s){let I=i.get(h);if(h.version>0&&I.__version!==h.version){V(I,h,s);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+s)}function W(h,s){let I=i.get(h);if(h.version>0&&I.__version!==h.version){Q(I,h,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+s)}let Me={[sa]:e.REPEAT,[la]:e.CLAMP_TO_EDGE,[ca]:e.MIRRORED_REPEAT},Le={[Tn]:e.NEAREST,[fa]:e.NEAREST_MIPMAP_NEAREST,[zn]:e.NEAREST_MIPMAP_LINEAR,[Vt]:e.LINEAR,[mi]:e.LINEAR_MIPMAP_NEAREST,[xn]:e.LINEAR_MIPMAP_LINEAR},Ne={[ba]:e.NEVER,[Da]:e.ALWAYS,[Aa]:e.LESS,[Dr]:e.LEQUAL,[Ca]:e.EQUAL,[ya]:e.GEQUAL,[Pa]:e.GREATER,[wa]:e.NOTEQUAL};function Ve(h,s){if(s.type===Zt&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Vt||s.magFilter===mi||s.magFilter===zn||s.magFilter===xn||s.minFilter===Vt||s.minFilter===mi||s.minFilter===zn||s.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(h,e.TEXTURE_WRAP_S,Me[s.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,Me[s.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,Me[s.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,Le[s.magFilter]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,Le[s.minFilter]),s.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,Ne[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===Tn||s.minFilter!==zn&&s.minFilter!==xn||s.type===Zt&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){let I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(h,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,o.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function tt(h,s){let I=!1;h.__webglInit===void 0&&(h.__webglInit=!0,s.addEventListener("dispose",w));let K=s.source,Z=m.get(K);Z===void 0&&(Z={},m.set(K,Z));let G=X(s);if(G!==h.__cacheKey){Z[G]===void 0&&(Z[G]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,I=!0),Z[G].usedTimes++;let Se=Z[h.__cacheKey];Se!==void 0&&(Z[h.__cacheKey].usedTimes--,Se.usedTimes===0&&p(s)),h.__cacheKey=G,h.__webglTexture=Z[G].texture}return I}function V(h,s,I){let K=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(K=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(K=e.TEXTURE_3D);let Z=tt(h,s),G=s.source;t.bindTexture(K,h.__webglTexture,e.TEXTURE0+I);let Se=i.get(G);if(G.version!==Se.__version||Z===!0){t.activeTexture(e.TEXTURE0+I);let se=st.getPrimaries(st.workingColorSpace),pe=s.colorSpace===on?null:st.getPrimaries(s.colorSpace),J=s.colorSpace===on||se===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let N=C(s.image,!1,o.maxTextureSize);N=Oe(s,N);let z=r.convert(s.format,s.colorSpace),ee=r.convert(s.type),ve=b(s.internalFormat,z,ee,s.colorSpace,s.isVideoTexture);Ve(K,s);let re,he=s.mipmaps,_e=s.isVideoTexture!==!0,xe=Se.__version===void 0||Z===!0,R=G.dataReady,ie=H(s,N);if(s.isDepthTexture)ve=E(s.format===Xn,s.type),xe&&(_e?t.texStorage2D(e.TEXTURE_2D,1,ve,N.width,N.height):t.texImage2D(e.TEXTURE_2D,0,ve,N.width,N.height,0,z,ee,null));else if(s.isDataTexture)if(he.length>0){_e&&xe&&t.texStorage2D(e.TEXTURE_2D,ie,ve,he[0].width,he[0].height);for(let B=0,Y=he.length;B<Y;B++)re=he[B],_e?R&&t.texSubImage2D(e.TEXTURE_2D,B,0,0,re.width,re.height,z,ee,re.data):t.texImage2D(e.TEXTURE_2D,B,ve,re.width,re.height,0,z,ee,re.data);s.generateMipmaps=!1}else _e?(xe&&t.texStorage2D(e.TEXTURE_2D,ie,ve,N.width,N.height),R&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,N.width,N.height,z,ee,N.data)):t.texImage2D(e.TEXTURE_2D,0,ve,N.width,N.height,0,z,ee,N.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){_e&&xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ie,ve,he[0].width,he[0].height,N.depth);for(let B=0,Y=he.length;B<Y;B++)if(re=he[B],s.format!==It)if(z!==null)if(_e){if(R)if(s.layerUpdates.size>0){let ae=to(re.width,re.height,s.format,s.type);for(let le of s.layerUpdates){let Fe=re.data.subarray(le*ae/re.data.BYTES_PER_ELEMENT,(le+1)*ae/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,le,re.width,re.height,1,z,Fe)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,re.width,re.height,N.depth,z,re.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,B,ve,re.width,re.height,N.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?R&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,re.width,re.height,N.depth,z,ee,re.data):t.texImage3D(e.TEXTURE_2D_ARRAY,B,ve,re.width,re.height,N.depth,0,z,ee,re.data)}else{_e&&xe&&t.texStorage2D(e.TEXTURE_2D,ie,ve,he[0].width,he[0].height);for(let B=0,Y=he.length;B<Y;B++)re=he[B],s.format!==It?z!==null?_e?R&&t.compressedTexSubImage2D(e.TEXTURE_2D,B,0,0,re.width,re.height,z,re.data):t.compressedTexImage2D(e.TEXTURE_2D,B,ve,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?R&&t.texSubImage2D(e.TEXTURE_2D,B,0,0,re.width,re.height,z,ee,re.data):t.texImage2D(e.TEXTURE_2D,B,ve,re.width,re.height,0,z,ee,re.data)}else if(s.isDataArrayTexture)if(_e){if(xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ie,ve,N.width,N.height,N.depth),R)if(s.layerUpdates.size>0){let B=to(N.width,N.height,s.format,s.type);for(let Y of s.layerUpdates){let ae=N.data.subarray(Y*B/N.data.BYTES_PER_ELEMENT,(Y+1)*B/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,N.width,N.height,1,z,ee,ae)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,z,ee,N.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,N.width,N.height,N.depth,0,z,ee,N.data);else if(s.isData3DTexture)_e?(xe&&t.texStorage3D(e.TEXTURE_3D,ie,ve,N.width,N.height,N.depth),R&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,z,ee,N.data)):t.texImage3D(e.TEXTURE_3D,0,ve,N.width,N.height,N.depth,0,z,ee,N.data);else if(s.isFramebufferTexture){if(xe)if(_e)t.texStorage2D(e.TEXTURE_2D,ie,ve,N.width,N.height);else{let B=N.width,Y=N.height;for(let ae=0;ae<ie;ae++)t.texImage2D(e.TEXTURE_2D,ae,ve,B,Y,0,z,ee,null),B>>=1,Y>>=1}}else if(he.length>0){if(_e&&xe){let B=fe(he[0]);t.texStorage2D(e.TEXTURE_2D,ie,ve,B.width,B.height)}for(let B=0,Y=he.length;B<Y;B++)re=he[B],_e?R&&t.texSubImage2D(e.TEXTURE_2D,B,0,0,z,ee,re):t.texImage2D(e.TEXTURE_2D,B,ve,z,ee,re);s.generateMipmaps=!1}else if(_e){if(xe){let B=fe(N);t.texStorage2D(e.TEXTURE_2D,ie,ve,B.width,B.height)}R&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,z,ee,N)}else t.texImage2D(e.TEXTURE_2D,0,ve,z,ee,N);c(s)&&a(K),Se.__version=G.version,s.onUpdate&&s.onUpdate(s)}h.__version=s.version}function Q(h,s,I){if(s.image.length!==6)return;let K=tt(h,s),Z=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+I);let G=i.get(Z);if(Z.version!==G.__version||K===!0){t.activeTexture(e.TEXTURE0+I);let Se=st.getPrimaries(st.workingColorSpace),se=s.colorSpace===on?null:st.getPrimaries(s.colorSpace),pe=s.colorSpace===on||Se===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let J=s.isCompressedTexture||s.image[0].isCompressedTexture,N=s.image[0]&&s.image[0].isDataTexture,z=[];for(let Y=0;Y<6;Y++)!J&&!N?z[Y]=C(s.image[Y],!0,o.maxCubemapSize):z[Y]=N?s.image[Y].image:s.image[Y],z[Y]=Oe(s,z[Y]);let ee=z[0],ve=r.convert(s.format,s.colorSpace),re=r.convert(s.type),he=b(s.internalFormat,ve,re,s.colorSpace),_e=s.isVideoTexture!==!0,xe=G.__version===void 0||K===!0,R=Z.dataReady,ie=H(s,ee);Ve(e.TEXTURE_CUBE_MAP,s);let B;if(J){_e&&xe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ie,he,ee.width,ee.height);for(let Y=0;Y<6;Y++){B=z[Y].mipmaps;for(let ae=0;ae<B.length;ae++){let le=B[ae];s.format!==It?ve!==null?_e?R&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae,0,0,le.width,le.height,ve,le.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae,he,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?R&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae,0,0,le.width,le.height,ve,re,le.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae,he,le.width,le.height,0,ve,re,le.data)}}}else{if(B=s.mipmaps,_e&&xe){B.length>0&&ie++;let Y=fe(z[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ie,he,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(N){_e?R&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,z[Y].width,z[Y].height,ve,re,z[Y].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,he,z[Y].width,z[Y].height,0,ve,re,z[Y].data);for(let ae=0;ae<B.length;ae++){let Fe=B[ae].image[Y].image;_e?R&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae+1,0,0,Fe.width,Fe.height,ve,re,Fe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae+1,he,Fe.width,Fe.height,0,ve,re,Fe.data)}}else{_e?R&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ve,re,z[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,he,ve,re,z[Y]);for(let ae=0;ae<B.length;ae++){let le=B[ae];_e?R&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae+1,0,0,ve,re,le.image[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae+1,he,ve,re,le.image[Y])}}}c(s)&&a(e.TEXTURE_CUBE_MAP),G.__version=Z.version,s.onUpdate&&s.onUpdate(s)}h.__version=s.version}function de(h,s,I,K,Z,G){let Se=r.convert(I.format,I.colorSpace),se=r.convert(I.type),pe=b(I.internalFormat,Se,se,I.colorSpace),J=i.get(s),N=i.get(I);if(N.__renderTarget=s,!J.__hasExternalTextures){let z=Math.max(1,s.width>>G),ee=Math.max(1,s.height>>G);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?t.texImage3D(Z,G,pe,z,ee,s.depth,0,Se,se,null):t.texImage2D(Z,G,pe,z,ee,0,Se,se,null)}t.bindFramebuffer(e.FRAMEBUFFER,h),Ce(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Z,N.__webglTexture,0,Re(s)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,K,Z,N.__webglTexture,G),t.bindFramebuffer(e.FRAMEBUFFER,null)}function j(h,s,I){if(e.bindRenderbuffer(e.RENDERBUFFER,h),s.depthBuffer){let K=s.depthTexture,Z=K&&K.isDepthTexture?K.type:null,G=E(s.stencilBuffer,Z),Se=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=Re(s);Ce(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,G,s.width,s.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,se,G,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,G,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,h)}else{let K=s.textures;for(let Z=0;Z<K.length;Z++){let G=K[Z],Se=r.convert(G.format,G.colorSpace),se=r.convert(G.type),pe=b(G.internalFormat,Se,se,G.colorSpace),J=Re(s);I&&Ce(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,J,pe,s.width,s.height):Ce(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,J,pe,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,pe,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(h,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,h),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(s.depthTexture);K.__renderTarget=s,(!K.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),ne(s.depthTexture,0);let Z=K.__webglTexture,G=Re(s);if(s.depthTexture.format===_i)Ce(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(s.depthTexture.format===Xn)Ce(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ke(h){let s=i.get(h),I=h.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==h.depthTexture){let K=h.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),K){let Z=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),s.__depthDisposeCallback=Z}s.__boundDepthTexture=K}if(h.depthTexture&&!s.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");Te(s.__webglFramebuffer,h)}else if(I){s.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[K]),s.__webglDepthbuffer[K]===void 0)s.__webglDepthbuffer[K]=e.createRenderbuffer(),j(s.__webglDepthbuffer[K],h,!1);else{let Z=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=s.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,G)}}else if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),j(s.__webglDepthbuffer,h,!1);else{let K=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,Z)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function be(h,s,I){let K=i.get(h);s!==void 0&&de(K.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&ke(h)}function je(h){let s=h.texture,I=i.get(h),K=i.get(s);h.addEventListener("dispose",g);let Z=h.textures,G=h.isWebGLCubeRenderTarget===!0,Se=Z.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture()),K.__version=s.version,u.memory.textures++),G){I.__webglFramebuffer=[];for(let se=0;se<6;se++)if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer[se]=[];for(let pe=0;pe<s.mipmaps.length;pe++)I.__webglFramebuffer[se][pe]=e.createFramebuffer()}else I.__webglFramebuffer[se]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer=[];for(let se=0;se<s.mipmaps.length;se++)I.__webglFramebuffer[se]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Se)for(let se=0,pe=Z.length;se<pe;se++){let J=i.get(Z[se]);J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture(),u.memory.textures++)}if(h.samples>0&&Ce(h)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){let pe=Z[se];I.__webglColorRenderbuffer[se]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[se]);let J=r.convert(pe.format,pe.colorSpace),N=r.convert(pe.type),z=b(pe.internalFormat,J,N,pe.colorSpace,h.isXRRenderTarget===!0),ee=Re(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,z,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,I.__webglColorRenderbuffer[se])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),j(I.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(G){t.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),Ve(e.TEXTURE_CUBE_MAP,s);for(let se=0;se<6;se++)if(s.mipmaps&&s.mipmaps.length>0)for(let pe=0;pe<s.mipmaps.length;pe++)de(I.__webglFramebuffer[se][pe],h,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,pe);else de(I.__webglFramebuffer[se],h,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);c(s)&&a(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let se=0,pe=Z.length;se<pe;se++){let J=Z[se],N=i.get(J);t.bindTexture(e.TEXTURE_2D,N.__webglTexture),Ve(e.TEXTURE_2D,J),de(I.__webglFramebuffer,h,J,e.COLOR_ATTACHMENT0+se,e.TEXTURE_2D,0),c(J)&&a(e.TEXTURE_2D)}t.unbindTexture()}else{let se=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(se=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,K.__webglTexture),Ve(se,s),s.mipmaps&&s.mipmaps.length>0)for(let pe=0;pe<s.mipmaps.length;pe++)de(I.__webglFramebuffer[pe],h,s,e.COLOR_ATTACHMENT0,se,pe);else de(I.__webglFramebuffer,h,s,e.COLOR_ATTACHMENT0,se,0);c(s)&&a(se),t.unbindTexture()}h.depthBuffer&&ke(h)}function ze(h){let s=h.textures;for(let I=0,K=s.length;I<K;I++){let Z=s[I];if(c(Z)){let G=P(h),Se=i.get(Z).__webglTexture;t.bindTexture(G,Se),a(G),t.unbindTexture()}}}let He=[],_=[];function rt(h){if(h.samples>0){if(Ce(h)===!1){let s=h.textures,I=h.width,K=h.height,Z=e.COLOR_BUFFER_BIT,G=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(h),se=s.length>1;if(se)for(let pe=0;pe<s.length;pe++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<s.length;pe++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),se){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let J=i.get(s[pe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,I,K,0,0,I,K,Z,e.NEAREST),S===!0&&(He.length=0,_.length=0,He.push(e.COLOR_ATTACHMENT0+pe),h.depthBuffer&&h.resolveDepthBuffer===!1&&(He.push(G),_.push(G),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,_)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),se)for(let pe=0;pe<s.length;pe++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let J=i.get(s[pe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,J,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&S){let s=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function Re(h){return Math.min(o.maxSamples,h.samples)}function Ce(h){let s=i.get(h);return h.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function ge(h){let s=u.render.frame;D.get(h)!==s&&(D.set(h,s),h.update())}function Oe(h,s){let I=h.colorSpace,K=h.format,Z=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||I!==Yn&&I!==on&&(st.getTransfer(I)===it?(K!==It||Z!==kt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),s}function fe(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(M.width=h.naturalWidth||h.width,M.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(M.width=h.displayWidth,M.height=h.displayHeight):(M.width=h.width,M.height=h.height),M}this.allocateTextureUnit=k,this.resetTextureUnits=$,this.setTexture2D=ne,this.setTexture2DArray=q,this.setTexture3D=oe,this.setTextureCube=W,this.rebindTextures=be,this.setupRenderTarget=je,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ce}function ud(e,n){function t(i,o=on){let r,u=st.getTransfer(o);if(i===kt)return e.UNSIGNED_BYTE;if(i===Ji)return e.UNSIGNED_SHORT_4_4_4_4;if(i===er)return e.UNSIGNED_SHORT_5_5_5_1;if(i===pa)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ua)return e.BYTE;if(i===da)return e.SHORT;if(i===Wn)return e.UNSIGNED_SHORT;if(i===Qi)return e.INT;if(i===Rn)return e.UNSIGNED_INT;if(i===Zt)return e.FLOAT;if(i===Ft)return e.HALF_FLOAT;if(i===ha)return e.ALPHA;if(i===ma)return e.RGB;if(i===It)return e.RGBA;if(i===_a)return e.LUMINANCE;if(i===ga)return e.LUMINANCE_ALPHA;if(i===_i)return e.DEPTH_COMPONENT;if(i===Xn)return e.DEPTH_STENCIL;if(i===va)return e.RED;if(i===tr)return e.RED_INTEGER;if(i===Ea)return e.RG;if(i===nr)return e.RG_INTEGER;if(i===ir)return e.RGBA_INTEGER;if(i===gi||i===vi||i===Ei||i===Si)if(u===it)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ei)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Si)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ei)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Si)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rr||i===or||i===ar||i===sr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===or)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ar)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lr||i===cr||i===fr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lr||i===cr)return u===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ur||i===dr||i===pr||i===hr||i===mr||i===_r||i===gr||i===vr||i===Er||i===Sr||i===Mr||i===Tr||i===xr||i===Rr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ur)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_r)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Er)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rr)return u===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mi||i===br||i===Ar)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Mi)return u===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===br)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ar)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sa||i===Cr||i===Pr||i===wr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mi)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var dd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pd=`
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

}`,mo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){let o=new Ir,r=n.properties.get(o);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new vt({vertexShader:dd,fragmentShader:pd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_o=class extends Ua{constructor(n,t){super();let i=this,o=null,r=1,u=null,l="local-floor",S=1,M=null,D=null,T=null,m=null,v=null,U=null,C=new mo,c=t.getContextAttributes(),a=null,P=null,b=[],E=[],H=new Be,w=null,g=new Xt;g.viewport=new Tt;let x=new Xt;x.viewport=new Tt;let p=[g,x],d=new $a,A=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=b[V];return Q===void 0&&(Q=new Ri,b[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=b[V];return Q===void 0&&(Q=new Ri,b[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=b[V];return Q===void 0&&(Q=new Ri,b[V]=Q),Q.getHandSpace()};function k(V){let Q=E.indexOf(V.inputSource);if(Q===-1)return;let de=b[Q];de!==void 0&&(de.update(V.inputSource,V.frame,M||u),de.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){o.removeEventListener("select",k),o.removeEventListener("selectstart",k),o.removeEventListener("selectend",k),o.removeEventListener("squeeze",k),o.removeEventListener("squeezestart",k),o.removeEventListener("squeezeend",k),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",ne);for(let V=0;V<b.length;V++){let Q=E[V];Q!==null&&(E[V]=null,b[V].disconnect(Q))}A=null,$=null,C.reset(),n.setRenderTarget(a),v=null,m=null,T=null,o=null,P=null,tt.stop(),i.isPresenting=!1,n.setPixelRatio(w),n.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return M||u},this.setReferenceSpace=function(V){M=V},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return T},this.getFrame=function(){return U},this.getSession=function(){return o},this.setSession=async function(V){if(o=V,o!==null){if(a=n.getRenderTarget(),o.addEventListener("select",k),o.addEventListener("selectstart",k),o.addEventListener("selectend",k),o.addEventListener("squeeze",k),o.addEventListener("squeezestart",k),o.addEventListener("squeezeend",k),o.addEventListener("end",X),o.addEventListener("inputsourceschange",ne),c.xrCompatible!==!0&&await t.makeXRCompatible(),w=n.getPixelRatio(),n.getSize(H),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,j=null,Te=null;c.depth&&(Te=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=c.stencil?Xn:_i,j=c.stencil?bn:Rn);let ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};T=new XRWebGLBinding(o,t),m=T.createProjectionLayer(ke),o.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),P=new Dt(m.textureWidth,m.textureHeight,{format:It,type:kt,depthTexture:new Xr(m.textureWidth,m.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:c.stencil,colorSpace:n.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let de={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(o,t,de),o.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),P=new Dt(v.framebufferWidth,v.framebufferHeight,{format:It,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(S),M=null,u=await o.requestReferenceSpace(l),tt.setContext(o),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function ne(V){for(let Q=0;Q<V.removed.length;Q++){let de=V.removed[Q],j=E.indexOf(de);j>=0&&(E[j]=null,b[j].disconnect(de))}for(let Q=0;Q<V.added.length;Q++){let de=V.added[Q],j=E.indexOf(de);if(j===-1){for(let ke=0;ke<b.length;ke++)if(ke>=E.length){E.push(de),j=ke;break}else if(E[ke]===null){E[ke]=de,j=ke;break}if(j===-1)break}let Te=b[j];Te&&Te.connect(de)}}let q=new Ae,oe=new Ae;function W(V,Q,de){q.setFromMatrixPosition(Q.matrixWorld),oe.setFromMatrixPosition(de.matrixWorld);let j=q.distanceTo(oe),Te=Q.projectionMatrix.elements,ke=de.projectionMatrix.elements,be=Te[14]/(Te[10]-1),je=Te[14]/(Te[10]+1),ze=(Te[9]+1)/Te[5],He=(Te[9]-1)/Te[5],_=(Te[8]-1)/Te[0],rt=(ke[8]+1)/ke[0],Re=be*_,Ce=be*rt,ge=j/(-_+rt),Oe=ge*-_;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Oe),V.translateZ(ge),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Te[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let fe=be+ge,h=je+ge,s=Re-Oe,I=Ce+(j-Oe),K=ze*je/h*fe,Z=He*je/h*fe;V.projectionMatrix.makePerspective(s,I,K,Z,fe,h),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Me(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(o===null)return;let Q=V.near,de=V.far;C.texture!==null&&(C.depthNear>0&&(Q=C.depthNear),C.depthFar>0&&(de=C.depthFar)),d.near=x.near=g.near=Q,d.far=x.far=g.far=de,(A!==d.near||$!==d.far)&&(o.updateRenderState({depthNear:d.near,depthFar:d.far}),A=d.near,$=d.far),g.layers.mask=V.layers.mask|2,x.layers.mask=V.layers.mask|4,d.layers.mask=g.layers.mask|x.layers.mask;let j=V.parent,Te=d.cameras;Me(d,j);for(let ke=0;ke<Te.length;ke++)Me(Te[ke],j);Te.length===2?W(d,g,x):d.projectionMatrix.copy(g.projectionMatrix),Le(V,d,j)};function Le(V,Q,de){de===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ia*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return d},this.getFoveation=function(){if(!(m===null&&v===null))return S},this.setFoveation=function(V){S=V,m!==null&&(m.fixedFoveation=V),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=V)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(d)};let Ne=null;function Ve(V,Q){if(D=Q.getViewerPose(M||u),U=Q,D!==null){let de=D.views;v!==null&&(n.setRenderTargetFramebuffer(P,v.framebuffer),n.setRenderTarget(P));let j=!1;de.length!==d.cameras.length&&(d.cameras.length=0,j=!0);for(let be=0;be<de.length;be++){let je=de[be],ze=null;if(v!==null)ze=v.getViewport(je);else{let _=T.getViewSubImage(m,je);ze=_.viewport,be===0&&(n.setRenderTargetTextures(P,_.colorTexture,m.ignoreDepthValues?void 0:_.depthStencilTexture),n.setRenderTarget(P))}let He=p[be];He===void 0&&(He=new Xt,He.layers.enable(be),He.viewport=new Tt,p[be]=He),He.matrix.fromArray(je.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(je.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ze.x,ze.y,ze.width,ze.height),be===0&&(d.matrix.copy(He.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale)),j===!0&&d.cameras.push(He)}let Te=o.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){let be=T.getDepthInformation(de[0]);be&&be.isValid&&be.texture&&C.init(n,be,o.renderState)}}for(let de=0;de<b.length;de++){let j=E[de],Te=b[de];j!==null&&Te!==void 0&&Te.update(j,Q,M||u)}Ne&&Ne(V,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),U=null}let tt=new Es;tt.setAnimationLoop(Ve),this.setAnimationLoop=function(V){Ne=V},this.dispose=function(){}}},dn=new Fr,hd=new an;function md(e,n){function t(c,a){c.matrixAutoUpdate===!0&&c.updateMatrix(),a.value.copy(c.matrix)}function i(c,a){a.color.getRGB(c.fogColor.value,Hr(e)),a.isFog?(c.fogNear.value=a.near,c.fogFar.value=a.far):a.isFogExp2&&(c.fogDensity.value=a.density)}function o(c,a,P,b,E){a.isMeshBasicMaterial||a.isMeshLambertMaterial?r(c,a):a.isMeshToonMaterial?(r(c,a),T(c,a)):a.isMeshPhongMaterial?(r(c,a),D(c,a)):a.isMeshStandardMaterial?(r(c,a),m(c,a),a.isMeshPhysicalMaterial&&v(c,a,E)):a.isMeshMatcapMaterial?(r(c,a),U(c,a)):a.isMeshDepthMaterial?r(c,a):a.isMeshDistanceMaterial?(r(c,a),C(c,a)):a.isMeshNormalMaterial?r(c,a):a.isLineBasicMaterial?(u(c,a),a.isLineDashedMaterial&&l(c,a)):a.isPointsMaterial?S(c,a,P,b):a.isSpriteMaterial?M(c,a):a.isShadowMaterial?(c.color.value.copy(a.color),c.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}function r(c,a){c.opacity.value=a.opacity,a.color&&c.diffuse.value.copy(a.color),a.emissive&&c.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(c.map.value=a.map,t(a.map,c.mapTransform)),a.alphaMap&&(c.alphaMap.value=a.alphaMap,t(a.alphaMap,c.alphaMapTransform)),a.bumpMap&&(c.bumpMap.value=a.bumpMap,t(a.bumpMap,c.bumpMapTransform),c.bumpScale.value=a.bumpScale,a.side===yt&&(c.bumpScale.value*=-1)),a.normalMap&&(c.normalMap.value=a.normalMap,t(a.normalMap,c.normalMapTransform),c.normalScale.value.copy(a.normalScale),a.side===yt&&c.normalScale.value.negate()),a.displacementMap&&(c.displacementMap.value=a.displacementMap,t(a.displacementMap,c.displacementMapTransform),c.displacementScale.value=a.displacementScale,c.displacementBias.value=a.displacementBias),a.emissiveMap&&(c.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,c.emissiveMapTransform)),a.specularMap&&(c.specularMap.value=a.specularMap,t(a.specularMap,c.specularMapTransform)),a.alphaTest>0&&(c.alphaTest.value=a.alphaTest);let P=n.get(a),b=P.envMap,E=P.envMapRotation;b&&(c.envMap.value=b,dn.copy(E),dn.x*=-1,dn.y*=-1,dn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),c.envMapRotation.value.setFromMatrix4(hd.makeRotationFromEuler(dn)),c.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=a.reflectivity,c.ior.value=a.ior,c.refractionRatio.value=a.refractionRatio),a.lightMap&&(c.lightMap.value=a.lightMap,c.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,c.lightMapTransform)),a.aoMap&&(c.aoMap.value=a.aoMap,c.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,c.aoMapTransform))}function u(c,a){c.diffuse.value.copy(a.color),c.opacity.value=a.opacity,a.map&&(c.map.value=a.map,t(a.map,c.mapTransform))}function l(c,a){c.dashSize.value=a.dashSize,c.totalSize.value=a.dashSize+a.gapSize,c.scale.value=a.scale}function S(c,a,P,b){c.diffuse.value.copy(a.color),c.opacity.value=a.opacity,c.size.value=a.size*P,c.scale.value=b*.5,a.map&&(c.map.value=a.map,t(a.map,c.uvTransform)),a.alphaMap&&(c.alphaMap.value=a.alphaMap,t(a.alphaMap,c.alphaMapTransform)),a.alphaTest>0&&(c.alphaTest.value=a.alphaTest)}function M(c,a){c.diffuse.value.copy(a.color),c.opacity.value=a.opacity,c.rotation.value=a.rotation,a.map&&(c.map.value=a.map,t(a.map,c.mapTransform)),a.alphaMap&&(c.alphaMap.value=a.alphaMap,t(a.alphaMap,c.alphaMapTransform)),a.alphaTest>0&&(c.alphaTest.value=a.alphaTest)}function D(c,a){c.specular.value.copy(a.specular),c.shininess.value=Math.max(a.shininess,1e-4)}function T(c,a){a.gradientMap&&(c.gradientMap.value=a.gradientMap)}function m(c,a){c.metalness.value=a.metalness,a.metalnessMap&&(c.metalnessMap.value=a.metalnessMap,t(a.metalnessMap,c.metalnessMapTransform)),c.roughness.value=a.roughness,a.roughnessMap&&(c.roughnessMap.value=a.roughnessMap,t(a.roughnessMap,c.roughnessMapTransform)),a.envMap&&(c.envMapIntensity.value=a.envMapIntensity)}function v(c,a,P){c.ior.value=a.ior,a.sheen>0&&(c.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),c.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(c.sheenColorMap.value=a.sheenColorMap,t(a.sheenColorMap,c.sheenColorMapTransform)),a.sheenRoughnessMap&&(c.sheenRoughnessMap.value=a.sheenRoughnessMap,t(a.sheenRoughnessMap,c.sheenRoughnessMapTransform))),a.clearcoat>0&&(c.clearcoat.value=a.clearcoat,c.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(c.clearcoatMap.value=a.clearcoatMap,t(a.clearcoatMap,c.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,t(a.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(c.clearcoatNormalMap.value=a.clearcoatNormalMap,t(a.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===yt&&c.clearcoatNormalScale.value.negate())),a.dispersion>0&&(c.dispersion.value=a.dispersion),a.iridescence>0&&(c.iridescence.value=a.iridescence,c.iridescenceIOR.value=a.iridescenceIOR,c.iridescenceThicknessMinimum.value=a.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=a.iridescenceThicknessRange[1],a.iridescenceMap&&(c.iridescenceMap.value=a.iridescenceMap,t(a.iridescenceMap,c.iridescenceMapTransform)),a.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=a.iridescenceThicknessMap,t(a.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),a.transmission>0&&(c.transmission.value=a.transmission,c.transmissionSamplerMap.value=P.texture,c.transmissionSamplerSize.value.set(P.width,P.height),a.transmissionMap&&(c.transmissionMap.value=a.transmissionMap,t(a.transmissionMap,c.transmissionMapTransform)),c.thickness.value=a.thickness,a.thicknessMap&&(c.thicknessMap.value=a.thicknessMap,t(a.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=a.attenuationDistance,c.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(c.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(c.anisotropyMap.value=a.anisotropyMap,t(a.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=a.specularIntensity,c.specularColor.value.copy(a.specularColor),a.specularColorMap&&(c.specularColorMap.value=a.specularColorMap,t(a.specularColorMap,c.specularColorMapTransform)),a.specularIntensityMap&&(c.specularIntensityMap.value=a.specularIntensityMap,t(a.specularIntensityMap,c.specularIntensityMapTransform))}function U(c,a){a.matcap&&(c.matcap.value=a.matcap)}function C(c,a){let P=n.get(a).light;c.referencePosition.value.setFromMatrixPosition(P.matrixWorld),c.nearDistance.value=P.shadow.camera.near,c.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function _d(e,n,t,i){let o={},r={},u=[],l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function S(P,b){let E=b.program;i.uniformBlockBinding(P,E)}function M(P,b){let E=o[P.id];E===void 0&&(U(P),E=D(P),o[P.id]=E,P.addEventListener("dispose",c));let H=b.program;i.updateUBOMapping(P,H);let w=n.render.frame;r[P.id]!==w&&(m(P),r[P.id]=w)}function D(P){let b=T();P.__bindingPointIndex=b;let E=e.createBuffer(),H=P.__size,w=P.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,H,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,E),E}function T(){for(let P=0;P<l;P++)if(u.indexOf(P)===-1)return u.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(P){let b=o[P.id],E=P.uniforms,H=P.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,g=E.length;w<g;w++){let x=Array.isArray(E[w])?E[w]:[E[w]];for(let p=0,d=x.length;p<d;p++){let A=x[p];if(v(A,w,p,H)===!0){let $=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],X=0;for(let ne=0;ne<k.length;ne++){let q=k[ne],oe=C(q);typeof q=="number"||typeof q=="boolean"?(A.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,$+X,A.__data)):q.isMatrix3?(A.__data[0]=q.elements[0],A.__data[1]=q.elements[1],A.__data[2]=q.elements[2],A.__data[3]=0,A.__data[4]=q.elements[3],A.__data[5]=q.elements[4],A.__data[6]=q.elements[5],A.__data[7]=0,A.__data[8]=q.elements[6],A.__data[9]=q.elements[7],A.__data[10]=q.elements[8],A.__data[11]=0):(q.toArray(A.__data,X),X+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,$,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(P,b,E,H){let w=P.value,g=b+"_"+E;if(H[g]===void 0)return typeof w=="number"||typeof w=="boolean"?H[g]=w:H[g]=w.clone(),!0;{let x=H[g];if(typeof w=="number"||typeof w=="boolean"){if(x!==w)return H[g]=w,!0}else if(x.equals(w)===!1)return x.copy(w),!0}return!1}function U(P){let b=P.uniforms,E=0,H=16;for(let g=0,x=b.length;g<x;g++){let p=Array.isArray(b[g])?b[g]:[b[g]];for(let d=0,A=p.length;d<A;d++){let $=p[d],k=Array.isArray($.value)?$.value:[$.value];for(let X=0,ne=k.length;X<ne;X++){let q=k[X],oe=C(q),W=E%H,Me=W%oe.boundary,Le=W+Me;E+=Me,Le!==0&&H-Le<oe.storage&&(E+=H-Le),$.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=E,E+=oe.storage}}}let w=E%H;return w>0&&(E+=H-w),P.__size=E,P.__cache={},this}function C(P){let b={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(b.boundary=4,b.storage=4):P.isVector2?(b.boundary=8,b.storage=8):P.isVector3||P.isColor?(b.boundary=16,b.storage=12):P.isVector4?(b.boundary=16,b.storage=16):P.isMatrix3?(b.boundary=48,b.storage=48):P.isMatrix4?(b.boundary=64,b.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),b}function c(P){let b=P.target;b.removeEventListener("dispose",c);let E=u.indexOf(b.__bindingPointIndex);u.splice(E,1),e.deleteBuffer(o[b.id]),delete o[b.id],delete r[b.id]}function a(){for(let P in o)e.deleteBuffer(o[P]);u=[],o={},r={}}return{bind:S,update:M,dispose:a}}var Ui=class{constructor(n={}){let{canvas:t=Fa(),context:i=null,depth:o=!0,stencil:r=!1,alpha:u=!1,antialias:l=!1,premultipliedAlpha:S=!0,preserveDrawingBuffer:M=!1,powerPreference:D="default",failIfMajorPerformanceCaveat:T=!1,reverseDepthBuffer:m=!1}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=u;let U=new Uint32Array(4),C=new Int32Array(4),c=null,a=null,P=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ra,this.toneMapping=Wt,this.toneMappingExposure=1;let E=this,H=!1,w=0,g=0,x=null,p=-1,d=null,A=new Tt,$=new Tt,k=null,X=new De(0),ne=0,q=t.width,oe=t.height,W=1,Me=null,Le=null,Ne=new Tt(0,0,q,oe),Ve=new Tt(0,0,q,oe),tt=!1,V=new kr,Q=!1,de=!1;this.transmissionResolutionScale=1;let j=new an,Te=new an,ke=new Ae,be=new Tt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function He(){return x===null?W:1}let _=i;function rt(f,y){return t.getContext(f,y)}try{let f={alpha:!0,depth:o,stencil:r,antialias:l,premultipliedAlpha:S,preserveDrawingBuffer:M,powerPreference:D,failIfMajorPerformanceCaveat:T};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",le,!1),_===null){let y="webgl2";if(_=rt(y,f),_===null)throw rt(y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(f){throw console.error("THREE.WebGLRenderer: "+f.message),f}let Re,Ce,ge,Oe,fe,h,s,I,K,Z,G,Se,se,pe,J,N,z,ee,ve,re,he,_e,xe,R;function ie(){Re=new If(_),Re.init(),_e=new ud(_,Re),Ce=new Cf(_,Re,n,_e),ge=new cd(_,Re),Ce.reverseDepthBuffer&&m&&ge.buffers.depth.setReversed(!0),Oe=new Ff(_),fe=new Zu,h=new fd(_,Re,ge,fe,Ce,_e,Oe),s=new wf(E),I=new Uf(E),K=new ks(_),xe=new bf(_,K),Z=new Nf(_,K,Oe,xe),G=new Hf(_,Z,K,Oe),ve=new Bf(_,Ce,h),N=new Pf(fe),Se=new $u(E,s,I,Re,Ce,xe,N),se=new md(E,fe),pe=new Qu,J=new rd(Re),ee=new Rf(E,s,I,ge,G,v,S),z=new sd(E,G,Ce),R=new _d(_,Oe,Ce,ge),re=new Af(_,Re,Oe),he=new Of(_,Re,Oe),Oe.programs=Se.programs,E.capabilities=Ce,E.extensions=Re,E.properties=fe,E.renderLists=pe,E.shadowMap=z,E.state=ge,E.info=Oe}ie();let B=new _o(E,_);this.xr=B,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let f=Re.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=Re.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(f){f!==void 0&&(W=f,this.setSize(q,oe,!1))},this.getSize=function(f){return f.set(q,oe)},this.setSize=function(f,y,O=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=f,oe=y,t.width=Math.floor(f*W),t.height=Math.floor(y*W),O===!0&&(t.style.width=f+"px",t.style.height=y+"px"),this.setViewport(0,0,f,y)},this.getDrawingBufferSize=function(f){return f.set(q*W,oe*W).floor()},this.setDrawingBufferSize=function(f,y,O){q=f,oe=y,W=O,t.width=Math.floor(f*O),t.height=Math.floor(y*O),this.setViewport(0,0,f,y)},this.getCurrentViewport=function(f){return f.copy(A)},this.getViewport=function(f){return f.copy(Ne)},this.setViewport=function(f,y,O,F){f.isVector4?Ne.set(f.x,f.y,f.z,f.w):Ne.set(f,y,O,F),ge.viewport(A.copy(Ne).multiplyScalar(W).round())},this.getScissor=function(f){return f.copy(Ve)},this.setScissor=function(f,y,O,F){f.isVector4?Ve.set(f.x,f.y,f.z,f.w):Ve.set(f,y,O,F),ge.scissor($.copy(Ve).multiplyScalar(W).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(f){ge.setScissorTest(tt=f)},this.setOpaqueSort=function(f){Me=f},this.setTransparentSort=function(f){Le=f},this.getClearColor=function(f){return f.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(f=!0,y=!0,O=!0){let F=0;if(f){let L=!1;if(x!==null){let te=x.texture.format;L=te===ir||te===nr||te===tr}if(L){let te=x.texture.type,ue=te===kt||te===Rn||te===Wn||te===bn||te===Ji||te===er,me=ee.getClearColor(),Ee=ee.getClearAlpha(),Ue=me.r,Ie=me.g,we=me.b;ue?(U[0]=Ue,U[1]=Ie,U[2]=we,U[3]=Ee,_.clearBufferuiv(_.COLOR,0,U)):(C[0]=Ue,C[1]=Ie,C[2]=we,C[3]=Ee,_.clearBufferiv(_.COLOR,0,C))}else F|=_.COLOR_BUFFER_BIT}y&&(F|=_.DEPTH_BUFFER_BIT),O&&(F|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ee.dispose(),pe.dispose(),J.dispose(),fe.dispose(),s.dispose(),I.dispose(),G.dispose(),xe.dispose(),R.dispose(),Se.dispose(),B.dispose(),B.removeEventListener("sessionstart",_t),B.removeEventListener("sessionend",Et),Qe.stop()};function Y(f){f.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let f=Oe.autoReset,y=z.enabled,O=z.autoUpdate,F=z.needsUpdate,L=z.type;ie(),Oe.autoReset=f,z.enabled=y,z.autoUpdate=O,z.needsUpdate=F,z.type=L}function le(f){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Fe(f){let y=f.target;y.removeEventListener("dispose",Fe),nt(y)}function nt(f){pt(f),fe.remove(f)}function pt(f){let y=fe.get(f).programs;y!==void 0&&(y.forEach(function(O){Se.releaseProgram(O)}),f.isShaderMaterial&&Se.releaseShaderCache(f))}this.renderBufferDirect=function(f,y,O,F,L,te){y===null&&(y=je);let ue=L.isMesh&&L.matrixWorld.determinant()<0,me=Os(f,y,O,F,L);ge.setMaterial(F,ue);let Ee=O.index,Ue=1;if(F.wireframe===!0){if(Ee=Z.getWireframeAttribute(O),Ee===void 0)return;Ue=2}let Ie=O.drawRange,we=O.attributes.position,Xe=Ie.start*Ue,$e=(Ie.start+Ie.count)*Ue;te!==null&&(Xe=Math.max(Xe,te.start*Ue),$e=Math.min($e,(te.start+te.count)*Ue)),Ee!==null?(Xe=Math.max(Xe,0),$e=Math.min($e,Ee.count)):we!=null&&(Xe=Math.max(Xe,0),$e=Math.min($e,we.count));let lt=$e-Xe;if(lt<0||lt===1/0)return;xe.setup(L,F,me,O,Ee);let at,Ke=re;if(Ee!==null&&(at=K.get(Ee),Ke=he,Ke.setIndex(at)),L.isMesh)F.wireframe===!0?(ge.setLineWidth(F.wireframeLinewidth*He()),Ke.setMode(_.LINES)):Ke.setMode(_.TRIANGLES);else if(L.isLine){let ye=F.linewidth;ye===void 0&&(ye=1),ge.setLineWidth(ye*He()),L.isLineSegments?Ke.setMode(_.LINES):L.isLineLoop?Ke.setMode(_.LINE_LOOP):Ke.setMode(_.LINE_STRIP)}else L.isPoints?Ke.setMode(_.POINTS):L.isSprite&&Ke.setMode(_.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)jt("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Ke.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let ye=L._multiDrawStarts,ht=L._multiDrawCounts,Ze=L._multiDrawCount,Ot=Ee?K.get(Ee).bytesPerElement:1,vn=fe.get(F).currentProgram.getUniforms();for(let wt=0;wt<Ze;wt++)vn.setValue(_,"_gl_DrawID",wt),Ke.render(ye[wt]/Ot,ht[wt])}else if(L.isInstancedMesh)Ke.renderInstances(Xe,lt,L.count);else if(O.isInstancedBufferGeometry){let ye=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ht=Math.min(O.instanceCount,ye);Ke.renderInstances(Xe,lt,ht)}else Ke.render(Xe,lt)};function We(f,y,O){f.transparent===!0&&f.side===Mt&&f.forceSinglePass===!1?(f.side=yt,f.needsUpdate=!0,oi(f,y,O),f.side=En,f.needsUpdate=!0,oi(f,y,O),f.side=Mt):oi(f,y,O)}this.compile=function(f,y,O=null){O===null&&(O=f),a=J.get(O),a.init(y),b.push(a),O.traverseVisible(function(L){L.isLight&&L.layers.test(y.layers)&&(a.pushLight(L),L.castShadow&&a.pushShadow(L))}),f!==O&&f.traverseVisible(function(L){L.isLight&&L.layers.test(y.layers)&&(a.pushLight(L),L.castShadow&&a.pushShadow(L))}),a.setupLights();let F=new Set;return f.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let te=L.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let me=te[ue];We(me,O,L),F.add(me)}else We(te,O,L),F.add(te)}),a=b.pop(),F},this.compileAsync=function(f,y,O=null){let F=this.compile(f,y,O);return new Promise(L=>{function te(){if(F.forEach(function(ue){fe.get(ue).currentProgram.isReady()&&F.delete(ue)}),F.size===0){L(f);return}setTimeout(te,10)}Re.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Pt=null;function Pe(f){Pt&&Pt(f)}function _t(){Qe.stop()}function Et(){Qe.start()}let Qe=new Es;Qe.setAnimationLoop(Pe),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(f){Pt=f,B.setAnimationLoop(f),f===null?Qe.stop():Qe.start()},B.addEventListener("sessionstart",_t),B.addEventListener("sessionend",Et),this.render=function(f,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(y),y=B.getCamera()),f.isScene===!0&&f.onBeforeRender(E,f,y,x),a=J.get(f,b.length),a.init(y),b.push(a),Te.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),V.setFromProjectionMatrix(Te),de=this.localClippingEnabled,Q=N.init(this.clippingPlanes,de),c=pe.get(f,P.length),c.init(),P.push(c),B.enabled===!0&&B.isPresenting===!0){let te=E.xr.getDepthSensingMesh();te!==null&&Kt(te,y,-1/0,E.sortObjects)}Kt(f,y,0,E.sortObjects),c.finish(),E.sortObjects===!0&&c.sort(Me,Le),ze=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ze&&ee.addToRenderList(c,f),this.info.render.frame++,Q===!0&&N.beginShadows();let O=a.state.shadowsArray;z.render(O,f,y),Q===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=c.opaque,L=c.transmissive;if(a.setupLights(),y.isArrayCamera){let te=y.cameras;if(L.length>0)for(let ue=0,me=te.length;ue<me;ue++){let Ee=te[ue];Ro(F,L,f,Ee)}ze&&ee.render(f);for(let ue=0,me=te.length;ue<me;ue++){let Ee=te[ue];xo(c,f,Ee,Ee.viewport)}}else L.length>0&&Ro(F,L,f,y),ze&&ee.render(f),xo(c,f,y);x!==null&&g===0&&(h.updateMultisampleRenderTarget(x),h.updateRenderTargetMipmap(x)),f.isScene===!0&&f.onAfterRender(E,f,y),xe.resetDefaultState(),p=-1,d=null,b.pop(),b.length>0?(a=b[b.length-1],Q===!0&&N.setGlobalState(E.clippingPlanes,a.state.camera)):a=null,P.pop(),P.length>0?c=P[P.length-1]:c=null};function Kt(f,y,O,F){if(f.visible===!1)return;if(f.layers.test(y.layers)){if(f.isGroup)O=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(y);else if(f.isLight)a.pushLight(f),f.castShadow&&a.pushShadow(f);else if(f.isSprite){if(!f.frustumCulled||V.intersectsSprite(f)){F&&be.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Te);let ue=G.update(f),me=f.material;me.visible&&c.push(f,ue,me,O,be.z,null)}}else if((f.isMesh||f.isLine||f.isPoints)&&(!f.frustumCulled||V.intersectsObject(f))){let ue=G.update(f),me=f.material;if(F&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),be.copy(f.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),be.copy(ue.boundingSphere.center)),be.applyMatrix4(f.matrixWorld).applyMatrix4(Te)),Array.isArray(me)){let Ee=ue.groups;for(let Ue=0,Ie=Ee.length;Ue<Ie;Ue++){let we=Ee[Ue],Xe=me[we.materialIndex];Xe&&Xe.visible&&c.push(f,ue,Xe,O,be.z,we)}}else me.visible&&c.push(f,ue,me,O,be.z,null)}}let te=f.children;for(let ue=0,me=te.length;ue<me;ue++)Kt(te[ue],y,O,F)}function xo(f,y,O,F){let L=f.opaque,te=f.transmissive,ue=f.transparent;a.setupLightsView(O),Q===!0&&N.setGlobalState(E.clippingPlanes,O),F&&ge.viewport(A.copy(F)),L.length>0&&ri(L,y,O),te.length>0&&ri(te,y,O),ue.length>0&&ri(ue,y,O),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ro(f,y,O,F){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;a.state.transmissionRenderTarget[F.id]===void 0&&(a.state.transmissionRenderTarget[F.id]=new Dt(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Ft:kt,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let te=a.state.transmissionRenderTarget[F.id],ue=F.viewport||A;te.setSize(ue.z*E.transmissionResolutionScale,ue.w*E.transmissionResolutionScale);let me=E.getRenderTarget();E.setRenderTarget(te),E.getClearColor(X),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),ze&&ee.render(O);let Ee=E.toneMapping;E.toneMapping=Wt;let Ue=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),a.setupLightsView(F),Q===!0&&N.setGlobalState(E.clippingPlanes,F),ri(f,O,F),h.updateMultisampleRenderTarget(te),h.updateRenderTargetMipmap(te),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let we=0,Xe=y.length;we<Xe;we++){let $e=y[we],lt=$e.object,at=$e.geometry,Ke=$e.material,ye=$e.group;if(Ke.side===Mt&&lt.layers.test(F.layers)){let ht=Ke.side;Ke.side=yt,Ke.needsUpdate=!0,bo(lt,O,F,at,Ke,ye),Ke.side=ht,Ke.needsUpdate=!0,Ie=!0}}Ie===!0&&(h.updateMultisampleRenderTarget(te),h.updateRenderTargetMipmap(te))}E.setRenderTarget(me),E.setClearColor(X,ne),Ue!==void 0&&(F.viewport=Ue),E.toneMapping=Ee}function ri(f,y,O){let F=y.isScene===!0?y.overrideMaterial:null;for(let L=0,te=f.length;L<te;L++){let ue=f[L],me=ue.object,Ee=ue.geometry,Ue=F===null?ue.material:F,Ie=ue.group;me.layers.test(O.layers)&&bo(me,y,O,Ee,Ue,Ie)}}function bo(f,y,O,F,L,te){f.onBeforeRender(E,y,O,F,L,te),f.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),L.onBeforeRender(E,y,O,F,f,te),L.transparent===!0&&L.side===Mt&&L.forceSinglePass===!1?(L.side=yt,L.needsUpdate=!0,E.renderBufferDirect(O,y,F,L,f,te),L.side=En,L.needsUpdate=!0,E.renderBufferDirect(O,y,F,L,f,te),L.side=Mt):E.renderBufferDirect(O,y,F,L,f,te),f.onAfterRender(E,y,O,F,L,te)}function oi(f,y,O){y.isScene!==!0&&(y=je);let F=fe.get(f),L=a.state.lights,te=a.state.shadowsArray,ue=L.state.version,me=Se.getParameters(f,L.state,te,y,O),Ee=Se.getProgramCacheKey(me),Ue=F.programs;F.environment=f.isMeshStandardMaterial?y.environment:null,F.fog=y.fog,F.envMap=(f.isMeshStandardMaterial?I:s).get(f.envMap||F.environment),F.envMapRotation=F.environment!==null&&f.envMap===null?y.environmentRotation:f.envMapRotation,Ue===void 0&&(f.addEventListener("dispose",Fe),Ue=new Map,F.programs=Ue);let Ie=Ue.get(Ee);if(Ie!==void 0){if(F.currentProgram===Ie&&F.lightsStateVersion===ue)return Co(f,me),Ie}else me.uniforms=Se.getUniforms(f),f.onBeforeCompile(me,E),Ie=Se.acquireProgram(me,Ee),Ue.set(Ee,Ie),F.uniforms=me.uniforms;let we=F.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(we.clippingPlanes=N.uniform),Co(f,me),F.needsLights=Bs(f),F.lightsStateVersion=ue,F.needsLights&&(we.ambientLightColor.value=L.state.ambient,we.lightProbe.value=L.state.probe,we.directionalLights.value=L.state.directional,we.directionalLightShadows.value=L.state.directionalShadow,we.spotLights.value=L.state.spot,we.spotLightShadows.value=L.state.spotShadow,we.rectAreaLights.value=L.state.rectArea,we.ltc_1.value=L.state.rectAreaLTC1,we.ltc_2.value=L.state.rectAreaLTC2,we.pointLights.value=L.state.point,we.pointLightShadows.value=L.state.pointShadow,we.hemisphereLights.value=L.state.hemi,we.directionalShadowMap.value=L.state.directionalShadowMap,we.directionalShadowMatrix.value=L.state.directionalShadowMatrix,we.spotShadowMap.value=L.state.spotShadowMap,we.spotLightMatrix.value=L.state.spotLightMatrix,we.spotLightMap.value=L.state.spotLightMap,we.pointShadowMap.value=L.state.pointShadowMap,we.pointShadowMatrix.value=L.state.pointShadowMatrix),F.currentProgram=Ie,F.uniformsList=null,Ie}function Ao(f){if(f.uniformsList===null){let y=f.currentProgram.getUniforms();f.uniformsList=Dn.seqWithValue(y.seq,f.uniforms)}return f.uniformsList}function Co(f,y){let O=fe.get(f);O.outputColorSpace=y.outputColorSpace,O.batching=y.batching,O.batchingColor=y.batchingColor,O.instancing=y.instancing,O.instancingColor=y.instancingColor,O.instancingMorph=y.instancingMorph,O.skinning=y.skinning,O.morphTargets=y.morphTargets,O.morphNormals=y.morphNormals,O.morphColors=y.morphColors,O.morphTargetsCount=y.morphTargetsCount,O.numClippingPlanes=y.numClippingPlanes,O.numIntersection=y.numClipIntersection,O.vertexAlphas=y.vertexAlphas,O.vertexTangents=y.vertexTangents,O.toneMapping=y.toneMapping}function Os(f,y,O,F,L){y.isScene!==!0&&(y=je),h.resetTextureUnits();let te=y.fog,ue=F.isMeshStandardMaterial?y.environment:null,me=x===null?E.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:Yn,Ee=(F.isMeshStandardMaterial?I:s).get(F.envMap||ue),Ue=F.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ie=!!O.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),we=!!O.morphAttributes.position,Xe=!!O.morphAttributes.normal,$e=!!O.morphAttributes.color,lt=Wt;F.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(lt=E.toneMapping);let at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ke=at!==void 0?at.length:0,ye=fe.get(F),ht=a.state.lights;if(Q===!0&&(de===!0||f!==d)){let St=f===d&&F.id===p;N.setState(F,f,St)}let Ze=!1;F.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==ht.state.version||ye.outputColorSpace!==me||L.isBatchedMesh&&ye.batching===!1||!L.isBatchedMesh&&ye.batching===!0||L.isBatchedMesh&&ye.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&ye.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&ye.instancing===!1||!L.isInstancedMesh&&ye.instancing===!0||L.isSkinnedMesh&&ye.skinning===!1||!L.isSkinnedMesh&&ye.skinning===!0||L.isInstancedMesh&&ye.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&ye.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&ye.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&ye.instancingMorph===!1&&L.morphTexture!==null||ye.envMap!==Ee||F.fog===!0&&ye.fog!==te||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==N.numPlanes||ye.numIntersection!==N.numIntersection)||ye.vertexAlphas!==Ue||ye.vertexTangents!==Ie||ye.morphTargets!==we||ye.morphNormals!==Xe||ye.morphColors!==$e||ye.toneMapping!==lt||ye.morphTargetsCount!==Ke)&&(Ze=!0):(Ze=!0,ye.__version=F.version);let Ot=ye.currentProgram;Ze===!0&&(Ot=oi(F,y,L));let vn=!1,wt=!1,Bn=!1,ot=Ot.getUniforms(),Lt=ye.uniforms;if(ge.useProgram(Ot.program)&&(vn=!0,wt=!0,Bn=!0),F.id!==p&&(p=F.id,wt=!0),vn||d!==f){ge.buffers.depth.getReversed()?(j.copy(f.projectionMatrix),Ha(j),Ga(j),ot.setValue(_,"projectionMatrix",j)):ot.setValue(_,"projectionMatrix",f.projectionMatrix),ot.setValue(_,"viewMatrix",f.matrixWorldInverse);let Rt=ot.map.cameraPosition;Rt!==void 0&&Rt.setValue(_,ke.setFromMatrixPosition(f.matrixWorld)),Ce.logarithmicDepthBuffer&&ot.setValue(_,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ot.setValue(_,"isOrthographic",f.isOrthographicCamera===!0),d!==f&&(d=f,wt=!0,Bn=!0)}if(L.isSkinnedMesh){ot.setOptional(_,L,"bindMatrix"),ot.setOptional(_,L,"bindMatrixInverse");let St=L.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(_,"boneTexture",St.boneTexture,h))}L.isBatchedMesh&&(ot.setOptional(_,L,"batchingTexture"),ot.setValue(_,"batchingTexture",L._matricesTexture,h),ot.setOptional(_,L,"batchingIdTexture"),ot.setValue(_,"batchingIdTexture",L._indirectTexture,h),ot.setOptional(_,L,"batchingColorTexture"),L._colorsTexture!==null&&ot.setValue(_,"batchingColorTexture",L._colorsTexture,h));let Ut=O.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&ve.update(L,O,Ot),(wt||ye.receiveShadow!==L.receiveShadow)&&(ye.receiveShadow=L.receiveShadow,ot.setValue(_,"receiveShadow",L.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Lt.envMap.value=Ee,Lt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&y.environment!==null&&(Lt.envMapIntensity.value=y.environmentIntensity),wt&&(ot.setValue(_,"toneMappingExposure",E.toneMappingExposure),ye.needsLights&&Fs(Lt,Bn),te&&F.fog===!0&&se.refreshFogUniforms(Lt,te),se.refreshMaterialUniforms(Lt,F,W,oe,a.state.transmissionRenderTarget[f.id]),Dn.upload(_,Ao(ye),Lt,h)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Dn.upload(_,Ao(ye),Lt,h),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ot.setValue(_,"center",L.center),ot.setValue(_,"modelViewMatrix",L.modelViewMatrix),ot.setValue(_,"normalMatrix",L.normalMatrix),ot.setValue(_,"modelMatrix",L.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let St=F.uniformsGroups;for(let Rt=0,Ki=St.length;Rt<Ki;Rt++){let tn=St[Rt];R.update(tn,Ot),R.bind(tn,Ot)}}return Ot}function Fs(f,y){f.ambientLightColor.needsUpdate=y,f.lightProbe.needsUpdate=y,f.directionalLights.needsUpdate=y,f.directionalLightShadows.needsUpdate=y,f.pointLights.needsUpdate=y,f.pointLightShadows.needsUpdate=y,f.spotLights.needsUpdate=y,f.spotLightShadows.needsUpdate=y,f.rectAreaLights.needsUpdate=y,f.hemisphereLights.needsUpdate=y}function Bs(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(f,y,O){fe.get(f.texture).__webglTexture=y,fe.get(f.depthTexture).__webglTexture=O;let F=fe.get(f);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=O===void 0,F.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(f,y){let O=fe.get(f);O.__webglFramebuffer=y,O.__useDefaultFramebuffer=y===void 0};let Hs=_.createFramebuffer();this.setRenderTarget=function(f,y=0,O=0){x=f,w=y,g=O;let F=!0,L=null,te=!1,ue=!1;if(f){let Ee=fe.get(f);if(Ee.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(_.FRAMEBUFFER,null),F=!1;else if(Ee.__webglFramebuffer===void 0)h.setupRenderTarget(f);else if(Ee.__hasExternalTextures)h.rebindTextures(f,fe.get(f.texture).__webglTexture,fe.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let we=f.depthTexture;if(Ee.__boundDepthTexture!==we){if(we!==null&&fe.has(we)&&(f.width!==we.image.width||f.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");h.setupDepthRenderbuffer(f)}}let Ue=f.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);let Ie=fe.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Ie[y])?L=Ie[y][O]:L=Ie[y],te=!0):f.samples>0&&h.useMultisampledRTT(f)===!1?L=fe.get(f).__webglMultisampledFramebuffer:Array.isArray(Ie)?L=Ie[O]:L=Ie,A.copy(f.viewport),$.copy(f.scissor),k=f.scissorTest}else A.copy(Ne).multiplyScalar(W).floor(),$.copy(Ve).multiplyScalar(W).floor(),k=tt;if(O!==0&&(L=Hs),ge.bindFramebuffer(_.FRAMEBUFFER,L)&&F&&ge.drawBuffers(f,L),ge.viewport(A),ge.scissor($),ge.setScissorTest(k),te){let Ee=fe.get(f.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+y,Ee.__webglTexture,O)}else if(ue){let Ee=fe.get(f.texture),Ue=y;_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,Ee.__webglTexture,O,Ue)}else if(f!==null&&O!==0){let Ee=fe.get(f.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Ee.__webglTexture,O)}p=-1},this.readRenderTargetPixels=function(f,y,O,F,L,te,ue){if(!(f&&f.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=fe.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){ge.bindFramebuffer(_.FRAMEBUFFER,me);try{let Ee=f.texture,Ue=Ee.format,Ie=Ee.type;if(!Ce.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=f.width-F&&O>=0&&O<=f.height-L&&_.readPixels(y,O,F,L,_e.convert(Ue),_e.convert(Ie),te)}finally{let Ee=x!==null?fe.get(x).__webglFramebuffer:null;ge.bindFramebuffer(_.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(f,y,O,F,L,te,ue){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=fe.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){let Ee=f.texture,Ue=Ee.format,Ie=Ee.type;if(!Ce.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(y>=0&&y<=f.width-F&&O>=0&&O<=f.height-L){ge.bindFramebuffer(_.FRAMEBUFFER,me);let we=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,we),_.bufferData(_.PIXEL_PACK_BUFFER,te.byteLength,_.STREAM_READ),_.readPixels(y,O,F,L,_e.convert(Ue),_e.convert(Ie),0);let Xe=x!==null?fe.get(x).__webglFramebuffer:null;ge.bindFramebuffer(_.FRAMEBUFFER,Xe);let $e=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await Ba(_,$e,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,we),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,te),_.deleteBuffer(we),_.deleteSync($e),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(f,y=null,O=0){f.isTexture!==!0&&(jt("WebGLRenderer: copyFramebufferToTexture function signature has changed."),y=arguments[0]||null,f=arguments[1]);let F=Math.pow(2,-O),L=Math.floor(f.image.width*F),te=Math.floor(f.image.height*F),ue=y!==null?y.x:0,me=y!==null?y.y:0;h.setTexture2D(f,0),_.copyTexSubImage2D(_.TEXTURE_2D,O,0,0,ue,me,L,te),ge.unbindTexture()};let Gs=_.createFramebuffer(),Vs=_.createFramebuffer();this.copyTextureToTexture=function(f,y,O=null,F=null,L=0,te=null){f.isTexture!==!0&&(jt("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,f=arguments[1],y=arguments[2],te=arguments[3]||0,O=null),te===null&&(L!==0?(jt("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=L,L=0):te=0);let ue,me,Ee,Ue,Ie,we,Xe,$e,lt,at=f.isCompressedTexture?f.mipmaps[te]:f.image;if(O!==null)ue=O.max.x-O.min.x,me=O.max.y-O.min.y,Ee=O.isBox3?O.max.z-O.min.z:1,Ue=O.min.x,Ie=O.min.y,we=O.isBox3?O.min.z:0;else{let Ut=Math.pow(2,-L);ue=Math.floor(at.width*Ut),me=Math.floor(at.height*Ut),f.isDataArrayTexture?Ee=at.depth:f.isData3DTexture?Ee=Math.floor(at.depth*Ut):Ee=1,Ue=0,Ie=0,we=0}F!==null?(Xe=F.x,$e=F.y,lt=F.z):(Xe=0,$e=0,lt=0);let Ke=_e.convert(y.format),ye=_e.convert(y.type),ht;y.isData3DTexture?(h.setTexture3D(y,0),ht=_.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(h.setTexture2DArray(y,0),ht=_.TEXTURE_2D_ARRAY):(h.setTexture2D(y,0),ht=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,y.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,y.unpackAlignment);let Ze=_.getParameter(_.UNPACK_ROW_LENGTH),Ot=_.getParameter(_.UNPACK_IMAGE_HEIGHT),vn=_.getParameter(_.UNPACK_SKIP_PIXELS),wt=_.getParameter(_.UNPACK_SKIP_ROWS),Bn=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,at.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,at.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Ue),_.pixelStorei(_.UNPACK_SKIP_ROWS,Ie),_.pixelStorei(_.UNPACK_SKIP_IMAGES,we);let ot=f.isDataArrayTexture||f.isData3DTexture,Lt=y.isDataArrayTexture||y.isData3DTexture;if(f.isDepthTexture){let Ut=fe.get(f),St=fe.get(y),Rt=fe.get(Ut.__renderTarget),Ki=fe.get(St.__renderTarget);ge.bindFramebuffer(_.READ_FRAMEBUFFER,Rt.__webglFramebuffer),ge.bindFramebuffer(_.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let tn=0;tn<Ee;tn++)ot&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,fe.get(f).__webglTexture,L,we+tn),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,fe.get(y).__webglTexture,te,lt+tn)),_.blitFramebuffer(Ue,Ie,ue,me,Xe,$e,ue,me,_.DEPTH_BUFFER_BIT,_.NEAREST);ge.bindFramebuffer(_.READ_FRAMEBUFFER,null),ge.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(L!==0||f.isRenderTargetTexture||fe.has(f)){let Ut=fe.get(f),St=fe.get(y);ge.bindFramebuffer(_.READ_FRAMEBUFFER,Gs),ge.bindFramebuffer(_.DRAW_FRAMEBUFFER,Vs);for(let Rt=0;Rt<Ee;Rt++)ot?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,Ut.__webglTexture,L,we+Rt):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Ut.__webglTexture,L),Lt?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,St.__webglTexture,te,lt+Rt):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,St.__webglTexture,te),L!==0?_.blitFramebuffer(Ue,Ie,ue,me,Xe,$e,ue,me,_.COLOR_BUFFER_BIT,_.NEAREST):Lt?_.copyTexSubImage3D(ht,te,Xe,$e,lt+Rt,Ue,Ie,ue,me):_.copyTexSubImage2D(ht,te,Xe,$e,Ue,Ie,ue,me);ge.bindFramebuffer(_.READ_FRAMEBUFFER,null),ge.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else Lt?f.isDataTexture||f.isData3DTexture?_.texSubImage3D(ht,te,Xe,$e,lt,ue,me,Ee,Ke,ye,at.data):y.isCompressedArrayTexture?_.compressedTexSubImage3D(ht,te,Xe,$e,lt,ue,me,Ee,Ke,at.data):_.texSubImage3D(ht,te,Xe,$e,lt,ue,me,Ee,Ke,ye,at):f.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,te,Xe,$e,ue,me,Ke,ye,at.data):f.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,te,Xe,$e,at.width,at.height,Ke,at.data):_.texSubImage2D(_.TEXTURE_2D,te,Xe,$e,ue,me,Ke,ye,at);_.pixelStorei(_.UNPACK_ROW_LENGTH,Ze),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Ot),_.pixelStorei(_.UNPACK_SKIP_PIXELS,vn),_.pixelStorei(_.UNPACK_SKIP_ROWS,wt),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Bn),te===0&&y.generateMipmaps&&_.generateMipmap(ht),ge.unbindTexture()},this.copyTextureToTexture3D=function(f,y,O=null,F=null,L=0){return f.isTexture!==!0&&(jt("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,F=arguments[1]||null,f=arguments[2],y=arguments[3],L=arguments[4]||0),jt('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(f,y,O,F,L)},this.initRenderTarget=function(f){fe.get(f).__webglFramebuffer===void 0&&h.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?h.setTextureCube(f,0):f.isData3DTexture?h.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?h.setTexture2DArray(f,0):h.setTexture2D(f,0),ge.unbindTexture()},this.resetState=function(){w=0,g=0,x=null,ge.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return La}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(n),t.unpackColorSpace=st._getUnpackColorSpace()}};var Rs={type:"change"},Eo={type:"start"},As={type:"end"},Ni=new Or,bs=new bi,gd=Math.cos(70*Ur.DEG2RAD),ut=new Ae,At=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vo=1e-6,Oi=class extends eo{constructor(n,t=null){super(n,t),this.state=et.NONE,this.enabled=!0,this.target=new Ae,this.cursor=new Ae,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qt.ROTATE,MIDDLE:qt.DOLLY,RIGHT:qt.PAN},this.touches={ONE:$t.ROTATE,TWO:$t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Ae,this._lastQuaternion=new Ti,this._lastTargetPosition=new Ae,this._quat=new Ti().setFromUnitVectors(n.up,new Ae(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pi,this._sphericalDelta=new Pi,this._scale=1,this._panOffset=new Ae,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new Ae,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ed.bind(this),this._onPointerDown=vd.bind(this),this._onPointerUp=Sd.bind(this),this._onContextMenu=Cd.bind(this),this._onMouseWheel=xd.bind(this),this._onKeyDown=Rd.bind(this),this._onTouchStart=bd.bind(this),this._onTouchMove=Ad.bind(this),this._onMouseDown=Md.bind(this),this._onMouseMove=Td.bind(this),this._interceptControlDown=Pd.bind(this),this._interceptControlUp=wd.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rs),this.update(),this.state=et.NONE}update(n=null){let t=this.object.position;ut.copy(t).sub(this.target),ut.applyQuaternion(this._quat),this._spherical.setFromVector3(ut),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=At:i>Math.PI&&(i-=At),o<-Math.PI?o+=At:o>Math.PI&&(o-=At),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=u!=this._spherical.radius}if(ut.setFromSpherical(this._spherical),ut.applyQuaternion(this._quatInverse),t.copy(this.target).add(ut),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){let l=ut.length();u=this._clampDistance(l*this._scale);let S=l-u;this.object.position.addScaledVector(this._dollyDirection,S),this.object.updateMatrixWorld(),r=!!S}else if(this.object.isOrthographicCamera){let l=new Ae(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let S=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=S!==this.object.zoom;let M=new Ae(this._mouse.x,this._mouse.y,0);M.unproject(this.object),this.object.position.sub(M).add(l),this.object.updateMatrixWorld(),u=ut.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Ni.origin.copy(this.object.position),Ni.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ni.direction))<gd?this.object.lookAt(this.target):(bs.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ni.intersectPlane(bs,this.target))))}else if(this.object.isOrthographicCamera){let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vo||this._lastTargetPosition.distanceToSquared(this.target)>vo?(this.dispatchEvent(Rs),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?At/60*this.autoRotateSpeed*n:At/60/60*this.autoRotateSpeed}_getZoomScale(n){let t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){ut.setFromMatrixColumn(t,0),ut.multiplyScalar(-n),this._panOffset.add(ut)}_panUp(n,t){this.screenSpacePanning===!0?ut.setFromMatrixColumn(t,1):(ut.setFromMatrixColumn(t,0),ut.crossVectors(this.object.up,ut)),ut.multiplyScalar(n),this._panOffset.add(ut)}_pan(n,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;ut.copy(o).sub(this.target);let r=ut.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),o=n-i.left,r=t-i.top,u=i.width,l=i.height;this._mouse.x=o/u*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(At*this._rotateDelta.x/t.clientHeight),this._rotateUp(At*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{let t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),o=.5*(n.pageY+t.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{let t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),o=.5*(n.pageY+t.y);this._panStart.set(i,o)}}_handleTouchStartDolly(n){let t=this._getSecondPointerPosition(n),i=n.pageX-t.x,o=n.pageY-t.y,r=Math.sqrt(i*i+o*o);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{let i=this._getSecondPointerPosition(n),o=.5*(n.pageX+i.x),r=.5*(n.pageY+i.y);this._rotateEnd.set(o,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(At*this._rotateDelta.x/t.clientHeight),this._rotateUp(At*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{let t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),o=.5*(n.pageY+t.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){let t=this._getSecondPointerPosition(n),i=n.pageX-t.x,o=n.pageY-t.y,r=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let u=(n.pageX+t.x)*.5,l=(n.pageY+t.y)*.5;this._updateZoomParameters(u,l)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Be,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){let t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){let t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Ed(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Sd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(As),this.state=et.NONE;break;case 1:let n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Md(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case qt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=et.DOLLY;break;case qt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}break;case qt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(Eo)}function Td(e){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function xd(e){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(e.preventDefault(),this.dispatchEvent(Eo),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(As))}function Rd(e){this.enabled!==!1&&this._handleKeyDown(e)}function bd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case $t.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=et.TOUCH_ROTATE;break;case $t.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case $t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=et.TOUCH_DOLLY_PAN;break;case $t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(Eo)}function Ad(e){switch(this._trackPointer(e),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=et.NONE}}function Cd(e){this.enabled!==!1&&e.preventDefault()}function Pd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yd=new Ci(-1,1,1,-1,0,1),So=class extends bt{constructor(){super(),this.setAttribute("position",new xi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xi([0,2,0,0,2,0],2))}},Dd=new So,Un=class{constructor(n){this._mesh=new Je(Dd,n)}dispose(){this._mesh.geometry.dispose()}render(n){n.render(this._mesh,yd)}get material(){return this._mesh.material}set material(n){this._mesh.material=n}};var Bi=class extends Bt{constructor(n,t){super(),this.textureID=t!==void 0?t:"tDiffuse",n instanceof vt?(this.uniforms=n.uniforms,this.material=n):n&&(this.uniforms=ln.clone(n.uniforms),this.material=new vt({name:n.name!==void 0?n.name:"unspecified",defines:Object.assign({},n.defines),uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader})),this.fsQuad=new Un(this.material)}render(n,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(n.setRenderTarget(null),this.fsQuad.render(n)):(n.setRenderTarget(t),this.clear&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),this.fsQuad.render(n))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jn=class extends Bt{constructor(n,t){super(),this.scene=n,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(n,t,i){let o=n.getContext(),r=n.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let u,l;this.inverse?(u=0,l=1):(u=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),r.buffers.stencil.setFunc(o.ALWAYS,u,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),n.setRenderTarget(i),this.clear&&n.clear(),n.render(this.scene,this.camera),n.setRenderTarget(t),this.clear&&n.clear(),n.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(o.EQUAL,1,4294967295),r.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),r.buffers.stencil.setLocked(!0)}},Hi=class extends Bt{constructor(){super(),this.needsSwap=!1}render(n){n.state.buffers.stencil.setLocked(!1),n.state.buffers.stencil.setTest(!1)}};var Gi=class{constructor(n,t){if(this.renderer=n,this._pixelRatio=n.getPixelRatio(),t===void 0){let i=n.getSize(new Be);this._width=i.width,this._height=i.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ft}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bi(Fi),this.copyPass.material.blending=Gt,this.clock=new jr}swapBuffers(){let n=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=n}addPass(n){this.passes.push(n),n.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(n,t){this.passes.splice(t,0,n),n.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(n){let t=this.passes.indexOf(n);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(n){for(let t=n+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(n){n===void 0&&(n=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let o=0,r=this.passes.length;o<r;o++){let u=this.passes[o];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),u.render(this.renderer,this.writeBuffer,this.readBuffer,n,i),u.needsSwap){if(i){let l=this.renderer.getContext(),S=this.renderer.state.buffers.stencil;S.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,n),S.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Jn!==void 0&&(u instanceof Jn?i=!0:u instanceof Hi&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(n){if(n===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,n=this.renderTarget1.clone(),n.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=n,this.renderTarget2=n.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(n,t){this._width=n,this._height=t;let i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,o)}setPixelRatio(n){this._pixelRatio=n,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vi=class extends Bt{constructor(n,t,i=null,o=null,r=null){super(),this.scene=n,this.camera=t,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(n,t,i){let o=n.autoClear;n.autoClear=!1;let r,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(n.getClearColor(this._oldClearColor),n.setClearColor(this.clearColor,n.getClearAlpha())),this.clearAlpha!==null&&(r=n.getClearAlpha(),n.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&n.clearDepth(),n.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),n.render(this.scene,this.camera),this.clearColor!==null&&n.setClearColor(this._oldClearColor),this.clearAlpha!==null&&n.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),n.autoClear=o}};var Cs={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var In=class e extends Bt{constructor(n,t,i,o){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=o,this.resolution=n!==void 0?new Be(n.x,n.y):new Be(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,u,{type:Ft}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let T=0;T<this.nMips;T++){let m=new Dt(r,u,{type:Ft});m.texture.name="UnrealBloomPass.h"+T,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let v=new Dt(r,u,{type:Ft});v.texture.name="UnrealBloomPass.v"+T,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),r=Math.round(r/2),u=Math.round(u/2)}let l=Cs;this.highPassUniforms=ln.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let S=[3,5,7,9,11];r=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let T=0;T<this.nMips;T++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(S[T])),this.separableBlurMaterials[T].uniforms.invSize.value=new Be(1/r,1/u),r=Math.round(r/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let M=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=M,this.bloomTintColors=[new Ae(1,1,1),new Ae(1,1,1),new Ae(1,1,1),new Ae(1,1,1),new Ae(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let D=Fi;this.copyUniforms=ln.clone(D.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:D.vertexShader,fragmentShader:D.fragmentShader,blending:nn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new Un(null)}dispose(){for(let n=0;n<this.renderTargetsHorizontal.length;n++)this.renderTargetsHorizontal[n].dispose();for(let n=0;n<this.renderTargetsVertical.length;n++)this.renderTargetsVertical[n].dispose();this.renderTargetBright.dispose();for(let n=0;n<this.separableBlurMaterials.length;n++)this.separableBlurMaterials[n].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(n,t){let i=Math.round(n/2),o=Math.round(t/2);this.renderTargetBright.setSize(i,o);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,o),this.renderTargetsVertical[r].setSize(i,o),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(n,t,i,o,r){n.getClearColor(this._oldClearColor),this.oldClearAlpha=n.getClearAlpha();let u=n.autoClear;n.autoClear=!1,n.setClearColor(this.clearColor,0),r&&n.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,n.setRenderTarget(null),n.clear(),this.fsQuad.render(n)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,n.setRenderTarget(this.renderTargetBright),n.clear(),this.fsQuad.render(n);let l=this.renderTargetBright;for(let S=0;S<this.nMips;S++)this.fsQuad.material=this.separableBlurMaterials[S],this.separableBlurMaterials[S].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[S].uniforms.direction.value=e.BlurDirectionX,n.setRenderTarget(this.renderTargetsHorizontal[S]),n.clear(),this.fsQuad.render(n),this.separableBlurMaterials[S].uniforms.colorTexture.value=this.renderTargetsHorizontal[S].texture,this.separableBlurMaterials[S].uniforms.direction.value=e.BlurDirectionY,n.setRenderTarget(this.renderTargetsVertical[S]),n.clear(),this.fsQuad.render(n),l=this.renderTargetsVertical[S];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,n.setRenderTarget(this.renderTargetsHorizontal[0]),n.clear(),this.fsQuad.render(n),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&n.state.buffers.stencil.setTest(!0),this.renderToScreen?(n.setRenderTarget(null),this.fsQuad.render(n)):(n.setRenderTarget(i),this.fsQuad.render(n)),n.setClearColor(this._oldClearColor,this.oldClearAlpha),n.autoClear=u}getSeparableBlurMaterial(n){let t=[];for(let i=0;i<n;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new vt({defines:{KERNEL_RADIUS:n},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(n){return new vt({defines:{NUM_MIPS:n},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};In.BlurDirectionX=new Be(1,0);In.BlurDirectionY=new Be(0,1);async function Ps(e,n,t){let i=Math.min(window.devicePixelRatio||1,2);if(typeof navigator<"u"&&navigator.gpu)try{if(await navigator.gpu.requestAdapter()){let C=(await import("./chunks/three.webgpu-DB6ZTOQ3.js")).WebGPURenderer,c=new C({antialias:!0,powerPreference:"high-performance"});return c.setPixelRatio(i),c.setSize(n,t),c.toneMapping=Vn,c.toneMappingExposure=1.15,await c.init(),e.appendChild(c.domElement),{backendName:"WebGPU",domElement:c.domElement,setSize(a,P){c.setSize(a,P)},setBloomStrength(a){let P=Math.max(0,Math.min(2,Number(a)||0));c.toneMappingExposure=.95+P*.25},render(a,P){c.render(a,P)},dispose(){try{c.dispose()}catch{}c.domElement?.remove()}}}}catch{}let o=new Ui({antialias:!0,powerPreference:"high-performance",alpha:!1});o.setPixelRatio(i),o.setSize(n,t),o.toneMapping=Vn,o.toneMappingExposure=1.22,e.appendChild(o.domElement);let r=new Kn,u=new Xt(50,n/Math.max(1,t),.1,1e3),l=new Gi(o);l.setPixelRatio(i);let S=new Vi(r,u);l.addPass(S);let M=Math.max(1,Math.floor(n*.5)),D=Math.max(1,Math.floor(t*.5)),T=new In(new Be(M,D),.75,.48,.1);l.addPass(T);let m=.75;return{backendName:"WebGL2",domElement:o.domElement,setSize(v,U){o.setSize(v,U),l.setSize(v,U),T.setSize(Math.max(1,Math.floor(v*.5)),Math.max(1,Math.floor(U*.5)))},setBloomStrength(v){m=v,T.strength=v},render(v,U){if(m<=.001){o.render(v,U);return}S.scene=v,S.camera=U,l.render()},dispose(){try{l.dispose(),o.dispose()}catch{}o.domElement?.remove()}}}var ei={themeName:"Neon Night",isDark:!0,modernGraphs:!0,background:{hex:"#0B0F1A",rgba:[.043,.059,.102,.92]},graphBG:{hex:"#0E1524",rgba:[.055,.082,.141,.9]},fg1:{hex:"#00E5FF",rgba:[0,.898,1,1]},fg2:{hex:"#FF2BD6",rgba:[1,.169,.839,1]},fg3:{hex:"#FFE66D",rgba:[1,.902,.427,1]},border:{hex:"#00E5FF",rgba:[0,.898,1,.3]},text:{hex:"#E6F1FF",rgba:[.902,.945,1,1]}};function Mo(e){let n=e&&e.fg1?e:ei,t=document.documentElement.style,i=n.isDark!==!1,o=n.background?.hex||"#0B0F1A",r=n.graphBG?.hex||"#0E1524",u=n.fg1?.hex||"#00E5FF",l=n.fg2?.hex||"#FF2BD6",S=n.fg3?.hex||"#FFE66D",M=n.text?.hex||(i?"#E6F1FF":"#0B1220");t.setProperty("--xrg-bg",o),t.setProperty("--xrg-graph-bg",r),t.setProperty("--xrg-fg1",u),t.setProperty("--xrg-fg2",l),t.setProperty("--xrg-fg3",S),t.setProperty("--xrg-text",M),t.setProperty("--xrg-muted",i?"rgba(230, 241, 255, 0.68)":"rgba(15, 23, 42, 0.68)"),t.setProperty("--xrg-border",i?`${u}4D`:`${u}55`),t.setProperty("--xrg-glass",i?"rgba(12, 18, 32, 0.74)":"rgba(255, 255, 255, 0.78)"),t.setProperty("--xrg-glass-hover",i?"rgba(24, 36, 62, 0.88)":"rgba(235, 242, 252, 0.92)")}function ws(e,n,t){let i=n&&n.fg1?n:ei,o=i.isDark!==!1,r=new De(i.background?.hex||"#0B0F1A");t===3&&(r=new De(o?"#06080f":"#e6ebf2")),e.background=r,e.fog?e.fog.color.copy(r):e.fog=new Gr(r.getHex(),.0042)}function To(e,n,t,i=.75){if(!t||!(e?.isDark!==!1))return 0;let r=Math.max(0,Math.min(2,Number.isFinite(Number(i))?Number(i):.75));if(r<=.001)return 0;let u=1;return n===1?u=.92:n===2?u=1.18:n===3&&(u=.85),Math.min(2.2,r*u)}function ys(e,n){let i=Math.max(0,Math.min(1,n))*(e.length-1),o=Math.min(e.length-2,Math.floor(i)),r=i-o,u=e[o],l=e[o+1];return[u[0]+(l[0]-u[0])*r,u[1]+(l[1]-u[1])*r,u[2]+(l[2]-u[2])*r]}var Ld=[[.01,.01,.04],[.26,.04,.41],[.58,.15,.4],[.87,.32,.23],[.98,.65,.04],[.99,1,.64]],Ud=[[.01,.01,.04],[.23,.06,.44],[.55,.16,.51],[.87,.29,.41],[.99,.62,.43],[.99,.99,.75]],Id=[[.05,.03,.53],[.42,0,.66],[.7,.17,.56],[.88,.39,.38],[.99,.65,.21],[.94,.98,.13]],Nd=[[.27,0,.33],[.28,.16,.48],[.19,.41,.56],[.13,.57,.55],[.37,.79,.38],[.99,.91,.15]],Od=[[.06,.67,.95],[.54,.81,.22],[.98,.68,.15],[1,.25,.25]],ti=256,ki=new Map,zi=new De,_n=new De,Wi=new De,Xi=new De;function Fd(e){let n=e?.graphBG?.hex||"#0e1524",t=e?.fg1?.hex||"#00e5ff",i=e?.fg2?.hex||"#ff2bd6",o=e?.fg3?.hex||"#ffe66d",r=`${n}|${t}|${i}|${o}`;zi.set(n),_n.set(t),Wi.set(i),Xi.set(o);let u=[[zi.r*.75,zi.g*.75,zi.b*.75],[_n.r*.65,_n.g*.65,_n.b*.65],[_n.r,_n.g,_n.b],[Wi.r,Wi.g,Wi.b],[Xi.r,Xi.g,Xi.b]];return{key:r,stops:u}}function Bd(e,n){switch(e){case 1:return{key:"inferno",stops:Ld};case 2:return{key:"magma",stops:Ud};case 3:return{key:"plasma",stops:Id};case 4:return{key:"viridis",stops:Nd};case 0:default:return Fd(n)}}function Ds(e,n){let{key:t,stops:i}=Bd(e,n),o=`${e}:${t}`,r=ki.get(o);if(r)return r;let u=new Float32Array(ti*3),l=new Uint8Array(ti*3);for(let M=0;M<ti;M++){let D=M/(ti-1),[T,m,v]=ys(i,D),U=M*3;u[U]=T,u[U+1]=m,u[U+2]=v,l[U]=Math.round(T*255),l[U+1]=Math.round(m*255),l[U+2]=Math.round(v*255)}let S={floatRGB:u,byteRGB:l,size:ti};return ki.size>16&&ki.clear(),ki.set(o,S),S}function Nn(e,n){let[t,i,o]=ys(Od,e);return n.setRGB(t,i,o)}var Yi=new Ae,Hd=new De(4937059);function Qt(e,n,t=.85){let i=new qr(e,12),o=new Yt({color:n,transparent:!0,opacity:t});return new An(i,o)}function Ct(e){let n=Number(e)||0;return n>=1024*1024*1024?`${(n/(1024*1024*1024)).toFixed(2)} GB`:n>=1024*1024?`${(n/(1024*1024)).toFixed(1)} MB`:n>=1024?`${(n/1024).toFixed(1)} KB`:`${Math.round(n)} B`}function Gd(e){let n=Math.max(0,Math.floor(e||0)),t=Math.floor(n/86400),i=Math.floor(n%86400/3600),o=Math.floor(n%3600/60);return t>0?`${t}d ${i}h ${o}m`:`${i}h ${o}m`}function Ls(e){let n=new mt,t=[],i=new fn(16777215,.55),o=new cn(16777215,1.15);o.position.set(28,48,32);let r=new Zr(58879,2,140);r.position.set(-30,22,-25),n.add(i,o,r);let u=new Jr(52,12,6,64,1979732,1319480);u.position.y=-7.5,u.material.transparent=!0,u.material.opacity=.45,n.add(u);let l=new Pn({color:58879,emissive:58879,emissiveIntensity:.45,flatShading:!0,shininess:90,transparent:!0,opacity:.92}),S=l.clone(),M=l.clone(),D=l.clone(),T=l.clone(),m=l.clone(),v=l.clone(),U=l.clone(),C=new mt,c=new $r(5.2,0),a=new Je(c,l);a.userData.inspectorKey="soc",t.push(a);let P=Qt(c,58879,.9);a.add(P),C.add(a);let b=new Ai(8.2,.14,8,64),E=new Nt({color:58879,transparent:!0,opacity:.55}),H=new Je(b,E);H.rotation.x=Math.PI/2,C.add(H),n.add(C);let w=new mt;n.add(w);let g=[],x=new sn(1.5,1,1.5),p=new Zn(1,0),d=-1,A=[];function $(J,N,z,ee){for(let he of g){let _e=t.indexOf(he.mesh);_e>=0&&t.splice(_e,1);for(let xe of he.mesh.children)xe.geometry?.dispose?.(),xe.material?.dispose?.();he.mat?.dispose?.()}for(;w.children.length>0;)w.remove(w.children[0]);if(g=[],A=new Array(J).fill(0),d=J,J<=0)return;let ve=Math.max(15.5,13+J*.28),re=N===1;for(let he=0;he<J;he++){let _e=he/J*Math.PI*2,xe=new Pn({color:z,emissive:z,emissiveIntensity:.35,flatShading:!0,shininess:85,wireframe:N===2,transparent:N!==2,opacity:.92}),R=new Je(re?p:x,xe);if(R.position.set(Math.cos(_e)*ve,-4,Math.sin(_e)*ve),R.rotation.y=-_e,R.userData.inspectorKey="cpu",N!==2){let ie=Qt(re?p:x,ee,.55);R.add(ie)}w.add(R),t.push(R),g.push({mesh:R,mat:xe,angle:_e,ringRadius:ve})}}let k=new mt;k.position.set(32,2.5,-10);let X=new sn(11,2,6.4),ne=new Je(X,S);ne.userData.inspectorKey="gpu",ne.add(Qt(X,16722902,.85)),t.push(ne),k.add(ne);let q=new Ai(4.8,.24,10,48),oe=new Nt({color:16722902,transparent:!0,opacity:.85}),W=new Je(q,oe);W.rotation.x=Math.PI/2,W.position.y=1.6,k.add(W),n.add(k);let Me=new mt;Me.position.set(-32,1.5,-10);let Ne=[{key:"wired",y:-2.2,r:4.5,h:1.5},{key:"active",y:-.4,r:4.2,h:1.5},{key:"inactive",y:1.4,r:3.9,h:1.5},{key:"free",y:3.2,r:3.6,h:1.5}].map(J=>{let N=new $n(J.r,J.r,J.h,16),z=M.clone(),ee=new Je(N,z);return ee.position.y=J.y,ee.userData.inspectorKey="memory",ee.add(Qt(N,58879,.55)),t.push(ee),Me.add(ee),{key:J.key,mesh:ee,mat:z}});n.add(Me);let Ve=new mt;Ve.position.set(22,-1,26);let tt=new $n(3.4,3.8,7.5,6),V=new Je(tt,D);V.userData.inspectorKey="disk",V.add(Qt(tt,16770669,.75)),t.push(V),Ve.add(V),n.add(Ve);let Q=new mt;Q.position.set(-22,.5,26);let de=new Zn(4,0),j=new Je(de,T);j.userData.inspectorKey="network",j.add(Qt(de,58879,.85)),t.push(j),Q.add(j),n.add(Q);let Te=new mt;Te.position.set(0,6,-32);let ke=new Kr(3.8,0),be=new Je(ke,m);be.userData.inspectorKey="thermal",be.add(Qt(ke,16743001,.85)),t.push(be),Te.add(be);let je=new mt;je.visible=!1;for(let J=0;J<6;J++){let N=new sn(.55,.14,3.8),z=new Je(N,new Nt({color:58879,transparent:!0,opacity:.75})),ee=J/6*Math.PI*2;z.position.set(Math.sin(ee)*3.4,0,Math.cos(ee)*3.4),z.rotation.y=ee,je.add(z)}Te.add(je),n.add(Te);let ze=new mt;ze.position.set(0,-1.5,34),ze.visible=!1;let He=new $n(2.5,2.5,6.4,12),_=new Je(He,v);_.userData.inspectorKey="battery",_.add(Qt(He,5111710,.8)),t.push(_),ze.add(_),n.add(ze);let rt=new mt;n.add(rt);let Re=[],Ce=new Zn(.85,0);for(let J=0;J<8;J++){let N=new Je(Ce,U.clone());N.visible=!1,N.userData.inspectorKey="processes",t.push(N),rt.add(N),Re.push(N)}let Oe=[{id:"gpu",from:new Ae(0,0,0),to:k.position,arc:8,count:28},{id:"mem",from:new Ae(0,0,0),to:Me.position,arc:7,count:28},{id:"disk",from:Me.position,to:Ve.position,arc:9,count:24},{id:"net",from:new Ae(0,0,0),to:Q.position,arc:8,count:28},{id:"thermal",from:new Ae(0,0,0),to:Te.position,arc:8,count:18},{id:"battery",from:new Ae(0,0,0),to:ze.position,arc:6,count:16}].map(J=>{let N=J.from.clone().lerp(J.to,.5);N.y+=J.arc;let z=new Yr(J.from.clone(),N,J.to.clone()),ee=z.getPoints(36),ve=new bt().setFromPoints(ee),re=new Yt({color:58879,transparent:!0,opacity:.25}),he=new qn(ve,re);n.add(he);let _e=new Float32Array(J.count*3),xe=new bt;xe.setAttribute("position",new gt(_e,3));let R=new zr({color:58879,size:1.15,transparent:!0,opacity:.9,blending:nn,depthWrite:!1}),ie=new Wr(xe,R);n.add(ie);let B=new Float32Array(J.count);for(let Y=0;Y<J.count;Y++)B[Y]=Y/J.count;return{...J,curve:z,line:he,lineMat:re,points:ie,pGeo:xe,pMat:R,positions:_e,offsets:B,speed:.15,activeFraction:.4}}),fe=null,h=[],s=0,I=e;function K(J,N){I=J||I,s=N;let z=new De(I?.fg1?.hex||"#00E5FF"),ee=new De(I?.fg2?.hex||"#FF2BD6"),ve=new De(I?.fg3?.hex||"#FFE66D"),re=N===2,he=N===3,_e=[{m:l,c:z},{m:S,c:ee},{m:M,c:z},{m:D,c:ve},{m:T,c:z},{m,c:ve},{m:v,c:ee},{m:U,c:ve}];for(let{m:xe,c:R}of _e)xe.wireframe=re,xe.transparent=!re,xe.opacity=re?1:.9,he?(xe.color.setHex(1975606),xe.emissive.copy(R),xe.emissiveIntensity=.65):(xe.color.copy(R),xe.emissive.copy(R),xe.emissiveIntensity=re?.65:.35);E.color.copy(z),oe.color.copy(ee),u.visible=!0,Oe.forEach((xe,R)=>{let ie=R%2===0?z:ee;xe.lineMat.color.copy(ie),xe.pMat.color.copy(ie)}),fe?.cpu?.cores&&$(fe.cpu.cores.length,N,z,ee)}function Z(J){fe=J;let N=J?.cpu?.cores||[];if(N.length!==d){let he=new De(I?.fg1?.hex||"#00E5FF"),_e=new De(I?.fg2?.hex||"#FF2BD6");$(N.length,s,he,_e)}N.length>0&&(h=N.map(he=>Number(he.fast??he.total??0)));let z=!!J?.battery?.present;ze.visible=z;let ee=Oe.find(he=>he.id==="battery");ee&&(ee.line.visible=z,ee.points.visible=z);let ve=J?.thermal?.fans||[];je.visible=ve.length>0;let re=J?.processes||[];for(let he=0;he<Re.length;he++){let _e=Re[he];if(he<re.length){_e.visible=!0;let R=.55+Math.max(.5,Math.min(100,Number(re[he].cpu)||0))/100*1.15;_e.scale.setScalar(R)}else _e.visible=!1}}function G(J){Array.isArray(J)&&J.length>0&&(h=J)}function Se(J,N){let z=fe,ee=Number(z?.cpu?.average||0)/100,ve=z?.gpus?.[0],re=Number(ve?.utilization||0)/100,he=Number(z?.memory?.usedPercent||0)/100,_e=Math.max(1024*1024,Number(z?.disk?.maxBps||1048576)),xe=Math.min(1,(Number(z?.disk?.readBps||0)+Number(z?.disk?.writeBps||0))/_e),R=Math.max(1024,Number(z?.network?.maxBps||1024)),ie=Math.min(1,(Number(z?.network?.rxBps||0)+Number(z?.network?.txBps||0))/R),B=z?.thermal?.sensors||[],Y=0;for(let Pe of B)Number(Pe.value)>Y&&Number(Pe.value)<=150&&(Y=Number(Pe.value));let ae=B.length>0?Math.max(0,Math.min(1,(Y-25)/80)):0;a.rotation.y+=J*(.35+ee*1.2),a.rotation.x=Math.sin(N*.6)*.15;let le=1+Math.sin(N*(2+ee*4))*(.03+ee*.06);a.scale.setScalar(le),H.rotation.z+=J*(.5+ee*1.5),s===3&&(Nn(ee,l.emissive),l.emissiveIntensity=.4+ee*1.3);let Fe=1-Math.exp(-J*12);for(let Pe=0;Pe<g.length;Pe++){let _t=Math.max(0,Math.min(1,Number(h[Pe]||0)/100));A[Pe]+=(_t-A[Pe])*Fe;let Et=A[Pe],Qe=g[Pe];if(s===1){let Kt=.7+Et*1.9;Qe.mesh.scale.setScalar(Kt),Qe.mesh.position.y=-4+Et*3.5,Qe.mesh.rotation.y+=J*(.4+Et*1.6)}else{let Kt=.8+Et*9.5;Qe.mesh.scale.set(1,Kt,1),Qe.mesh.position.y=-7.5+Kt*.5}s===3?(Qe.mat.color.setHex(1712176),Nn(Et,Qe.mat.emissive),Qe.mat.emissiveIntensity=.35+Et*1.45):Qe.mat.emissiveIntensity=.2+Et*1.1}k.position.y=2.5+Math.sin(N*1.2)*.4,W.rotation.z+=J*(.4+re*2.2),s===3?(Nn(re,S.emissive),S.emissiveIntensity=.35+re*1.3):S.emissiveIntensity=.25+re*.95;let nt=Math.max(1,Number(z?.memory?.physicalTotal||1)),pt={wired:Number(z?.memory?.wired||0)/nt,active:Number(z?.memory?.active||0)/nt,inactive:Number(z?.memory?.inactive||0)/nt,free:Number(z?.memory?.free||0)/nt};for(let Pe of Ne){let _t=Math.max(.05,Math.min(1,pt[Pe.key]*2.2));Pe.mesh.scale.y=.35+_t*1.1,s===3?Nn(he,Pe.mat.emissive):Pe.mat.emissiveIntensity=.2+_t*.7}V.rotation.y+=J*(.2+xe*1.8),D.emissiveIntensity=.2+xe*1.1,j.rotation.y-=J*(.3+ie*2.2),j.rotation.x=Math.sin(N*1.5)*.2,T.emissiveIntensity=.2+ie*1.2,be.rotation.y+=J*.35,s===3&&(B.length>0?Nn(ae,m.emissive):m.emissive.copy(Hd),m.emissiveIntensity=B.length>0?.4+ae*1.4:.25);let We=z?.thermal?.fans||[];if(We.length>0){let Pe=Math.max(1e3,Number(We[0].maxRPM||4e3)),_t=Math.max(.08,Math.min(1,Number(We[0].actualRPM||0)/Pe));je.rotation.y+=J*(1.2+_t*9)}if(ze.visible){let Pe=Math.max(0,Math.min(1,Number(z?.battery?.percent||0)/100));_.scale.y=.25+Pe*.85,v.emissiveIntensity=z?.battery?.isCharging?.5+Math.sin(N*4)*.25:.2+Pe*.5}for(let Pe=0;Pe<Re.length;Pe++){let _t=Re[Pe];if(!_t.visible)continue;let Et=N*(.35+Pe*.04)+Pe/8*Math.PI*2,Qe=10.5+Pe%3*1.4;_t.position.set(Math.cos(Et)*Qe,3.8+Math.sin(N*1.5+Pe)*1.2,Math.sin(Et)*Qe),_t.rotation.y+=J*1.2}let Pt={gpu:re,mem:he,disk:xe,net:ie,thermal:ae,battery:ze.visible?z?.battery?.isCharging?.8:.25:0};for(let Pe of Oe){if(!Pe.points.visible)continue;let _t=Pt[Pe.id]??.1,Et=.08+_t*.72;Pe.lineMat.opacity=.14+_t*.45;for(let Qe=0;Qe<Pe.count;Qe++)Pe.offsets[Qe]=(Pe.offsets[Qe]+J*Et)%1,Pe.curve.getPoint(Pe.offsets[Qe],Yi),Pe.positions[Qe*3]=Yi.x,Pe.positions[Qe*3+1]=Yi.y,Pe.positions[Qe*3+2]=Yi.z;Pe.pGeo.attributes.position.needsUpdate=!0}}function se(J){let N=fe;if(!N)return null;switch(J){case"soc":case"cpu":return{title:J==="soc"?`${N.host?.model||"Mac"} SoC`:`CPU (${N.cpu?.coreCount||0} Cores)`,rows:[["Host",N.host?.hostname||"localhost"],["Average CPU",`${Number(N.cpu?.average||0).toFixed(1)}%`],["Load Avg (1m)",Number(N.host?.loadAverage||0).toFixed(2)],["Uptime",Gd(N.host?.uptimeSeconds)]]};case"gpu":{let z=N.gpus?.[0],ee=Number(z?.totalVRAM||0),ve=Number(z?.usedVRAM||0);return{title:`GPU (${z?.vendor||"Integrated"})`,rows:[["Utilization",`${Number(z?.utilization||0).toFixed(1)}%`],["VRAM Used",ee>0?`${Ct(ve)} / ${Ct(ee)}`:"Unified / N/A"],["CPU Wait",`${(Number(z?.cpuWaitNs||0)/1e6).toFixed(2)} ms`]]}}case"memory":return{title:"Memory Vault",rows:[["Used",`${Number(N.memory?.usedPercent||0).toFixed(1)}%`],["Wired",Ct(N.memory?.wired)],["Active",Ct(N.memory?.active)],["Inactive",Ct(N.memory?.inactive)],["Free",Ct(N.memory?.free)],["Swap",`${Ct(N.memory?.usedSwap)} / ${Ct(N.memory?.totalSwap)}`]]};case"disk":return{title:"Storage I/O",rows:[["Read Rate",`${Ct(N.disk?.readBps)}/s`],["Write Rate",`${Ct(N.disk?.writeBps)}/s`],["Peak Scale",`${Ct(N.disk?.maxBps)}/s`]]};case"network":return{title:`Network (${N.network?.interfaceName||"All"})`,rows:[["Download (RX)",`${Ct(N.network?.rxBps)}/s`],["Upload (TX)",`${Ct(N.network?.txBps)}/s`],["Max Scale",`${Ct(N.network?.maxBps)}/s`]]};case"thermal":{let z=[];for(let ee of(N.thermal?.sensors||[]).slice(0,4))z.push([ee.label,`${Number(ee.value).toFixed(1)}${ee.units||"\xB0C"}`]);for(let ee of(N.thermal?.fans||[]).slice(0,2))z.push([ee.name,`${ee.actualRPM} RPM`]);return z.length===0&&z.push(["Sensors","No readings available"]),{title:"Thermals & Cooling",rows:z}}case"battery":return{title:"Power & Battery",rows:N.battery?.present?[["Charge",`${N.battery.percent}%`],["State",N.battery.isCharging?"Charging":N.battery.isPluggedIn?"AC Power":"On Battery"],["Draw / Charge",`${Number(N.battery.isCharging?N.battery.chargeWatts:N.battery.dischargeWatts).toFixed(1)} W`]]:[["Battery","Not present"]]};case"processes":{let z=(N.processes||[]).slice(0,5).map(ee=>[ee.command,`${Number(ee.cpu).toFixed(1)}%`]);return{title:"Top Processes",rows:z.length?z:[["Processes","Sampling\u2026"]]}}default:return null}}function pe(J){switch(J){case"cpu":return{pos:[0,22,34],target:[0,0,0]};case"gpu":return{pos:[48,18,18],target:[26,2,-8]};case"io":return{pos:[0,24,58],target:[0,0,24]};case"overview":default:return{pos:[0,36,72],target:[0,0,0]}}}return{group:n,clickableObjects:t,applyVisualStyleAndTheme:K,updateSnapshot:Z,updateFastCPU:G,update:Se,getInspectorData:se,getCameraPreset:pe}}var qe=128,dt=96,On=160,gn=88,ni=68,Jt=24;function Us(e){let n=new mt,t=new fn(16777215,.7),i=new cn(16777215,1.1);i.position.set(25,50,30),n.add(t,i);let o=new jn(96,16,58879,1451067);o.position.y=-.3,o.material.transparent=!0,o.material.opacity=.35,n.add(o);let r=new Float32Array(dt*qe),u=0,l=new Float32Array(On*qe),S=0,M=new Uint8Array(qe*On*4),D=new Vr(M,qe,On,It,kt);D.magFilter=Vt,D.minFilter=Vt,D.needsUpdate=!0;let T=new Cn(gn,ni,qe-1,dt-1);T.rotateX(-Math.PI/2);let m=qe*dt,v=new Float32Array(m*3);T.setAttribute("color",new gt(v,3));let U=new Pn({vertexColors:!0,shininess:65,side:Mt,flatShading:!1}),C=new Je(T,U);n.add(C);let c=Math.floor(dt/2),a=new Float32Array(c*(qe-1)*2*3),P=new Float32Array(c*(qe-1)*2*3),b=new bt;b.setAttribute("position",new gt(a,3)),b.setAttribute("color",new gt(P,3));let E=new Yt({vertexColors:!0,transparent:!0,opacity:.92}),H=new An(b,E);n.add(H);let w=new Float32Array(dt*(qe-1)*2*3),g=new Float32Array(dt*(qe-1)*2*3),x=new bt;x.setAttribute("position",new gt(w,3)),x.setAttribute("color",new gt(g,3));let p=new Yt({vertexColors:!0,transparent:!0,opacity:.96}),d=new An(x,p);d.visible=!1,n.add(d);let A=new Cn(gn,ni);A.rotateX(-Math.PI/2);let $=new Nt({map:D,side:Mt}),k=new Je(A,$);k.visible=!1,n.add(k);let X=0,ne=0,q=e,oe=!0;function W(V){if(!V||V.length===0)return;let Q=u*qe;for(let j=0;j<qe;j++){let Te=j<V.length?V[j]:0;r[Q+j]=Math.max(0,Math.min(1,Number(Te)||0))}u=(u+1)%dt;let de=S*qe;for(let j=0;j<qe;j++){let Te=j<V.length?V[j]:0;l[de+j]=Math.max(0,Math.min(1,Number(Te)||0))}S=(S+1)%On,oe=!0}function Me(){r.fill(0),l.fill(0),u=0,S=0,oe=!0}function Le(){if(!oe)return;oe=!1;let V=Ds(ne,q),Q=V.floatRGB,de=V.byteRGB,j=V.size-1;if(X===2){for(let _=0;_<On;_++){let Re=(S+_)%On*qe,Ce=_*qe*4;for(let ge=0;ge<qe;ge++){let Oe=l[Re+ge],fe=Math.min(j,Math.max(0,Oe*j+.5|0))*3,h=Ce+ge*4;M[h]=de[fe],M[h+1]=de[fe+1],M[h+2]=de[fe+2],M[h+3]=255}}D.needsUpdate=!0;return}let Te=T.attributes.position,ke=T.attributes.color,be=T.attributes.normal,je=Te.array,ze=ke.array,He=be.array;if(X===0){let _=1/(2*(gn/(qe-1))),rt=1/(2*(ni/(dt-1))),Re=0;for(let Ce=0;Ce<dt;Ce++){let Oe=(u+Ce)%dt*qe,fe=(u+(Ce>0?Ce-1:0))%dt,h=(u+(Ce+1<dt?Ce+1:dt-1))%dt,s=fe*qe,I=h*qe,K=(Ce/(dt-1)-.5)*ni,Z=Ce%2===0&&Math.floor(Ce/2)<c;for(let G=0;G<qe;G++){let Se=r[Oe+G],se=Se*Jt,J=(Ce*qe+G)*3;je[J+1]=se;let N=Math.min(j,Math.max(0,Se*j+.5|0))*3;ze[J]=Q[N],ze[J+1]=Q[N+1],ze[J+2]=Q[N+2];let z=r[Oe+(G>0?G-1:0)]*Jt,ee=r[Oe+(G+1<qe?G+1:qe-1)]*Jt,ve=r[s+G]*Jt,re=r[I+G]*Jt,he=(z-ee)*_,_e=(ve-re)*rt,xe=1/Math.hypot(he,1,_e);if(He[J]=he*xe,He[J+1]=xe,He[J+2]=_e*xe,Z&&G<qe-1){let R=(G/(qe-1)-.5)*gn,ie=((G+1)/(qe-1)-.5)*gn,B=r[Oe+G+1],Y=B*Jt,ae=Math.min(j,Math.max(0,Math.min(1,Se+.15)*j+.5|0))*3,le=Math.min(j,Math.max(0,Math.min(1,B+.15)*j+.5|0))*3;a[Re]=R,a[Re+1]=se+.08,a[Re+2]=K,a[Re+3]=ie,a[Re+4]=Y+.08,a[Re+5]=K,P[Re]=Q[ae],P[Re+1]=Q[ae+1],P[Re+2]=Q[ae+2],P[Re+3]=Q[le],P[Re+4]=Q[le+1],P[Re+5]=Q[le+2],Re+=6}}}Te.needsUpdate=!0,ke.needsUpdate=!0,be.needsUpdate=!0,b.attributes.position.needsUpdate=!0,b.attributes.color.needsUpdate=!0}else if(X===1){let _=0;for(let rt=0;rt<dt;rt++){let Ce=(u+rt)%dt*qe,ge=(rt/(dt-1)-.5)*ni,Oe=.3+.7*(rt/(dt-1));for(let fe=0;fe<qe-1;fe++){let h=(fe/(qe-1)-.5)*gn,s=((fe+1)/(qe-1)-.5)*gn,I=r[Ce+fe],K=r[Ce+fe+1],Z=Math.min(j,Math.max(0,I*j+.5|0))*3,G=Math.min(j,Math.max(0,K*j+.5|0))*3;w[_]=h,w[_+1]=I*Jt,w[_+2]=ge,w[_+3]=s,w[_+4]=K*Jt,w[_+5]=ge,g[_]=Q[Z]*Oe,g[_+1]=Q[Z+1]*Oe,g[_+2]=Q[Z+2]*Oe,g[_+3]=Q[G]*Oe,g[_+4]=Q[G+1]*Oe,g[_+5]=Q[G+2]*Oe,_+=6}}x.attributes.position.needsUpdate=!0,x.attributes.color.needsUpdate=!0}}function Ne(V,Q,de){q=V||q,X=Q,ne=de,C.visible=X===0,H.visible=X===0,d.visible=X===1,k.visible=X===2,o.visible=X!==2,oe=!0}function Ve(){Le()}function tt(V){return X===2||V==="top"?{pos:[0,84,.01],target:[0,0,0]}:{pos:[44,34,62],target:[0,5,0]}}return{group:n,pushRow:W,resetData:Me,applyConfig:Ne,update:Ve,getCameraPreset:tt}}var Fn=120,Vd=86,kd=18;function Is(e){let n=new mt,t=new fn(16777215,.75),i=new cn(16777215,1);i.position.set(18,40,26),n.add(t,i);let o=new jn(96,16,58879,1451067);o.position.y=-.1,o.material.transparent=!0,o.material.opacity=.32,n.add(o);let u=[{key:"cpu",label:"CPU",z:-22},{key:"gpu",label:"GPU",z:-11},{key:"mem",label:"Memory",z:0},{key:"disk",label:"Disk I/O",z:11},{key:"net",label:"Network",z:22}].map(m=>{let v=new Float32Array(Fn*2*3),U=[];for(let w=0;w<Fn-1;w++){let g=w*2,x=g+1,p=g+2,d=g+3;U.push(g,x,p,x,d,p)}let C=new bt;C.setAttribute("position",new gt(v,3)),C.setIndex(U);let c=new Nt({color:58879,transparent:!0,opacity:.36,side:Mt}),a=new Je(C,c);a.position.z=m.z,n.add(a);let P=new Float32Array(Fn*3),b=new bt;b.setAttribute("position",new gt(P,3));let E=new Yt({color:58879}),H=new qn(b,E);return H.position.z=m.z,n.add(H),{...m,pos:v,geo:C,mat:c,linePos:P,lineGeo:b,lineMat:E,crest:H}}),l=e;function S(m){l=m||l;let v=new De(l?.fg1?.hex||"#00E5FF"),U=new De(l?.fg2?.hex||"#FF2BD6"),C=new De(l?.fg3?.hex||"#FFE66D"),c=[v,U,v.clone().lerp(U,.5),C,v];u.forEach((a,P)=>{let b=c[P%c.length];a.mat.color.copy(b),a.lineMat.color.copy(b)})}function M(m,v,U){let C=v.length;for(let c=0;c<Fn;c++){let a=(c/(Fn-1)-.5)*Vd,P=c-(Fn-C),b=P>=0?Number(v[P]||0):0,H=Math.max(0,Math.min(1,U>0?b/U:0))*kd,w=c*6;m.pos[w]=a,m.pos[w+1]=0,m.pos[w+2]=0,m.pos[w+3]=a,m.pos[w+4]=H,m.pos[w+5]=0;let g=c*3;m.linePos[g]=a,m.linePos[g+1]=H+.05,m.linePos[g+2]=0}m.geo.attributes.position.needsUpdate=!0,m.lineGeo.attributes.position.needsUpdate=!0}function D(m){if(!m)return;let v=m.cpu?.history||[],U=m.gpus?.[0]?.history||[],C=m.memory?.history||[],c=m.disk?.readHistory||[],a=m.disk?.writeHistory||[],P=c.map((x,p)=>Number(x||0)+Number(a[p]||0)),b=Math.max(1024*1024,Number(m.disk?.maxBps||1048576)),E=m.network?.rxHistory||[],H=m.network?.txHistory||[],w=E.map((x,p)=>Number(x||0)+Number(H[p]||0)),g=Math.max(1024,Number(m.network?.maxBps||1024));M(u[0],v,100),M(u[1],U,100),M(u[2],C,100),M(u[3],P,b),M(u[4],w,g)}function T(){return{pos:[42,30,56],target:[0,5,0]}}return S(e),{group:n,applyTheme:S,updateSnapshot:D,getCameraPreset:T}}function en(e){try{window.webkit?.messageHandlers?.xrg3d?.postMessage(e)}catch{}}function zd(e){let n=Number(e)||0;return n>=1024*1024?`${(n/(1024*1024)).toFixed(1)} MB/s`:n>=1024?`${(n/1024).toFixed(0)} KB/s`:`${Math.round(n)} B/s`}function Ns(e,n){e.innerHTML=`
    <div class="hud-top">
      <div class="glass-pill" id="hud-scene-tabs">
        <button class="pill-btn active" data-scene="0">Topology</button>
        <button class="pill-btn" data-scene="1">Waterfall</button>
        <button class="pill-btn" data-scene="2">Ribbons</button>
        <span class="backend-badge" id="hud-backend">WebGL2</span>
      </div>
      <div class="glass-pill">
        <div class="telemetry-strip">
          <div class="metric-chip"><span class="label">CPU</span><span class="val" id="m-cpu">0%</span></div>
          <div class="metric-chip"><span class="label">GPU</span><span class="val" id="m-gpu">0%</span></div>
          <div class="metric-chip"><span class="label">MEM</span><span class="val" id="m-mem">0%</span></div>
          <div class="metric-chip"><span class="label">NET</span><span class="val" id="m-net">0 B/s</span></div>
        </div>
        <button class="pill-btn" id="btn-orbit" title="Auto-Orbit">Orbit</button>
        <button class="pill-btn" id="btn-reset" title="Reset Camera">Reset</button>
        <button class="pill-btn" id="btn-prefs" title="3D Preferences">Prefs</button>
      </div>
    </div>

    <div class="inspector-card hidden" id="inspector-card">
      <div class="inspector-header">
        <span class="inspector-title" id="inspector-title">Details</span>
        <button class="pill-btn" id="inspector-close">\u2715</button>
      </div>
      <div class="inspector-rows" id="inspector-rows"></div>
    </div>

    <div class="hud-bottom">
      <div class="glass-pill" id="ctx-topology">
        <button class="pill-btn active" data-style="0">Tactical</button>
        <button class="pill-btn" data-style="1">Polyhedra</button>
        <button class="pill-btn" data-style="2">Hollow</button>
        <button class="pill-btn" data-style="3">Thermal Heat</button>
        <span style="opacity:0.3">|</span>
        <button class="pill-btn" data-cam="overview">Overview</button>
        <button class="pill-btn" data-cam="cpu">CPU</button>
        <button class="pill-btn" data-cam="gpu">GPU</button>
        <button class="pill-btn" data-cam="io">I/O</button>
      </div>

      <div class="glass-pill" id="ctx-waterfall" style="display:none">
        <select class="pill-select" id="wf-source" title="Waterfall Source">
          <option value="0">System Spectrum</option>
          <option value="1">CPU Core Cascade</option>
          <option value="2">Thermal Topography</option>
          <option value="3">Audio STFT (Mic)</option>
          <option value="4">Audio STFT (System 14.2+)</option>
        </select>
        <select class="pill-select" id="wf-style" title="Waterfall Style">
          <option value="0">3D Mesh</option>
          <option value="1">Neon Ridges</option>
          <option value="2">2D Top-Down</option>
        </select>
        <select class="pill-select" id="wf-cmap" title="Colormap">
          <option value="0">XRG Theme</option>
          <option value="1">Inferno</option>
          <option value="2">Magma</option>
          <option value="3">Plasma</option>
          <option value="4">Viridis</option>
        </select>
        <span class="audio-status-banner" id="wf-audio-status"></span>
      </div>

      <div class="glass-pill" id="ctx-ribbons" style="display:none">
        <span style="font-size:11px; color:var(--xrg-muted)">Back \u2192 Front: CPU \xB7 GPU \xB7 Memory \xB7 Disk \xB7 Network</span>
      </div>

      <div class="glass-pill bloom-ctrl" id="hud-bloom-wrap" title="Adjust Bloom Strength">
        <span class="bloom-label">Bloom</span>
        <input class="pill-slider" id="hud-bloom-slider" type="range" min="0" max="2" step="0.05" value="0.75" />
        <span class="bloom-val" id="hud-bloom-val">75%</span>
      </div>

      <div class="glass-pill" style="font-size:11px; color:var(--xrg-muted)">
        <span>Drag: Orbit \xB7 Scroll: Zoom \xB7 H: Hide HUD</span>
      </div>
    </div>
  `;let t=e.querySelector("#hud-backend"),i=e.querySelector("#m-cpu"),o=e.querySelector("#m-gpu"),r=e.querySelector("#m-mem"),u=e.querySelector("#m-net"),l=e.querySelector("#ctx-topology"),S=e.querySelector("#ctx-waterfall"),M=e.querySelector("#ctx-ribbons"),D=e.querySelector("#wf-source"),T=e.querySelector("#wf-style"),m=e.querySelector("#wf-cmap"),v=e.querySelector("#wf-audio-status"),U=e.querySelector("#hud-bloom-wrap"),C=e.querySelector("#hud-bloom-slider"),c=e.querySelector("#hud-bloom-val"),a=e.querySelector("#btn-orbit"),P=e.querySelector("#inspector-card"),b=e.querySelector("#inspector-title"),E=e.querySelector("#inspector-rows");e.querySelectorAll("#hud-scene-tabs [data-scene]").forEach(g=>{g.addEventListener("click",()=>{let x=Number(g.dataset.scene);en({type:"sceneMode",value:x}),n.onSceneMode?.(x)})}),l.querySelectorAll("[data-style]").forEach(g=>{g.addEventListener("click",()=>{let x=Number(g.dataset.style);en({type:"visualStyle",value:x}),n.onVisualStyle?.(x)})}),l.querySelectorAll("[data-cam]").forEach(g=>{g.addEventListener("click",()=>{n.onCameraPreset?.(g.dataset.cam)})}),D.addEventListener("change",()=>{let g=Number(D.value);en({type:"waterfallSource",value:g}),n.onWaterfallSource?.(g)}),T.addEventListener("change",()=>{let g=Number(T.value);en({type:"waterfallStyle",value:g}),n.onWaterfallStyle?.(g)}),m.addEventListener("change",()=>{let g=Number(m.value);en({type:"colormap",value:g}),n.onColormap?.(g)});let H=0;C.addEventListener("input",()=>{let g=Math.max(0,Math.min(2,Number(C.value)||0));c.textContent=`${Math.round(g*100)}%`,n.onBloomStrength?.(g);let x=performance.now();x-H>80&&(H=x,en({type:"bloomStrength",value:g}))}),C.addEventListener("change",()=>{let g=Math.max(0,Math.min(2,Number(C.value)||0));c.textContent=`${Math.round(g*100)}%`,n.onBloomStrength?.(g),en({type:"bloomStrength",value:g})}),a.addEventListener("click",()=>{let g=!a.classList.contains("active");a.classList.toggle("active",g),n.onAutoOrbit?.(g)}),e.querySelector("#btn-reset").addEventListener("click",()=>n.onResetCamera?.()),e.querySelector("#btn-prefs").addEventListener("click",()=>en({type:"openPreferences"})),e.querySelector("#inspector-close").addEventListener("click",()=>{P.classList.add("hidden"),n.onClearInspector?.()});let w=!1;return window.addEventListener("keydown",g=>{(g.key==="h"||g.key==="H")&&(w=!w,e.classList.toggle("hud-hidden",w))}),{setBackendName(g){t.textContent=g||"WebGL2"},syncConfig(g,x){let p=Number(g.sceneMode||0),d=Number(g.visualStyle||0);e.querySelectorAll("#hud-scene-tabs [data-scene]").forEach(X=>{X.classList.toggle("active",Number(X.dataset.scene)===p)}),l.querySelectorAll("[data-style]").forEach(X=>{X.classList.toggle("active",Number(X.dataset.style)===d)}),l.style.display=p===0?"inline-flex":"none",S.style.display=p===1?"inline-flex":"none",M.style.display=p===2?"inline-flex":"none",D.value=String(g.waterfallSource??0),T.value=String(g.waterfallStyle??0),m.value=String(g.colormap??0);let A=x?x.isDark!==!1:!0,$=!!g.bloomEnabled&&A;U.style.display=$?"inline-flex":"none";let k=Number.isFinite(Number(g.bloomStrength))?Number(g.bloomStrength):.75;document.activeElement!==C&&(C.value=String(k)),c.textContent=`${Math.round(k*100)}%`,p!==0&&P.classList.add("hidden")},updateMetrics(g){g&&(i.textContent=`${Number(g.cpu?.average||0).toFixed(0)}%`,o.textContent=`${Number(g.gpus?.[0]?.utilization||0).toFixed(0)}%`,r.textContent=`${Number(g.memory?.usedPercent||0).toFixed(0)}%`,u.textContent=zd(Number(g.network?.rxBps||0)+Number(g.network?.txBps||0)),v.textContent=g.audioStatus||"")},showInspector(g){if(!g){P.classList.add("hidden");return}b.textContent=g.title,E.innerHTML=g.rows.map(([x,p])=>`<div class="inspector-row"><span class="k">${x}</span><span class="v">${p}</span></div>`).join(""),P.classList.remove("hidden")}}}var ii=new Float32Array(128);function Wd(e){let n=atob(e),t=Math.min(n.length,ii.length);for(let i=0;i<t;i++)ii[i]=n.charCodeAt(i)/255;return t<ii.length&&ii.fill(0,t),ii}async function Xd(){let e=document.getElementById("canvas-root"),n=document.getElementById("hud-root"),t={theme:ei,config:{sceneMode:0,visualStyle:0,waterfallSource:0,waterfallStyle:0,colormap:0,targetFPS:60,bloomEnabled:!0,bloomStrength:.75},paused:!1,autoOrbit:!1,selectedInspectorKey:null,latestSnapshot:null};Mo(t.theme);let i=Math.max(1,window.innerWidth),o=Math.max(1,window.innerHeight),r=await Ps(e,i,o);try{window.webkit?.messageHandlers?.xrg3d?.postMessage({type:"backend",name:r.backendName})}catch{}let u=new Kn,l=new Xt(48,i/o,.2,600);l.position.set(0,36,72);let S=new Oi(l,r.domElement);S.enableDamping=!0,S.dampingFactor=.07,S.maxDistance=240,S.minDistance=12;let M=Ls(t.theme),D=Us(t.theme),T=Is(t.theme);u.add(M.group,D.group,T.group);let m=null;function v(x){x&&(m={startPos:l.position.clone(),endPos:new Ae(...x.pos),startTarget:S.target.clone(),endTarget:new Ae(...x.target),progress:0})}function U(){return t.config.sceneMode===1?D:t.config.sceneMode===2?T:M}function C(){let x=t.config.sceneMode;M.group.visible=x===0,D.group.visible=x===1,T.group.visible=x===2,Mo(t.theme),ws(u,t.theme,t.config.visualStyle),r.setBloomStrength(To(t.theme,t.config.visualStyle,t.config.bloomEnabled,t.config.bloomStrength)),M.applyVisualStyleAndTheme(t.theme,t.config.visualStyle),D.applyConfig(t.theme,t.config.waterfallStyle,t.config.colormap),T.applyTheme(t.theme),c.syncConfig(t.config,t.theme)}let c=Ns(n,{onSceneMode(x){t.config.sceneMode=x,C(),v(U().getCameraPreset())},onVisualStyle(x){t.config.visualStyle=x,C()},onWaterfallSource(x){t.config.waterfallSource!==x&&(t.config.waterfallSource=x,D.resetData())},onWaterfallStyle(x){t.config.waterfallStyle=x,C(),x===2&&v(D.getCameraPreset("top"))},onColormap(x){t.config.colormap=x,C()},onBloomStrength(x){t.config.bloomStrength=x,r.setBloomStrength(To(t.theme,t.config.visualStyle,t.config.bloomEnabled,x))},onCameraPreset(x){v(U().getCameraPreset(x))},onAutoOrbit(x){t.autoOrbit=x,S.autoRotate=x,S.autoRotateSpeed=1.1},onResetCamera(){v(U().getCameraPreset())},onClearInspector(){t.selectedInspectorKey=null}});c.setBackendName(r.backendName);let a=new Qr,P=new Be,b=null;r.domElement.addEventListener("pointerdown",x=>{b={x:x.clientX,y:x.clientY}}),r.domElement.addEventListener("pointerup",x=>{if(t.config.sceneMode!==0||!b)return;let p=x.clientX-b.x,d=x.clientY-b.y;if(p*p+d*d>25)return;let A=r.domElement.getBoundingClientRect();P.x=(x.clientX-A.left)/A.width*2-1,P.y=-((x.clientY-A.top)/A.height)*2+1,a.setFromCamera(P,l);let $=a.intersectObjects(M.clickableObjects,!1);if($.length>0){let k=$[0].object.userData?.inspectorKey;k&&(t.selectedInspectorKey=k,c.showInspector(M.getInspectorData(k)))}}),window.addEventListener("resize",()=>{let x=Math.max(1,window.innerWidth),p=Math.max(1,window.innerHeight);l.aspect=x/p,l.updateProjectionMatrix(),r.setSize(x,p)}),window.XRG3D={receiveSnapshot(x){t.latestSnapshot=x,M.updateSnapshot(x),T.updateSnapshot(x),c.updateMetrics(x),t.selectedInspectorKey&&t.config.sceneMode===0&&c.showInspector(M.getInspectorData(t.selectedInspectorKey))},receiveFastCPU(x){M.updateFastCPU(x)},receiveWaterfallRowBase64(x){let p=Wd(x);D.pushRow(p)},receiveTheme(x){t.theme=x||ei,C()},receiveConfig(x){let p=t.config.sceneMode,d=t.config.waterfallSource,A=t.config.waterfallStyle;t.config={...t.config,...x||{}},d!==t.config.waterfallSource&&D.resetData(),C(),(p!==t.config.sceneMode||t.config.sceneMode===1&&A!==t.config.waterfallStyle)&&v(U().getCameraPreset())},setPaused(x){t.paused=!!x},resetCamera(){v(U().getCameraPreset())},dispose(){r.dispose()}},C();let E=performance.now(),H=E,w=E;function g(x){if(requestAnimationFrame(g),t.paused){E=x;return}if(t.config.targetFPS===30){if(x-H<28)return}else if(x-H<13.5)return;let p=Math.min(.1,(x-E)/1e3);E=x,H=x;let d=(x-w)/1e3;if(m){m.progress=Math.min(1,m.progress+p*3.2);let A=1-Math.pow(1-m.progress,3);l.position.lerpVectors(m.startPos,m.endPos,A),S.target.lerpVectors(m.startTarget,m.endTarget,A),m.progress>=1&&(m=null)}S.update(),t.config.sceneMode===0?M.update(p,d):t.config.sceneMode===1&&D.update(p,d),r.render(u,l)}requestAnimationFrame(g);try{window.webkit?.messageHandlers?.xrg3d?.postMessage({type:"ready"})}catch{}}Xd();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
