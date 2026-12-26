// Hero: a living brocade drape — warped silk with zari lattice, amber rim light, grain + vignette.
const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FS = `precision highp float;
uniform vec2 uRes, uMouse; uniform float uTime, uProg;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.02+vec2(5.3,1.7); a*=.5; } return s; }
float H(vec2 p){
  float t=uTime*.06;
  vec2 q=p; q.x+=.32*sin(p.y*1.6+t*2.); q.y+=.12*sin(p.x*2.1-t*1.7);
  float f=fbm(q*1.15+vec2(t,-t*.6));
  return f*1.25+.2*sin(p.x*4.2+f*7.+t*3.);
}
float lattice(vec2 p){
  vec2 g=p*6.2; vec2 f=fract(g)-.5; vec2 a=abs(f);
  float dia=abs(a.x+a.y-.36);
  float ring=abs(length(f)-.15);
  float cross=abs(a.x+a.y-.5);
  float m=smoothstep(.028,.0,dia)*.9+smoothstep(.022,.0,ring)+smoothstep(.02,.0,cross)*.7;
  m+=smoothstep(.07,.0,length(f)-.025);
  vec2 f2=fract(g+.5)-.5; m+=smoothstep(.06,.0,length(f2)-.02)*.8;
  return clamp(m,0.,1.);
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; float asp=uRes.x/uRes.y;
  vec2 p=(uv-.5)*vec2(asp,1.)*1.35;
  vec2 e=vec2(.006,0.);
  float h=H(p), hx=H(p+e.xy)-H(p-e.xy), hy=H(p+e.yx)-H(p-e.yx);
  vec3 n=normalize(vec3(-hx*5.5,-hy*5.5,.55));
  vec2 pp=p+vec2(hx,hy)*1.6;
  float m=lattice(pp);
  vec2 ml=(uMouse-.5)*vec2(asp,1.);
  vec3 L=normalize(vec3(ml*1.6+vec2(.5,.55),.7));
  float diff=max(dot(n,L),0.);
  vec3 R=reflect(-L,n); float spec=pow(max(R.z,0.),22.);
  float spec2=pow(max(dot(n,normalize(vec3(-.5,.3,.8))),0.),30.);
  vec3 crim=mix(vec3(.18,.012,.035),vec3(.62,.07,.11),smoothstep(.2,1.1,h)*.9);
  vec3 col=crim*(.22+1.05*diff);
  vec3 gold=vec3(.96,.74,.34);
  col=mix(col,gold*(.35+.7*diff+spec*1.6),m*.78);
  col+=vec3(1.,.55,.22)*spec*.18+vec3(1.,.8,.5)*spec2*.08;
  // amber rim / floor glow
  col+=vec3(.95,.42,.1)*pow(1.-uv.y,4.)*.22;
  col+=vec3(.8,.35,.1)*pow(uv.y,6.)*.10;
  // keep left third dark for the headline
  col*=mix(.38,1.,smoothstep(.05,.8,uv.x))*mix(1.,.55,smoothstep(.65,.0,uv.y)*.4);
  // vignette + scroll darkening
  vec2 vq=uv-.5; col*=1.-dot(vq,vq)*1.15; col*=1.-uProg*.5;
  col+=(hash(gl_FragCoord.xy+fract(uTime)*71.3)-.5)*.045;
  gl_FragColor=vec4(max(col,0.),1.);
}`;

export function initHero(canvas, { reduced = false } = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) { canvas.classList.add('nogl'); return { setProg() {}, stop() {} }; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uRes', 'uMouse', 'uTime', 'uProg'].forEach((n) => (U[n] = gl.getUniformLocation(pr, n)));
  const mouse = { x: .6, y: .6, tx: .6, ty: .6 };
  let prog = 0, vis = true, raf = 0, t0 = performance.now(), last = 0;
  const dprCap = Math.min(window.devicePixelRatio || 1, 1.5);
  // render at reduced resolution on big screens — the cloth is soft, grain is added in-shader
  function size() {
    const sc = Math.min(dprCap, 1280 / Math.max(canvas.clientWidth, 1)) ;
    canvas.width = Math.max(2, Math.round(canvas.clientWidth * Math.max(sc, .6))); canvas.height = Math.max(2, Math.round(canvas.clientHeight * Math.max(sc, .6)));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  size(); new ResizeObserver(size).observe(canvas);
  window.addEventListener('pointermove', (e) => { mouse.tx = e.clientX / innerWidth; mouse.ty = 1 - e.clientY / innerHeight; }, { passive: true });
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && !raf && !reduced) raf = requestAnimationFrame(frame); }).observe(canvas);
  function draw(t) {
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;
    gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform2f(U.uMouse, mouse.x, mouse.y);
    gl.uniform1f(U.uTime, t); gl.uniform1f(U.uProg, prog); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    raf = 0; if (!vis) return;
    if (now - last > 30) { last = now; draw((now - t0) / 1000 + 8); } // ~30fps shader, page stays at 60
    raf = requestAnimationFrame(frame);
  }
  if (reduced) draw(10); else raf = requestAnimationFrame(frame);
  return { setProg(v) { prog = v; if (reduced) draw(10); }, draw };
}
