/* Campaign banners, running on the page itself. */
{
const calm=matchMedia('(prefers-reduced-motion: reduce)')
const sparing=navigator.connection?.saveData
const work='media/work/'
const caption=(client,title,text,url,site)=>'<figcaption><small>'+client+'</small><h3>'+title+'</h3><p>'+text+'</p>'+(url?'<a href="'+url+'" target="_blank" rel="noopener">'+site+arrow+'</a>':'')+'</figcaption>'
const loop=(path,w,h,alt)=>'<video muted loop playsinline preload="none" width="'+w+'" height="'+h+'" poster="'+path+'.webp" data-src="'+path+'.mp4" aria-label="'+alt+'"></video>'
const live=t('Živě na ','Live at ')
$('#bannersTitle').textContent=t('Bannery','Banners')
$('#bannersLead').textContent=matchMedia('(hover:hover)').matches?t('Vyzkoušejte si je přímo tady. Na některé stačí najet myší.','Try them right here. Some follow your pointer.'):t('Vyzkoušejte si je přímo tady. První se hýbe podle toho, jak posouváte stránku.','Try them right here. The first one moves as you scroll.')
$('#dragon').innerHTML='<div class="depth"><img class="still" src="'+work+'dragon/view0-mid.webp" srcset="'+work+'dragon/view0-mid.webp 2200w, '+work+'dragon/view0.webp 3600w" sizes="(max-width:760px) 168vw, 102vw" width="3600" height="1512" loading="lazy" draggable="false" alt="'+t('Dvě lahvičky Dračí krve na dřevěné polici','Two bottles of Dragon’s Blood on a wooden shelf')+'"><img class="title" src="'+work+'dragon/title.webp" width="1851" height="495" loading="lazy" draggable="false" alt="Dračí krev. Příběh jedné červené kapky"></div>'
 +'<div class="wrap">'+caption('Inca Botanica','Dračí krev',t('Lahvičky, dřevo i list jsem vyrenderoval v Blenderu z devíti úhlů. Kamera mezi nimi plynule jede za kurzorem a na telefonu za posouváním.','I rendered the bottles, wood and leaf in Blender from nine angles. The camera glides between them with your pointer, or as you scroll on a phone.'),'https://incabotanica.com/produkt/draci-krev/',live+'incabotanica.com')+'</div>'
$('#bannerWall').innerHTML='<figure class="stream"><div class="stage"><ds-gift lang="cs"></ds-gift></div>'+caption('DESISTORE',t('Vánoce v růžové','Christmas in pink'),t('Hrnek, stuha i odlesk se posouvají každý jinak, proto má banner hloubku.','The cup, ribbon and highlight each move by a different amount, which gives the banner its depth.'),'https://www.desistore.cz/',live+'desistore.cz')+'</figure>'
 +'<figure class="shopWindow"><iframe src="'+work+'window/" loading="lazy" title="'+t('Interaktivní výloha DESISTORE','Interactive DESISTORE shop window')+'"></iframe>'+caption('DESISTORE',t('Interaktivní výloha','Interactive shop window'),t('Produkty se dají listovat, filtrovat, prohlédnout z druhé strany a uložit do výběru.','Browse and filter the products, see them from another side and save your picks.'),'https://www.desistore.cz/#ds-vyloha',live+'desistore.cz')+'</figure>'
 +'<figure>'+loop(work+'swiss',2064,752,'Vánoce jsou tady')+caption('DESISTORE','Swiss Peak',t('Kamera pomalu přejíždí kolem tašky. Na notebooku je rozpracovaná stejná scéna.','The camera drifts past the bag. The laptop shows the same scene in progress.'))+'</figure>'
 +'<div class="pair"><figure>'+loop(work+'cranberry',2064,752,'Pod stromeček podle vkusu')+caption('DESISTORE','Cranberry',t('Dvě termonádoby Quokka v jedné smyčce.','Two Quokka food flasks in one loop.'))+'</figure><figure>'+loop(work+'snowlight',2752,1004,'Vánoce v modré')+caption('DESISTORE',t('Snowlight · studie','Snowlight · Studio version'),t('Studiová varianta se studeným světlem a sněhem.','A studio version with cool light and snow.'))+'</figure></div>'
 +'<figure class="formats"><div>'+[[0,3840,1100],[2,1728,640],[3,1440,800],[1,550,730]].map(([n,w,h])=>'<span style="--ratio:'+(w/h).toFixed(4)+'">'+loop('media/selection/mikulas'+n,w,h,'Mikulášská nadílka '+w+' × '+h)+'</span>').join('')+'</div>'+caption('Inca Botanica',t('Mikulášská nadílka','St Nicholas Day'),t('Jedna animace, čtyři rozložení pro počítač, notebook, tablet a telefon.','One animation in four layouts for desktop, laptop, tablet and phone.'))+'</figure>'

/* Loops run only while they are on screen. */
const onScreen=new Set()
function run(){
 const open=!!document.querySelector('dialog[open]')
 for(const v of document.querySelectorAll('#banners video'))onScreen.has(v)&&!open&&!document.hidden?v.play().catch(()=>{}):v.pause()
}
if(calm.matches||sparing)for(const v of document.querySelectorAll('#banners video')){v.src=v.dataset.src;v.controls=true}
else{
 const watch=new IntersectionObserver(entries=>{
  for(const {target:v,isIntersecting:on} of entries){
   if(on){if(!v.src){v.muted=true;v.src=v.dataset.src}onScreen.add(v)}else onScreen.delete(v)
  }
  run()
 },{rootMargin:'80px 0px'})
 document.querySelectorAll('#banners video').forEach(v=>watch.observe(v))
 document.addEventListener('visibilitychange',run)
 document.addEventListener('viewerchange',run)
}

/* Nine Blender views sit 5 mm apart, each with a depth map. Any position between
   two of them is worked out from the real surface, so the camera glides. */
function depthScene(area,image){
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true')
 const IW=3600,IH=1512,STEP=.265,TX=36/57/2,TY=TX*IH/IW,NEAR=.0388,FAR=.0248
 const EYE=[0,-31,5.64],AIM=[0,-.1019211,3.1282845]
 let gl,program,at={},started=false,dead=false,near=false,point=null,frame=0,last=0,low=0,high=0
 const views=new Map()
 const spring=w=>({x:0,v:0,to(target,dt){const e=Math.exp(-w*dt),d=this.x-target,k=(this.v+w*d)*dt;this.v=(this.v-w*k)*e;this.x=target+(d+k)*e;if(Math.abs(this.x-target)<.0004&&Math.abs(this.v)<.002){this.x=target;this.v=0}return this.x!==target||this.v!==0}})
 const side=spring(7.2),lift=spring(7.2),hold=spring(7.2)
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const unit=a=>{const l=Math.hypot(...a);return a.map(n=>n/l)}
 function pose(k,up){
  const eye=[EYE[0]+k*STEP,EYE[1],EYE[2]+up],f=unit(sub(AIM,eye)),r=unit(cross(f,[0,0,1])),u=cross(r,f)
  return {eye,axes:[...r,...u,...f]}
 }
 const VERT='attribute vec2 p;varying vec2 c;void main(){c=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'
   const FRAG=`precision highp float;varying vec2 c;
uniform sampler2D A,B,DA,DB;uniform float mixing;uniform vec2 size,off,scl;uniform vec3 eye,eyeA,eyeB;uniform mat3 cam,camA,camB;
const float TX=${TX.toFixed(7)},TY=${TY.toFixed(7)};
vec4 sharp(sampler2D t,vec2 uv){
 vec2 s=uv*size,q=floor(s-.5)+.5,f=s-q;
 vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2;
 vec2 a=(q-1.)/size,b=(q+w2/w12)/size,d=(q+2.)/size;
 vec4 o=texture2D(t,b)*w12.x*w12.y+texture2D(t,vec2(a.x,b.y))*w0.x*w12.y+texture2D(t,vec2(d.x,b.y))*w3.x*w12.y+texture2D(t,vec2(b.x,a.y))*w12.x*w0.y+texture2D(t,vec2(b.x,d.y))*w12.x*w3.y;
 return o/(w12.x*w12.y+w0.x*w12.y+w3.x*w12.y+w12.x*w0.y+w12.x*w3.y);
}
vec2 seen(sampler2D depth,vec2 uv,vec3 ray,vec3 from,mat3 m){
 vec2 at=uv;
 for(int i=0;i<4;i++){
  vec3 q=(eye+ray/mix(${FAR.toFixed(4)},${NEAR.toFixed(4)},texture2D(depth,at).r)-from)*m;
  at=vec2(q.x/(q.z*TX)*.5+.5,.5-q.y/(q.z*TY)*.5);
 }
 return at;
}
void main(){
 vec2 uv=off+c*scl;
 vec3 ray=cam*vec3((uv.x*2.-1.)*TX,(1.-uv.y*2.)*TY,1.);
 vec3 a=sharp(A,seen(DA,uv,ray,eyeA,camA)).rgb;
 vec3 b=mixing>0.?sharp(B,seen(DB,uv,ray,eyeB,camB)).rgb:a;
 gl_FragColor=vec4(mix(a,b,mixing),1.);
}`;
 function setup(){
  gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false})
  if(!gl||!(gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision>=23)||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)return false
  const build=(type,code)=>{const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);return s}
  program=gl.createProgram();gl.attachShader(program,build(gl.VERTEX_SHADER,VERT));gl.attachShader(program,build(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
  for(const n of ['A','B','DA','DB','mixing','size','off','scl','eye','eyeA','eyeB','cam','camA','camB'])at[n]=gl.getUniformLocation(program,n)
  ;['A','DA','B','DB'].forEach((n,i)=>gl.uniform1i(at[n],i))
  return true
 }
 function texture(source){
  const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,tex)
  for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,source)
  return {t:tex,w:source.width,h:source.height}
 }
 const fail=()=>{dead=true;canvas.remove()}
 async function load(){
  if(started||calm.matches||sparing||!window.createImageBitmap)return
  started=true
  if(!setup())return fail()
  canvas.addEventListener('webglcontextlost',fail)
  image.after(canvas)
  const size=image.offsetWidth*Math.min(devicePixelRatio,2)>2200?'':'-mid'
  const bitmap=async(name,data)=>{
   const r=await fetch(work+'dragon/'+name+'.webp');if(!r.ok)throw 0
   const b=await r.blob()
   return data?createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'}):createImageBitmap(b)
  }
  for(const i of [0,1,-1,2,-2,3,-3,4,-4])try{
   const [picture,depth]=await Promise.all([bitmap('view'+i+size),bitmap('depth'+i,true)])
   if(dead)return
   await new Promise(requestAnimationFrame)
   views.set(i,{picture:texture(picture),depth:texture(depth)});picture.close();depth.close()
   while(views.has(high+1))high++
   while(views.has(low-1))low--
   request()
  }catch{if(!i)return fail()}
 }
 function draw(){
  const W=canvas.clientWidth,H=canvas.clientHeight,ratio=Math.min(devicePixelRatio,2),w=Math.min(IW,Math.round(W*ratio)),h=Math.round(w*H/W)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  gl.viewport(0,0,w,h)
  const k=Math.max(low,Math.min(high,side.x)),a=Math.floor(k+1e-6),m=k-a>.0005&&views.has(a+1)?k-a:0
  const A=views.get(a),B=views.get(m?a+1:a),now=pose(k,lift.x*-.13),pa=pose(a,0),pb=pose(a+1,0)
  ;[A.picture,A.depth,B.picture,B.depth].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x.t)})
  const s=Math.max(image.offsetWidth/IW,image.offsetHeight/IH)
  const ox=image.offsetLeft+(image.offsetWidth-IW*s)*.3,oy=image.offsetTop+(image.offsetHeight-IH*s)*.5,z=1.012+.012*hold.x
  gl.uniform2f(at.scl,W/z/(IW*s),H/z/(IH*s))
  gl.uniform2f(at.off,(.3*W*(1-1/z)-ox)/(IW*s),(.6*H*(1-1/z)-oy)/(IH*s))
  gl.uniform2f(at.size,A.picture.w,A.picture.h);gl.uniform1f(at.mixing,m)
  gl.uniform3fv(at.eye,now.eye);gl.uniform3fv(at.eyeA,pa.eye);gl.uniform3fv(at.eyeB,pb.eye)
  gl.uniformMatrix3fv(at.cam,false,now.axes);gl.uniformMatrix3fv(at.camA,false,pa.axes);gl.uniformMatrix3fv(at.camB,false,pb.axes)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 function request(){if(!frame&&!dead&&near&&views.has(0))frame=requestAnimationFrame(paint)}
 function paint(now){
  frame=0
  if(dead||!near)return
  const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now
  const r=area.getBoundingClientRect()
  let x=2*(innerHeight-r.top)/(innerHeight+r.height)-1,y=0
  if(point){x=2*(point.x-r.left)/r.width-1;y=2*(point.y-r.top)/r.height-1}
  const clip=n=>Math.max(-1,Math.min(1,n))
  const a=side.to(Math.max(low,Math.min(high,4*clip(x))),dt),b=lift.to(clip(y),dt),c=hold.to(point?1:0,dt)
  draw()
  if(!canvas.classList.contains('ready'))canvas.classList.add('ready')
  if(a||b||c)request();else last=0
 }
 new IntersectionObserver(([e])=>{near=e.isIntersecting;if(near){load();request()}else{cancelAnimationFrame(frame);frame=last=0;point=null}},{rootMargin:'500px 0px'}).observe(area)
 const move=e=>{point={x:e.clientX,y:e.clientY};request()},leave=()=>{if(point){point=null;request()}}
 area.addEventListener('pointermove',move,{passive:true})
 for(const type of ['pointerleave','pointercancel','pointerup'])area.addEventListener(type,e=>{if(type!=='pointerup'||e.pointerType!=='mouse')leave()})
 addEventListener('scroll',request,{passive:true})
 new ResizeObserver(request).observe(area)
}
depthScene(document.querySelector('.depth'),document.querySelector('.depth .still'))
}
