// A parametric surface study. All shading and view changes happen locally.
const geometry = `#version 300 es
precision highp float;
layout (location=0) in vec2 coord;
uniform vec2 orbit;
uniform float phase, viewScale, ratio, pointSize;
out vec3 pixel;
out vec2 st;
out float z;
mat2 rotate(float a) {float c=cos(a),s=sin(a); return mat2(c,s,-s,c);}
vec3 sheet(float u,float v,float t){
 float w=0.16*cos(t-.45*v);
 float a = u+0.15*sin(t+v*2.7)+0.17*v;
 float b = v+0.17*sin(2.6*u+t)+0.14*u;
 float f=1.85*a-1.35*b+t;
 float x=1.04*u+.13*sin(b*2.1+t)+.07*cos(3.*u+v+w);
 float y=.8*v+.13*sin(f)+.10*sin(4.*a-2.*v+t*.5);
 float h=.3*sin(2.9*b+1.2*a+.7*t)+.3*sin(3.8*a-2.2*b+t)
       +.12*sin(7.2*a-2.4*b-.8*t)+.08*cos(6.7*b+4.*a-t)
       +.036*sin(10.*a-9.*b-.9*t)+.019*cos(16.*a-12.*b+t);
 float k=sin(4.*a+1.4*t-1.75*v);
 float q=b+.12*k+.14*cos(2.7*a-1.5*v+t*.8);
 float pleat=3.6*q-.55*a+t*.62;
 float tune=.43+.16*cos(3.*u-v-t)+.27*pow(abs(u),2.);
 h+=tune*(.173*sin(pleat*3.)+.047*sin(pleat*6.+.6*a)+.014*cos(9.*pleat-1.35*b));
 h+=.026*sin(21.*u - 8.*v +t+1.4*k) * (.6+.38*sin(5.*u+t));
 y+=.057*cos(3.*pleat)*tune;
 x+=.03*sin(3.*pleat)*tune;
 vec3 p=vec3(x,y,h);
 p.yz=rotate(.67*u-.48+.17*sin(t+v))*p.yz;
 p.xz=rotate(-.36*v+.19*sin(u+t))*p.xz;
 p.xy=rotate(.22+.12*sin(t*.53))*p.xy;
 p.y-=.06; return p;
}
void main(){
 st=coord;
 vec3 p = sheet(coord.x*2.-1.,coord.y*2.-1.,phase);
 p.xz=rotate(orbit.x)*p.xz;
 p.yz=rotate(orbit.y)*p.yz;
 pixel=p;
 z=p.z;
 gl_Position=vec4(p.x*viewScale/ratio,p.y*viewScale,-p.z*.4,1.);
 gl_PointSize=pointSize;
}`;
const pigment = `#version 300 es
precision highp float;
in vec3 pixel;
in vec2 st;
in float z;
out vec4 fragColor;
uniform int mode;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float lines(vec2 p, float width){
 vec2 dd=max(fwidth(p),vec2(.0001));
 vec2 dist=abs(fract(p+.5)-.5) / dd;
 return 1.-smoothstep(width*.4,width+.65,min(dist.x,dist.y));
}
void main(){
 if(mode==2){
  float d=length(gl_PointCoord-.5);
  if(d>.5)discard;
  vec3 c=mix(vec3(.22,.45,1.),vec3(.01,.055,.61),clamp((z+.76)*.74,.0,1.));
  fragColor=vec4(c,1.-smoothstep(.3,.5,d));
  return;
 }
 vec3 n=normalize(cross(dFdx(pixel),dFdy(pixel)));
 float facing=max(.0,n.z);
 vec3 light=normalize(vec3(-.4,.80,.4));
 float d=clamp(.43+.54*dot(n,light)+.1*z,0.,1.);
 float shadow=clamp(.54+z*.65,0.,1.);
 vec3 blue=mix(vec3(.009,.012,.18),vec3(.025,.108,.94),smoothstep(.0,.70,d)*(.63+.37*shadow));
 blue=mix(blue,vec3(.26,.49,1.),smoothstep(.66,1.,d)*.97);
 float rim=pow(1.-facing,3.1);
 float sheen=pow(max(0.,dot(n,normalize(light+vec3(0.,0.,1.)))),18.);
 blue+=rim*vec3(.25,.34,.44)*(.52+.48*d)+sheen*vec3(.13,.14,.15);
 blue+=.059*(hash(gl_FragCoord.xy)-.5);
 float grid=lines(st*48.,.29);
 blue*=1.-grid*.24;
 float glint=1.-smoothstep(.04,.45,abs(fract(st.y*170.)-.5));
 blue+=.059*glint*(.6+d)*(1.-smoothstep(0.,.55,fwidth(st.y)*170.));
 float strand=abs(fract(6.*st.y)-.5);
 blue+=.105*(1.-smoothstep(.002,.014,strand));
 vec2 e=min(st,1.-st);
 float edge=min(e.x,e.y);
 float seam=1.-smoothstep(.0005,.0018,abs(edge-.012));
 blue+=.21*seam*step(.3,fract((st.x+st.y)*100.));
 blue=mix(blue,vec3(.008,.025,.48),.6*(1.-smoothstep(.0003,.002,edge)));
 if(mode==1){
   float l=lines(st*60.,.64);
   vec3 wire=mix(vec3(.03,.11,.87),vec3(.24,.55,1.),d*.85);
   blue=mix(mix(vec3(.67,.76,1.),vec3(.96,.98,1.),d),wire,l);
 }
 fragColor=vec4(blue,1.);
}`;
export function surface(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  function compile(type, code) {
    const s = gl.createShader(type);
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl.VERTEX_SHADER, geometry));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, pigment));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const N = 180,
    uv = [],
    indices = [],
    points = [];
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      uv.push(i / N, j / N);
      const k = i + (N + 1) * j;
      if (i < N && j < N) indices.push(k, k + 1, k + N + 2, k, k + N + 2, k + N + 1);
      if (!(j % 2 || i % 2)) points.push(k);
    }
  const pos = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pos);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices.concat(points)), gl.STATIC_DRAW);
  const uniform = (name) => gl.getUniformLocation(p, name);
  const u = {};
  for (const k of ['phase', 'orbit', 'ratio', 'viewScale', 'pointSize', 'mode']) u[k] = uniform(k);
  return function draw(t, x = 0, y = 0, m = 0, scale = 0.84) {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio, 2.25, 1720 / width);
    const w = Math.round(width * dpr),
      h = Math.round(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(u.orbit, x, y);
    gl.uniform1f(u.phase, t);
    gl.uniform1f(u.ratio, w / h);
    gl.uniform1f(u.viewScale, scale);
    gl.uniform1i(u.mode, m);
    gl.uniform1f(u.pointSize, Math.max(1.6, w * 0.0036));
    if (m === 2) gl.drawElements(gl.POINTS, points.length, gl.UNSIGNED_SHORT, indices.length * 2);
    else gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  };
}
