import * as T from 'three'

// One display surface. Slide the two textures inside its UV bounds so the
// glass, camera, chassis and stand remain still, even at an oblique angle.
export function display(reduced, changed, repaint) {
  const uniforms = { currentFrame: {value:null}, nextFrame: {value:null}, travel: {value:0} }
  const material = new T.ShaderMaterial({
    uniforms, toneMapped:false,
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 coord;
      uniform sampler2D currentFrame, nextFrame;
      uniform float travel;
      void main() {
        vec2 p=coord-vec2(0.,travel);
        if(p.y<0. || p.y>1.) gl_FragColor=texture2D(nextFrame,vec2(p.x,fract(p.y)));
        else gl_FragColor=texture2D(currentFrame,p);
      }`
  })
  let current, incoming, slide, ended=false
  function discard(entry) {
    if (!entry) return
    entry.dead=true
    const v=entry.video
    if(v) {
      v.pause()
      v.removeAttribute('src')
      v.load()
    }
    entry.movie?.dispose()
    entry.poster?.dispose()
  }
  function finish() {
    discard(current)
    current=incoming
    incoming=slide=null
    uniforms.currentFrame.value=current.frame
    uniforms.nextFrame.value=null
    uniforms.travel.value=0
  }
  function select(it,direction=1) {
    if (slide) finish()
    else discard(incoming)
    current?.video?.pause()
    const entry=incoming={it,direction}
    function show(texture) {
      if(ended || entry.dead) return
      repaint()
      entry.frame=texture
      if(entry===current) uniforms.currentFrame.value=texture
      else if(!current || reduced()) finish()
      else {
        uniforms.nextFrame.value=texture
        slide ||= {start:performance.now(),direction}
      }
    }
    const base=it.yt ? '../media/yt-'+it.yt : 'media/'+it.src
    entry.poster=new T.TextureLoader().load(base+'.webp',map=>{
      if(!entry.frame && !entry.dead) { map.anisotropy=4; show(map) }
    })
    if(it.still) return
    const v=entry.video=document.createElement('video')
    v.muted=v.defaultMuted=true
    v.playsInline=true
    v.loop=true
    v.preload='auto'
    v.poster=base+'.webp'
    v.src=base+'.mp4?v=full2'
    entry.movie=new T.VideoTexture(v)
    // Keep the poster until a real decoded frame is available.
    const decoded=()=>{ if(!entry.dead){ show(entry.movie); changed() } }
    if(v.requestVideoFrameCallback) {
      function frame(){
        if(entry.dead) return
        if(entry.frame!==entry.movie) decoded()
        else repaint()
        v.requestVideoFrameCallback(frame)
      }
      v.requestVideoFrameCallback(frame)
    }
    else v.addEventListener('loadeddata',decoded,{once:true})
    for(const event of ['playing','pause','volumechange','error']) {
      v.addEventListener(event,()=>{ if (!entry.dead) changed() })
    }
    if(!document.hidden) v.play().catch(()=>{ if(!entry.dead) changed() })
  }
  return {
    material,select,
    get video(){ return (incoming || current)?.video },
    update(now) {
      if (!slide) return !!(current?.video && !current.video.requestVideoFrameCallback && !current.video.paused)
      const u=Math.max(0, Math.min(1,(now-slide.start)/445))
      uniforms.travel.value=slide.direction*(1-(1-u)**3)
      if(u===1 || reduced()) finish()
      return true
    },
    end() {
      ended=true
      discard(current)
      discard(incoming)
      material.dispose()
    }
  }
}
