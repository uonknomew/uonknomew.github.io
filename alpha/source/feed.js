import * as T from 'three'
import { AT } from './items.js'

// One picture or movie on a screen. The poster is there from the moment the
// piece is built. The movie only runs while its piece is on stage.
export function display(changed, repaint, upload) {
  const uniforms = { currentFrame: { value: null }, slip: { value: new T.Vector2() } }
  const material = new T.ShaderMaterial({
    uniforms, toneMapped: false,
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 coord;
      uniform sampler2D currentFrame;
      uniform vec2 slip;
      void main() {
        vec2 p=coord+slip;
        if(min(p.x,p.y)<0. || max(p.x,p.y)>1.)discard;
        gl_FragColor=texture2D(currentFrame,p);
      }`
  })
  let it, poster, video, movie, callback, ended = false, reveal
  const visible = new Promise(done => { reveal = done })
  const base = () => AT + (it.yt ? '../media/yt-' + it.yt : 'media/' + it.src)
  const cover = () => base() + (it.kind === 'phone' ? '-start.webp' : '.webp')
  function select(item) {
    it = item
    poster = new T.TextureLoader().load(cover(), texture => {
      if (ended) return texture.dispose()
      texture.anisotropy = 4
      upload(texture)
      reveal()
      repaint()
    })
    uniforms.currentFrame.value = poster
  }
  function start() {
    if (video || ended || it.still) return
    const v = video = document.createElement('video')
    v.muted = v.defaultMuted = true
    v.playsInline = true
    v.loop = true
    v.preload = 'auto'
    v.poster = cover()
    v.src = base() + '.mp4?v=full2'
    movie = new T.VideoTexture(v)
    const texture = movie
    const decoded = () => {
      if (v !== video || ended) return
      if (uniforms.currentFrame.value !== texture) { uniforms.currentFrame.value = texture; changed() }
      repaint()
    }
    if (v.requestVideoFrameCallback) {
      const frame = () => {
        if (v !== video || ended) return
        decoded()
        callback = v.requestVideoFrameCallback(frame)
      }
      callback = v.requestVideoFrameCallback(frame)
    } else v.addEventListener('loadeddata', decoded, { once: true })
    for (const event of ['playing', 'pause', 'volumechange', 'error'])
      v.addEventListener(event, () => { if (v === video && !ended) changed() })
    if (!document.hidden) v.play().catch(() => { if (v === video && !ended) changed() })
  }
  // Stops the download too, so racing through the tour never queues movies.
  function stop() {
    if (!video) return
    const v = video
    video = null
    uniforms.currentFrame.value = poster
    v.cancelVideoFrameCallback?.(callback)
    v.pause()
    v.removeAttribute('src')
    v.load()
    movie.dispose()
    movie = null
  }
  return {
    material, select, start, stop,
    slide(x, y) { uniforms.slip.value.set(x, y) },
    get ready() { return Promise.race([visible, new Promise(done => setTimeout(done, 900))]) },
    get video() { return video },
    update() { return !!(video && !video.requestVideoFrameCallback && !video.paused) },
    end() {
      stop()
      ended = true
      poster?.dispose()
      material.dispose()
    }
  }
}
