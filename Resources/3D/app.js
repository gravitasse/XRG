import{$ as Vn,$a as _i,$b as nt,$c as Pr,A as Do,Aa as kt,Ab as Mr,Ad as Oa,B as Lo,Ba as ra,Bb as Tr,C as Uo,Ca as oa,Cb as xr,Cd as Fa,D as Io,Da as Wn,E as No,Ea as Yi,Ed as Si,F as Oo,Fa as Mn,Fd as bt,G as Fo,Ga as Zt,Gd as Je,Ge as Gr,H as Bo,Ha as Ft,Hd as on,Hg as jn,I as Ho,Ia as Ki,Ic as Ar,Id as Lr,Ig as Kr,J as Go,Ja as qi,Jc as ba,Jd as xt,K as Vo,Ka as Tn,Kd as Ur,L as ko,La as aa,Ld as an,M as zo,Ma as sa,Mc as Aa,Md as vt,N as Wo,Na as la,Nc as Ca,Ne as $n,O as ii,Oa as It,Oc as Cr,Od as Xt,P as ri,Pa as ca,Pc as He,Q as oi,Qa as fa,Qc as Ke,Qd as Ba,Qe as Vr,R as Gn,Ra as pi,Rc as Pa,Rd as Ha,Re as kr,Rg as qr,S as ai,Sa as Xn,Sb as ha,Sc as wa,Sd as ht,Sf as Wr,Sg as $r,T as si,Ta as ua,Tc as ya,Td as Mi,Tf as Ri,U as li,Ua as $i,Uc as jt,Ud as Ir,Uf as sn,V as ci,Va as da,Vb as ma,Vc as Da,Ve as zr,Vf as ln,W as Xo,Wa as Zi,Wb as _a,Wc as La,Wd as Kn,We as Zn,X as Yo,Xb as nn,Xc as Ua,Xe as Rn,Y as Ko,Ya as ji,Yb as ga,Yc as at,Z as Wt,Za as hi,Zb as Yn,_ as qo,_a as mi,_b as Rr,a as Mo,aa as $o,ab as gi,ad as Tt,af as xi,b as qt,ba as Zo,bb as Qi,c as $t,ca as jo,cb as Ji,cd as Dt,ce as Nr,d as To,da as Qo,db as er,dd as wr,e as ki,ea as Jo,eb as tr,f as xo,fb as nr,fd as Ia,gb as ir,ge as Ti,gg as ka,hb as rr,hd as Ei,he as Or,hg as Xr,i as zi,ia as vn,ib as or,id as Re,if as bn,j as Ro,ja as tn,jb as ar,je as Yt,k as Ht,ka as fi,kb as sr,ke as qn,l as _n,la as ui,lb as lr,ld as yr,le as xn,m as yt,ma as kn,mb as cr,md as rn,mf as Ga,n as Mt,na as ea,nb as fr,nd as Dr,ne as Fr,nf as Va,o as Gt,oa as ta,ob as ur,od as Na,oe as Br,p as Hn,pa as na,pb as dr,q as en,qa as En,qb as pr,qc as va,r as Wi,ra as ia,rb as hr,rc as Ea,rd as Ce,s as Xi,sb as mr,sc as Sa,t as bo,ta as zn,tb as _r,tc as br,td as Nt,u as gn,ub as gr,uc as Ma,v as Ao,va as Vt,vb as vr,vc as Ta,vd as gt,w as Co,wa as di,wb as vi,wc as xa,we as Hr,x as Po,xb as Er,xc as Ra,xg as Yr,y as wo,ya as Sn,yb as Sr,yg as bi,z as yo,zb as pa}from"./chunks/chunk-HWBBULFK.js";function ds(){let e=null,t=!1,n=null,i=null;function o(r,u){n(r,u),i=e.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(o),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Is(e){let t=new WeakMap;function n(l,M){let S=l.array,y=l.usage,E=S.byteLength,m=e.createBuffer();e.bindBuffer(M,m),e.bufferData(M,S,y),l.onUploadCallback();let x;if(S instanceof Float32Array)x=e.FLOAT;else if(S instanceof Uint16Array)l.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(S instanceof Int16Array)x=e.SHORT;else if(S instanceof Uint32Array)x=e.UNSIGNED_INT;else if(S instanceof Int32Array)x=e.INT;else if(S instanceof Int8Array)x=e.BYTE;else if(S instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(S instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+S);return{buffer:m,type:x,bytesPerElement:S.BYTES_PER_ELEMENT,version:l.version,size:E}}function i(l,M,S){let y=M.array,E=M.updateRanges;if(e.bindBuffer(S,l),E.length===0)e.bufferSubData(S,0,y);else{E.sort((x,L)=>x.start-L.start);let m=0;for(let x=1;x<E.length;x++){let L=E[m],b=E[x];b.start<=L.start+L.count+1?L.count=Math.max(L.count,b.start+b.count-L.start):(++m,E[m]=b)}E.length=m+1;for(let x=0,L=E.length;x<L;x++){let b=E[x];e.bufferSubData(S,b.start*y.BYTES_PER_ELEMENT,y,b.start,b.count)}M.clearUpdateRanges()}M.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let M=t.get(l);M&&(e.deleteBuffer(M.buffer),t.delete(l))}function u(l,M){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let y=t.get(l);(!y||y.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let S=t.get(l);if(S===void 0)t.set(l,n(l,M));else if(S.version<l.version){if(S.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(S.buffer,l,M),S.version=l.version}}return{get:o,remove:r,update:u}}var Ns=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Os=`#ifdef USE_ALPHAHASH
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
#endif`,Fs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vs=`#ifdef USE_AOMAP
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
#endif`,ks=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zs=`#ifdef USE_BATCHING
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
#endif`,Ws=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ys=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ks=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qs=`#ifdef USE_IRIDESCENCE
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
#endif`,$s=`#ifdef USE_BUMPMAP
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
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,el=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,il=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rl=`#define PI 3.141592653589793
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
} // validated`,ol=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,al=`vec3 transformedNormal = objectNormal;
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
#endif`,sl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ll=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ul="gl_FragColor = linearToOutputTexel( gl_FragColor );",dl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pl=`#ifdef USE_ENVMAP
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
#endif`,hl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ml=`#ifdef USE_ENVMAP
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
#endif`,_l=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gl=`#ifdef USE_ENVMAP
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
#endif`,vl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,El=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ml=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tl=`#ifdef USE_GRADIENTMAP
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
}`,xl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Al=`uniform bool receiveShadow;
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
#endif`,Cl=`#ifdef USE_ENVMAP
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
#endif`,Pl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ll=`PhysicalMaterial material;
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
#endif`,Ul=`struct PhysicalMaterial {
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
}`,Il=`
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
#endif`,Nl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ol=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wl=`#if defined( USE_POINTS_UV )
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
#endif`,Xl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ql=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zl=`#ifdef USE_MORPHTARGETS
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
#endif`,jl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ql=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ic=`#ifdef USE_NORMALMAP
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
#endif`,rc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ac=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_c=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ec=`float getShadowMask() {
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
}`,Sc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mc=`#ifdef USE_SKINNING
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
#endif`,Tc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xc=`#ifdef USE_SKINNING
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
#endif`,Rc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ac=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pc=`#ifdef USE_TRANSMISSION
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
#endif`,wc=`#ifdef USE_TRANSMISSION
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
#endif`,yc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ic=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nc=`uniform sampler2D t2D;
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
}`,Oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gc=`#include <common>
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
}`,Vc=`#if DEPTH_PACKING == 3200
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
}`,kc=`#define DISTANCE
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
}`,zc=`#define DISTANCE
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
}`,Wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yc=`uniform float scale;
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
}`,Kc=`uniform vec3 diffuse;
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
}`,qc=`#include <common>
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
}`,$c=`uniform vec3 diffuse;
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
}`,Zc=`#define LAMBERT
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
}`,jc=`#define LAMBERT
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
}`,Qc=`#define MATCAP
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
}`,Jc=`#define MATCAP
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
}`,ef=`#define NORMAL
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
}`,tf=`#define NORMAL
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
}`,nf=`#define PHONG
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
}`,rf=`#define PHONG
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
}`,of=`#define STANDARD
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
}`,af=`#define STANDARD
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
}`,sf=`#define TOON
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
}`,lf=`#define TOON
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
}`,cf=`uniform float size;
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
}`,ff=`uniform vec3 diffuse;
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
}`,uf=`#include <common>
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
}`,df=`uniform vec3 color;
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
}`,pf=`uniform float rotation;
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
}`,hf=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Ns,alphahash_pars_fragment:Os,alphamap_fragment:Fs,alphamap_pars_fragment:Bs,alphatest_fragment:Hs,alphatest_pars_fragment:Gs,aomap_fragment:Vs,aomap_pars_fragment:ks,batching_pars_vertex:zs,batching_vertex:Ws,begin_vertex:Xs,beginnormal_vertex:Ys,bsdfs:Ks,iridescence_fragment:qs,bumpmap_pars_fragment:$s,clipping_planes_fragment:Zs,clipping_planes_pars_fragment:js,clipping_planes_pars_vertex:Qs,clipping_planes_vertex:Js,color_fragment:el,color_pars_fragment:tl,color_pars_vertex:nl,color_vertex:il,common:rl,cube_uv_reflection_fragment:ol,defaultnormal_vertex:al,displacementmap_pars_vertex:sl,displacementmap_vertex:ll,emissivemap_fragment:cl,emissivemap_pars_fragment:fl,colorspace_fragment:ul,colorspace_pars_fragment:dl,envmap_fragment:pl,envmap_common_pars_fragment:hl,envmap_pars_fragment:ml,envmap_pars_vertex:_l,envmap_physical_pars_fragment:Cl,envmap_vertex:gl,fog_vertex:vl,fog_pars_vertex:El,fog_fragment:Sl,fog_pars_fragment:Ml,gradientmap_pars_fragment:Tl,lightmap_pars_fragment:xl,lights_lambert_fragment:Rl,lights_lambert_pars_fragment:bl,lights_pars_begin:Al,lights_toon_fragment:Pl,lights_toon_pars_fragment:wl,lights_phong_fragment:yl,lights_phong_pars_fragment:Dl,lights_physical_fragment:Ll,lights_physical_pars_fragment:Ul,lights_fragment_begin:Il,lights_fragment_maps:Nl,lights_fragment_end:Ol,logdepthbuf_fragment:Fl,logdepthbuf_pars_fragment:Bl,logdepthbuf_pars_vertex:Hl,logdepthbuf_vertex:Gl,map_fragment:Vl,map_pars_fragment:kl,map_particle_fragment:zl,map_particle_pars_fragment:Wl,metalnessmap_fragment:Xl,metalnessmap_pars_fragment:Yl,morphinstance_vertex:Kl,morphcolor_vertex:ql,morphnormal_vertex:$l,morphtarget_pars_vertex:Zl,morphtarget_vertex:jl,normal_fragment_begin:Ql,normal_fragment_maps:Jl,normal_pars_fragment:ec,normal_pars_vertex:tc,normal_vertex:nc,normalmap_pars_fragment:ic,clearcoat_normal_fragment_begin:rc,clearcoat_normal_fragment_maps:oc,clearcoat_pars_fragment:ac,iridescence_pars_fragment:sc,opaque_fragment:lc,packing:cc,premultiplied_alpha_fragment:fc,project_vertex:uc,dithering_fragment:dc,dithering_pars_fragment:pc,roughnessmap_fragment:hc,roughnessmap_pars_fragment:mc,shadowmap_pars_fragment:_c,shadowmap_pars_vertex:gc,shadowmap_vertex:vc,shadowmask_pars_fragment:Ec,skinbase_vertex:Sc,skinning_pars_vertex:Mc,skinning_vertex:Tc,skinnormal_vertex:xc,specularmap_fragment:Rc,specularmap_pars_fragment:bc,tonemapping_fragment:Ac,tonemapping_pars_fragment:Cc,transmission_fragment:Pc,transmission_pars_fragment:wc,uv_pars_fragment:yc,uv_pars_vertex:Dc,uv_vertex:Lc,worldpos_vertex:Uc,background_vert:Ic,background_frag:Nc,backgroundCube_vert:Oc,backgroundCube_frag:Fc,cube_vert:Bc,cube_frag:Hc,depth_vert:Gc,depth_frag:Vc,distanceRGBA_vert:kc,distanceRGBA_frag:zc,equirect_vert:Wc,equirect_frag:Xc,linedashed_vert:Yc,linedashed_frag:Kc,meshbasic_vert:qc,meshbasic_frag:$c,meshlambert_vert:Zc,meshlambert_frag:jc,meshmatcap_vert:Qc,meshmatcap_frag:Jc,meshnormal_vert:ef,meshnormal_frag:tf,meshphong_vert:nf,meshphong_frag:rf,meshphysical_vert:of,meshphysical_frag:af,meshtoon_vert:sf,meshtoon_frag:lf,points_vert:cf,points_frag:ff,shadow_vert:uf,shadow_frag:df,sprite_vert:pf,sprite_frag:hf},se={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},zt={basic:{uniforms:xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:xt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:xt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:xt([se.points,se.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:xt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:xt([se.common,se.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:xt([se.sprite,se.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:xt([se.common,se.displacementmap,{referencePosition:{value:new Re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:xt([se.lights,se.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};zt.physical={uniforms:xt([zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Ai={r:0,b:0,g:0},cn=new Dr,mf=new rn;function _f(e,t,n,i,o,r,u){let l=new Ce(0),M=r===!0?0:1,S,y,E=null,m=0,x=null;function L(_){let g=_.isScene===!0?_.background:null;return g&&g.isTexture&&(g=(_.backgroundBlurriness>0?n:t).get(g)),g}function b(_){let g=!1,B=L(_);B===null?a(l,M):B&&B.isColor&&(a(B,1),g=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,u):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(e.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(_,g){let B=L(g);B&&(B.isCubeTexture||B.mapping===kn)?(y===void 0&&(y=new Je(new on(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Lr(zt.backgroundCube.uniforms),vertexShader:zt.backgroundCube.vertexShader,fragmentShader:zt.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(A,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(y)),cn.copy(g.backgroundRotation),cn.x*=-1,cn.y*=-1,cn.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(cn.y*=-1,cn.z*=-1),y.material.uniforms.envMap.value=B,y.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(mf.makeRotationFromEuler(cn)),y.material.toneMapped=at.getTransfer(B.colorSpace)!==nt,(E!==B||m!==B.version||x!==e.toneMapping)&&(y.material.needsUpdate=!0,E=B,m=B.version,x=e.toneMapping),y.layers.enableAll(),_.unshift(y,y.geometry,y.material,0,0,null)):B&&B.isTexture&&(S===void 0&&(S=new Je(new Rn(2,2),new vt({name:"BackgroundMaterial",uniforms:Lr(zt.background.uniforms),vertexShader:zt.background.vertexShader,fragmentShader:zt.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),S.geometry.deleteAttribute("normal"),Object.defineProperty(S.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(S)),S.material.uniforms.t2D.value=B,S.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,S.material.toneMapped=at.getTransfer(B.colorSpace)!==nt,B.matrixAutoUpdate===!0&&B.updateMatrix(),S.material.uniforms.uvTransform.value.copy(B.matrix),(E!==B||m!==B.version||x!==e.toneMapping)&&(S.material.needsUpdate=!0,E=B,m=B.version,x=e.toneMapping),S.layers.enableAll(),_.unshift(S,S.geometry,S.material,0,0,null))}function a(_,g){_.getRGB(Ai,Ur(e)),i.buffers.color.setClear(Ai.r,Ai.g,Ai.b,g,u)}function w(){y!==void 0&&(y.geometry.dispose(),y.material.dispose(),y=void 0),S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0)}return{getClearColor:function(){return l},setClearColor:function(_,g=1){l.set(_),M=g,a(l,M)},getClearAlpha:function(){return M},setClearAlpha:function(_){M=_,a(l,M)},render:b,addToRenderList:f,dispose:w}}function gf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=m(null),r=o,u=!1;function l(d,C,$,G,q){let Q=!1,W=E(G,$,C);r!==W&&(r=W,S(r.object)),Q=x(d,G,$,q),Q&&L(d,G,$,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,g(d,C,$,G),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function M(){return e.createVertexArray()}function S(d){return e.bindVertexArray(d)}function y(d){return e.deleteVertexArray(d)}function E(d,C,$){let G=$.wireframe===!0,q=i[d.id];q===void 0&&(q={},i[d.id]=q);let Q=q[C.id];Q===void 0&&(Q={},q[C.id]=Q);let W=Q[G];return W===void 0&&(W=m(M()),Q[G]=W),W}function m(d){let C=[],$=[],G=[];for(let q=0;q<n;q++)C[q]=0,$[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:$,attributeDivisors:G,object:d,attributes:{},index:null}}function x(d,C,$,G){let q=r.attributes,Q=C.attributes,W=0,oe=$.getAttributes();for(let V in oe)if(oe[V].location>=0){let ye=q[V],Be=Q[V];if(Be===void 0&&(V==="instanceMatrix"&&d.instanceMatrix&&(Be=d.instanceMatrix),V==="instanceColor"&&d.instanceColor&&(Be=d.instanceColor)),ye===void 0||ye.attribute!==Be||Be&&ye.data!==Be.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function L(d,C,$,G){let q={},Q=C.attributes,W=0,oe=$.getAttributes();for(let V in oe)if(oe[V].location>=0){let ye=Q[V];ye===void 0&&(V==="instanceMatrix"&&d.instanceMatrix&&(ye=d.instanceMatrix),V==="instanceColor"&&d.instanceColor&&(ye=d.instanceColor));let Be={};Be.attribute=ye,ye&&ye.data&&(Be.data=ye.data),q[V]=Be,W++}r.attributes=q,r.attributesNum=W,r.index=G}function b(){let d=r.newAttributes;for(let C=0,$=d.length;C<$;C++)d[C]=0}function f(d){a(d,0)}function a(d,C){let $=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;$[d]=1,G[d]===0&&(e.enableVertexAttribArray(d),G[d]=1),q[d]!==C&&(e.vertexAttribDivisor(d,C),q[d]=C)}function w(){let d=r.newAttributes,C=r.enabledAttributes;for(let $=0,G=C.length;$<G;$++)C[$]!==d[$]&&(e.disableVertexAttribArray($),C[$]=0)}function _(d,C,$,G,q,Q,W){W===!0?e.vertexAttribIPointer(d,C,$,q,Q):e.vertexAttribPointer(d,C,$,G,q,Q)}function g(d,C,$,G){b();let q=G.attributes,Q=$.getAttributes(),W=C.defaultAttributeValues;for(let oe in Q){let V=Q[oe];if(V.location>=0){let ve=q[oe];if(ve===void 0&&(oe==="instanceMatrix"&&d.instanceMatrix&&(ve=d.instanceMatrix),oe==="instanceColor"&&d.instanceColor&&(ve=d.instanceColor)),ve!==void 0){let ye=ve.normalized,Be=ve.itemSize,We=t.get(ve);if(We===void 0)continue;let ze=We.buffer,k=We.type,X=We.bytesPerElement,ne=k===e.INT||k===e.UNSIGNED_INT||ve.gpuType===Yi;if(ve.isInterleavedBufferAttribute){let ie=ve.data,ge=ie.stride,Le=ve.offset;if(ie.isInstancedInterleavedBuffer){for(let me=0;me<V.locationSize;me++)a(V.location+me,ie.meshPerAttribute);d.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let me=0;me<V.locationSize;me++)f(V.location+me);e.bindBuffer(e.ARRAY_BUFFER,ze);for(let me=0;me<V.locationSize;me++)_(V.location+me,Be/V.locationSize,k,ye,ge*X,(Le+Be/V.locationSize*me)*X,ne)}else{if(ve.isInstancedBufferAttribute){for(let ie=0;ie<V.locationSize;ie++)a(V.location+ie,ve.meshPerAttribute);d.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ie=0;ie<V.locationSize;ie++)f(V.location+ie);e.bindBuffer(e.ARRAY_BUFFER,ze);for(let ie=0;ie<V.locationSize;ie++)_(V.location+ie,Be/V.locationSize,k,ye,Be*X,Be/V.locationSize*ie*X,ne)}}else if(W!==void 0){let ye=W[oe];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(V.location,ye);break;case 3:e.vertexAttrib3fv(V.location,ye);break;case 4:e.vertexAttrib4fv(V.location,ye);break;default:e.vertexAttrib1fv(V.location,ye)}}}}w()}function B(){R();for(let d in i){let C=i[d];for(let $ in C){let G=C[$];for(let q in G)y(G[q].object),delete G[q];delete C[$]}delete i[d]}}function A(d){if(i[d.id]===void 0)return;let C=i[d.id];for(let $ in C){let G=C[$];for(let q in G)y(G[q].object),delete G[q];delete C[$]}delete i[d.id]}function U(d){for(let C in i){let $=i[C];if($[d.id]===void 0)continue;let G=$[d.id];for(let q in G)y(G[q].object),delete G[q];delete $[d.id]}}function R(){h(),u=!0,r!==o&&(r=o,S(r.object))}function h(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:l,reset:R,resetDefaultState:h,dispose:B,releaseStatesOfGeometry:A,releaseStatesOfProgram:U,initAttributes:b,enableAttribute:f,disableUnusedAttributes:w}}function vf(e,t,n){let i;function o(S){i=S}function r(S,y){e.drawArrays(i,S,y),n.update(y,i,1)}function u(S,y,E){E!==0&&(e.drawArraysInstanced(i,S,y,E),n.update(y,i,E))}function l(S,y,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,S,0,y,0,E);let x=0;for(let L=0;L<E;L++)x+=y[L];n.update(x,i,1)}function M(S,y,E,m){if(E===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let L=0;L<S.length;L++)u(S[L],y[L],m[L]);else{x.multiDrawArraysInstancedWEBGL(i,S,0,y,0,m,0,E);let L=0;for(let b=0;b<E;b++)L+=y[b]*m[b];n.update(L,i,1)}}this.setMode=o,this.render=r,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=M}function Ef(e,t,n,i){let o;function r(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");o=e.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==It&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(U){let R=U===Ft&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==kt&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Zt&&!R)}function M(U){if(U==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let S=n.precision!==void 0?n.precision:"highp",y=M(S);y!==S&&(console.warn("THREE.WebGLRenderer:",S,"not supported, using",y,"instead."),S=y);let E=n.logarithmicDepthBuffer===!0,m=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),a=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),g=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),B=L>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:M,textureFormatReadable:u,textureTypeReadable:l,precision:S,logarithmicDepthBuffer:E,reverseDepthBuffer:m,maxTextures:x,maxVertexTextures:L,maxTextureSize:b,maxCubemapSize:f,maxAttributes:a,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:g,vertexTextures:B,maxSamples:A}}function Sf(e){let t=this,n=null,i=0,o=!1,r=!1,u=new Ti,l=new Ke,M={value:null,needsUpdate:!1};this.uniform=M,this.numPlanes=0,this.numIntersection=0,this.init=function(E,m){let x=E.length!==0||m||i!==0||o;return o=m,i=E.length,x},this.beginShadows=function(){r=!0,y(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(E,m){n=y(E,m,0)},this.setState=function(E,m,x){let L=E.clippingPlanes,b=E.clipIntersection,f=E.clipShadows,a=e.get(E);if(!o||L===null||L.length===0||r&&!f)r?y(null):S();else{let w=r?0:i,_=w*4,g=a.clippingState||null;M.value=g,g=y(L,m,_,x);for(let B=0;B!==_;++B)g[B]=n[B];a.clippingState=g,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function S(){M.value!==n&&(M.value=n,M.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function y(E,m,x,L){let b=E!==null?E.length:0,f=null;if(b!==0){if(f=M.value,L!==!0||f===null){let a=x+b*4,w=m.matrixWorldInverse;l.getNormalMatrix(w),(f===null||f.length<a)&&(f=new Float32Array(a));for(let _=0,g=x;_!==b;++_,g+=4)u.copy(E[_]).applyMatrix4(w,l),u.normal.toArray(f,g),f[g+3]=u.constant}M.value=f,M.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,f}}function Mf(e){let t=new WeakMap;function n(u,l){return l===fi?u.mapping=vn:l===ui&&(u.mapping=tn),u}function i(u){if(u&&u.isTexture){let l=u.mapping;if(l===fi||l===ui)if(t.has(u)){let M=t.get(u).texture;return n(M,u.mapping)}else{let M=u.image;if(M&&M.height>0){let S=new Ha(M.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",o),n(S.texture,u.mapping)}else return null}}return u}function o(u){let l=u.target;l.removeEventListener("dispose",o);let M=t.get(l);M!==void 0&&(t.delete(l),M.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Cn=4,za=[.125,.215,.35,.446,.526,.582],dn=20,Zr=new Ri,Wa=new Ce,jr=null,Qr=0,Jr=0,eo=!1,un=(1+Math.sqrt(5))/2,An=1/un,Xa=[new Re(-un,An,0),new Re(un,An,0),new Re(-An,0,un),new Re(An,0,un),new Re(0,un,-An),new Re(0,un,An),new Re(-1,1,-1),new Re(1,1,-1),new Re(-1,1,1),new Re(1,1,1)],Tf=new Re,wi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,o=100,r={}){let{size:u=256,position:l=Tf}=r;jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);let M=this._allocateTargets();return M.depthBuffer=!0,this._sceneToCubeUV(t,i,o,M,l),n>0&&this._blur(M,0,0,n),this._applyPMREM(M),this._cleanup(M),M}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ka(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,Qr,Jr),this._renderer.xr.enabled=eo,t.scissorTest=!1,Ci(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===vn||t.mapping===tn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ft,format:It,colorSpace:Yn,depthBuffer:!1},o=Ya(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ya(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xf(r)),this._blurMaterial=Rf(r,t,n)}return o}_compileMaterial(t){let n=new Je(this._lodPlanes[0],t);this._renderer.compile(n,Zr)}_sceneToCubeUV(t,n,i,o,r){let M=new Xt(90,1,n,i),S=[1,-1,1,1,1,1],y=[1,1,1,-1,-1,-1],E=this._renderer,m=E.autoClear,x=E.toneMapping;E.getClearColor(Wa),E.toneMapping=Wt,E.autoClear=!1;let L=new Nt({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1}),b=new Je(new on,L),f=!1,a=t.background;a?a.isColor&&(L.color.copy(a),t.background=null,f=!0):(L.color.copy(Wa),f=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(M.up.set(0,S[w],0),M.position.set(r.x,r.y,r.z),M.lookAt(r.x+y[w],r.y,r.z)):_===1?(M.up.set(0,0,S[w]),M.position.set(r.x,r.y,r.z),M.lookAt(r.x,r.y+y[w],r.z)):(M.up.set(0,S[w],0),M.position.set(r.x,r.y,r.z),M.lookAt(r.x,r.y,r.z+y[w]));let g=this._cubeSize;Ci(o,_*g,w>2?g:0,g,g),E.setRenderTarget(o),f&&E.render(b,M),E.render(t,M)}b.geometry.dispose(),b.material.dispose(),E.toneMapping=x,E.autoClear=m,t.background=a}_textureToCubeUV(t,n){let i=this._renderer,o=t.mapping===vn||t.mapping===tn;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ka());let r=o?this._cubemapMaterial:this._equirectMaterial,u=new Je(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;let M=this._cubeSize;Ci(n,0,0,3*M,2*M),i.setRenderTarget(n),i.render(u,Zr)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let o=this._lodPlanes.length;for(let r=1;r<o;r++){let u=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Xa[(o-r-1)%Xa.length];this._blur(t,r-1,r,u,l)}n.autoClear=i}_blur(t,n,i,o,r){let u=this._pingPongRenderTarget;this._halfBlur(t,u,n,i,o,"latitudinal",r),this._halfBlur(u,t,i,i,o,"longitudinal",r)}_halfBlur(t,n,i,o,r,u,l){let M=this._renderer,S=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let y=3,E=new Je(this._lodPlanes[o],S),m=S.uniforms,x=this._sizeLods[i]-1,L=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*dn-1),b=r/L,f=isFinite(r)?1+Math.floor(y*b):dn;f>dn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${dn}`);let a=[],w=0;for(let U=0;U<dn;++U){let R=U/b,h=Math.exp(-R*R/2);a.push(h),U===0?w+=h:U<f&&(w+=2*h)}for(let U=0;U<a.length;U++)a[U]=a[U]/w;m.envMap.value=t.texture,m.samples.value=f,m.weights.value=a,m.latitudinal.value=u==="latitudinal",l&&(m.poleAxis.value=l);let{_lodMax:_}=this;m.dTheta.value=L,m.mipInt.value=_-i;let g=this._sizeLods[o],B=3*g*(o>_-Cn?o-_+Cn:0),A=4*(this._cubeSize-g);Ci(n,B,A,3*g,2*g),M.setRenderTarget(n),M.render(E,Zr)}};function xf(e){let t=[],n=[],i=[],o=e,r=e-Cn+1+za.length;for(let u=0;u<r;u++){let l=Math.pow(2,o);n.push(l);let M=1/l;u>e-Cn?M=za[u-e+Cn-1]:u===0&&(M=0),i.push(M);let S=1/(l-2),y=-S,E=1+S,m=[y,y,E,y,E,E,y,y,E,E,y,E],x=6,L=6,b=3,f=2,a=1,w=new Float32Array(b*L*x),_=new Float32Array(f*L*x),g=new Float32Array(a*L*x);for(let A=0;A<x;A++){let U=A%3*2/3-1,R=A>2?0:-1,h=[U,R,0,U+2/3,R,0,U+2/3,R+1,0,U,R,0,U+2/3,R+1,0,U,R+1,0];w.set(h,b*L*A),_.set(m,f*L*A);let d=[A,A,A,A,A,A];g.set(d,a*L*A)}let B=new bt;B.setAttribute("position",new gt(w,b)),B.setAttribute("uv",new gt(_,f)),B.setAttribute("faceIndex",new gt(g,a)),t.push(B),o>Cn&&o--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ya(e,t,n){let i=new Dt(e,t,n);return i.texture.mapping=kn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ci(e,t,n,i,o){e.viewport.set(t,n,i,o),e.scissor.set(t,n,i,o)}function Rf(e,t,n){let i=new Float32Array(dn),o=new Re(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:dn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:fo(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function Ka(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fo(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function qa(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function fo(){return`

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
	`}function bf(e){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){let M=l.mapping,S=M===fi||M===ui,y=M===vn||M===tn;if(S||y){let E=t.get(l),m=E!==void 0?E.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return n===null&&(n=new wi(e)),E=S?n.fromEquirectangular(l,E):n.fromCubemap(l,E),E.texture.pmremVersion=l.pmremVersion,t.set(l,E),E.texture;if(E!==void 0)return E.texture;{let x=l.image;return S&&x&&x.height>0||y&&x&&o(x)?(n===null&&(n=new wi(e)),E=S?n.fromEquirectangular(l):n.fromCubemap(l),E.texture.pmremVersion=l.pmremVersion,t.set(l,E),l.addEventListener("dispose",r),E.texture):null}}}return l}function o(l){let M=0,S=6;for(let y=0;y<S;y++)l[y]!==void 0&&M++;return M===S}function r(l){let M=l.target;M.removeEventListener("dispose",r);let S=t.get(M);S!==void 0&&(t.delete(M),S.dispose())}function u(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Af(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return t[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let o=n(i);return o===null&&jt("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Cf(e,t,n,i){let o={},r=new WeakMap;function u(E){let m=E.target;m.index!==null&&t.remove(m.index);for(let L in m.attributes)t.remove(m.attributes[L]);m.removeEventListener("dispose",u),delete o[m.id];let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function l(E,m){return o[m.id]===!0||(m.addEventListener("dispose",u),o[m.id]=!0,n.memory.geometries++),m}function M(E){let m=E.attributes;for(let x in m)t.update(m[x],e.ARRAY_BUFFER)}function S(E){let m=[],x=E.index,L=E.attributes.position,b=0;if(x!==null){let w=x.array;b=x.version;for(let _=0,g=w.length;_<g;_+=3){let B=w[_+0],A=w[_+1],U=w[_+2];m.push(B,A,A,U,U,B)}}else if(L!==void 0){let w=L.array;b=L.version;for(let _=0,g=w.length/3-1;_<g;_+=3){let B=_+0,A=_+1,U=_+2;m.push(B,A,A,U,U,B)}}else return;let f=new(Pa(m)?Fa:Oa)(m,1);f.version=b;let a=r.get(E);a&&t.remove(a),r.set(E,f)}function y(E){let m=r.get(E);if(m){let x=E.index;x!==null&&m.version<x.version&&S(E)}else S(E);return r.get(E)}return{get:l,update:M,getWireframeAttribute:y}}function Pf(e,t,n){let i;function o(m){i=m}let r,u;function l(m){r=m.type,u=m.bytesPerElement}function M(m,x){e.drawElements(i,x,r,m*u),n.update(x,i,1)}function S(m,x,L){L!==0&&(e.drawElementsInstanced(i,x,r,m*u,L),n.update(x,i,L))}function y(m,x,L){if(L===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,m,0,L);let f=0;for(let a=0;a<L;a++)f+=x[a];n.update(f,i,1)}function E(m,x,L,b){if(L===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let a=0;a<m.length;a++)S(m[a]/u,x[a],b[a]);else{f.multiDrawElementsInstancedWEBGL(i,x,0,r,m,0,b,0,L);let a=0;for(let w=0;w<L;w++)a+=x[w]*b[w];n.update(a,i,1)}}this.setMode=o,this.setIndex=l,this.render=M,this.renderInstances=S,this.renderMultiDraw=y,this.renderMultiDrawInstances=E}function wf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,u,l){switch(n.calls++,u){case e.TRIANGLES:n.triangles+=l*(r/3);break;case e.LINES:n.lines+=l*(r/2);break;case e.LINE_STRIP:n.lines+=l*(r-1);break;case e.LINE_LOOP:n.lines+=l*r;break;case e.POINTS:n.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:i}}function yf(e,t,n){let i=new WeakMap,o=new Tt;function r(u,l,M){let S=u.morphTargetInfluences,y=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,E=y!==void 0?y.length:0,m=i.get(l);if(m===void 0||m.count!==E){let h=function(){U.dispose(),i.delete(l),l.removeEventListener("dispose",h)};m!==void 0&&m.texture.dispose();let x=l.morphAttributes.position!==void 0,L=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],a=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],_=0;x===!0&&(_=1),L===!0&&(_=2),b===!0&&(_=3);let g=l.attributes.position.count*_,B=1;g>t.maxTextureSize&&(B=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let A=new Float32Array(g*B*4*E),U=new wr(A,g,B,E);U.type=Zt,U.needsUpdate=!0;let R=_*4;for(let d=0;d<E;d++){let C=f[d],$=a[d],G=w[d],q=g*B*4*d;for(let Q=0;Q<C.count;Q++){let W=Q*R;x===!0&&(o.fromBufferAttribute(C,Q),A[q+W+0]=o.x,A[q+W+1]=o.y,A[q+W+2]=o.z,A[q+W+3]=0),L===!0&&(o.fromBufferAttribute($,Q),A[q+W+4]=o.x,A[q+W+5]=o.y,A[q+W+6]=o.z,A[q+W+7]=0),b===!0&&(o.fromBufferAttribute(G,Q),A[q+W+8]=o.x,A[q+W+9]=o.y,A[q+W+10]=o.z,A[q+W+11]=G.itemSize===4?o.w:1)}}m={count:E,texture:U,size:new He(g,B)},i.set(l,m),l.addEventListener("dispose",h)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)M.getUniforms().setValue(e,"morphTexture",u.morphTexture,n);else{let x=0;for(let b=0;b<S.length;b++)x+=S[b];let L=l.morphTargetsRelative?1:1-x;M.getUniforms().setValue(e,"morphTargetBaseInfluence",L),M.getUniforms().setValue(e,"morphTargetInfluences",S)}M.getUniforms().setValue(e,"morphTargetsTexture",m.texture,n),M.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:r}}function Df(e,t,n,i){let o=new WeakMap;function r(M){let S=i.render.frame,y=M.geometry,E=t.get(M,y);if(o.get(E)!==S&&(t.update(E),o.set(E,S)),M.isInstancedMesh&&(M.hasEventListener("dispose",l)===!1&&M.addEventListener("dispose",l),o.get(M)!==S&&(n.update(M.instanceMatrix,e.ARRAY_BUFFER),M.instanceColor!==null&&n.update(M.instanceColor,e.ARRAY_BUFFER),o.set(M,S))),M.isSkinnedMesh){let m=M.skeleton;o.get(m)!==S&&(m.update(),o.set(m,S))}return E}function u(){o=new WeakMap}function l(M){let S=M.target;S.removeEventListener("dispose",l),n.remove(S.instanceMatrix),S.instanceColor!==null&&n.remove(S.instanceColor)}return{update:r,dispose:u}}var ps=new Pr,$a=new Hr(1,1),hs=new wr,ms=new Ia,_s=new Ba,Za=[],ja=[],Qa=new Float32Array(16),Ja=new Float32Array(9),es=new Float32Array(4);function wn(e,t,n){let i=e[0];if(i<=0||i>0)return e;let o=t*n,r=Za[o];if(r===void 0&&(r=new Float32Array(o),Za[o]=r),t!==0){i.toArray(r,0);for(let u=1,l=0;u!==t;++u)l+=n,e[u].toArray(r,l)}return r}function ft(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ut(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Di(e,t){let n=ja[t];n===void 0&&(n=new Int32Array(t),ja[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Lf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Uf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2fv(this.addr,t),ut(n,t)}}function If(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ft(n,t))return;e.uniform3fv(this.addr,t),ut(n,t)}}function Nf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4fv(this.addr,t),ut(n,t)}}function Of(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ut(n,t)}else{if(ft(n,i))return;es.set(i),e.uniformMatrix2fv(this.addr,!1,es),ut(n,i)}}function Ff(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ut(n,t)}else{if(ft(n,i))return;Ja.set(i),e.uniformMatrix3fv(this.addr,!1,Ja),ut(n,i)}}function Bf(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ut(n,t)}else{if(ft(n,i))return;Qa.set(i),e.uniformMatrix4fv(this.addr,!1,Qa),ut(n,i)}}function Hf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2iv(this.addr,t),ut(n,t)}}function Vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ft(n,t))return;e.uniform3iv(this.addr,t),ut(n,t)}}function kf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4iv(this.addr,t),ut(n,t)}}function zf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2uiv(this.addr,t),ut(n,t)}}function Xf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ft(n,t))return;e.uniform3uiv(this.addr,t),ut(n,t)}}function Yf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4uiv(this.addr,t),ut(n,t)}}function Kf(e,t,n){let i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?($a.compareFunction=br,r=$a):r=ps,n.setTexture2D(t||r,o)}function qf(e,t,n){let i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(t||ms,o)}function $f(e,t,n){let i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(t||_s,o)}function Zf(e,t,n){let i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(t||hs,o)}function jf(e){switch(e){case 5126:return Lf;case 35664:return Uf;case 35665:return If;case 35666:return Nf;case 35674:return Of;case 35675:return Ff;case 35676:return Bf;case 5124:case 35670:return Hf;case 35667:case 35671:return Gf;case 35668:case 35672:return Vf;case 35669:case 35673:return kf;case 5125:return zf;case 36294:return Wf;case 36295:return Xf;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return Zf}}function Qf(e,t){e.uniform1fv(this.addr,t)}function Jf(e,t){let n=wn(t,this.size,2);e.uniform2fv(this.addr,n)}function eu(e,t){let n=wn(t,this.size,3);e.uniform3fv(this.addr,n)}function tu(e,t){let n=wn(t,this.size,4);e.uniform4fv(this.addr,n)}function nu(e,t){let n=wn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iu(e,t){let n=wn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ru(e,t){let n=wn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ou(e,t){e.uniform1iv(this.addr,t)}function au(e,t){e.uniform2iv(this.addr,t)}function su(e,t){e.uniform3iv(this.addr,t)}function lu(e,t){e.uniform4iv(this.addr,t)}function cu(e,t){e.uniform1uiv(this.addr,t)}function fu(e,t){e.uniform2uiv(this.addr,t)}function uu(e,t){e.uniform3uiv(this.addr,t)}function du(e,t){e.uniform4uiv(this.addr,t)}function pu(e,t,n){let i=this.cache,o=t.length,r=Di(n,o);ft(i,r)||(e.uniform1iv(this.addr,r),ut(i,r));for(let u=0;u!==o;++u)n.setTexture2D(t[u]||ps,r[u])}function hu(e,t,n){let i=this.cache,o=t.length,r=Di(n,o);ft(i,r)||(e.uniform1iv(this.addr,r),ut(i,r));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||ms,r[u])}function mu(e,t,n){let i=this.cache,o=t.length,r=Di(n,o);ft(i,r)||(e.uniform1iv(this.addr,r),ut(i,r));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||_s,r[u])}function _u(e,t,n){let i=this.cache,o=t.length,r=Di(n,o);ft(i,r)||(e.uniform1iv(this.addr,r),ut(i,r));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||hs,r[u])}function gu(e){switch(e){case 5126:return Qf;case 35664:return Jf;case 35665:return eu;case 35666:return tu;case 35674:return nu;case 35675:return iu;case 35676:return ru;case 5124:case 35670:return ou;case 35667:case 35671:return au;case 35668:case 35672:return su;case 35669:case 35673:return lu;case 5125:return cu;case 36294:return fu;case 36295:return uu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return pu;case 35679:case 36299:case 36307:return hu;case 35680:case 36300:case 36308:case 36293:return mu;case 36289:case 36303:case 36311:case 36292:return _u}}var no=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=jf(n.type)}},io=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=gu(n.type)}},ro=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let o=this.seq;for(let r=0,u=o.length;r!==u;++r){let l=o[r];l.setValue(t,n[l.id],i)}}},to=/(\w+)(\])?(\[|\.)?/g;function ts(e,t){e.seq.push(t),e.map[t.id]=t}function vu(e,t,n){let i=e.name,o=i.length;for(to.lastIndex=0;;){let r=to.exec(i),u=to.lastIndex,l=r[1],M=r[2]==="]",S=r[3];if(M&&(l=l|0),S===void 0||S==="["&&u+2===o){ts(n,S===void 0?new no(l,e,t):new io(l,e,t));break}else{let E=n.map[l];E===void 0&&(E=new ro(l),ts(n,E)),n=E}}}var Pn=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let r=t.getActiveUniform(n,o),u=t.getUniformLocation(n,r.name);vu(r,u,this)}}setValue(t,n,i,o){let r=this.map[n];r!==void 0&&r.setValue(t,i,o)}setOptional(t,n,i){let o=n[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,n,i,o){for(let r=0,u=n.length;r!==u;++r){let l=n[r],M=i[l.id];M.needsUpdate!==!1&&l.setValue(t,M.value,o)}}static seqWithValue(t,n){let i=[];for(let o=0,r=t.length;o!==r;++o){let u=t[o];u.id in n&&i.push(u)}return i}};function ns(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Eu=37297,Su=0;function Mu(e,t){let n=e.split(`
`),i=[],o=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let u=o;u<r;u++){let l=u+1;i.push(`${l===t?">":" "} ${l}: ${n[u]}`)}return i.join(`
`)}var is=new Ke;function Tu(e){at._getMatrix(is,at.workingColorSpace,e);let t=`mat3( ${is.elements.map(n=>n.toFixed(4))} )`;switch(at.getTransfer(e)){case Rr:return[t,"LinearTransferOETF"];case nt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function rs(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),o=e.getShaderInfoLog(t).trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let u=parseInt(r[1]);return n.toUpperCase()+`

`+o+`

`+Mu(e.getShaderSource(t),u)}else return o}function xu(e,t){let n=Tu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ru(e,t){let n;switch(t){case qo:n="Linear";break;case Vn:n="Reinhard";break;case $o:n="Cineon";break;case Zo:n="ACESFilmic";break;case Qo:n="AgX";break;case Jo:n="Neutral";break;case jo:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Pi=new Re;function bu(){at.getLuminanceCoefficients(Pi);let e=Pi.x.toFixed(4),t=Pi.y.toFixed(4),n=Pi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Au(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qn).join(`
`)}function Cu(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Pu(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){let r=e.getActiveAttrib(t,o),u=r.name,l=1;r.type===e.FLOAT_MAT2&&(l=2),r.type===e.FLOAT_MAT3&&(l=3),r.type===e.FLOAT_MAT4&&(l=4),n[u]={type:r.type,location:e.getAttribLocation(t,u),locationSize:l}}return n}function Qn(e){return e!==""}function os(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function as(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wu=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(e){return e.replace(wu,Du)}var yu=new Map;function Du(e,t){let n=ke[t];if(n===void 0){let i=yu.get(t);if(i!==void 0)n=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return oo(n)}var Lu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ss(e){return e.replace(Lu,Uu)}function Uu(e,t,n,i){let o="";for(let r=parseInt(t);r<parseInt(n);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function ls(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Iu(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===zi?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ro?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ht&&(t="SHADOWMAP_TYPE_VSM"),t}function Nu(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case vn:case tn:t="ENVMAP_TYPE_CUBE";break;case kn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ou(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case tn:t="ENVMAP_MODE_REFRACTION";break}return t}function Fu(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Xo:t="ENVMAP_BLENDING_MULTIPLY";break;case Yo:t="ENVMAP_BLENDING_MIX";break;case Ko:t="ENVMAP_BLENDING_ADD";break}return t}function Bu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Hu(e,t,n,i){let o=e.getContext(),r=n.defines,u=n.vertexShader,l=n.fragmentShader,M=Iu(n),S=Nu(n),y=Ou(n),E=Fu(n),m=Bu(n),x=Au(n),L=Cu(r),b=o.createProgram(),f,a,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L].filter(Qn).join(`
`),f.length>0&&(f+=`
`),a=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L].filter(Qn).join(`
`),a.length>0&&(a+=`
`)):(f=[ls(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+y:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+M:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qn).join(`
`),a=[ls(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+S:"",n.envMap?"#define "+y:"",n.envMap?"#define "+E:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+M:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wt?"#define TONE_MAPPING":"",n.toneMapping!==Wt?ke.tonemapping_pars_fragment:"",n.toneMapping!==Wt?Ru("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,xu("linearToOutputTexel",n.outputColorSpace),bu(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qn).join(`
`)),u=oo(u),u=os(u,n),u=as(u,n),l=oo(l),l=os(l,n),l=as(l,n),u=ss(u),l=ss(l),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,a=["#define varying in",n.glslVersion===Ar?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ar?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+a);let _=w+f+u,g=w+a+l,B=ns(o,o.VERTEX_SHADER,_),A=ns(o,o.FRAGMENT_SHADER,g);o.attachShader(b,B),o.attachShader(b,A),n.index0AttributeName!==void 0?o.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function U(C){if(e.debug.checkShaderErrors){let $=o.getProgramInfoLog(b).trim(),G=o.getShaderInfoLog(B).trim(),q=o.getShaderInfoLog(A).trim(),Q=!0,W=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,b,B,A);else{let oe=rs(o,B,"vertex"),V=rs(o,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+oe+`
`+V)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(G===""||q==="")&&(W=!1);W&&(C.diagnostics={runnable:Q,programLog:$,vertexShader:{log:G,prefix:f},fragmentShader:{log:q,prefix:a}})}o.deleteShader(B),o.deleteShader(A),R=new Pn(o,b),h=Pu(o,b)}let R;this.getUniforms=function(){return R===void 0&&U(this),R};let h;this.getAttributes=function(){return h===void 0&&U(this),h};let d=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=o.getProgramParameter(b,Eu)),d},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Su++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=A,this}var Gu=0,ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(n),r=this._getShaderStage(i),u=this._getShaderCacheForMaterial(t);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new so(t),n.set(t,i)),i}},so=class{constructor(t){this.id=Gu++,this.code=t,this.usedTimes=0}};function Vu(e,t,n,i,o,r,u){let l=new Na,M=new ao,S=new Set,y=[],E=o.logarithmicDepthBuffer,m=o.vertexTextures,x=o.precision,L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(h){return S.add(h),h===0?"uv":`uv${h}`}function f(h,d,C,$,G){let q=$.fog,Q=G.geometry,W=h.isMeshStandardMaterial?$.environment:null,oe=(h.isMeshStandardMaterial?n:t).get(h.envMap||W),V=oe&&oe.mapping===kn?oe.image.height:null,ve=L[h.type];h.precision!==null&&(x=o.getMaxPrecision(h.precision),x!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",x,"instead."));let ye=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Be=ye!==void 0?ye.length:0,We=0;Q.morphAttributes.position!==void 0&&(We=1),Q.morphAttributes.normal!==void 0&&(We=2),Q.morphAttributes.color!==void 0&&(We=3);let ze,k,X,ne;if(ve){let $e=zt[ve];ze=$e.vertexShader,k=$e.fragmentShader}else ze=h.vertexShader,k=h.fragmentShader,M.update(h),X=M.getVertexShaderID(h),ne=M.getFragmentShaderID(h);let ie=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,me=G.isBatchedMesh===!0,Ue=!!h.map,Ge=!!h.matcap,Ne=!!oe,v=!!h.aoMap,st=!!h.lightMap,Oe=!!h.bumpMap,Ve=!!h.normalMap,Te=!!h.displacementMap,Xe=!!h.emissiveMap,pe=!!h.metalnessMap,p=!!h.roughnessMap,s=h.anisotropy>0,I=h.clearcoat>0,Z=h.dispersion>0,j=h.iridescence>0,Y=h.sheen>0,Me=h.transmission>0,le=s&&!!h.anisotropyMap,de=I&&!!h.clearcoatMap,J=I&&!!h.clearcoatNormalMap,N=I&&!!h.clearcoatRoughnessMap,z=j&&!!h.iridescenceMap,ee=j&&!!h.iridescenceThicknessMap,Ee=Y&&!!h.sheenColorMap,ae=Y&&!!h.sheenRoughnessMap,Se=!!h.specularMap,xe=!!h.specularColorMap,Pe=!!h.specularIntensityMap,T=Me&&!!h.transmissionMap,re=Me&&!!h.thicknessMap,H=!!h.gradientMap,K=!!h.alphaMap,ce=h.alphaTest>0,fe=!!h.alphaHash,De=!!h.extensions,it=Wt;h.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(it=e.toneMapping);let lt={shaderID:ve,shaderType:h.type,shaderName:h.name,vertexShader:ze,fragmentShader:k,defines:h.defines,customVertexShaderID:X,customFragmentShaderID:ne,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:x,batching:me,batchingColor:me&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Yn,alphaToCoverage:!!h.alphaToCoverage,map:Ue,matcap:Ge,envMap:Ne,envMapMode:Ne&&oe.mapping,envMapCubeUVHeight:V,aoMap:v,lightMap:st,bumpMap:Oe,normalMap:Ve,displacementMap:m&&Te,emissiveMap:Xe,normalMapObjectSpace:Ve&&h.normalMapType===_a,normalMapTangentSpace:Ve&&h.normalMapType===ma,metalnessMap:pe,roughnessMap:p,anisotropy:s,anisotropyMap:le,clearcoat:I,clearcoatMap:de,clearcoatNormalMap:J,clearcoatRoughnessMap:N,dispersion:Z,iridescence:j,iridescenceMap:z,iridescenceThicknessMap:ee,sheen:Y,sheenColorMap:Ee,sheenRoughnessMap:ae,specularMap:Se,specularColorMap:xe,specularIntensityMap:Pe,transmission:Me,transmissionMap:T,thicknessMap:re,gradientMap:H,opaque:h.transparent===!1&&h.blending===Hn&&h.alphaToCoverage===!1,alphaMap:K,alphaTest:ce,alphaHash:fe,combine:h.combine,mapUv:Ue&&b(h.map.channel),aoMapUv:v&&b(h.aoMap.channel),lightMapUv:st&&b(h.lightMap.channel),bumpMapUv:Oe&&b(h.bumpMap.channel),normalMapUv:Ve&&b(h.normalMap.channel),displacementMapUv:Te&&b(h.displacementMap.channel),emissiveMapUv:Xe&&b(h.emissiveMap.channel),metalnessMapUv:pe&&b(h.metalnessMap.channel),roughnessMapUv:p&&b(h.roughnessMap.channel),anisotropyMapUv:le&&b(h.anisotropyMap.channel),clearcoatMapUv:de&&b(h.clearcoatMap.channel),clearcoatNormalMapUv:J&&b(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&b(h.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&b(h.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&b(h.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&b(h.sheenColorMap.channel),sheenRoughnessMapUv:ae&&b(h.sheenRoughnessMap.channel),specularMapUv:Se&&b(h.specularMap.channel),specularColorMapUv:xe&&b(h.specularColorMap.channel),specularIntensityMapUv:Pe&&b(h.specularIntensityMap.channel),transmissionMapUv:T&&b(h.transmissionMap.channel),thicknessMapUv:re&&b(h.thicknessMap.channel),alphaMapUv:K&&b(h.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ve||s),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Q.attributes.uv&&(Ue||K),fog:!!q,useFog:h.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:h.flatShading===!0,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:E,reverseDepthBuffer:ge,skinning:G.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:We,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:Ue&&h.map.isVideoTexture===!0&&at.getTransfer(h.map.colorSpace)===nt,decodeVideoTextureEmissive:Xe&&h.emissiveMap.isVideoTexture===!0&&at.getTransfer(h.emissiveMap.colorSpace)===nt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Mt,flipSided:h.side===yt,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:De&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&h.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return lt.vertexUv1s=S.has(1),lt.vertexUv2s=S.has(2),lt.vertexUv3s=S.has(3),S.clear(),lt}function a(h){let d=[];if(h.shaderID?d.push(h.shaderID):(d.push(h.customVertexShaderID),d.push(h.customFragmentShaderID)),h.defines!==void 0)for(let C in h.defines)d.push(C),d.push(h.defines[C]);return h.isRawShaderMaterial===!1&&(w(d,h),_(d,h),d.push(e.outputColorSpace)),d.push(h.customProgramCacheKey),d.join()}function w(h,d){h.push(d.precision),h.push(d.outputColorSpace),h.push(d.envMapMode),h.push(d.envMapCubeUVHeight),h.push(d.mapUv),h.push(d.alphaMapUv),h.push(d.lightMapUv),h.push(d.aoMapUv),h.push(d.bumpMapUv),h.push(d.normalMapUv),h.push(d.displacementMapUv),h.push(d.emissiveMapUv),h.push(d.metalnessMapUv),h.push(d.roughnessMapUv),h.push(d.anisotropyMapUv),h.push(d.clearcoatMapUv),h.push(d.clearcoatNormalMapUv),h.push(d.clearcoatRoughnessMapUv),h.push(d.iridescenceMapUv),h.push(d.iridescenceThicknessMapUv),h.push(d.sheenColorMapUv),h.push(d.sheenRoughnessMapUv),h.push(d.specularMapUv),h.push(d.specularColorMapUv),h.push(d.specularIntensityMapUv),h.push(d.transmissionMapUv),h.push(d.thicknessMapUv),h.push(d.combine),h.push(d.fogExp2),h.push(d.sizeAttenuation),h.push(d.morphTargetsCount),h.push(d.morphAttributeCount),h.push(d.numDirLights),h.push(d.numPointLights),h.push(d.numSpotLights),h.push(d.numSpotLightMaps),h.push(d.numHemiLights),h.push(d.numRectAreaLights),h.push(d.numDirLightShadows),h.push(d.numPointLightShadows),h.push(d.numSpotLightShadows),h.push(d.numSpotLightShadowsWithMaps),h.push(d.numLightProbes),h.push(d.shadowMapType),h.push(d.toneMapping),h.push(d.numClippingPlanes),h.push(d.numClipIntersection),h.push(d.depthPacking)}function _(h,d){l.disableAll(),d.supportsVertexTextures&&l.enable(0),d.instancing&&l.enable(1),d.instancingColor&&l.enable(2),d.instancingMorph&&l.enable(3),d.matcap&&l.enable(4),d.envMap&&l.enable(5),d.normalMapObjectSpace&&l.enable(6),d.normalMapTangentSpace&&l.enable(7),d.clearcoat&&l.enable(8),d.iridescence&&l.enable(9),d.alphaTest&&l.enable(10),d.vertexColors&&l.enable(11),d.vertexAlphas&&l.enable(12),d.vertexUv1s&&l.enable(13),d.vertexUv2s&&l.enable(14),d.vertexUv3s&&l.enable(15),d.vertexTangents&&l.enable(16),d.anisotropy&&l.enable(17),d.alphaHash&&l.enable(18),d.batching&&l.enable(19),d.dispersion&&l.enable(20),d.batchingColor&&l.enable(21),h.push(l.mask),l.disableAll(),d.fog&&l.enable(0),d.useFog&&l.enable(1),d.flatShading&&l.enable(2),d.logarithmicDepthBuffer&&l.enable(3),d.reverseDepthBuffer&&l.enable(4),d.skinning&&l.enable(5),d.morphTargets&&l.enable(6),d.morphNormals&&l.enable(7),d.morphColors&&l.enable(8),d.premultipliedAlpha&&l.enable(9),d.shadowMapEnabled&&l.enable(10),d.doubleSided&&l.enable(11),d.flipSided&&l.enable(12),d.useDepthPacking&&l.enable(13),d.dithering&&l.enable(14),d.transmission&&l.enable(15),d.sheen&&l.enable(16),d.opaque&&l.enable(17),d.pointsUvs&&l.enable(18),d.decodeVideoTexture&&l.enable(19),d.decodeVideoTextureEmissive&&l.enable(20),d.alphaToCoverage&&l.enable(21),h.push(l.mask)}function g(h){let d=L[h.type],C;if(d){let $=zt[d];C=an.clone($.uniforms)}else C=h.uniforms;return C}function B(h,d){let C;for(let $=0,G=y.length;$<G;$++){let q=y[$];if(q.cacheKey===d){C=q,++C.usedTimes;break}}return C===void 0&&(C=new Hu(e,d,h,r),y.push(C)),C}function A(h){if(--h.usedTimes===0){let d=y.indexOf(h);y[d]=y[y.length-1],y.pop(),h.destroy()}}function U(h){M.remove(h)}function R(){M.dispose()}return{getParameters:f,getProgramCacheKey:a,getUniforms:g,acquireProgram:B,releaseProgram:A,releaseShaderCache:U,programs:y,dispose:R}}function ku(){let e=new WeakMap;function t(u){return e.has(u)}function n(u){let l=e.get(u);return l===void 0&&(l={},e.set(u,l)),l}function i(u){e.delete(u)}function o(u,l,M){e.get(u)[l]=M}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:o,dispose:r}}function zu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function cs(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function fs(){let e=[],t=0,n=[],i=[],o=[];function r(){t=0,n.length=0,i.length=0,o.length=0}function u(E,m,x,L,b,f){let a=e[t];return a===void 0?(a={id:E.id,object:E,geometry:m,material:x,groupOrder:L,renderOrder:E.renderOrder,z:b,group:f},e[t]=a):(a.id=E.id,a.object=E,a.geometry=m,a.material=x,a.groupOrder=L,a.renderOrder=E.renderOrder,a.z=b,a.group=f),t++,a}function l(E,m,x,L,b,f){let a=u(E,m,x,L,b,f);x.transmission>0?i.push(a):x.transparent===!0?o.push(a):n.push(a)}function M(E,m,x,L,b,f){let a=u(E,m,x,L,b,f);x.transmission>0?i.unshift(a):x.transparent===!0?o.unshift(a):n.unshift(a)}function S(E,m){n.length>1&&n.sort(E||zu),i.length>1&&i.sort(m||cs),o.length>1&&o.sort(m||cs)}function y(){for(let E=t,m=e.length;E<m;E++){let x=e[E];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:o,init:r,push:l,unshift:M,finish:y,sort:S}}function Wu(){let e=new WeakMap;function t(i,o){let r=e.get(i),u;return r===void 0?(u=new fs,e.set(i,[u])):o>=r.length?(u=new fs,r.push(u)):u=r[o],u}function n(){e=new WeakMap}return{get:t,dispose:n}}function Xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Re,color:new Ce};break;case"SpotLight":n={position:new Re,direction:new Re,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Re,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Re,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":n={color:new Ce,position:new Re,halfWidth:new Re,halfHeight:new Re};break}return e[t.id]=n,n}}}function Yu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Ku=0;function qu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function $u(e){let t=new Xu,n=Yu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let S=0;S<9;S++)i.probe.push(new Re);let o=new Re,r=new rn,u=new rn;function l(S){let y=0,E=0,m=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let x=0,L=0,b=0,f=0,a=0,w=0,_=0,g=0,B=0,A=0,U=0;S.sort(qu);for(let h=0,d=S.length;h<d;h++){let C=S[h],$=C.color,G=C.intensity,q=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)y+=$.r*G,E+=$.g*G,m+=$.b*G;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],G);U++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let oe=C.shadow,V=n.get(C);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,i.directionalShadow[x]=V,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=C.shadow.matrix,w++}i.directional[x]=W,x++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy($).multiplyScalar(G),W.distance=q,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[b]=W;let oe=C.shadow;if(C.map&&(i.spotLightMap[B]=C.map,B++,oe.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[b]=oe.matrix,C.castShadow){let V=n.get(C);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,i.spotShadow[b]=V,i.spotShadowMap[b]=Q,g++}b++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy($).multiplyScalar(G),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[f]=W,f++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let oe=C.shadow,V=n.get(C);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,V.shadowCameraNear=oe.camera.near,V.shadowCameraFar=oe.camera.far,i.pointShadow[L]=V,i.pointShadowMap[L]=Q,i.pointShadowMatrix[L]=C.shadow.matrix,_++}i.point[L]=W,L++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(G),W.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[a]=W,a++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=y,i.ambient[1]=E,i.ambient[2]=m;let R=i.hash;(R.directionalLength!==x||R.pointLength!==L||R.spotLength!==b||R.rectAreaLength!==f||R.hemiLength!==a||R.numDirectionalShadows!==w||R.numPointShadows!==_||R.numSpotShadows!==g||R.numSpotMaps!==B||R.numLightProbes!==U)&&(i.directional.length=x,i.spot.length=b,i.rectArea.length=f,i.point.length=L,i.hemi.length=a,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=g+B-A,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=U,R.directionalLength=x,R.pointLength=L,R.spotLength=b,R.rectAreaLength=f,R.hemiLength=a,R.numDirectionalShadows=w,R.numPointShadows=_,R.numSpotShadows=g,R.numSpotMaps=B,R.numLightProbes=U,i.version=Ku++)}function M(S,y){let E=0,m=0,x=0,L=0,b=0,f=y.matrixWorldInverse;for(let a=0,w=S.length;a<w;a++){let _=S[a];if(_.isDirectionalLight){let g=i.directional[E];g.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(o),g.direction.transformDirection(f),E++}else if(_.isSpotLight){let g=i.spot[x];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(o),g.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let g=i.rectArea[L];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(f),u.identity(),r.copy(_.matrixWorld),r.premultiply(f),u.extractRotation(r),g.halfWidth.set(_.width*.5,0,0),g.halfHeight.set(0,_.height*.5,0),g.halfWidth.applyMatrix4(u),g.halfHeight.applyMatrix4(u),L++}else if(_.isPointLight){let g=i.point[m];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(f),m++}else if(_.isHemisphereLight){let g=i.hemi[b];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(f),b++}}}return{setup:l,setupView:M,state:i}}function us(e){let t=new $u(e),n=[],i=[];function o(y){S.camera=y,n.length=0,i.length=0}function r(y){n.push(y)}function u(y){i.push(y)}function l(){t.setup(n)}function M(y){t.setupView(n,y)}let S={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:S,setupLights:l,setupLightsView:M,pushLight:r,pushShadow:u}}function Zu(e){let t=new WeakMap;function n(o,r=0){let u=t.get(o),l;return u===void 0?(l=new us(e),t.set(o,[l])):r>=u.length?(l=new us(e),u.push(l)):l=u[r],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var ju=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qu=`uniform sampler2D shadow_pass;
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
}`;function Ju(e,t,n){let i=new Or,o=new He,r=new He,u=new Tt,l=new Ga({depthPacking:ha}),M=new Va,S={},y=n.maxTextureSize,E={[_n]:yt,[yt]:_n,[Mt]:Mt},m=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:ju,fragmentShader:Qu}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let L=new bt;L.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Je(L,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zi;let a=this.type;this.render=function(A,U,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let h=e.getRenderTarget(),d=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),$=e.state;$.setBlending(Gt),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let G=a!==Ht&&this.type===Ht,q=a===Ht&&this.type!==Ht;for(let Q=0,W=A.length;Q<W;Q++){let oe=A[Q],V=oe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);let ve=V.getFrameExtents();if(o.multiply(ve),r.copy(V.mapSize),(o.x>y||o.y>y)&&(o.x>y&&(r.x=Math.floor(y/ve.x),o.x=r.x*ve.x,V.mapSize.x=r.x),o.y>y&&(r.y=Math.floor(y/ve.y),o.y=r.y*ve.y,V.mapSize.y=r.y)),V.map===null||G===!0||q===!0){let Be=this.type!==Ht?{minFilter:En,magFilter:En}:{};V.map!==null&&V.map.dispose(),V.map=new Dt(o.x,o.y,Be),V.map.texture.name=oe.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();let ye=V.getViewportCount();for(let Be=0;Be<ye;Be++){let We=V.getViewport(Be);u.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),$.viewport(u),V.updateMatrices(oe,Be),i=V.getFrustum(),g(U,R,V.camera,oe,this.type)}V.isPointLightShadow!==!0&&this.type===Ht&&w(V,R),V.needsUpdate=!1}a=this.type,f.needsUpdate=!1,e.setRenderTarget(h,d,C)};function w(A,U){let R=t.update(b);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dt(o.x,o.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(U,null,R,m,b,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value=A.mapSize,x.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(U,null,R,x,b,null)}function _(A,U,R,h){let d=null,C=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)d=C;else if(d=R.isPointLight===!0?M:l,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let $=d.uuid,G=U.uuid,q=S[$];q===void 0&&(q={},S[$]=q);let Q=q[G];Q===void 0&&(Q=d.clone(),q[G]=Q,U.addEventListener("dispose",B)),d=Q}if(d.visible=U.visible,d.wireframe=U.wireframe,h===Ht?d.side=U.shadowSide!==null?U.shadowSide:U.side:d.side=U.shadowSide!==null?U.shadowSide:E[U.side],d.alphaMap=U.alphaMap,d.alphaTest=U.alphaTest,d.map=U.map,d.clipShadows=U.clipShadows,d.clippingPlanes=U.clippingPlanes,d.clipIntersection=U.clipIntersection,d.displacementMap=U.displacementMap,d.displacementScale=U.displacementScale,d.displacementBias=U.displacementBias,d.wireframeLinewidth=U.wireframeLinewidth,d.linewidth=U.linewidth,R.isPointLight===!0&&d.isMeshDistanceMaterial===!0){let $=e.properties.get(d);$.light=R}return d}function g(A,U,R,h,d){if(A.visible===!1)return;if(A.layers.test(U.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&d===Ht)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let G=t.update(A),q=A.material;if(Array.isArray(q)){let Q=G.groups;for(let W=0,oe=Q.length;W<oe;W++){let V=Q[W],ve=q[V.materialIndex];if(ve&&ve.visible){let ye=_(A,ve,h,d);A.onBeforeShadow(e,A,U,R,G,ye,V),e.renderBufferDirect(R,null,G,ye,A,V),A.onAfterShadow(e,A,U,R,G,ye,V)}}}else if(q.visible){let Q=_(A,q,h,d);A.onBeforeShadow(e,A,U,R,G,Q,null),e.renderBufferDirect(R,null,G,Q,A,null),A.onAfterShadow(e,A,U,R,G,Q,null)}}let $=A.children;for(let G=0,q=$.length;G<q;G++)g($[G],U,R,h,d)}function B(A){A.target.removeEventListener("dispose",B);for(let R in S){let h=S[R],d=A.target.uuid;d in h&&(h[d].dispose(),delete h[d])}}}var ed={[ii]:ri,[oi]:li,[ai]:ci,[Gn]:si,[ri]:ii,[li]:oi,[ci]:ai,[si]:Gn};function td(e,t){function n(){let T=!1,re=new Tt,H=null,K=new Tt(0,0,0,0);return{setMask:function(ce){H!==ce&&!T&&(e.colorMask(ce,ce,ce,ce),H=ce)},setLocked:function(ce){T=ce},setClear:function(ce,fe,De,it,lt){lt===!0&&(ce*=it,fe*=it,De*=it),re.set(ce,fe,De,it),K.equals(re)===!1&&(e.clearColor(ce,fe,De,it),K.copy(re))},reset:function(){T=!1,H=null,K.set(-1,0,0,0)}}}function i(){let T=!1,re=!1,H=null,K=null,ce=null;return{setReversed:function(fe){if(re!==fe){let De=t.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);let it=ce;ce=null,this.setClear(it)}re=fe},getReversed:function(){return re},setTest:function(fe){fe?ie(e.DEPTH_TEST):ge(e.DEPTH_TEST)},setMask:function(fe){H!==fe&&!T&&(e.depthMask(fe),H=fe)},setFunc:function(fe){if(re&&(fe=ed[fe]),K!==fe){switch(fe){case ii:e.depthFunc(e.NEVER);break;case ri:e.depthFunc(e.ALWAYS);break;case oi:e.depthFunc(e.LESS);break;case Gn:e.depthFunc(e.LEQUAL);break;case ai:e.depthFunc(e.EQUAL);break;case si:e.depthFunc(e.GEQUAL);break;case li:e.depthFunc(e.GREATER);break;case ci:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}K=fe}},setLocked:function(fe){T=fe},setClear:function(fe){ce!==fe&&(re&&(fe=1-fe),e.clearDepth(fe),ce=fe)},reset:function(){T=!1,H=null,K=null,ce=null,re=!1}}}function o(){let T=!1,re=null,H=null,K=null,ce=null,fe=null,De=null,it=null,lt=null;return{setTest:function($e){T||($e?ie(e.STENCIL_TEST):ge(e.STENCIL_TEST))},setMask:function($e){re!==$e&&!T&&(e.stencilMask($e),re=$e)},setFunc:function($e,mt,be){(H!==$e||K!==mt||ce!==be)&&(e.stencilFunc($e,mt,be),H=$e,K=mt,ce=be)},setOp:function($e,mt,be){(fe!==$e||De!==mt||it!==be)&&(e.stencilOp($e,mt,be),fe=$e,De=mt,it=be)},setLocked:function($e){T=$e},setClear:function($e){lt!==$e&&(e.clearStencil($e),lt=$e)},reset:function(){T=!1,re=null,H=null,K=null,ce=null,fe=null,De=null,it=null,lt=null}}}let r=new n,u=new i,l=new o,M=new WeakMap,S=new WeakMap,y={},E={},m=new WeakMap,x=[],L=null,b=!1,f=null,a=null,w=null,_=null,g=null,B=null,A=null,U=new Ce(0,0,0),R=0,h=!1,d=null,C=null,$=null,G=null,q=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,oe=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=oe>=1):V.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=oe>=2);let ve=null,ye={},Be=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),ze=new Tt().fromArray(Be),k=new Tt().fromArray(We);function X(T,re,H,K){let ce=new Uint8Array(4),fe=e.createTexture();e.bindTexture(T,fe),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let De=0;De<H;De++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(re,0,e.RGBA,1,1,K,0,e.RGBA,e.UNSIGNED_BYTE,ce):e.texImage2D(re+De,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ce);return fe}let ne={};ne[e.TEXTURE_2D]=X(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=X(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=X(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=X(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),u.setClear(1),l.setClear(0),ie(e.DEPTH_TEST),u.setFunc(Gn),Oe(!1),Ve(ki),ie(e.CULL_FACE),v(Gt);function ie(T){y[T]!==!0&&(e.enable(T),y[T]=!0)}function ge(T){y[T]!==!1&&(e.disable(T),y[T]=!1)}function Le(T,re){return E[T]!==re?(e.bindFramebuffer(T,re),E[T]=re,T===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=re),T===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=re),!0):!1}function me(T,re){let H=x,K=!1;if(T){H=m.get(re),H===void 0&&(H=[],m.set(re,H));let ce=T.textures;if(H.length!==ce.length||H[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,De=ce.length;fe<De;fe++)H[fe]=e.COLOR_ATTACHMENT0+fe;H.length=ce.length,K=!0}}else H[0]!==e.BACK&&(H[0]=e.BACK,K=!0);K&&e.drawBuffers(H)}function Ue(T){return L!==T?(e.useProgram(T),L=T,!0):!1}let Ge={[gn]:e.FUNC_ADD,[Ao]:e.FUNC_SUBTRACT,[Co]:e.FUNC_REVERSE_SUBTRACT};Ge[Po]=e.MIN,Ge[wo]=e.MAX;let Ne={[yo]:e.ZERO,[Do]:e.ONE,[Lo]:e.SRC_COLOR,[Io]:e.SRC_ALPHA,[Go]:e.SRC_ALPHA_SATURATE,[Bo]:e.DST_COLOR,[Oo]:e.DST_ALPHA,[Uo]:e.ONE_MINUS_SRC_COLOR,[No]:e.ONE_MINUS_SRC_ALPHA,[Ho]:e.ONE_MINUS_DST_COLOR,[Fo]:e.ONE_MINUS_DST_ALPHA,[Vo]:e.CONSTANT_COLOR,[ko]:e.ONE_MINUS_CONSTANT_COLOR,[zo]:e.CONSTANT_ALPHA,[Wo]:e.ONE_MINUS_CONSTANT_ALPHA};function v(T,re,H,K,ce,fe,De,it,lt,$e){if(T===Gt){b===!0&&(ge(e.BLEND),b=!1);return}if(b===!1&&(ie(e.BLEND),b=!0),T!==bo){if(T!==f||$e!==h){if((a!==gn||g!==gn)&&(e.blendEquation(e.FUNC_ADD),a=gn,g=gn),$e)switch(T){case Hn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case en:e.blendFunc(e.ONE,e.ONE);break;case Wi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xi:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Hn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case en:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Wi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xi:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}w=null,_=null,B=null,A=null,U.set(0,0,0),R=0,f=T,h=$e}return}ce=ce||re,fe=fe||H,De=De||K,(re!==a||ce!==g)&&(e.blendEquationSeparate(Ge[re],Ge[ce]),a=re,g=ce),(H!==w||K!==_||fe!==B||De!==A)&&(e.blendFuncSeparate(Ne[H],Ne[K],Ne[fe],Ne[De]),w=H,_=K,B=fe,A=De),(it.equals(U)===!1||lt!==R)&&(e.blendColor(it.r,it.g,it.b,lt),U.copy(it),R=lt),f=T,h=!1}function st(T,re){T.side===Mt?ge(e.CULL_FACE):ie(e.CULL_FACE);let H=T.side===yt;re&&(H=!H),Oe(H),T.blending===Hn&&T.transparent===!1?v(Gt):v(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),u.setFunc(T.depthFunc),u.setTest(T.depthTest),u.setMask(T.depthWrite),r.setMask(T.colorWrite);let K=T.stencilWrite;l.setTest(K),K&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Xe(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(T){d!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),d=T)}function Ve(T){T!==To?(ie(e.CULL_FACE),T!==C&&(T===ki?e.cullFace(e.BACK):T===xo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ge(e.CULL_FACE),C=T}function Te(T){T!==$&&(W&&e.lineWidth(T),$=T)}function Xe(T,re,H){T?(ie(e.POLYGON_OFFSET_FILL),(G!==re||q!==H)&&(e.polygonOffset(re,H),G=re,q=H)):ge(e.POLYGON_OFFSET_FILL)}function pe(T){T?ie(e.SCISSOR_TEST):ge(e.SCISSOR_TEST)}function p(T){T===void 0&&(T=e.TEXTURE0+Q-1),ve!==T&&(e.activeTexture(T),ve=T)}function s(T,re,H){H===void 0&&(ve===null?H=e.TEXTURE0+Q-1:H=ve);let K=ye[H];K===void 0&&(K={type:void 0,texture:void 0},ye[H]=K),(K.type!==T||K.texture!==re)&&(ve!==H&&(e.activeTexture(H),ve=H),e.bindTexture(T,re||ne[T]),K.type=T,K.texture=re)}function I(){let T=ye[ve];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Z(){try{e.compressedTexImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Y(){try{e.texSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Me(){try{e.texSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function le(){try{e.compressedTexSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function de(){try{e.compressedTexSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function J(){try{e.texStorage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function N(){try{e.texStorage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function z(){try{e.texImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ee(){try{e.texImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ee(T){ze.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),ze.copy(T))}function ae(T){k.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),k.copy(T))}function Se(T,re){let H=S.get(re);H===void 0&&(H=new WeakMap,S.set(re,H));let K=H.get(T);K===void 0&&(K=e.getUniformBlockIndex(re,T.name),H.set(T,K))}function xe(T,re){let K=S.get(re).get(T);M.get(re)!==K&&(e.uniformBlockBinding(re,K,T.__bindingPointIndex),M.set(re,K))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),y={},ve=null,ye={},E={},m=new WeakMap,x=[],L=null,b=!1,f=null,a=null,w=null,_=null,g=null,B=null,A=null,U=new Ce(0,0,0),R=0,h=!1,d=null,C=null,$=null,G=null,q=null,ze.set(0,0,e.canvas.width,e.canvas.height),k.set(0,0,e.canvas.width,e.canvas.height),r.reset(),u.reset(),l.reset()}return{buffers:{color:r,depth:u,stencil:l},enable:ie,disable:ge,bindFramebuffer:Le,drawBuffers:me,useProgram:Ue,setBlending:v,setMaterial:st,setFlipSided:Oe,setCullFace:Ve,setLineWidth:Te,setPolygonOffset:Xe,setScissorTest:pe,activeTexture:p,bindTexture:s,unbindTexture:I,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:z,texImage3D:ee,updateUBOMapping:Se,uniformBlockBinding:xe,texStorage2D:J,texStorage3D:N,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:le,compressedTexSubImage3D:de,scissor:Ee,viewport:ae,reset:Pe}}function nd(e,t,n,i,o,r,u){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,M=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),S=new He,y=new WeakMap,E,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(p,s){return x?new OffscreenCanvas(p,s):wa("canvas")}function b(p,s,I){let Z=1,j=pe(p);if((j.width>I||j.height>I)&&(Z=I/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){let Y=Math.floor(Z*j.width),Me=Math.floor(Z*j.height);E===void 0&&(E=L(Y,Me));let le=s?L(Y,Me):E;return le.width=Y,le.height=Me,le.getContext("2d").drawImage(p,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Me+")."),le}else return"data"in p&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),p;return p}function f(p){return p.generateMipmaps}function a(p){e.generateMipmap(p)}function w(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(p,s,I,Z,j=!1){if(p!==null){if(e[p]!==void 0)return e[p];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let Y=s;if(s===e.RED&&(I===e.FLOAT&&(Y=e.R32F),I===e.HALF_FLOAT&&(Y=e.R16F),I===e.UNSIGNED_BYTE&&(Y=e.R8)),s===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.R8UI),I===e.UNSIGNED_SHORT&&(Y=e.R16UI),I===e.UNSIGNED_INT&&(Y=e.R32UI),I===e.BYTE&&(Y=e.R8I),I===e.SHORT&&(Y=e.R16I),I===e.INT&&(Y=e.R32I)),s===e.RG&&(I===e.FLOAT&&(Y=e.RG32F),I===e.HALF_FLOAT&&(Y=e.RG16F),I===e.UNSIGNED_BYTE&&(Y=e.RG8)),s===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RG8UI),I===e.UNSIGNED_SHORT&&(Y=e.RG16UI),I===e.UNSIGNED_INT&&(Y=e.RG32UI),I===e.BYTE&&(Y=e.RG8I),I===e.SHORT&&(Y=e.RG16I),I===e.INT&&(Y=e.RG32I)),s===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),I===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),I===e.UNSIGNED_INT&&(Y=e.RGB32UI),I===e.BYTE&&(Y=e.RGB8I),I===e.SHORT&&(Y=e.RGB16I),I===e.INT&&(Y=e.RGB32I)),s===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),I===e.UNSIGNED_INT&&(Y=e.RGBA32UI),I===e.BYTE&&(Y=e.RGBA8I),I===e.SHORT&&(Y=e.RGBA16I),I===e.INT&&(Y=e.RGBA32I)),s===e.RGB&&I===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),s===e.RGBA){let Me=j?Rr:at.getTransfer(Z);I===e.FLOAT&&(Y=e.RGBA32F),I===e.HALF_FLOAT&&(Y=e.RGBA16F),I===e.UNSIGNED_BYTE&&(Y=Me===nt?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(p,s){let I;return p?s===null||s===Mn||s===Tn?I=e.DEPTH24_STENCIL8:s===Zt?I=e.DEPTH32F_STENCIL8:s===Wn&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===Mn||s===Tn?I=e.DEPTH_COMPONENT24:s===Zt?I=e.DEPTH_COMPONENT32F:s===Wn&&(I=e.DEPTH_COMPONENT16),I}function B(p,s){return f(p)===!0||p.isFramebufferTexture&&p.minFilter!==En&&p.minFilter!==Vt?Math.log2(Math.max(s.width,s.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?s.mipmaps.length:1}function A(p){let s=p.target;s.removeEventListener("dispose",A),R(s),s.isVideoTexture&&y.delete(s)}function U(p){let s=p.target;s.removeEventListener("dispose",U),d(s)}function R(p){let s=i.get(p);if(s.__webglInit===void 0)return;let I=p.source,Z=m.get(I);if(Z){let j=Z[s.__cacheKey];j.usedTimes--,j.usedTimes===0&&h(p),Object.keys(Z).length===0&&m.delete(I)}i.remove(p)}function h(p){let s=i.get(p);e.deleteTexture(s.__webglTexture);let I=p.source,Z=m.get(I);delete Z[s.__cacheKey],u.memory.textures--}function d(p){let s=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(s.__webglFramebuffer[Z]))for(let j=0;j<s.__webglFramebuffer[Z].length;j++)e.deleteFramebuffer(s.__webglFramebuffer[Z][j]);else e.deleteFramebuffer(s.__webglFramebuffer[Z]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[Z])}else{if(Array.isArray(s.__webglFramebuffer))for(let Z=0;Z<s.__webglFramebuffer.length;Z++)e.deleteFramebuffer(s.__webglFramebuffer[Z]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let Z=0;Z<s.__webglColorRenderbuffer.length;Z++)s.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[Z]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}let I=p.textures;for(let Z=0,j=I.length;Z<j;Z++){let Y=i.get(I[Z]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),u.memory.textures--),i.remove(I[Z])}i.remove(p)}let C=0;function $(){C=0}function G(){let p=C;return p>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+o.maxTextures),C+=1,p}function q(p){let s=[];return s.push(p.wrapS),s.push(p.wrapT),s.push(p.wrapR||0),s.push(p.magFilter),s.push(p.minFilter),s.push(p.anisotropy),s.push(p.internalFormat),s.push(p.format),s.push(p.type),s.push(p.generateMipmaps),s.push(p.premultiplyAlpha),s.push(p.flipY),s.push(p.unpackAlignment),s.push(p.colorSpace),s.join()}function Q(p,s){let I=i.get(p);if(p.isVideoTexture&&Te(p),p.isRenderTargetTexture===!1&&p.version>0&&I.__version!==p.version){let Z=p.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(I,p,s);return}}n.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+s)}function W(p,s){let I=i.get(p);if(p.version>0&&I.__version!==p.version){k(I,p,s);return}n.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+s)}function oe(p,s){let I=i.get(p);if(p.version>0&&I.__version!==p.version){k(I,p,s);return}n.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+s)}function V(p,s){let I=i.get(p);if(p.version>0&&I.__version!==p.version){X(I,p,s);return}n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+s)}let ve={[ea]:e.REPEAT,[ta]:e.CLAMP_TO_EDGE,[na]:e.MIRRORED_REPEAT},ye={[En]:e.NEAREST,[ia]:e.NEAREST_MIPMAP_NEAREST,[zn]:e.NEAREST_MIPMAP_LINEAR,[Vt]:e.LINEAR,[di]:e.LINEAR_MIPMAP_NEAREST,[Sn]:e.LINEAR_MIPMAP_LINEAR},Be={[va]:e.NEVER,[Ra]:e.ALWAYS,[Ea]:e.LESS,[br]:e.LEQUAL,[Sa]:e.EQUAL,[xa]:e.GEQUAL,[Ma]:e.GREATER,[Ta]:e.NOTEQUAL};function We(p,s){if(s.type===Zt&&t.has("OES_texture_float_linear")===!1&&(s.magFilter===Vt||s.magFilter===di||s.magFilter===zn||s.magFilter===Sn||s.minFilter===Vt||s.minFilter===di||s.minFilter===zn||s.minFilter===Sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,ve[s.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,ve[s.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,ve[s.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,ye[s.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,ye[s.minFilter]),s.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Be[s.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===En||s.minFilter!==zn&&s.minFilter!==Sn||s.type===Zt&&t.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(p,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,o.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function ze(p,s){let I=!1;p.__webglInit===void 0&&(p.__webglInit=!0,s.addEventListener("dispose",A));let Z=s.source,j=m.get(Z);j===void 0&&(j={},m.set(Z,j));let Y=q(s);if(Y!==p.__cacheKey){j[Y]===void 0&&(j[Y]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,I=!0),j[Y].usedTimes++;let Me=j[p.__cacheKey];Me!==void 0&&(j[p.__cacheKey].usedTimes--,Me.usedTimes===0&&h(s)),p.__cacheKey=Y,p.__webglTexture=j[Y].texture}return I}function k(p,s,I){let Z=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(Z=e.TEXTURE_3D);let j=ze(p,s),Y=s.source;n.bindTexture(Z,p.__webglTexture,e.TEXTURE0+I);let Me=i.get(Y);if(Y.version!==Me.__version||j===!0){n.activeTexture(e.TEXTURE0+I);let le=at.getPrimaries(at.workingColorSpace),de=s.colorSpace===nn?null:at.getPrimaries(s.colorSpace),J=s.colorSpace===nn||le===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let N=b(s.image,!1,o.maxTextureSize);N=Xe(s,N);let z=r.convert(s.format,s.colorSpace),ee=r.convert(s.type),Ee=_(s.internalFormat,z,ee,s.colorSpace,s.isVideoTexture);We(Z,s);let ae,Se=s.mipmaps,xe=s.isVideoTexture!==!0,Pe=Me.__version===void 0||j===!0,T=Y.dataReady,re=B(s,N);if(s.isDepthTexture)Ee=g(s.format===Xn,s.type),Pe&&(xe?n.texStorage2D(e.TEXTURE_2D,1,Ee,N.width,N.height):n.texImage2D(e.TEXTURE_2D,0,Ee,N.width,N.height,0,z,ee,null));else if(s.isDataTexture)if(Se.length>0){xe&&Pe&&n.texStorage2D(e.TEXTURE_2D,re,Ee,Se[0].width,Se[0].height);for(let H=0,K=Se.length;H<K;H++)ae=Se[H],xe?T&&n.texSubImage2D(e.TEXTURE_2D,H,0,0,ae.width,ae.height,z,ee,ae.data):n.texImage2D(e.TEXTURE_2D,H,Ee,ae.width,ae.height,0,z,ee,ae.data);s.generateMipmaps=!1}else xe?(Pe&&n.texStorage2D(e.TEXTURE_2D,re,Ee,N.width,N.height),T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,N.width,N.height,z,ee,N.data)):n.texImage2D(e.TEXTURE_2D,0,Ee,N.width,N.height,0,z,ee,N.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){xe&&Pe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,re,Ee,Se[0].width,Se[0].height,N.depth);for(let H=0,K=Se.length;H<K;H++)if(ae=Se[H],s.format!==It)if(z!==null)if(xe){if(T)if(s.layerUpdates.size>0){let ce=$r(ae.width,ae.height,s.format,s.type);for(let fe of s.layerUpdates){let De=ae.data.subarray(fe*ce/ae.data.BYTES_PER_ELEMENT,(fe+1)*ce/ae.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,H,0,0,fe,ae.width,ae.height,1,z,De)}s.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,H,0,0,0,ae.width,ae.height,N.depth,z,ae.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,H,Ee,ae.width,ae.height,N.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,H,0,0,0,ae.width,ae.height,N.depth,z,ee,ae.data):n.texImage3D(e.TEXTURE_2D_ARRAY,H,Ee,ae.width,ae.height,N.depth,0,z,ee,ae.data)}else{xe&&Pe&&n.texStorage2D(e.TEXTURE_2D,re,Ee,Se[0].width,Se[0].height);for(let H=0,K=Se.length;H<K;H++)ae=Se[H],s.format!==It?z!==null?xe?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,H,0,0,ae.width,ae.height,z,ae.data):n.compressedTexImage2D(e.TEXTURE_2D,H,Ee,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?T&&n.texSubImage2D(e.TEXTURE_2D,H,0,0,ae.width,ae.height,z,ee,ae.data):n.texImage2D(e.TEXTURE_2D,H,Ee,ae.width,ae.height,0,z,ee,ae.data)}else if(s.isDataArrayTexture)if(xe){if(Pe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,re,Ee,N.width,N.height,N.depth),T)if(s.layerUpdates.size>0){let H=$r(N.width,N.height,s.format,s.type);for(let K of s.layerUpdates){let ce=N.data.subarray(K*H/N.data.BYTES_PER_ELEMENT,(K+1)*H/N.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,N.width,N.height,1,z,ee,ce)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,z,ee,N.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ee,N.width,N.height,N.depth,0,z,ee,N.data);else if(s.isData3DTexture)xe?(Pe&&n.texStorage3D(e.TEXTURE_3D,re,Ee,N.width,N.height,N.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,z,ee,N.data)):n.texImage3D(e.TEXTURE_3D,0,Ee,N.width,N.height,N.depth,0,z,ee,N.data);else if(s.isFramebufferTexture){if(Pe)if(xe)n.texStorage2D(e.TEXTURE_2D,re,Ee,N.width,N.height);else{let H=N.width,K=N.height;for(let ce=0;ce<re;ce++)n.texImage2D(e.TEXTURE_2D,ce,Ee,H,K,0,z,ee,null),H>>=1,K>>=1}}else if(Se.length>0){if(xe&&Pe){let H=pe(Se[0]);n.texStorage2D(e.TEXTURE_2D,re,Ee,H.width,H.height)}for(let H=0,K=Se.length;H<K;H++)ae=Se[H],xe?T&&n.texSubImage2D(e.TEXTURE_2D,H,0,0,z,ee,ae):n.texImage2D(e.TEXTURE_2D,H,Ee,z,ee,ae);s.generateMipmaps=!1}else if(xe){if(Pe){let H=pe(N);n.texStorage2D(e.TEXTURE_2D,re,Ee,H.width,H.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,z,ee,N)}else n.texImage2D(e.TEXTURE_2D,0,Ee,z,ee,N);f(s)&&a(Z),Me.__version=Y.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function X(p,s,I){if(s.image.length!==6)return;let Z=ze(p,s),j=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+I);let Y=i.get(j);if(j.version!==Y.__version||Z===!0){n.activeTexture(e.TEXTURE0+I);let Me=at.getPrimaries(at.workingColorSpace),le=s.colorSpace===nn?null:at.getPrimaries(s.colorSpace),de=s.colorSpace===nn||Me===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let J=s.isCompressedTexture||s.image[0].isCompressedTexture,N=s.image[0]&&s.image[0].isDataTexture,z=[];for(let K=0;K<6;K++)!J&&!N?z[K]=b(s.image[K],!0,o.maxCubemapSize):z[K]=N?s.image[K].image:s.image[K],z[K]=Xe(s,z[K]);let ee=z[0],Ee=r.convert(s.format,s.colorSpace),ae=r.convert(s.type),Se=_(s.internalFormat,Ee,ae,s.colorSpace),xe=s.isVideoTexture!==!0,Pe=Y.__version===void 0||Z===!0,T=j.dataReady,re=B(s,ee);We(e.TEXTURE_CUBE_MAP,s);let H;if(J){xe&&Pe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,re,Se,ee.width,ee.height);for(let K=0;K<6;K++){H=z[K].mipmaps;for(let ce=0;ce<H.length;ce++){let fe=H[ce];s.format!==It?Ee!==null?xe?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,fe.width,fe.height,Ee,fe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,Se,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,fe.width,fe.height,Ee,ae,fe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,Se,fe.width,fe.height,0,Ee,ae,fe.data)}}}else{if(H=s.mipmaps,xe&&Pe){H.length>0&&re++;let K=pe(z[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,re,Se,K.width,K.height)}for(let K=0;K<6;K++)if(N){xe?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,z[K].width,z[K].height,Ee,ae,z[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Se,z[K].width,z[K].height,0,Ee,ae,z[K].data);for(let ce=0;ce<H.length;ce++){let De=H[ce].image[K].image;xe?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,De.width,De.height,Ee,ae,De.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,Se,De.width,De.height,0,Ee,ae,De.data)}}else{xe?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ee,ae,z[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Se,Ee,ae,z[K]);for(let ce=0;ce<H.length;ce++){let fe=H[ce];xe?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Ee,ae,fe.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,Se,Ee,ae,fe.image[K])}}}f(s)&&a(e.TEXTURE_CUBE_MAP),Y.__version=j.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function ne(p,s,I,Z,j,Y){let Me=r.convert(I.format,I.colorSpace),le=r.convert(I.type),de=_(I.internalFormat,Me,le,I.colorSpace),J=i.get(s),N=i.get(I);if(N.__renderTarget=s,!J.__hasExternalTextures){let z=Math.max(1,s.width>>Y),ee=Math.max(1,s.height>>Y);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,Y,de,z,ee,s.depth,0,Me,le,null):n.texImage2D(j,Y,de,z,ee,0,Me,le,null)}n.bindFramebuffer(e.FRAMEBUFFER,p),Ve(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,j,N.__webglTexture,0,Oe(s)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,j,N.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(p,s,I){if(e.bindRenderbuffer(e.RENDERBUFFER,p),s.depthBuffer){let Z=s.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=g(s.stencilBuffer,j),Me=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=Oe(s);Ve(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le,Y,s.width,s.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,le,Y,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,Y,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,p)}else{let Z=s.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],Me=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),de=_(Y.internalFormat,Me,le,Y.colorSpace),J=Oe(s);I&&Ve(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,J,de,s.width,s.height):Ve(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,J,de,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,de,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(p,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,p),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(s.depthTexture);Z.__renderTarget=s,(!Z.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),Q(s.depthTexture,0);let j=Z.__webglTexture,Y=Oe(s);if(s.depthTexture.format===pi)Ve(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(s.depthTexture.format===Xn)Ve(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Le(p){let s=i.get(p),I=p.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==p.depthTexture){let Z=p.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),Z){let j=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),s.__depthDisposeCallback=j}s.__boundDepthTexture=Z}if(p.depthTexture&&!s.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ge(s.__webglFramebuffer,p)}else if(I){s.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[Z]),s.__webglDepthbuffer[Z]===void 0)s.__webglDepthbuffer[Z]=e.createRenderbuffer(),ie(s.__webglDepthbuffer[Z],p,!1);else{let j=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=s.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),ie(s.__webglDepthbuffer,p,!1);else{let Z=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,j)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(p,s,I){let Z=i.get(p);s!==void 0&&ne(Z.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Le(p)}function Ue(p){let s=p.texture,I=i.get(p),Z=i.get(s);p.addEventListener("dispose",U);let j=p.textures,Y=p.isWebGLCubeRenderTarget===!0,Me=j.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=s.version,u.memory.textures++),Y){I.__webglFramebuffer=[];for(let le=0;le<6;le++)if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer[le]=[];for(let de=0;de<s.mipmaps.length;de++)I.__webglFramebuffer[le][de]=e.createFramebuffer()}else I.__webglFramebuffer[le]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer=[];for(let le=0;le<s.mipmaps.length;le++)I.__webglFramebuffer[le]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Me)for(let le=0,de=j.length;le<de;le++){let J=i.get(j[le]);J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture(),u.memory.textures++)}if(p.samples>0&&Ve(p)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let le=0;le<j.length;le++){let de=j[le];I.__webglColorRenderbuffer[le]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[le]);let J=r.convert(de.format,de.colorSpace),N=r.convert(de.type),z=_(de.internalFormat,J,N,de.colorSpace,p.isXRRenderTarget===!0),ee=Oe(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,z,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,I.__webglColorRenderbuffer[le])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(I.__webglDepthRenderbuffer,p,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),We(e.TEXTURE_CUBE_MAP,s);for(let le=0;le<6;le++)if(s.mipmaps&&s.mipmaps.length>0)for(let de=0;de<s.mipmaps.length;de++)ne(I.__webglFramebuffer[le][de],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else ne(I.__webglFramebuffer[le],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);f(s)&&a(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Me){for(let le=0,de=j.length;le<de;le++){let J=j[le],N=i.get(J);n.bindTexture(e.TEXTURE_2D,N.__webglTexture),We(e.TEXTURE_2D,J),ne(I.__webglFramebuffer,p,J,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,0),f(J)&&a(e.TEXTURE_2D)}n.unbindTexture()}else{let le=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(le=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(le,Z.__webglTexture),We(le,s),s.mipmaps&&s.mipmaps.length>0)for(let de=0;de<s.mipmaps.length;de++)ne(I.__webglFramebuffer[de],p,s,e.COLOR_ATTACHMENT0,le,de);else ne(I.__webglFramebuffer,p,s,e.COLOR_ATTACHMENT0,le,0);f(s)&&a(le),n.unbindTexture()}p.depthBuffer&&Le(p)}function Ge(p){let s=p.textures;for(let I=0,Z=s.length;I<Z;I++){let j=s[I];if(f(j)){let Y=w(p),Me=i.get(j).__webglTexture;n.bindTexture(Y,Me),a(Y),n.unbindTexture()}}}let Ne=[],v=[];function st(p){if(p.samples>0){if(Ve(p)===!1){let s=p.textures,I=p.width,Z=p.height,j=e.COLOR_BUFFER_BIT,Y=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=i.get(p),le=s.length>1;if(le)for(let de=0;de<s.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let de=0;de<s.length;de++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),le){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let J=i.get(s[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,I,Z,0,0,I,Z,j,e.NEAREST),M===!0&&(Ne.length=0,v.length=0,Ne.push(e.COLOR_ATTACHMENT0+de),p.depthBuffer&&p.resolveDepthBuffer===!1&&(Ne.push(Y),v.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,v)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),le)for(let de=0;de<s.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let J=i.get(s[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,J,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&M){let s=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function Oe(p){return Math.min(o.maxSamples,p.samples)}function Ve(p){let s=i.get(p);return p.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function Te(p){let s=u.render.frame;y.get(p)!==s&&(y.set(p,s),p.update())}function Xe(p,s){let I=p.colorSpace,Z=p.format,j=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||I!==Yn&&I!==nn&&(at.getTransfer(I)===nt?(Z!==It||j!==kt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),s}function pe(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(S.width=p.naturalWidth||p.width,S.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(S.width=p.displayWidth,S.height=p.displayHeight):(S.width=p.width,S.height=p.height),S}this.allocateTextureUnit=G,this.resetTextureUnits=$,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=oe,this.setTextureCube=V,this.rebindTextures=me,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ve}function id(e,t){function n(i,o=nn){let r,u=at.getTransfer(o);if(i===kt)return e.UNSIGNED_BYTE;if(i===Ki)return e.UNSIGNED_SHORT_4_4_4_4;if(i===qi)return e.UNSIGNED_SHORT_5_5_5_1;if(i===aa)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ra)return e.BYTE;if(i===oa)return e.SHORT;if(i===Wn)return e.UNSIGNED_SHORT;if(i===Yi)return e.INT;if(i===Mn)return e.UNSIGNED_INT;if(i===Zt)return e.FLOAT;if(i===Ft)return e.HALF_FLOAT;if(i===sa)return e.ALPHA;if(i===la)return e.RGB;if(i===It)return e.RGBA;if(i===ca)return e.LUMINANCE;if(i===fa)return e.LUMINANCE_ALPHA;if(i===pi)return e.DEPTH_COMPONENT;if(i===Xn)return e.DEPTH_STENCIL;if(i===ua)return e.RED;if(i===$i)return e.RED_INTEGER;if(i===da)return e.RG;if(i===Zi)return e.RG_INTEGER;if(i===ji)return e.RGBA_INTEGER;if(i===hi||i===mi||i===_i||i===gi)if(u===nt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===hi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_i)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===hi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_i)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qi||i===Ji||i===er||i===tr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ji)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===er)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nr||i===ir||i===rr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nr||i===ir)return u===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===or||i===ar||i===sr||i===lr||i===cr||i===fr||i===ur||i===dr||i===pr||i===hr||i===mr||i===_r||i===gr||i===vr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===or)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ar)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ur)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_r)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vr)return u===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vi||i===Er||i===Sr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vi)return u===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Er)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pa||i===Mr||i===Tr||i===xr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vi)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,od=`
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

}`,lo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let o=new Pr,r=t.properties.get(o);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new vt({vertexShader:rd,fragmentShader:od,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Je(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},co=class extends Aa{constructor(t,n){super();let i=this,o=null,r=1,u=null,l="local-floor",M=1,S=null,y=null,E=null,m=null,x=null,L=null,b=new lo,f=n.getContextAttributes(),a=null,w=null,_=[],g=[],B=new He,A=null,U=new Xt;U.viewport=new Tt;let R=new Xt;R.viewport=new Tt;let h=[U,R],d=new ka,C=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=_[k];return X===void 0&&(X=new Mi,_[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=_[k];return X===void 0&&(X=new Mi,_[k]=X),X.getGripSpace()},this.getHand=function(k){let X=_[k];return X===void 0&&(X=new Mi,_[k]=X),X.getHandSpace()};function G(k){let X=g.indexOf(k.inputSource);if(X===-1)return;let ne=_[X];ne!==void 0&&(ne.update(k.inputSource,k.frame,S||u),ne.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){o.removeEventListener("select",G),o.removeEventListener("selectstart",G),o.removeEventListener("selectend",G),o.removeEventListener("squeeze",G),o.removeEventListener("squeezestart",G),o.removeEventListener("squeezeend",G),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",Q);for(let k=0;k<_.length;k++){let X=g[k];X!==null&&(g[k]=null,_[k].disconnect(X))}C=null,$=null,b.reset(),t.setRenderTarget(a),x=null,m=null,E=null,o=null,w=null,ze.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return S||u},this.setReferenceSpace=function(k){S=k},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return E},this.getFrame=function(){return L},this.getSession=function(){return o},this.setSession=async function(k){if(o=k,o!==null){if(a=t.getRenderTarget(),o.addEventListener("select",G),o.addEventListener("selectstart",G),o.addEventListener("selectend",G),o.addEventListener("squeeze",G),o.addEventListener("squeezestart",G),o.addEventListener("squeezeend",G),o.addEventListener("end",q),o.addEventListener("inputsourceschange",Q),f.xrCompatible!==!0&&await n.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ie=null,ge=null;f.depth&&(ge=f.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ne=f.stencil?Xn:pi,ie=f.stencil?Tn:Mn);let Le={colorFormat:n.RGBA8,depthFormat:ge,scaleFactor:r};E=new XRWebGLBinding(o,n),m=E.createProjectionLayer(Le),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),w=new Dt(m.textureWidth,m.textureHeight,{format:It,type:kt,depthTexture:new Hr(m.textureWidth,m.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(o,n,ne),o.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new Dt(x.framebufferWidth,x.framebufferHeight,{format:It,type:kt,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(M),S=null,u=await o.requestReferenceSpace(l),ze.setContext(o),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(k){for(let X=0;X<k.removed.length;X++){let ne=k.removed[X],ie=g.indexOf(ne);ie>=0&&(g[ie]=null,_[ie].disconnect(ne))}for(let X=0;X<k.added.length;X++){let ne=k.added[X],ie=g.indexOf(ne);if(ie===-1){for(let Le=0;Le<_.length;Le++)if(Le>=g.length){g.push(ne),ie=Le;break}else if(g[Le]===null){g[Le]=ne,ie=Le;break}if(ie===-1)break}let ge=_[ie];ge&&ge.connect(ne)}}let W=new Re,oe=new Re;function V(k,X,ne){W.setFromMatrixPosition(X.matrixWorld),oe.setFromMatrixPosition(ne.matrixWorld);let ie=W.distanceTo(oe),ge=X.projectionMatrix.elements,Le=ne.projectionMatrix.elements,me=ge[14]/(ge[10]-1),Ue=ge[14]/(ge[10]+1),Ge=(ge[9]+1)/ge[5],Ne=(ge[9]-1)/ge[5],v=(ge[8]-1)/ge[0],st=(Le[8]+1)/Le[0],Oe=me*v,Ve=me*st,Te=ie/(-v+st),Xe=Te*-v;if(X.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Xe),k.translateZ(Te),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ge[10]===-1)k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let pe=me+Te,p=Ue+Te,s=Oe-Xe,I=Ve+(ie-Xe),Z=Ge*Ue/p*pe,j=Ne*Ue/p*pe;k.projectionMatrix.makePerspective(s,I,Z,j,pe,p),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ve(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(o===null)return;let X=k.near,ne=k.far;b.texture!==null&&(b.depthNear>0&&(X=b.depthNear),b.depthFar>0&&(ne=b.depthFar)),d.near=R.near=U.near=X,d.far=R.far=U.far=ne,(C!==d.near||$!==d.far)&&(o.updateRenderState({depthNear:d.near,depthFar:d.far}),C=d.near,$=d.far),U.layers.mask=k.layers.mask|2,R.layers.mask=k.layers.mask|4,d.layers.mask=U.layers.mask|R.layers.mask;let ie=k.parent,ge=d.cameras;ve(d,ie);for(let Le=0;Le<ge.length;Le++)ve(ge[Le],ie);ge.length===2?V(d,U,R):d.projectionMatrix.copy(U.projectionMatrix),ye(k,d,ie)};function ye(k,X,ne){ne===null?k.matrix.copy(X.matrixWorld):(k.matrix.copy(ne.matrixWorld),k.matrix.invert(),k.matrix.multiply(X.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ca*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return d},this.getFoveation=function(){if(!(m===null&&x===null))return M},this.setFoveation=function(k){M=k,m!==null&&(m.fixedFoveation=k),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=k)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(d)};let Be=null;function We(k,X){if(y=X.getViewerPose(S||u),L=X,y!==null){let ne=y.views;x!==null&&(t.setRenderTargetFramebuffer(w,x.framebuffer),t.setRenderTarget(w));let ie=!1;ne.length!==d.cameras.length&&(d.cameras.length=0,ie=!0);for(let me=0;me<ne.length;me++){let Ue=ne[me],Ge=null;if(x!==null)Ge=x.getViewport(Ue);else{let v=E.getViewSubImage(m,Ue);Ge=v.viewport,me===0&&(t.setRenderTargetTextures(w,v.colorTexture,m.ignoreDepthValues?void 0:v.depthStencilTexture),t.setRenderTarget(w))}let Ne=h[me];Ne===void 0&&(Ne=new Xt,Ne.layers.enable(me),Ne.viewport=new Tt,h[me]=Ne),Ne.matrix.fromArray(Ue.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ue.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),me===0&&(d.matrix.copy(Ne.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale)),ie===!0&&d.cameras.push(Ne)}let ge=o.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&E){let me=E.getDepthInformation(ne[0]);me&&me.isValid&&me.texture&&b.init(t,me,o.renderState)}}for(let ne=0;ne<_.length;ne++){let ie=g[ne],ge=_[ne];ie!==null&&ge!==void 0&&ge.update(ie,X,S||u)}Be&&Be(k,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),L=null}let ze=new ds;ze.setAnimationLoop(We),this.setAnimationLoop=function(k){Be=k},this.dispose=function(){}}},fn=new Dr,ad=new rn;function sd(e,t){function n(f,a){f.matrixAutoUpdate===!0&&f.updateMatrix(),a.value.copy(f.matrix)}function i(f,a){a.color.getRGB(f.fogColor.value,Ur(e)),a.isFog?(f.fogNear.value=a.near,f.fogFar.value=a.far):a.isFogExp2&&(f.fogDensity.value=a.density)}function o(f,a,w,_,g){a.isMeshBasicMaterial||a.isMeshLambertMaterial?r(f,a):a.isMeshToonMaterial?(r(f,a),E(f,a)):a.isMeshPhongMaterial?(r(f,a),y(f,a)):a.isMeshStandardMaterial?(r(f,a),m(f,a),a.isMeshPhysicalMaterial&&x(f,a,g)):a.isMeshMatcapMaterial?(r(f,a),L(f,a)):a.isMeshDepthMaterial?r(f,a):a.isMeshDistanceMaterial?(r(f,a),b(f,a)):a.isMeshNormalMaterial?r(f,a):a.isLineBasicMaterial?(u(f,a),a.isLineDashedMaterial&&l(f,a)):a.isPointsMaterial?M(f,a,w,_):a.isSpriteMaterial?S(f,a):a.isShadowMaterial?(f.color.value.copy(a.color),f.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}function r(f,a){f.opacity.value=a.opacity,a.color&&f.diffuse.value.copy(a.color),a.emissive&&f.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(f.map.value=a.map,n(a.map,f.mapTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,n(a.alphaMap,f.alphaMapTransform)),a.bumpMap&&(f.bumpMap.value=a.bumpMap,n(a.bumpMap,f.bumpMapTransform),f.bumpScale.value=a.bumpScale,a.side===yt&&(f.bumpScale.value*=-1)),a.normalMap&&(f.normalMap.value=a.normalMap,n(a.normalMap,f.normalMapTransform),f.normalScale.value.copy(a.normalScale),a.side===yt&&f.normalScale.value.negate()),a.displacementMap&&(f.displacementMap.value=a.displacementMap,n(a.displacementMap,f.displacementMapTransform),f.displacementScale.value=a.displacementScale,f.displacementBias.value=a.displacementBias),a.emissiveMap&&(f.emissiveMap.value=a.emissiveMap,n(a.emissiveMap,f.emissiveMapTransform)),a.specularMap&&(f.specularMap.value=a.specularMap,n(a.specularMap,f.specularMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest);let w=t.get(a),_=w.envMap,g=w.envMapRotation;_&&(f.envMap.value=_,fn.copy(g),fn.x*=-1,fn.y*=-1,fn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),f.envMapRotation.value.setFromMatrix4(ad.makeRotationFromEuler(fn)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=a.reflectivity,f.ior.value=a.ior,f.refractionRatio.value=a.refractionRatio),a.lightMap&&(f.lightMap.value=a.lightMap,f.lightMapIntensity.value=a.lightMapIntensity,n(a.lightMap,f.lightMapTransform)),a.aoMap&&(f.aoMap.value=a.aoMap,f.aoMapIntensity.value=a.aoMapIntensity,n(a.aoMap,f.aoMapTransform))}function u(f,a){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,a.map&&(f.map.value=a.map,n(a.map,f.mapTransform))}function l(f,a){f.dashSize.value=a.dashSize,f.totalSize.value=a.dashSize+a.gapSize,f.scale.value=a.scale}function M(f,a,w,_){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,f.size.value=a.size*w,f.scale.value=_*.5,a.map&&(f.map.value=a.map,n(a.map,f.uvTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,n(a.alphaMap,f.alphaMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest)}function S(f,a){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,f.rotation.value=a.rotation,a.map&&(f.map.value=a.map,n(a.map,f.mapTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,n(a.alphaMap,f.alphaMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest)}function y(f,a){f.specular.value.copy(a.specular),f.shininess.value=Math.max(a.shininess,1e-4)}function E(f,a){a.gradientMap&&(f.gradientMap.value=a.gradientMap)}function m(f,a){f.metalness.value=a.metalness,a.metalnessMap&&(f.metalnessMap.value=a.metalnessMap,n(a.metalnessMap,f.metalnessMapTransform)),f.roughness.value=a.roughness,a.roughnessMap&&(f.roughnessMap.value=a.roughnessMap,n(a.roughnessMap,f.roughnessMapTransform)),a.envMap&&(f.envMapIntensity.value=a.envMapIntensity)}function x(f,a,w){f.ior.value=a.ior,a.sheen>0&&(f.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),f.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(f.sheenColorMap.value=a.sheenColorMap,n(a.sheenColorMap,f.sheenColorMapTransform)),a.sheenRoughnessMap&&(f.sheenRoughnessMap.value=a.sheenRoughnessMap,n(a.sheenRoughnessMap,f.sheenRoughnessMapTransform))),a.clearcoat>0&&(f.clearcoat.value=a.clearcoat,f.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(f.clearcoatMap.value=a.clearcoatMap,n(a.clearcoatMap,f.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,n(a.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(f.clearcoatNormalMap.value=a.clearcoatNormalMap,n(a.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===yt&&f.clearcoatNormalScale.value.negate())),a.dispersion>0&&(f.dispersion.value=a.dispersion),a.iridescence>0&&(f.iridescence.value=a.iridescence,f.iridescenceIOR.value=a.iridescenceIOR,f.iridescenceThicknessMinimum.value=a.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=a.iridescenceThicknessRange[1],a.iridescenceMap&&(f.iridescenceMap.value=a.iridescenceMap,n(a.iridescenceMap,f.iridescenceMapTransform)),a.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=a.iridescenceThicknessMap,n(a.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),a.transmission>0&&(f.transmission.value=a.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),a.transmissionMap&&(f.transmissionMap.value=a.transmissionMap,n(a.transmissionMap,f.transmissionMapTransform)),f.thickness.value=a.thickness,a.thicknessMap&&(f.thicknessMap.value=a.thicknessMap,n(a.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=a.attenuationDistance,f.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(f.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(f.anisotropyMap.value=a.anisotropyMap,n(a.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=a.specularIntensity,f.specularColor.value.copy(a.specularColor),a.specularColorMap&&(f.specularColorMap.value=a.specularColorMap,n(a.specularColorMap,f.specularColorMapTransform)),a.specularIntensityMap&&(f.specularIntensityMap.value=a.specularIntensityMap,n(a.specularIntensityMap,f.specularIntensityMapTransform))}function L(f,a){a.matcap&&(f.matcap.value=a.matcap)}function b(f,a){let w=t.get(a).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function ld(e,t,n,i){let o={},r={},u=[],l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function M(w,_){let g=_.program;i.uniformBlockBinding(w,g)}function S(w,_){let g=o[w.id];g===void 0&&(L(w),g=y(w),o[w.id]=g,w.addEventListener("dispose",f));let B=_.program;i.updateUBOMapping(w,B);let A=t.render.frame;r[w.id]!==A&&(m(w),r[w.id]=A)}function y(w){let _=E();w.__bindingPointIndex=_;let g=e.createBuffer(),B=w.__size,A=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,B,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,g),g}function E(){for(let w=0;w<l;w++)if(u.indexOf(w)===-1)return u.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(w){let _=o[w.id],g=w.uniforms,B=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let A=0,U=g.length;A<U;A++){let R=Array.isArray(g[A])?g[A]:[g[A]];for(let h=0,d=R.length;h<d;h++){let C=R[h];if(x(C,A,h,B)===!0){let $=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],q=0;for(let Q=0;Q<G.length;Q++){let W=G[Q],oe=b(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,$+q,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,q),q+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,$,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(w,_,g,B){let A=w.value,U=_+"_"+g;if(B[U]===void 0)return typeof A=="number"||typeof A=="boolean"?B[U]=A:B[U]=A.clone(),!0;{let R=B[U];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return B[U]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function L(w){let _=w.uniforms,g=0,B=16;for(let U=0,R=_.length;U<R;U++){let h=Array.isArray(_[U])?_[U]:[_[U]];for(let d=0,C=h.length;d<C;d++){let $=h[d],G=Array.isArray($.value)?$.value:[$.value];for(let q=0,Q=G.length;q<Q;q++){let W=G[q],oe=b(W),V=g%B,ve=V%oe.boundary,ye=V+ve;g+=ve,ye!==0&&B-ye<oe.storage&&(g+=B-ye),$.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=g,g+=oe.storage}}}let A=g%B;return A>0&&(g+=B-A),w.__size=g,w.__cache={},this}function b(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function f(w){let _=w.target;_.removeEventListener("dispose",f);let g=u.indexOf(_.__bindingPointIndex);u.splice(g,1),e.deleteBuffer(o[_.id]),delete o[_.id],delete r[_.id]}function a(){for(let w in o)e.deleteBuffer(o[w]);u=[],o={},r={}}return{bind:M,update:S,dispose:a}}var yi=class{constructor(t={}){let{canvas:n=ya(),context:i=null,depth:o=!0,stencil:r=!1,alpha:u=!1,antialias:l=!1,premultipliedAlpha:M=!0,preserveDrawingBuffer:S=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=u;let L=new Uint32Array(4),b=new Int32Array(4),f=null,a=null,w=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ga,this.toneMapping=Wt,this.toneMappingExposure=1;let g=this,B=!1,A=0,U=0,R=null,h=-1,d=null,C=new Tt,$=new Tt,G=null,q=new Ce(0),Q=0,W=n.width,oe=n.height,V=1,ve=null,ye=null,Be=new Tt(0,0,W,oe),We=new Tt(0,0,W,oe),ze=!1,k=new Or,X=!1,ne=!1;this.transmissionResolutionScale=1;let ie=new rn,ge=new rn,Le=new Re,me=new Tt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Ne(){return R===null?V:1}let v=i;function st(c,P){return n.getContext(c,P)}try{let c={alpha:!0,depth:o,stencil:r,antialias:l,premultipliedAlpha:M,preserveDrawingBuffer:S,powerPreference:y,failIfMajorPerformanceCaveat:E};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"174"}`),n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",fe,!1),v===null){let P="webgl2";if(v=st(P,c),v===null)throw st(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let Oe,Ve,Te,Xe,pe,p,s,I,Z,j,Y,Me,le,de,J,N,z,ee,Ee,ae,Se,xe,Pe,T;function re(){Oe=new Af(v),Oe.init(),xe=new id(v,Oe),Ve=new Ef(v,Oe,t,xe),Te=new td(v,Oe),Ve.reverseDepthBuffer&&m&&Te.buffers.depth.setReversed(!0),Xe=new wf(v),pe=new ku,p=new nd(v,Oe,Te,pe,Ve,xe,Xe),s=new Mf(g),I=new bf(g),Z=new Is(v),Pe=new gf(v,Z),j=new Cf(v,Z,Xe,Pe),Y=new Df(v,j,Z,Xe),Ee=new yf(v,Ve,p),N=new Sf(pe),Me=new Vu(g,s,I,Oe,Ve,Pe,N),le=new sd(g,pe),de=new Wu,J=new Zu(Oe),ee=new _f(g,s,I,Te,Y,x,M),z=new Ju(g,Y,Ve),T=new ld(v,Xe,Ve,Te),ae=new vf(v,Oe,Xe),Se=new Pf(v,Oe,Xe),Xe.programs=Me.programs,g.capabilities=Ve,g.extensions=Oe,g.properties=pe,g.renderLists=de,g.shadowMap=z,g.state=Te,g.info=Xe}re();let H=new co(g,v);this.xr=H,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let c=Oe.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){let c=Oe.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(c){c!==void 0&&(V=c,this.setSize(W,oe,!1))},this.getSize=function(c){return c.set(W,oe)},this.setSize=function(c,P,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=c,oe=P,n.width=Math.floor(c*V),n.height=Math.floor(P*V),O===!0&&(n.style.width=c+"px",n.style.height=P+"px"),this.setViewport(0,0,c,P)},this.getDrawingBufferSize=function(c){return c.set(W*V,oe*V).floor()},this.setDrawingBufferSize=function(c,P,O){W=c,oe=P,V=O,n.width=Math.floor(c*O),n.height=Math.floor(P*O),this.setViewport(0,0,c,P)},this.getCurrentViewport=function(c){return c.copy(C)},this.getViewport=function(c){return c.copy(Be)},this.setViewport=function(c,P,O,F){c.isVector4?Be.set(c.x,c.y,c.z,c.w):Be.set(c,P,O,F),Te.viewport(C.copy(Be).multiplyScalar(V).round())},this.getScissor=function(c){return c.copy(We)},this.setScissor=function(c,P,O,F){c.isVector4?We.set(c.x,c.y,c.z,c.w):We.set(c,P,O,F),Te.scissor($.copy(We).multiplyScalar(V).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(c){Te.setScissorTest(ze=c)},this.setOpaqueSort=function(c){ve=c},this.setTransparentSort=function(c){ye=c},this.getClearColor=function(c){return c.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(c=!0,P=!0,O=!0){let F=0;if(c){let D=!1;if(R!==null){let te=R.texture.format;D=te===ji||te===Zi||te===$i}if(D){let te=R.texture.type,ue=te===kt||te===Mn||te===Wn||te===Tn||te===Ki||te===qi,he=ee.getClearColor(),_e=ee.getClearAlpha(),Ie=he.r,Fe=he.g,Ae=he.b;ue?(L[0]=Ie,L[1]=Fe,L[2]=Ae,L[3]=_e,v.clearBufferuiv(v.COLOR,0,L)):(b[0]=Ie,b[1]=Fe,b[2]=Ae,b[3]=_e,v.clearBufferiv(v.COLOR,0,b))}else F|=v.COLOR_BUFFER_BIT}P&&(F|=v.DEPTH_BUFFER_BIT),O&&(F|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),ee.dispose(),de.dispose(),J.dispose(),pe.dispose(),s.dispose(),I.dispose(),Y.dispose(),Pe.dispose(),T.dispose(),Me.dispose(),H.dispose(),H.removeEventListener("sessionstart",_t),H.removeEventListener("sessionend",Et),Qe.stop()};function K(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let c=Xe.autoReset,P=z.enabled,O=z.autoUpdate,F=z.needsUpdate,D=z.type;re(),Xe.autoReset=c,z.enabled=P,z.autoUpdate=O,z.needsUpdate=F,z.type=D}function fe(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function De(c){let P=c.target;P.removeEventListener("dispose",De),it(P)}function it(c){lt(c),pe.remove(c)}function lt(c){let P=pe.get(c).programs;P!==void 0&&(P.forEach(function(O){Me.releaseProgram(O)}),c.isShaderMaterial&&Me.releaseShaderCache(c))}this.renderBufferDirect=function(c,P,O,F,D,te){P===null&&(P=Ue);let ue=D.isMesh&&D.matrixWorld.determinant()<0,he=Ps(c,P,O,F,D);Te.setMaterial(F,ue);let _e=O.index,Ie=1;if(F.wireframe===!0){if(_e=j.getWireframeAttribute(O),_e===void 0)return;Ie=2}let Fe=O.drawRange,Ae=O.attributes.position,Ye=Fe.start*Ie,Ze=(Fe.start+Fe.count)*Ie;te!==null&&(Ye=Math.max(Ye,te.start*Ie),Ze=Math.min(Ze,(te.start+te.count)*Ie)),_e!==null?(Ye=Math.max(Ye,0),Ze=Math.min(Ze,_e.count)):Ae!=null&&(Ye=Math.max(Ye,0),Ze=Math.min(Ze,Ae.count));let ct=Ze-Ye;if(ct<0||ct===1/0)return;Pe.setup(D,F,he,O,_e);let ot,qe=ae;if(_e!==null&&(ot=Z.get(_e),qe=Se,qe.setIndex(ot)),D.isMesh)F.wireframe===!0?(Te.setLineWidth(F.wireframeLinewidth*Ne()),qe.setMode(v.LINES)):qe.setMode(v.TRIANGLES);else if(D.isLine){let we=F.linewidth;we===void 0&&(we=1),Te.setLineWidth(we*Ne()),D.isLineSegments?qe.setMode(v.LINES):D.isLineLoop?qe.setMode(v.LINE_LOOP):qe.setMode(v.LINE_STRIP)}else D.isPoints?qe.setMode(v.POINTS):D.isSprite&&qe.setMode(v.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)jt("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))qe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let we=D._multiDrawStarts,pt=D._multiDrawCounts,je=D._multiDrawCount,Ot=_e?Z.get(_e).bytesPerElement:1,mn=pe.get(F).currentProgram.getUniforms();for(let wt=0;wt<je;wt++)mn.setValue(v,"_gl_DrawID",wt),qe.render(we[wt]/Ot,pt[wt])}else if(D.isInstancedMesh)qe.renderInstances(Ye,ct,D.count);else if(O.isInstancedBufferGeometry){let we=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,pt=Math.min(O.instanceCount,we);qe.renderInstances(Ye,ct,pt)}else qe.render(Ye,ct)};function $e(c,P,O){c.transparent===!0&&c.side===Mt&&c.forceSinglePass===!1?(c.side=yt,c.needsUpdate=!0,ni(c,P,O),c.side=_n,c.needsUpdate=!0,ni(c,P,O),c.side=Mt):ni(c,P,O)}this.compile=function(c,P,O=null){O===null&&(O=c),a=J.get(O),a.init(P),_.push(a),O.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(a.pushLight(D),D.castShadow&&a.pushShadow(D))}),c!==O&&c.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(a.pushLight(D),D.castShadow&&a.pushShadow(D))}),a.setupLights();let F=new Set;return c.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let te=D.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let he=te[ue];$e(he,O,D),F.add(he)}else $e(te,O,D),F.add(te)}),a=_.pop(),F},this.compileAsync=function(c,P,O=null){let F=this.compile(c,P,O);return new Promise(D=>{function te(){if(F.forEach(function(ue){pe.get(ue).currentProgram.isReady()&&F.delete(ue)}),F.size===0){D(c);return}setTimeout(te,10)}Oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let mt=null;function be(c){mt&&mt(c)}function _t(){Qe.stop()}function Et(){Qe.start()}let Qe=new ds;Qe.setAnimationLoop(be),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(c){mt=c,H.setAnimationLoop(c),c===null?Qe.stop():Qe.start()},H.addEventListener("sessionstart",_t),H.addEventListener("sessionend",Et),this.render=function(c,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(P),P=H.getCamera()),c.isScene===!0&&c.onBeforeRender(g,c,P,R),a=J.get(c,_.length),a.init(P),_.push(a),ge.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),k.setFromProjectionMatrix(ge),ne=this.localClippingEnabled,X=N.init(this.clippingPlanes,ne),f=de.get(c,w.length),f.init(),w.push(f),H.enabled===!0&&H.isPresenting===!0){let te=g.xr.getDepthSensingMesh();te!==null&&Kt(te,P,-1/0,g.sortObjects)}Kt(c,P,0,g.sortObjects),f.finish(),g.sortObjects===!0&&f.sort(ve,ye),Ge=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Ge&&ee.addToRenderList(f,c),this.info.render.frame++,X===!0&&N.beginShadows();let O=a.state.shadowsArray;z.render(O,c,P),X===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=f.opaque,D=f.transmissive;if(a.setupLights(),P.isArrayCamera){let te=P.cameras;if(D.length>0)for(let ue=0,he=te.length;ue<he;ue++){let _e=te[ue];go(F,D,c,_e)}Ge&&ee.render(c);for(let ue=0,he=te.length;ue<he;ue++){let _e=te[ue];_o(f,c,_e,_e.viewport)}}else D.length>0&&go(F,D,c,P),Ge&&ee.render(c),_o(f,c,P);R!==null&&U===0&&(p.updateMultisampleRenderTarget(R),p.updateRenderTargetMipmap(R)),c.isScene===!0&&c.onAfterRender(g,c,P),Pe.resetDefaultState(),h=-1,d=null,_.pop(),_.length>0?(a=_[_.length-1],X===!0&&N.setGlobalState(g.clippingPlanes,a.state.camera)):a=null,w.pop(),w.length>0?f=w[w.length-1]:f=null};function Kt(c,P,O,F){if(c.visible===!1)return;if(c.layers.test(P.layers)){if(c.isGroup)O=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(P);else if(c.isLight)a.pushLight(c),c.castShadow&&a.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||k.intersectsSprite(c)){F&&me.setFromMatrixPosition(c.matrixWorld).applyMatrix4(ge);let ue=Y.update(c),he=c.material;he.visible&&f.push(c,ue,he,O,me.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||k.intersectsObject(c))){let ue=Y.update(c),he=c.material;if(F&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),me.copy(c.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),me.copy(ue.boundingSphere.center)),me.applyMatrix4(c.matrixWorld).applyMatrix4(ge)),Array.isArray(he)){let _e=ue.groups;for(let Ie=0,Fe=_e.length;Ie<Fe;Ie++){let Ae=_e[Ie],Ye=he[Ae.materialIndex];Ye&&Ye.visible&&f.push(c,ue,Ye,O,me.z,Ae)}}else he.visible&&f.push(c,ue,he,O,me.z,null)}}let te=c.children;for(let ue=0,he=te.length;ue<he;ue++)Kt(te[ue],P,O,F)}function _o(c,P,O,F){let D=c.opaque,te=c.transmissive,ue=c.transparent;a.setupLightsView(O),X===!0&&N.setGlobalState(g.clippingPlanes,O),F&&Te.viewport(C.copy(F)),D.length>0&&ti(D,P,O),te.length>0&&ti(te,P,O),ue.length>0&&ti(ue,P,O),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function go(c,P,O,F){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;a.state.transmissionRenderTarget[F.id]===void 0&&(a.state.transmissionRenderTarget[F.id]=new Dt(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Ft:kt,minFilter:Sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let te=a.state.transmissionRenderTarget[F.id],ue=F.viewport||C;te.setSize(ue.z*g.transmissionResolutionScale,ue.w*g.transmissionResolutionScale);let he=g.getRenderTarget();g.setRenderTarget(te),g.getClearColor(q),Q=g.getClearAlpha(),Q<1&&g.setClearColor(16777215,.5),g.clear(),Ge&&ee.render(O);let _e=g.toneMapping;g.toneMapping=Wt;let Ie=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),a.setupLightsView(F),X===!0&&N.setGlobalState(g.clippingPlanes,F),ti(c,O,F),p.updateMultisampleRenderTarget(te),p.updateRenderTargetMipmap(te),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ae=0,Ye=P.length;Ae<Ye;Ae++){let Ze=P[Ae],ct=Ze.object,ot=Ze.geometry,qe=Ze.material,we=Ze.group;if(qe.side===Mt&&ct.layers.test(F.layers)){let pt=qe.side;qe.side=yt,qe.needsUpdate=!0,vo(ct,O,F,ot,qe,we),qe.side=pt,qe.needsUpdate=!0,Fe=!0}}Fe===!0&&(p.updateMultisampleRenderTarget(te),p.updateRenderTargetMipmap(te))}g.setRenderTarget(he),g.setClearColor(q,Q),Ie!==void 0&&(F.viewport=Ie),g.toneMapping=_e}function ti(c,P,O){let F=P.isScene===!0?P.overrideMaterial:null;for(let D=0,te=c.length;D<te;D++){let ue=c[D],he=ue.object,_e=ue.geometry,Ie=F===null?ue.material:F,Fe=ue.group;he.layers.test(O.layers)&&vo(he,P,O,_e,Ie,Fe)}}function vo(c,P,O,F,D,te){c.onBeforeRender(g,P,O,F,D,te),c.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),D.onBeforeRender(g,P,O,F,c,te),D.transparent===!0&&D.side===Mt&&D.forceSinglePass===!1?(D.side=yt,D.needsUpdate=!0,g.renderBufferDirect(O,P,F,D,c,te),D.side=_n,D.needsUpdate=!0,g.renderBufferDirect(O,P,F,D,c,te),D.side=Mt):g.renderBufferDirect(O,P,F,D,c,te),c.onAfterRender(g,P,O,F,D,te)}function ni(c,P,O){P.isScene!==!0&&(P=Ue);let F=pe.get(c),D=a.state.lights,te=a.state.shadowsArray,ue=D.state.version,he=Me.getParameters(c,D.state,te,P,O),_e=Me.getProgramCacheKey(he),Ie=F.programs;F.environment=c.isMeshStandardMaterial?P.environment:null,F.fog=P.fog,F.envMap=(c.isMeshStandardMaterial?I:s).get(c.envMap||F.environment),F.envMapRotation=F.environment!==null&&c.envMap===null?P.environmentRotation:c.envMapRotation,Ie===void 0&&(c.addEventListener("dispose",De),Ie=new Map,F.programs=Ie);let Fe=Ie.get(_e);if(Fe!==void 0){if(F.currentProgram===Fe&&F.lightsStateVersion===ue)return So(c,he),Fe}else he.uniforms=Me.getUniforms(c),c.onBeforeCompile(he,g),Fe=Me.acquireProgram(he,_e),Ie.set(_e,Fe),F.uniforms=he.uniforms;let Ae=F.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Ae.clippingPlanes=N.uniform),So(c,he),F.needsLights=ys(c),F.lightsStateVersion=ue,F.needsLights&&(Ae.ambientLightColor.value=D.state.ambient,Ae.lightProbe.value=D.state.probe,Ae.directionalLights.value=D.state.directional,Ae.directionalLightShadows.value=D.state.directionalShadow,Ae.spotLights.value=D.state.spot,Ae.spotLightShadows.value=D.state.spotShadow,Ae.rectAreaLights.value=D.state.rectArea,Ae.ltc_1.value=D.state.rectAreaLTC1,Ae.ltc_2.value=D.state.rectAreaLTC2,Ae.pointLights.value=D.state.point,Ae.pointLightShadows.value=D.state.pointShadow,Ae.hemisphereLights.value=D.state.hemi,Ae.directionalShadowMap.value=D.state.directionalShadowMap,Ae.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ae.spotShadowMap.value=D.state.spotShadowMap,Ae.spotLightMatrix.value=D.state.spotLightMatrix,Ae.spotLightMap.value=D.state.spotLightMap,Ae.pointShadowMap.value=D.state.pointShadowMap,Ae.pointShadowMatrix.value=D.state.pointShadowMatrix),F.currentProgram=Fe,F.uniformsList=null,Fe}function Eo(c){if(c.uniformsList===null){let P=c.currentProgram.getUniforms();c.uniformsList=Pn.seqWithValue(P.seq,c.uniforms)}return c.uniformsList}function So(c,P){let O=pe.get(c);O.outputColorSpace=P.outputColorSpace,O.batching=P.batching,O.batchingColor=P.batchingColor,O.instancing=P.instancing,O.instancingColor=P.instancingColor,O.instancingMorph=P.instancingMorph,O.skinning=P.skinning,O.morphTargets=P.morphTargets,O.morphNormals=P.morphNormals,O.morphColors=P.morphColors,O.morphTargetsCount=P.morphTargetsCount,O.numClippingPlanes=P.numClippingPlanes,O.numIntersection=P.numClipIntersection,O.vertexAlphas=P.vertexAlphas,O.vertexTangents=P.vertexTangents,O.toneMapping=P.toneMapping}function Ps(c,P,O,F,D){P.isScene!==!0&&(P=Ue),p.resetTextureUnits();let te=P.fog,ue=F.isMeshStandardMaterial?P.environment:null,he=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yn,_e=(F.isMeshStandardMaterial?I:s).get(F.envMap||ue),Ie=F.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Fe=!!O.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ae=!!O.morphAttributes.position,Ye=!!O.morphAttributes.normal,Ze=!!O.morphAttributes.color,ct=Wt;F.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ct=g.toneMapping);let ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,qe=ot!==void 0?ot.length:0,we=pe.get(F),pt=a.state.lights;if(X===!0&&(ne===!0||c!==d)){let St=c===d&&F.id===h;N.setState(F,c,St)}let je=!1;F.version===we.__version?(we.needsLights&&we.lightsStateVersion!==pt.state.version||we.outputColorSpace!==he||D.isBatchedMesh&&we.batching===!1||!D.isBatchedMesh&&we.batching===!0||D.isBatchedMesh&&we.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&we.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&we.instancing===!1||!D.isInstancedMesh&&we.instancing===!0||D.isSkinnedMesh&&we.skinning===!1||!D.isSkinnedMesh&&we.skinning===!0||D.isInstancedMesh&&we.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&we.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&we.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&we.instancingMorph===!1&&D.morphTexture!==null||we.envMap!==_e||F.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==N.numPlanes||we.numIntersection!==N.numIntersection)||we.vertexAlphas!==Ie||we.vertexTangents!==Fe||we.morphTargets!==Ae||we.morphNormals!==Ye||we.morphColors!==Ze||we.toneMapping!==ct||we.morphTargetsCount!==qe)&&(je=!0):(je=!0,we.__version=F.version);let Ot=we.currentProgram;je===!0&&(Ot=ni(F,P,D));let mn=!1,wt=!1,Bn=!1,rt=Ot.getUniforms(),Lt=we.uniforms;if(Te.useProgram(Ot.program)&&(mn=!0,wt=!0,Bn=!0),F.id!==h&&(h=F.id,wt=!0),mn||d!==c){Te.buffers.depth.getReversed()?(ie.copy(c.projectionMatrix),La(ie),Ua(ie),rt.setValue(v,"projectionMatrix",ie)):rt.setValue(v,"projectionMatrix",c.projectionMatrix),rt.setValue(v,"viewMatrix",c.matrixWorldInverse);let Rt=rt.map.cameraPosition;Rt!==void 0&&Rt.setValue(v,Le.setFromMatrixPosition(c.matrixWorld)),Ve.logarithmicDepthBuffer&&rt.setValue(v,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&rt.setValue(v,"isOrthographic",c.isOrthographicCamera===!0),d!==c&&(d=c,wt=!0,Bn=!0)}if(D.isSkinnedMesh){rt.setOptional(v,D,"bindMatrix"),rt.setOptional(v,D,"bindMatrixInverse");let St=D.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),rt.setValue(v,"boneTexture",St.boneTexture,p))}D.isBatchedMesh&&(rt.setOptional(v,D,"batchingTexture"),rt.setValue(v,"batchingTexture",D._matricesTexture,p),rt.setOptional(v,D,"batchingIdTexture"),rt.setValue(v,"batchingIdTexture",D._indirectTexture,p),rt.setOptional(v,D,"batchingColorTexture"),D._colorsTexture!==null&&rt.setValue(v,"batchingColorTexture",D._colorsTexture,p));let Ut=O.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&Ee.update(D,O,Ot),(wt||we.receiveShadow!==D.receiveShadow)&&(we.receiveShadow=D.receiveShadow,rt.setValue(v,"receiveShadow",D.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Lt.envMap.value=_e,Lt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&P.environment!==null&&(Lt.envMapIntensity.value=P.environmentIntensity),wt&&(rt.setValue(v,"toneMappingExposure",g.toneMappingExposure),we.needsLights&&ws(Lt,Bn),te&&F.fog===!0&&le.refreshFogUniforms(Lt,te),le.refreshMaterialUniforms(Lt,F,V,oe,a.state.transmissionRenderTarget[c.id]),Pn.upload(v,Eo(we),Lt,p)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Pn.upload(v,Eo(we),Lt,p),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&rt.setValue(v,"center",D.center),rt.setValue(v,"modelViewMatrix",D.modelViewMatrix),rt.setValue(v,"normalMatrix",D.normalMatrix),rt.setValue(v,"modelMatrix",D.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let St=F.uniformsGroups;for(let Rt=0,Vi=St.length;Rt<Vi;Rt++){let Jt=St[Rt];T.update(Jt,Ot),T.bind(Jt,Ot)}}return Ot}function ws(c,P){c.ambientLightColor.needsUpdate=P,c.lightProbe.needsUpdate=P,c.directionalLights.needsUpdate=P,c.directionalLightShadows.needsUpdate=P,c.pointLights.needsUpdate=P,c.pointLightShadows.needsUpdate=P,c.spotLights.needsUpdate=P,c.spotLightShadows.needsUpdate=P,c.rectAreaLights.needsUpdate=P,c.hemisphereLights.needsUpdate=P}function ys(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(c,P,O){pe.get(c.texture).__webglTexture=P,pe.get(c.depthTexture).__webglTexture=O;let F=pe.get(c);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=O===void 0,F.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(c,P){let O=pe.get(c);O.__webglFramebuffer=P,O.__useDefaultFramebuffer=P===void 0};let Ds=v.createFramebuffer();this.setRenderTarget=function(c,P=0,O=0){R=c,A=P,U=O;let F=!0,D=null,te=!1,ue=!1;if(c){let _e=pe.get(c);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(v.FRAMEBUFFER,null),F=!1;else if(_e.__webglFramebuffer===void 0)p.setupRenderTarget(c);else if(_e.__hasExternalTextures)p.rebindTextures(c,pe.get(c.texture).__webglTexture,pe.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){let Ae=c.depthTexture;if(_e.__boundDepthTexture!==Ae){if(Ae!==null&&pe.has(Ae)&&(c.width!==Ae.image.width||c.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");p.setupDepthRenderbuffer(c)}}let Ie=c.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);let Fe=pe.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(Fe[P])?D=Fe[P][O]:D=Fe[P],te=!0):c.samples>0&&p.useMultisampledRTT(c)===!1?D=pe.get(c).__webglMultisampledFramebuffer:Array.isArray(Fe)?D=Fe[O]:D=Fe,C.copy(c.viewport),$.copy(c.scissor),G=c.scissorTest}else C.copy(Be).multiplyScalar(V).floor(),$.copy(We).multiplyScalar(V).floor(),G=ze;if(O!==0&&(D=Ds),Te.bindFramebuffer(v.FRAMEBUFFER,D)&&F&&Te.drawBuffers(c,D),Te.viewport(C),Te.scissor($),Te.setScissorTest(G),te){let _e=pe.get(c.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+P,_e.__webglTexture,O)}else if(ue){let _e=pe.get(c.texture),Ie=P;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,_e.__webglTexture,O,Ie)}else if(c!==null&&O!==0){let _e=pe.get(c.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,_e.__webglTexture,O)}h=-1},this.readRenderTargetPixels=function(c,P,O,F,D,te,ue){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&ue!==void 0&&(he=he[ue]),he){Te.bindFramebuffer(v.FRAMEBUFFER,he);try{let _e=c.texture,Ie=_e.format,Fe=_e.type;if(!Ve.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=c.width-F&&O>=0&&O<=c.height-D&&v.readPixels(P,O,F,D,xe.convert(Ie),xe.convert(Fe),te)}finally{let _e=R!==null?pe.get(R).__webglFramebuffer:null;Te.bindFramebuffer(v.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(c,P,O,F,D,te,ue){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&ue!==void 0&&(he=he[ue]),he){let _e=c.texture,Ie=_e.format,Fe=_e.type;if(!Ve.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=c.width-F&&O>=0&&O<=c.height-D){Te.bindFramebuffer(v.FRAMEBUFFER,he);let Ae=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Ae),v.bufferData(v.PIXEL_PACK_BUFFER,te.byteLength,v.STREAM_READ),v.readPixels(P,O,F,D,xe.convert(Ie),xe.convert(Fe),0);let Ye=R!==null?pe.get(R).__webglFramebuffer:null;Te.bindFramebuffer(v.FRAMEBUFFER,Ye);let Ze=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Da(v,Ze,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Ae),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,te),v.deleteBuffer(Ae),v.deleteSync(Ze),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(c,P=null,O=0){c.isTexture!==!0&&(jt("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,c=arguments[1]);let F=Math.pow(2,-O),D=Math.floor(c.image.width*F),te=Math.floor(c.image.height*F),ue=P!==null?P.x:0,he=P!==null?P.y:0;p.setTexture2D(c,0),v.copyTexSubImage2D(v.TEXTURE_2D,O,0,0,ue,he,D,te),Te.unbindTexture()};let Ls=v.createFramebuffer(),Us=v.createFramebuffer();this.copyTextureToTexture=function(c,P,O=null,F=null,D=0,te=null){c.isTexture!==!0&&(jt("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,c=arguments[1],P=arguments[2],te=arguments[3]||0,O=null),te===null&&(D!==0?(jt("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=D,D=0):te=0);let ue,he,_e,Ie,Fe,Ae,Ye,Ze,ct,ot=c.isCompressedTexture?c.mipmaps[te]:c.image;if(O!==null)ue=O.max.x-O.min.x,he=O.max.y-O.min.y,_e=O.isBox3?O.max.z-O.min.z:1,Ie=O.min.x,Fe=O.min.y,Ae=O.isBox3?O.min.z:0;else{let Ut=Math.pow(2,-D);ue=Math.floor(ot.width*Ut),he=Math.floor(ot.height*Ut),c.isDataArrayTexture?_e=ot.depth:c.isData3DTexture?_e=Math.floor(ot.depth*Ut):_e=1,Ie=0,Fe=0,Ae=0}F!==null?(Ye=F.x,Ze=F.y,ct=F.z):(Ye=0,Ze=0,ct=0);let qe=xe.convert(P.format),we=xe.convert(P.type),pt;P.isData3DTexture?(p.setTexture3D(P,0),pt=v.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(p.setTexture2DArray(P,0),pt=v.TEXTURE_2D_ARRAY):(p.setTexture2D(P,0),pt=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,P.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,P.unpackAlignment);let je=v.getParameter(v.UNPACK_ROW_LENGTH),Ot=v.getParameter(v.UNPACK_IMAGE_HEIGHT),mn=v.getParameter(v.UNPACK_SKIP_PIXELS),wt=v.getParameter(v.UNPACK_SKIP_ROWS),Bn=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,ot.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ot.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ie),v.pixelStorei(v.UNPACK_SKIP_ROWS,Fe),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ae);let rt=c.isDataArrayTexture||c.isData3DTexture,Lt=P.isDataArrayTexture||P.isData3DTexture;if(c.isDepthTexture){let Ut=pe.get(c),St=pe.get(P),Rt=pe.get(Ut.__renderTarget),Vi=pe.get(St.__renderTarget);Te.bindFramebuffer(v.READ_FRAMEBUFFER,Rt.__webglFramebuffer),Te.bindFramebuffer(v.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Jt=0;Jt<_e;Jt++)rt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,pe.get(c).__webglTexture,D,Ae+Jt),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,pe.get(P).__webglTexture,te,ct+Jt)),v.blitFramebuffer(Ie,Fe,ue,he,Ye,Ze,ue,he,v.DEPTH_BUFFER_BIT,v.NEAREST);Te.bindFramebuffer(v.READ_FRAMEBUFFER,null),Te.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(D!==0||c.isRenderTargetTexture||pe.has(c)){let Ut=pe.get(c),St=pe.get(P);Te.bindFramebuffer(v.READ_FRAMEBUFFER,Ls),Te.bindFramebuffer(v.DRAW_FRAMEBUFFER,Us);for(let Rt=0;Rt<_e;Rt++)rt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ut.__webglTexture,D,Ae+Rt):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ut.__webglTexture,D),Lt?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,St.__webglTexture,te,ct+Rt):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,St.__webglTexture,te),D!==0?v.blitFramebuffer(Ie,Fe,ue,he,Ye,Ze,ue,he,v.COLOR_BUFFER_BIT,v.NEAREST):Lt?v.copyTexSubImage3D(pt,te,Ye,Ze,ct+Rt,Ie,Fe,ue,he):v.copyTexSubImage2D(pt,te,Ye,Ze,Ie,Fe,ue,he);Te.bindFramebuffer(v.READ_FRAMEBUFFER,null),Te.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Lt?c.isDataTexture||c.isData3DTexture?v.texSubImage3D(pt,te,Ye,Ze,ct,ue,he,_e,qe,we,ot.data):P.isCompressedArrayTexture?v.compressedTexSubImage3D(pt,te,Ye,Ze,ct,ue,he,_e,qe,ot.data):v.texSubImage3D(pt,te,Ye,Ze,ct,ue,he,_e,qe,we,ot):c.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,te,Ye,Ze,ue,he,qe,we,ot.data):c.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,te,Ye,Ze,ot.width,ot.height,qe,ot.data):v.texSubImage2D(v.TEXTURE_2D,te,Ye,Ze,ue,he,qe,we,ot);v.pixelStorei(v.UNPACK_ROW_LENGTH,je),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Ot),v.pixelStorei(v.UNPACK_SKIP_PIXELS,mn),v.pixelStorei(v.UNPACK_SKIP_ROWS,wt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Bn),te===0&&P.generateMipmaps&&v.generateMipmap(pt),Te.unbindTexture()},this.copyTextureToTexture3D=function(c,P,O=null,F=null,D=0){return c.isTexture!==!0&&(jt("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,F=arguments[1]||null,c=arguments[2],P=arguments[3],D=arguments[4]||0),jt('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(c,P,O,F,D)},this.initRenderTarget=function(c){pe.get(c).__webglFramebuffer===void 0&&p.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?p.setTextureCube(c,0):c.isData3DTexture?p.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?p.setTexture2DArray(c,0):p.setTexture2D(c,0),Te.unbindTexture()},this.resetState=function(){A=0,U=0,R=null,Te.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=at._getDrawingBufferColorSpace(t),n.unpackColorSpace=at._getUnpackColorSpace()}};var gs={type:"change"},po={type:"start"},Es={type:"end"},Li=new yr,vs=new Ti,cd=Math.cos(70*Cr.DEG2RAD),dt=new Re,At=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uo=1e-6,Ui=class extends qr{constructor(t,n=null){super(t,n),this.state=et.NONE,this.enabled=!0,this.target=new Re,this.cursor=new Re,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qt.ROTATE,MIDDLE:qt.DOLLY,RIGHT:qt.PAN},this.touches={ONE:$t.ROTATE,TWO:$t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Re,this._lastQuaternion=new Ei,this._lastTargetPosition=new Re,this._quat=new Ei().setFromUnitVectors(t.up,new Re(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bi,this._sphericalDelta=new bi,this._scale=1,this._panOffset=new Re,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new Re,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ud.bind(this),this._onPointerDown=fd.bind(this),this._onPointerUp=dd.bind(this),this._onContextMenu=Ed.bind(this),this._onMouseWheel=md.bind(this),this._onKeyDown=_d.bind(this),this._onTouchStart=gd.bind(this),this._onTouchMove=vd.bind(this),this._onMouseDown=pd.bind(this),this._onMouseMove=hd.bind(this),this._interceptControlDown=Sd.bind(this),this._interceptControlUp=Md.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gs),this.update(),this.state=et.NONE}update(t=null){let n=this.object.position;dt.copy(n).sub(this.target),dt.applyQuaternion(this._quat),this._spherical.setFromVector3(dt),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=At:i>Math.PI&&(i-=At),o<-Math.PI?o+=At:o>Math.PI&&(o-=At),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=u!=this._spherical.radius}if(dt.setFromSpherical(this._spherical),dt.applyQuaternion(this._quatInverse),n.copy(this.target).add(dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){let l=dt.length();u=this._clampDistance(l*this._scale);let M=l-u;this.object.position.addScaledVector(this._dollyDirection,M),this.object.updateMatrixWorld(),r=!!M}else if(this.object.isOrthographicCamera){let l=new Re(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let M=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=M!==this.object.zoom;let S=new Re(this._mouse.x,this._mouse.y,0);S.unproject(this.object),this.object.position.sub(S).add(l),this.object.updateMatrixWorld(),u=dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Li.origin.copy(this.object.position),Li.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Li.direction))<cd?this.object.lookAt(this.target):(vs.setFromNormalAndCoplanarPoint(this.object.up,this.target),Li.intersectPlane(vs,this.target))))}else if(this.object.isOrthographicCamera){let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uo||this._lastTargetPosition.distanceToSquared(this.target)>uo?(this.dispatchEvent(gs),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?At/60*this.autoRotateSpeed*t:At/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){dt.setFromMatrixColumn(n,0),dt.multiplyScalar(-t),this._panOffset.add(dt)}_panUp(t,n){this.screenSpacePanning===!0?dt.setFromMatrixColumn(n,1):(dt.setFromMatrixColumn(n,0),dt.crossVectors(this.object.up,dt)),dt.multiplyScalar(t),this._panOffset.add(dt)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;dt.copy(o).sub(this.target);let r=dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),o=t-i.left,r=n-i.top,u=i.width,l=i.height;this._mouse.x=o/u*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(At*this._rotateDelta.x/n.clientHeight),this._rotateUp(At*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-At*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,o=t.pageY-n.y,r=Math.sqrt(i*i+o*o);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(o,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(At*this._rotateDelta.x/n.clientHeight),this._rotateUp(At*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,o=t.pageY-n.y,r=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let u=(t.pageX+n.x)*.5,l=(t.pageY+n.y)*.5;this._updateZoomParameters(u,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new He,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function fd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function ud(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function dd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Es),this.state=et.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function pd(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=et.DOLLY;break;case qt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}break;case qt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(po)}function hd(e){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function md(e){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(e.preventDefault(),this.dispatchEvent(po),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Es))}function _d(e){this.enabled!==!1&&this._handleKeyDown(e)}function gd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case $t.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=et.TOUCH_ROTATE;break;case $t.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case $t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=et.TOUCH_DOLLY_PAN;break;case $t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(po)}function vd(e){switch(this._trackPointer(e),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=et.NONE}}function Ed(e){this.enabled!==!1&&e.preventDefault()}function Sd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Md(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ii={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Td=new Ri(-1,1,1,-1,0,1),ho=class extends bt{constructor(){super(),this.setAttribute("position",new Si([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Si([0,2,0,0,2,0],2))}},xd=new ho,yn=class{constructor(t){this._mesh=new Je(xd,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Td)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ni=class extends Bt{constructor(t,n){super(),this.textureID=n!==void 0?n:"tDiffuse",t instanceof vt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=an.clone(t.uniforms),this.material=new vt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new yn(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jn=class extends Bt{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){let o=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let u,l;this.inverse?(u=0,l=1):(u=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),r.buffers.stencil.setFunc(o.ALWAYS,u,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(o.EQUAL,1,4294967295),r.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),r.buffers.stencil.setLocked(!0)}},Oi=class extends Bt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fi=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let i=t.getSize(new He);this._width=i.width,this._height=i.height,n=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ft}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ni(Ii),this.copyPass.material.blending=Gt,this.clock=new Xr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let o=0,r=this.passes.length;o<r;o++){let u=this.passes[o];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),u.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),u.needsSwap){if(i){let l=this.renderer.getContext(),M=this.renderer.state.buffers.stencil;M.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),M.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Jn!==void 0&&(u instanceof Jn?i=!0:u instanceof Oi&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bi=class extends Bt{constructor(t,n,i=null,o=null,r=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ce}render(t,n,i){let o=t.autoClear;t.autoClear=!1;let r,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),t.autoClear=o}};var Ss={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Dn=class e extends Bt{constructor(t,n,i,o){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new He(t.x,t.y):new He(256,256),this.clearColor=new Ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,u,{type:Ft}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let E=0;E<this.nMips;E++){let m=new Dt(r,u,{type:Ft});m.texture.name="UnrealBloomPass.h"+E,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let x=new Dt(r,u,{type:Ft});x.texture.name="UnrealBloomPass.v"+E,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),r=Math.round(r/2),u=Math.round(u/2)}let l=Ss;this.highPassUniforms=an.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let M=[3,5,7,9,11];r=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let E=0;E<this.nMips;E++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(M[E])),this.separableBlurMaterials[E].uniforms.invSize.value=new He(1/r,1/u),r=Math.round(r/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let S=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=S,this.bloomTintColors=[new Re(1,1,1),new Re(1,1,1),new Re(1,1,1),new Re(1,1,1),new Re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let y=Ii;this.copyUniforms=an.clone(y.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:y.vertexShader,fragmentShader:y.fragmentShader,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ce,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new yn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),o=Math.round(n/2);this.renderTargetBright.setSize(i,o);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,o),this.renderTargetsVertical[r].setSize(i,o),this.separableBlurMaterials[r].uniforms.invSize.value=new He(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,n,i,o,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let u=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let l=this.renderTargetBright;for(let M=0;M<this.nMips;M++)this.fsQuad.material=this.separableBlurMaterials[M],this.separableBlurMaterials[M].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[M].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[M]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[M].uniforms.colorTexture.value=this.renderTargetsHorizontal[M].texture,this.separableBlurMaterials[M].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[M]),t.clear(),this.fsQuad.render(t),l=this.renderTargetsVertical[M];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=u}getSeparableBlurMaterial(t){let n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new vt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new vt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Dn.BlurDirectionX=new He(1,0);Dn.BlurDirectionY=new He(0,1);async function Ms(e,t,n){let i=Math.min(window.devicePixelRatio||1,2);if(typeof navigator<"u"&&navigator.gpu)try{if(await navigator.gpu.requestAdapter()){let x=(await import("./chunks/three.webgpu-DB6ZTOQ3.js")).WebGPURenderer,L=new x({antialias:!0,powerPreference:"high-performance"});return L.setPixelRatio(i),L.setSize(t,n),L.toneMapping=Vn,L.toneMappingExposure=1.15,await L.init(),e.appendChild(L.domElement),{backendName:"WebGPU",domElement:L.domElement,setSize(b,f){L.setSize(b,f)},setBloomStrength(){},render(b,f){L.render(b,f)},dispose(){try{L.dispose()}catch{}L.domElement?.remove()}}}}catch{}let o=new yi({antialias:!0,powerPreference:"high-performance",alpha:!1});o.setPixelRatio(i),o.setSize(t,n),o.toneMapping=Vn,o.toneMappingExposure=1.22,e.appendChild(o.domElement);let r=new Kn,u=new Xt(50,t/Math.max(1,n),.1,1e3),l=new Fi(o);l.setPixelRatio(i);let M=new Bi(r,u);l.addPass(M);let S=new Dn(new He(t,n),.78,.48,.1);l.addPass(S);let y=.78;return{backendName:"WebGL2",domElement:o.domElement,setSize(E,m){o.setSize(E,m),l.setSize(E,m),S.setSize(E,m)},setBloomStrength(E){y=E,S.strength=E},render(E,m){if(y<=.001){o.render(E,m);return}M.scene=E,M.camera=m,l.render()},dispose(){try{l.dispose(),o.dispose()}catch{}o.domElement?.remove()}}}var ei={themeName:"Neon Night",isDark:!0,modernGraphs:!0,background:{hex:"#0B0F1A",rgba:[.043,.059,.102,.92]},graphBG:{hex:"#0E1524",rgba:[.055,.082,.141,.9]},fg1:{hex:"#00E5FF",rgba:[0,.898,1,1]},fg2:{hex:"#FF2BD6",rgba:[1,.169,.839,1]},fg3:{hex:"#FFE66D",rgba:[1,.902,.427,1]},border:{hex:"#00E5FF",rgba:[0,.898,1,.3]},text:{hex:"#E6F1FF",rgba:[.902,.945,1,1]}};function mo(e){let t=e&&e.fg1?e:ei,n=document.documentElement.style,i=t.isDark!==!1,o=t.background?.hex||"#0B0F1A",r=t.graphBG?.hex||"#0E1524",u=t.fg1?.hex||"#00E5FF",l=t.fg2?.hex||"#FF2BD6",M=t.fg3?.hex||"#FFE66D",S=t.text?.hex||(i?"#E6F1FF":"#0B1220");n.setProperty("--xrg-bg",o),n.setProperty("--xrg-graph-bg",r),n.setProperty("--xrg-fg1",u),n.setProperty("--xrg-fg2",l),n.setProperty("--xrg-fg3",M),n.setProperty("--xrg-text",S),n.setProperty("--xrg-muted",i?"rgba(230, 241, 255, 0.68)":"rgba(15, 23, 42, 0.68)"),n.setProperty("--xrg-border",i?`${u}4D`:`${u}55`),n.setProperty("--xrg-glass",i?"rgba(12, 18, 32, 0.74)":"rgba(255, 255, 255, 0.78)"),n.setProperty("--xrg-glass-hover",i?"rgba(24, 36, 62, 0.88)":"rgba(235, 242, 252, 0.92)")}function Ts(e,t,n){let i=t&&t.fg1?t:ei,o=i.isDark!==!1,r=new Ce(i.background?.hex||"#0B0F1A");n===3&&(r=new Ce(o?"#06080f":"#e6ebf2")),e.background=r,e.fog?e.fog.color.copy(r):e.fog=new Ir(r.getHex(),.0042)}function xs(e,t,n){return!n||!(e?.isDark!==!1)?0:t===1?.72:t===2?.95:t===3?.65:.78}function Ln(e,t){let i=Math.max(0,Math.min(1,t))*(e.length-1),o=Math.min(e.length-2,Math.floor(i)),r=i-o,u=e[o],l=e[o+1];return[u[0]+(l[0]-u[0])*r,u[1]+(l[1]-u[1])*r,u[2]+(l[2]-u[2])*r]}var Rd=[[.01,.01,.04],[.26,.04,.41],[.58,.15,.4],[.87,.32,.23],[.98,.65,.04],[.99,1,.64]],bd=[[.01,.01,.04],[.23,.06,.44],[.55,.16,.51],[.87,.29,.41],[.99,.62,.43],[.99,.99,.75]],Ad=[[.05,.03,.53],[.42,0,.66],[.7,.17,.56],[.88,.39,.38],[.99,.65,.21],[.94,.98,.13]],Cd=[[.27,0,.33],[.28,.16,.48],[.19,.41,.56],[.13,.57,.55],[.37,.79,.38],[.99,.91,.15]];function hn(e,t,n){switch(e){case 1:return Ln(Rd,t);case 2:return Ln(bd,t);case 3:return Ln(Ad,t);case 4:return Ln(Cd,t);case 0:default:{let i=new Ce(n?.graphBG?.hex||"#0e1524"),o=new Ce(n?.fg1?.hex||"#00e5ff"),r=new Ce(n?.fg2?.hex||"#ff2bd6"),u=new Ce(n?.fg3?.hex||"#ffe66d"),l=[[i.r*.75,i.g*.75,i.b*.75],[o.r*.65,o.g*.65,o.b*.65],[o.r,o.g,o.b],[r.r,r.g,r.b],[u.r,u.g,u.b]];return Ln(l,t)}}}function Un(e){let t=[[.06,.67,.95],[.54,.81,.22],[.98,.68,.15],[1,.25,.25]],[n,i,o]=Ln(t,e);return new Ce(n,i,o)}function Qt(e,t,n=.85){let i=new kr(e,12),o=new Yt({color:t,transparent:!0,opacity:n});return new xn(i,o)}function Ct(e){let t=Number(e)||0;return t>=1024*1024*1024?`${(t/(1024*1024*1024)).toFixed(2)} GB`:t>=1024*1024?`${(t/(1024*1024)).toFixed(1)} MB`:t>=1024?`${(t/1024).toFixed(1)} KB`:`${Math.round(t)} B`}function Pd(e){let t=Math.max(0,Math.floor(e||0)),n=Math.floor(t/86400),i=Math.floor(t%86400/3600),o=Math.floor(t%3600/60);return n>0?`${n}d ${i}h ${o}m`:`${i}h ${o}m`}function Rs(e){let t=new ht,n=[],i=new ln(16777215,.55),o=new sn(16777215,1.15);o.position.set(28,48,32);let r=new Wr(58879,2,140);r.position.set(-30,22,-25),t.add(i,o,r);let u=new Kr(52,12,6,64,1979732,1319480);u.position.y=-7.5,u.material.transparent=!0,u.material.opacity=.45,t.add(u);let l=new bn({color:58879,emissive:58879,emissiveIntensity:.45,flatShading:!0,shininess:90,transparent:!0,opacity:.92}),M=l.clone(),S=l.clone(),y=l.clone(),E=l.clone(),m=l.clone(),x=l.clone(),L=l.clone(),b=new ht,f=new zr(5.2,0),a=new Je(f,l);a.userData.inspectorKey="soc",n.push(a);let w=Qt(f,58879,.9);a.add(w),b.add(a);let _=new xi(8.2,.14,8,64),g=new Nt({color:58879,transparent:!0,opacity:.55}),B=new Je(_,g);B.rotation.x=Math.PI/2,b.add(B),t.add(b);let A=new ht;t.add(A);let U=[],R=new on(1.5,1,1.5),h=new Zn(1,0),d=-1,C=[];function $(J,N,z,ee){for(;A.children.length>0;){let Se=A.children[0];A.remove(Se)}if(U=[],C=new Array(J).fill(0),d=J,J<=0)return;let Ee=Math.max(15.5,13+J*.28),ae=N===1;for(let Se=0;Se<J;Se++){let xe=Se/J*Math.PI*2,Pe=new bn({color:z,emissive:z,emissiveIntensity:.35,flatShading:!0,shininess:85,wireframe:N===2,transparent:N!==2,opacity:.92}),T=new Je(ae?h:R,Pe);if(T.position.set(Math.cos(xe)*Ee,-4,Math.sin(xe)*Ee),T.rotation.y=-xe,T.userData.inspectorKey="cpu",N!==2){let re=Qt(ae?h:R,ee,.55);T.add(re)}A.add(T),n.push(T),U.push({mesh:T,mat:Pe,angle:xe,ringRadius:Ee})}}let G=new ht;G.position.set(32,2.5,-10);let q=new on(11,2,6.4),Q=new Je(q,M);Q.userData.inspectorKey="gpu",Q.add(Qt(q,16722902,.85)),n.push(Q),G.add(Q);let W=new xi(4.8,.24,10,48),oe=new Nt({color:16722902,transparent:!0,opacity:.85}),V=new Je(W,oe);V.rotation.x=Math.PI/2,V.position.y=1.6,G.add(V),t.add(G);let ve=new ht;ve.position.set(-32,1.5,-10);let Be=[{key:"wired",y:-2.2,r:4.5,h:1.5},{key:"active",y:-.4,r:4.2,h:1.5},{key:"inactive",y:1.4,r:3.9,h:1.5},{key:"free",y:3.2,r:3.6,h:1.5}].map(J=>{let N=new $n(J.r,J.r,J.h,16),z=S.clone(),ee=new Je(N,z);return ee.position.y=J.y,ee.userData.inspectorKey="memory",ee.add(Qt(N,58879,.55)),n.push(ee),ve.add(ee),{key:J.key,mesh:ee,mat:z}});t.add(ve);let We=new ht;We.position.set(22,-1,26);let ze=new $n(3.4,3.8,7.5,6),k=new Je(ze,y);k.userData.inspectorKey="disk",k.add(Qt(ze,16770669,.75)),n.push(k),We.add(k),t.add(We);let X=new ht;X.position.set(-22,.5,26);let ne=new Zn(4,0),ie=new Je(ne,E);ie.userData.inspectorKey="network",ie.add(Qt(ne,58879,.85)),n.push(ie),X.add(ie),t.add(X);let ge=new ht;ge.position.set(0,6,-32);let Le=new Vr(3.8,0),me=new Je(Le,m);me.userData.inspectorKey="thermal",me.add(Qt(Le,16743001,.85)),n.push(me),ge.add(me);let Ue=new ht;Ue.visible=!1;for(let J=0;J<6;J++){let N=new on(.55,.14,3.8),z=new Je(N,new Nt({color:58879,transparent:!0,opacity:.75})),ee=J/6*Math.PI*2;z.position.set(Math.sin(ee)*3.4,0,Math.cos(ee)*3.4),z.rotation.y=ee,Ue.add(z)}ge.add(Ue),t.add(ge);let Ge=new ht;Ge.position.set(0,-1.5,34),Ge.visible=!1;let Ne=new $n(2.5,2.5,6.4,12),v=new Je(Ne,x);v.userData.inspectorKey="battery",v.add(Qt(Ne,5111710,.8)),n.push(v),Ge.add(v),t.add(Ge);let st=new ht;t.add(st);let Oe=[],Ve=new Zn(.85,0);for(let J=0;J<8;J++){let N=new Je(Ve,L.clone());N.visible=!1,N.userData.inspectorKey="processes",n.push(N),st.add(N),Oe.push(N)}let Xe=[{id:"gpu",from:new Re(0,0,0),to:G.position,arc:8,count:28},{id:"mem",from:new Re(0,0,0),to:ve.position,arc:7,count:28},{id:"disk",from:ve.position,to:We.position,arc:9,count:24},{id:"net",from:new Re(0,0,0),to:X.position,arc:8,count:28},{id:"thermal",from:new Re(0,0,0),to:ge.position,arc:8,count:18},{id:"battery",from:new Re(0,0,0),to:Ge.position,arc:6,count:16}].map(J=>{let N=J.from.clone().lerp(J.to,.5);N.y+=J.arc;let z=new Gr(J.from.clone(),N,J.to.clone()),ee=z.getPoints(36),Ee=new bt().setFromPoints(ee),ae=new Yt({color:58879,transparent:!0,opacity:.25}),Se=new qn(Ee,ae);t.add(Se);let xe=new Float32Array(J.count*3),Pe=new bt;Pe.setAttribute("position",new gt(xe,3));let T=new Fr({color:58879,size:1.15,transparent:!0,opacity:.9,blending:en,depthWrite:!1}),re=new Br(Pe,T);t.add(re);let H=new Float32Array(J.count);for(let K=0;K<J.count;K++)H[K]=K/J.count;return{...J,curve:z,line:Se,lineMat:ae,points:re,pGeo:Pe,pMat:T,positions:xe,offsets:H,speed:.15,activeFraction:.4}}),pe=null,p=[],s=0,I=e;function Z(J,N){I=J||I,s=N;let z=new Ce(I?.fg1?.hex||"#00E5FF"),ee=new Ce(I?.fg2?.hex||"#FF2BD6"),Ee=new Ce(I?.fg3?.hex||"#FFE66D"),ae=N===2,Se=N===3,xe=[{m:l,c:z},{m:M,c:ee},{m:S,c:z},{m:y,c:Ee},{m:E,c:z},{m,c:Ee},{m:x,c:ee},{m:L,c:Ee}];for(let{m:Pe,c:T}of xe)Pe.wireframe=ae,Pe.transparent=!ae,Pe.opacity=ae?1:.9,Se?(Pe.color.setHex(1975606),Pe.emissive.copy(T),Pe.emissiveIntensity=.65):(Pe.color.copy(T),Pe.emissive.copy(T),Pe.emissiveIntensity=ae?.65:.35);g.color.copy(z),oe.color.copy(ee),u.visible=!0,Xe.forEach((Pe,T)=>{let re=T%2===0?z:ee;Pe.lineMat.color.copy(re),Pe.pMat.color.copy(re)}),pe?.cpu?.cores&&$(pe.cpu.cores.length,N,z,ee)}function j(J){pe=J;let N=J?.cpu?.cores||[];if(N.length!==d){let Se=new Ce(I?.fg1?.hex||"#00E5FF"),xe=new Ce(I?.fg2?.hex||"#FF2BD6");$(N.length,s,Se,xe)}N.length>0&&(p=N.map(Se=>Number(Se.fast??Se.total??0)));let z=!!J?.battery?.present;Ge.visible=z;let ee=Xe.find(Se=>Se.id==="battery");ee&&(ee.line.visible=z,ee.points.visible=z);let Ee=J?.thermal?.fans||[];Ue.visible=Ee.length>0;let ae=J?.processes||[];for(let Se=0;Se<Oe.length;Se++){let xe=Oe[Se];if(Se<ae.length){xe.visible=!0;let T=.55+Math.max(.5,Math.min(100,Number(ae[Se].cpu)||0))/100*1.15;xe.scale.setScalar(T)}else xe.visible=!1}}function Y(J){Array.isArray(J)&&J.length>0&&(p=J)}function Me(J,N){let z=pe,ee=Number(z?.cpu?.average||0)/100,Ee=z?.gpus?.[0],ae=Number(Ee?.utilization||0)/100,Se=Number(z?.memory?.usedPercent||0)/100,xe=Math.max(1024*1024,Number(z?.disk?.maxBps||1048576)),Pe=Math.min(1,(Number(z?.disk?.readBps||0)+Number(z?.disk?.writeBps||0))/xe),T=Math.max(1024,Number(z?.network?.maxBps||1024)),re=Math.min(1,(Number(z?.network?.rxBps||0)+Number(z?.network?.txBps||0))/T),H=z?.thermal?.sensors||[],K=0;for(let be of H)Number(be.value)>K&&Number(be.value)<=150&&(K=Number(be.value));let ce=H.length>0?Math.max(0,Math.min(1,(K-25)/80)):0;a.rotation.y+=J*(.35+ee*1.2),a.rotation.x=Math.sin(N*.6)*.15;let fe=1+Math.sin(N*(2+ee*4))*(.03+ee*.06);a.scale.setScalar(fe),B.rotation.z+=J*(.5+ee*1.5),s===3&&(l.emissive.copy(Un(ee)),l.emissiveIntensity=.4+ee*1.3);for(let be=0;be<U.length;be++){let _t=Math.max(0,Math.min(1,Number(p[be]||0)/100));C[be]+=(_t-C[be])*Math.min(1,J*10);let Et=C[be],Qe=U[be];if(s===1){let Kt=.7+Et*1.9;Qe.mesh.scale.setScalar(Kt),Qe.mesh.position.y=-4+Et*3.5,Qe.mesh.rotation.y+=J*(.4+Et*1.6)}else{let Kt=.8+Et*9.5;Qe.mesh.scale.set(1,Kt,1),Qe.mesh.position.y=-7.5+Kt*.5}s===3?(Qe.mat.color.setHex(1712176),Qe.mat.emissive.copy(Un(Et)),Qe.mat.emissiveIntensity=.35+Et*1.45):Qe.mat.emissiveIntensity=.2+Et*1.1}G.position.y=2.5+Math.sin(N*1.2)*.4,V.rotation.z+=J*(.4+ae*2.2),s===3?(M.emissive.copy(Un(ae)),M.emissiveIntensity=.35+ae*1.3):M.emissiveIntensity=.25+ae*.95;let De=Math.max(1,Number(z?.memory?.physicalTotal||1)),it={wired:Number(z?.memory?.wired||0)/De,active:Number(z?.memory?.active||0)/De,inactive:Number(z?.memory?.inactive||0)/De,free:Number(z?.memory?.free||0)/De};for(let be of Be){let _t=Math.max(.05,Math.min(1,it[be.key]*2.2));be.mesh.scale.y=.35+_t*1.1,s===3?be.mat.emissive.copy(Un(Se)):be.mat.emissiveIntensity=.2+_t*.7}k.rotation.y+=J*(.2+Pe*1.8),y.emissiveIntensity=.2+Pe*1.1,ie.rotation.y-=J*(.3+re*2.2),ie.rotation.x=Math.sin(N*1.5)*.2,E.emissiveIntensity=.2+re*1.2,me.rotation.y+=J*.35,s===3&&(m.emissive.copy(H.length>0?Un(ce):new Ce(4937059)),m.emissiveIntensity=H.length>0?.4+ce*1.4:.25);let lt=z?.thermal?.fans||[];if(lt.length>0){let be=Math.max(1e3,Number(lt[0].maxRPM||4e3)),_t=Math.max(.08,Math.min(1,Number(lt[0].actualRPM||0)/be));Ue.rotation.y+=J*(1.2+_t*9)}if(Ge.visible){let be=Math.max(0,Math.min(1,Number(z?.battery?.percent||0)/100));v.scale.y=.25+be*.85,x.emissiveIntensity=z?.battery?.isCharging?.5+Math.sin(N*4)*.25:.2+be*.5}for(let be=0;be<Oe.length;be++){let _t=Oe[be];if(!_t.visible)continue;let Et=N*(.35+be*.04)+be/8*Math.PI*2,Qe=10.5+be%3*1.4;_t.position.set(Math.cos(Et)*Qe,3.8+Math.sin(N*1.5+be)*1.2,Math.sin(Et)*Qe),_t.rotation.y+=J*1.2}let $e={gpu:ae,mem:Se,disk:Pe,net:re,thermal:ce,battery:Ge.visible?z?.battery?.isCharging?.8:.25:0},mt=new Re;for(let be of Xe){if(!be.points.visible)continue;let _t=$e[be.id]??.1,Et=.08+_t*.72;be.lineMat.opacity=.14+_t*.45;for(let Qe=0;Qe<be.count;Qe++)be.offsets[Qe]=(be.offsets[Qe]+J*Et)%1,be.curve.getPoint(be.offsets[Qe],mt),be.positions[Qe*3]=mt.x,be.positions[Qe*3+1]=mt.y,be.positions[Qe*3+2]=mt.z;be.pGeo.attributes.position.needsUpdate=!0}}function le(J){let N=pe;if(!N)return null;switch(J){case"soc":case"cpu":return{title:J==="soc"?`${N.host?.model||"Mac"} SoC`:`CPU (${N.cpu?.coreCount||0} Cores)`,rows:[["Host",N.host?.hostname||"localhost"],["Average CPU",`${Number(N.cpu?.average||0).toFixed(1)}%`],["Load Avg (1m)",Number(N.host?.loadAverage||0).toFixed(2)],["Uptime",Pd(N.host?.uptimeSeconds)]]};case"gpu":{let z=N.gpus?.[0],ee=Number(z?.totalVRAM||0),Ee=Number(z?.usedVRAM||0);return{title:`GPU (${z?.vendor||"Integrated"})`,rows:[["Utilization",`${Number(z?.utilization||0).toFixed(1)}%`],["VRAM Used",ee>0?`${Ct(Ee)} / ${Ct(ee)}`:"Unified / N/A"],["CPU Wait",`${(Number(z?.cpuWaitNs||0)/1e6).toFixed(2)} ms`]]}}case"memory":return{title:"Memory Vault",rows:[["Used",`${Number(N.memory?.usedPercent||0).toFixed(1)}%`],["Wired",Ct(N.memory?.wired)],["Active",Ct(N.memory?.active)],["Inactive",Ct(N.memory?.inactive)],["Free",Ct(N.memory?.free)],["Swap",`${Ct(N.memory?.usedSwap)} / ${Ct(N.memory?.totalSwap)}`]]};case"disk":return{title:"Storage I/O",rows:[["Read Rate",`${Ct(N.disk?.readBps)}/s`],["Write Rate",`${Ct(N.disk?.writeBps)}/s`],["Peak Scale",`${Ct(N.disk?.maxBps)}/s`]]};case"network":return{title:`Network (${N.network?.interfaceName||"All"})`,rows:[["Download (RX)",`${Ct(N.network?.rxBps)}/s`],["Upload (TX)",`${Ct(N.network?.txBps)}/s`],["Max Scale",`${Ct(N.network?.maxBps)}/s`]]};case"thermal":{let z=[];for(let ee of(N.thermal?.sensors||[]).slice(0,4))z.push([ee.label,`${Number(ee.value).toFixed(1)}${ee.units||"\xB0C"}`]);for(let ee of(N.thermal?.fans||[]).slice(0,2))z.push([ee.name,`${ee.actualRPM} RPM`]);return z.length===0&&z.push(["Sensors","No readings available"]),{title:"Thermals & Cooling",rows:z}}case"battery":return{title:"Power & Battery",rows:N.battery?.present?[["Charge",`${N.battery.percent}%`],["State",N.battery.isCharging?"Charging":N.battery.isPluggedIn?"AC Power":"On Battery"],["Draw / Charge",`${Number(N.battery.isCharging?N.battery.chargeWatts:N.battery.dischargeWatts).toFixed(1)} W`]]:[["Battery","Not present"]]};case"processes":{let z=(N.processes||[]).slice(0,5).map(ee=>[ee.command,`${Number(ee.cpu).toFixed(1)}%`]);return{title:"Top Processes",rows:z.length?z:[["Processes","Sampling\u2026"]]}}default:return null}}function de(J){switch(J){case"cpu":return{pos:[0,22,34],target:[0,0,0]};case"gpu":return{pos:[48,18,18],target:[26,2,-8]};case"io":return{pos:[0,24,58],target:[0,0,24]};case"overview":default:return{pos:[0,36,72],target:[0,0,0]}}}return{group:t,clickableObjects:n,applyVisualStyleAndTheme:Z,updateSnapshot:j,updateFastCPU:Y,update:Me,getInspectorData:le,getCameraPreset:de}}var tt=128,Pt=96,In=160,Nn=88,Hi=68,Gi=24;function bs(e){let t=new ht,n=new ln(16777215,.7),i=new sn(16777215,1.1);i.position.set(25,50,30),t.add(n,i);let o=new jn(96,16,58879,1451067);o.position.y=-.3,o.material.transparent=!0,o.material.opacity=.35,t.add(o);let r=new Float32Array(Pt*tt),u=0,l=new Float32Array(In*tt),M=0,S=new Uint8Array(tt*In*4),y=new Nr(S,tt,In,It,kt);y.magFilter=Vt,y.minFilter=Vt,y.needsUpdate=!0;let E=new Rn(Nn,Hi,tt-1,Pt-1);E.rotateX(-Math.PI/2);let m=tt*Pt,x=new Float32Array(m*3);E.setAttribute("color",new gt(x,3));let L=new bn({vertexColors:!0,shininess:65,side:Mt,flatShading:!1}),b=new Je(E,L);t.add(b);let f=Math.floor(Pt/2),a=new Float32Array(f*(tt-1)*2*3),w=new Float32Array(f*(tt-1)*2*3),_=new bt;_.setAttribute("position",new gt(a,3)),_.setAttribute("color",new gt(w,3));let g=new Yt({vertexColors:!0,transparent:!0,opacity:.92}),B=new xn(_,g);t.add(B);let A=new Float32Array(Pt*(tt-1)*2*3),U=new Float32Array(Pt*(tt-1)*2*3),R=new bt;R.setAttribute("position",new gt(A,3)),R.setAttribute("color",new gt(U,3));let h=new Yt({vertexColors:!0,transparent:!0,opacity:.96}),d=new xn(R,h);d.visible=!1,t.add(d);let C=new Rn(Nn,Hi);C.rotateX(-Math.PI/2);let $=new Nt({map:y,side:Mt}),G=new Je(C,$);G.visible=!1,t.add(G);let q=0,Q=0,W=e,oe=!0;function V(ze){if(!ze||ze.length===0)return;let k=u*tt;for(let ne=0;ne<tt;ne++){let ie=ne<ze.length?ze[ne]:0;r[k+ne]=Math.max(0,Math.min(1,Number(ie)||0))}u=(u+1)%Pt;let X=M*tt;for(let ne=0;ne<tt;ne++){let ie=ne<ze.length?ze[ne]:0;l[X+ne]=Math.max(0,Math.min(1,Number(ie)||0))}M=(M+1)%In,oe=!0}function ve(){if(!oe)return;if(oe=!1,q===2){for(let X=0;X<In;X++){let ie=(M+X)%In*tt,ge=X*tt*4;for(let Le=0;Le<tt;Le++){let me=l[ie+Le],[Ue,Ge,Ne]=hn(Q,me,W),v=ge+Le*4;S[v]=Math.round(Ue*255),S[v+1]=Math.round(Ge*255),S[v+2]=Math.round(Ne*255),S[v+3]=255}}y.needsUpdate=!0;return}let ze=E.attributes.position,k=E.attributes.color;if(q===0){let X=0;for(let ne=0;ne<Pt;ne++){let ge=(u+ne)%Pt*tt,Le=(ne/(Pt-1)-.5)*Hi,me=ne%2===0&&Math.floor(ne/2)<f;for(let Ue=0;Ue<tt;Ue++){let Ge=r[ge+Ue],Ne=Ge*Gi,v=ne*tt+Ue;ze.setY(v,Ne);let[st,Oe,Ve]=hn(Q,Ge,W);if(k.setXYZ(v,st,Oe,Ve),me&&Ue<tt-1){let Te=(Ue/(tt-1)-.5)*Nn,Xe=((Ue+1)/(tt-1)-.5)*Nn,pe=r[ge+Ue+1],p=pe*Gi,[s,I,Z]=hn(Q,Math.min(1,pe+.15),W),[j,Y,Me]=hn(Q,Math.min(1,Ge+.15),W);a[X]=Te,a[X+1]=Ne+.08,a[X+2]=Le,a[X+3]=Xe,a[X+4]=p+.08,a[X+5]=Le,w[X]=j,w[X+1]=Y,w[X+2]=Me,w[X+3]=s,w[X+4]=I,w[X+5]=Z,X+=6}}}ze.needsUpdate=!0,k.needsUpdate=!0,E.computeVertexNormals(),_.attributes.position.needsUpdate=!0,_.attributes.color.needsUpdate=!0}else if(q===1){let X=0;for(let ne=0;ne<Pt;ne++){let ge=(u+ne)%Pt*tt,Le=(ne/(Pt-1)-.5)*Hi,me=.3+.7*(ne/(Pt-1));for(let Ue=0;Ue<tt-1;Ue++){let Ge=(Ue/(tt-1)-.5)*Nn,Ne=((Ue+1)/(tt-1)-.5)*Nn,v=r[ge+Ue],st=r[ge+Ue+1],[Oe,Ve,Te]=hn(Q,v,W),[Xe,pe,p]=hn(Q,st,W);A[X]=Ge,A[X+1]=v*Gi,A[X+2]=Le,A[X+3]=Ne,A[X+4]=st*Gi,A[X+5]=Le,U[X]=Oe*me,U[X+1]=Ve*me,U[X+2]=Te*me,U[X+3]=Xe*me,U[X+4]=pe*me,U[X+5]=p*me,X+=6}}R.attributes.position.needsUpdate=!0,R.attributes.color.needsUpdate=!0}}function ye(ze,k,X){W=ze||W,q=k,Q=X,b.visible=q===0,B.visible=q===0,d.visible=q===1,G.visible=q===2,o.visible=q!==2,oe=!0}function Be(){ve()}function We(ze){return q===2||ze==="top"?{pos:[0,84,.01],target:[0,0,0]}:{pos:[44,34,62],target:[0,5,0]}}return{group:t,pushRow:V,applyConfig:ye,update:Be,getCameraPreset:We}}var On=120,wd=86,yd=18;function As(e){let t=new ht,n=new ln(16777215,.75),i=new sn(16777215,1);i.position.set(18,40,26),t.add(n,i);let o=new jn(96,16,58879,1451067);o.position.y=-.1,o.material.transparent=!0,o.material.opacity=.32,t.add(o);let u=[{key:"cpu",label:"CPU",z:-22},{key:"gpu",label:"GPU",z:-11},{key:"mem",label:"Memory",z:0},{key:"disk",label:"Disk I/O",z:11},{key:"net",label:"Network",z:22}].map(m=>{let x=new Float32Array(On*2*3),L=[];for(let A=0;A<On-1;A++){let U=A*2,R=U+1,h=U+2,d=U+3;L.push(U,R,h,R,d,h)}let b=new bt;b.setAttribute("position",new gt(x,3)),b.setIndex(L);let f=new Nt({color:58879,transparent:!0,opacity:.36,side:Mt}),a=new Je(b,f);a.position.z=m.z,t.add(a);let w=new Float32Array(On*3),_=new bt;_.setAttribute("position",new gt(w,3));let g=new Yt({color:58879}),B=new qn(_,g);return B.position.z=m.z,t.add(B),{...m,pos:x,geo:b,mat:f,linePos:w,lineGeo:_,lineMat:g,crest:B}}),l=e;function M(m){l=m||l;let x=new Ce(l?.fg1?.hex||"#00E5FF"),L=new Ce(l?.fg2?.hex||"#FF2BD6"),b=new Ce(l?.fg3?.hex||"#FFE66D"),f=[x,L,x.clone().lerp(L,.5),b,x];u.forEach((a,w)=>{let _=f[w%f.length];a.mat.color.copy(_),a.lineMat.color.copy(_)})}function S(m,x,L){let b=x.length;for(let f=0;f<On;f++){let a=(f/(On-1)-.5)*wd,w=f-(On-b),_=w>=0?Number(x[w]||0):0,B=Math.max(0,Math.min(1,L>0?_/L:0))*yd,A=f*6;m.pos[A]=a,m.pos[A+1]=0,m.pos[A+2]=0,m.pos[A+3]=a,m.pos[A+4]=B,m.pos[A+5]=0;let U=f*3;m.linePos[U]=a,m.linePos[U+1]=B+.05,m.linePos[U+2]=0}m.geo.attributes.position.needsUpdate=!0,m.lineGeo.attributes.position.needsUpdate=!0}function y(m){if(!m)return;let x=m.cpu?.history||[],L=m.gpus?.[0]?.history||[],b=m.memory?.history||[],f=m.disk?.readHistory||[],a=m.disk?.writeHistory||[],w=f.map((R,h)=>Number(R||0)+Number(a[h]||0)),_=Math.max(1024*1024,Number(m.disk?.maxBps||1048576)),g=m.network?.rxHistory||[],B=m.network?.txHistory||[],A=g.map((R,h)=>Number(R||0)+Number(B[h]||0)),U=Math.max(1024,Number(m.network?.maxBps||1024));S(u[0],x,100),S(u[1],L,100),S(u[2],b,100),S(u[3],w,_),S(u[4],A,U)}function E(){return{pos:[42,30,56],target:[0,5,0]}}return M(e),{group:t,applyTheme:M,updateSnapshot:y,getCameraPreset:E}}function Fn(e){try{window.webkit?.messageHandlers?.xrg3d?.postMessage(e)}catch{}}function Dd(e){let t=Number(e)||0;return t>=1024*1024?`${(t/(1024*1024)).toFixed(1)} MB/s`:t>=1024?`${(t/1024).toFixed(0)} KB/s`:`${Math.round(t)} B/s`}function Cs(e,t){e.innerHTML=`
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

      <div class="glass-pill" style="font-size:11px; color:var(--xrg-muted)">
        <span>Drag: Orbit \xB7 Scroll: Zoom \xB7 H: Hide HUD</span>
      </div>
    </div>
  `;let n=e.querySelector("#hud-backend"),i=e.querySelector("#m-cpu"),o=e.querySelector("#m-gpu"),r=e.querySelector("#m-mem"),u=e.querySelector("#m-net"),l=e.querySelector("#ctx-topology"),M=e.querySelector("#ctx-waterfall"),S=e.querySelector("#ctx-ribbons"),y=e.querySelector("#wf-source"),E=e.querySelector("#wf-style"),m=e.querySelector("#wf-cmap"),x=e.querySelector("#wf-audio-status"),L=e.querySelector("#btn-orbit"),b=e.querySelector("#inspector-card"),f=e.querySelector("#inspector-title"),a=e.querySelector("#inspector-rows");e.querySelectorAll("#hud-scene-tabs [data-scene]").forEach(_=>{_.addEventListener("click",()=>{let g=Number(_.dataset.scene);Fn({type:"sceneMode",value:g}),t.onSceneMode?.(g)})}),l.querySelectorAll("[data-style]").forEach(_=>{_.addEventListener("click",()=>{let g=Number(_.dataset.style);Fn({type:"visualStyle",value:g}),t.onVisualStyle?.(g)})}),l.querySelectorAll("[data-cam]").forEach(_=>{_.addEventListener("click",()=>{t.onCameraPreset?.(_.dataset.cam)})}),y.addEventListener("change",()=>{let _=Number(y.value);Fn({type:"waterfallSource",value:_}),t.onWaterfallSource?.(_)}),E.addEventListener("change",()=>{let _=Number(E.value);Fn({type:"waterfallStyle",value:_}),t.onWaterfallStyle?.(_)}),m.addEventListener("change",()=>{let _=Number(m.value);Fn({type:"colormap",value:_}),t.onColormap?.(_)}),L.addEventListener("click",()=>{let _=!L.classList.contains("active");L.classList.toggle("active",_),t.onAutoOrbit?.(_)}),e.querySelector("#btn-reset").addEventListener("click",()=>t.onResetCamera?.()),e.querySelector("#btn-prefs").addEventListener("click",()=>Fn({type:"openPreferences"})),e.querySelector("#inspector-close").addEventListener("click",()=>{b.classList.add("hidden"),t.onClearInspector?.()});let w=!1;return window.addEventListener("keydown",_=>{(_.key==="h"||_.key==="H")&&(w=!w,e.classList.toggle("hud-hidden",w))}),{setBackendName(_){n.textContent=_||"WebGL2"},syncConfig(_){let g=Number(_.sceneMode||0),B=Number(_.visualStyle||0);e.querySelectorAll("#hud-scene-tabs [data-scene]").forEach(A=>{A.classList.toggle("active",Number(A.dataset.scene)===g)}),l.querySelectorAll("[data-style]").forEach(A=>{A.classList.toggle("active",Number(A.dataset.style)===B)}),l.style.display=g===0?"inline-flex":"none",M.style.display=g===1?"inline-flex":"none",S.style.display=g===2?"inline-flex":"none",y.value=String(_.waterfallSource??0),E.value=String(_.waterfallStyle??0),m.value=String(_.colormap??0),g!==0&&b.classList.add("hidden")},updateMetrics(_){_&&(i.textContent=`${Number(_.cpu?.average||0).toFixed(0)}%`,o.textContent=`${Number(_.gpus?.[0]?.utilization||0).toFixed(0)}%`,r.textContent=`${Number(_.memory?.usedPercent||0).toFixed(0)}%`,u.textContent=Dd(Number(_.network?.rxBps||0)+Number(_.network?.txBps||0)),x.textContent=_.audioStatus||"")},showInspector(_){if(!_){b.classList.add("hidden");return}f.textContent=_.title,a.innerHTML=_.rows.map(([g,B])=>`<div class="inspector-row"><span class="k">${g}</span><span class="v">${B}</span></div>`).join(""),b.classList.remove("hidden")}}}function Ld(e){let t=atob(e),n=t.length,i=new Float32Array(n);for(let o=0;o<n;o++)i[o]=t.charCodeAt(o)/255;return i}async function Ud(){let e=document.getElementById("canvas-root"),t=document.getElementById("hud-root"),n={theme:ei,config:{sceneMode:0,visualStyle:0,waterfallSource:0,waterfallStyle:0,colormap:0,targetFPS:60,bloomEnabled:!0},paused:!1,autoOrbit:!1,selectedInspectorKey:null,latestSnapshot:null};mo(n.theme);let i=Math.max(1,window.innerWidth),o=Math.max(1,window.innerHeight),r=await Ms(e,i,o);try{window.webkit?.messageHandlers?.xrg3d?.postMessage({type:"backend",name:r.backendName})}catch{}let u=new Kn,l=new Xt(48,i/o,.2,600);l.position.set(0,36,72);let M=new Ui(l,r.domElement);M.enableDamping=!0,M.dampingFactor=.07,M.maxDistance=240,M.minDistance=12;let S=Rs(n.theme),y=bs(n.theme),E=As(n.theme);u.add(S.group,y.group,E.group);let m=null;function x(R){R&&(m={startPos:l.position.clone(),endPos:new Re(...R.pos),startTarget:M.target.clone(),endTarget:new Re(...R.target),progress:0})}function L(){return n.config.sceneMode===1?y:n.config.sceneMode===2?E:S}function b(){let R=n.config.sceneMode;S.group.visible=R===0,y.group.visible=R===1,E.group.visible=R===2,mo(n.theme),Ts(u,n.theme,n.config.visualStyle),r.setBloomStrength(xs(n.theme,n.config.visualStyle,n.config.bloomEnabled)),S.applyVisualStyleAndTheme(n.theme,n.config.visualStyle),y.applyConfig(n.theme,n.config.waterfallStyle,n.config.colormap),E.applyTheme(n.theme),f.syncConfig(n.config)}let f=Cs(t,{onSceneMode(R){n.config.sceneMode=R,b(),x(L().getCameraPreset())},onVisualStyle(R){n.config.visualStyle=R,b()},onWaterfallSource(R){n.config.waterfallSource=R},onWaterfallStyle(R){n.config.waterfallStyle=R,b(),R===2&&x(y.getCameraPreset("top"))},onColormap(R){n.config.colormap=R,b()},onCameraPreset(R){x(L().getCameraPreset(R))},onAutoOrbit(R){n.autoOrbit=R,M.autoRotate=R,M.autoRotateSpeed=1.1},onResetCamera(){x(L().getCameraPreset())},onClearInspector(){n.selectedInspectorKey=null}});f.setBackendName(r.backendName);let a=new Yr,w=new He,_=null;r.domElement.addEventListener("pointerdown",R=>{_={x:R.clientX,y:R.clientY}}),r.domElement.addEventListener("pointerup",R=>{if(n.config.sceneMode!==0||!_)return;let h=R.clientX-_.x,d=R.clientY-_.y;if(h*h+d*d>25)return;let C=r.domElement.getBoundingClientRect();w.x=(R.clientX-C.left)/C.width*2-1,w.y=-((R.clientY-C.top)/C.height)*2+1,a.setFromCamera(w,l);let $=a.intersectObjects(S.clickableObjects,!1);if($.length>0){let G=$[0].object.userData?.inspectorKey;G&&(n.selectedInspectorKey=G,f.showInspector(S.getInspectorData(G)))}}),window.addEventListener("resize",()=>{let R=Math.max(1,window.innerWidth),h=Math.max(1,window.innerHeight);l.aspect=R/h,l.updateProjectionMatrix(),r.setSize(R,h)}),window.XRG3D={receiveSnapshot(R){n.latestSnapshot=R,S.updateSnapshot(R),E.updateSnapshot(R),f.updateMetrics(R),n.selectedInspectorKey&&n.config.sceneMode===0&&f.showInspector(S.getInspectorData(n.selectedInspectorKey))},receiveFastCPU(R){S.updateFastCPU(R)},receiveWaterfallRowBase64(R){let h=Ld(R);y.pushRow(h)},receiveTheme(R){n.theme=R||ei,b()},receiveConfig(R){let h=n.config.sceneMode,d=n.config.waterfallStyle;n.config={...n.config,...R||{}},b(),(h!==n.config.sceneMode||n.config.sceneMode===1&&d!==n.config.waterfallStyle)&&x(L().getCameraPreset())},setPaused(R){n.paused=!!R},resetCamera(){x(L().getCameraPreset())},dispose(){r.dispose()}},b();let g=performance.now(),B=g,A=g;function U(R){if(requestAnimationFrame(U),n.paused){g=R;return}let h=1e3/(n.config.targetFPS===30?30:60);if(R-B<h*.92)return;let d=Math.min(.1,(R-g)/1e3);g=R,B=R;let C=(R-A)/1e3;if(m){m.progress=Math.min(1,m.progress+d*3.2);let $=1-Math.pow(1-m.progress,3);l.position.lerpVectors(m.startPos,m.endPos,$),M.target.lerpVectors(m.startTarget,m.endTarget,$),m.progress>=1&&(m=null)}M.update(),n.config.sceneMode===0?S.update(d,C):n.config.sceneMode===1&&y.update(d,C),r.render(u,l)}requestAnimationFrame(U);try{window.webkit?.messageHandlers?.xrg3d?.postMessage({type:"ready"})}catch{}}Ud();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
