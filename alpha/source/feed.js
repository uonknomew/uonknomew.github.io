import * as T from 'three'

// Travel is measured in screen heights relative to the selected clip. Rebase
// when we commit, so the very same pixels stay under a finger across a flick.
export function display(reduced, changed, repaint, clips, upload) {
  const uniforms = { currentFrame:{value:null}, above:{value:null}, below:{value:null}, travel:{value:0}, trail:{value:0} }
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
      uniform sampler2D currentFrame, above, below;
      uniform float travel,trail;
      vec4 frameAt(vec2 p) {
        if(p.y<0.) return texture2D(below,p+vec2(0.,1.));
        if(p.y>1.) return texture2D(above,p-vec2(0.,1.));
        return texture2D(currentFrame,p);
      }
      void main() {
        vec2 p=coord-vec2(0.,travel);
        gl_FragColor=frameAt(p);
        if(trail>0.0001) {
          vec2 d=vec2(0.,trail);
          gl_FragColor=.5*gl_FragColor+.25*(frameAt(p+d)+frameAt(p-d));
        }
      }`
  })
  const posters=new Map(), loader=new T.TextureLoader()
  const base=it=>it.yt ? '../media/yt-'+it.yt : 'media/'+it.src
  const cover=it=>base(it)+(it.kind==='phone'?'-start.webp':'.webp')
  let current,previous,slide,ended=false
  let reveal
  const visible=new Promise(done=>{reveal=done})
  function poster(it) {
    if(!posters.has(it)){
      const map=loader.load(cover(it),texture=>{
        if(ended) return
        texture.anisotropy=4
        upload(texture)
        if(it===current?.it) reveal()
        repaint()
      })
      posters.set(it,map)
    }
    return posters.get(it)
  }
  function bind(){
    const {it,frame}=current
    uniforms.currentFrame.value=frame
    const index=clips.indexOf(it)
    if(index<0) return
    const neighbor=dir=>poster(clips[(index+dir+clips.length)%clips.length])
    uniforms.above.value=previous?.side===-1 ? previous.frame : neighbor(-1)
    uniforms.below.value=previous?.side===1 ? previous.frame : neighbor(1)
  }
  function discard(entry) {
    if (!entry) return
    entry.dead=true
    const v=entry.video
    if(v) {
      if(entry.cb!=null) v.cancelVideoFrameCallback?.(entry.cb)
      v.pause()
      v.removeAttribute('src')
      v.load()
    }
    entry.movie?.dispose()
  }
  function finish() {
    slide=null
    uniforms.trail.value=0
    uniforms.travel.value=0
    if(previous){
      discard(previous)
      previous=null
      bind()
    }
  }
  function settle(velocity=0){
    const from=uniforms.travel.value
    if(Math.abs(from)<.001 || reduced()) finish()
    else {
      const ms=Math.min(265,Math.max(90,95+170*Math.abs(from)))
      // Hermite interpolation preserves release velocity and stops flat.
      const slope=Math.min(2.85,Math.max(0,-velocity*ms/from))
      slide={from,ms,slope,start:performance.now()}
    }
    repaint()
  }
  function scrub(fraction){
    slide=null
    uniforms.trail.value=0
    uniforms.travel.value=reduced()?0:Math.max(-1,Math.min(1,fraction))
    repaint()
  }
  function select(it,direction=1,velocity=0) {
    const offset=uniforms.travel.value
    // A quick change of mind can bring the outgoing clip straight back.
    // Keep its last decoded frame and playback position until it is offscreen.
    const returning=previous?.it===it ? previous : null
    if(!returning) discard(previous)
    previous=current
    if(previous){
      previous.video?.pause()
      previous.side=-direction
      // An interrupted flick can still be moving in the opposite direction.
      uniforms.travel.value=Math.min(1,Math.max(-1,offset-direction))
    }
    const entry=current=returning || {it,frame:poster(it)}
    bind()
    settle(velocity)
    if(it.still) return
    if(returning){
      if(!document.hidden) entry.video.play().catch(()=>{if(entry===current && !ended) changed()})
      return
    }
    const v=entry.video=document.createElement('video')
    v.muted=v.defaultMuted=true
    v.playsInline=true
    v.loop=true
    v.preload='auto'
    v.poster=cover(it)
    v.src=base(it)+'.mp4?v=full2'
    entry.movie=new T.VideoTexture(v)
    const decoded=()=>{
      if(entry!==current || ended) return
      reveal()
      entry.frame=entry.movie
      uniforms.currentFrame.value=entry.movie
      repaint()
      changed()
    }
    if(v.requestVideoFrameCallback) {
      function frame(){
        if(entry.dead || ended) return
        if(entry===current) {
          if(entry.frame!==entry.movie) decoded()
          else repaint()
        }
        entry.cb=v.requestVideoFrameCallback(frame)
      }
      entry.cb=v.requestVideoFrameCallback(frame)
    }
    else v.addEventListener('loadeddata',decoded,{once:true})
    for(const event of ['playing','pause','volumechange','error']) {
      v.addEventListener(event,()=>{ if (entry===current && !ended) changed() })
    }
    if(!document.hidden) v.play().catch(()=>{ if(entry===current && !ended) changed() })
  }
  return {
    material,select,scrub,settle,
    get ready(){return Promise.race([visible,new Promise(done=>setTimeout(done,900))])},
    hold(){
      if(!slide)return false
      slide=null
      uniforms.trail.value=0
      return true
    },
    get offset(){return uniforms.travel.value},
    get video(){return current?.video},
    update(now) {
      if (!slide) return !!(current?.video && !current.video.requestVideoFrameCallback && !current.video.paused)
      const u=Math.max(0, Math.min(1,(now-slide.start)/slide.ms))
      uniforms.trail.value=Math.min(.006,Math.abs(slide.from)*.008*(1-u))
      uniforms.travel.value=slide.from*(1-u)**2*(1+(2-slide.slope)*u)
      if(u===1 || reduced()) finish()
      return true
    },
    end() {
      ended=true
      discard(current)
      discard(previous)
      for(const map of posters.values()) map.dispose()
      material.dispose()
    }
  }
}
