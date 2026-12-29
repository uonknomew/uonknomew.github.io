import { AT } from './items.js'
import * as T from 'three'

// Each half of the chrome mark solidifies from its broad end to its tip.
// The sparks and the original artwork share this clock and coordinate space.
const arrival = `
  float landing(vec2 p) {
    return 1.09 + .41 * p.y * sign(p.x);
  }
`

const chromeVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`
const chromeFragment = `
  uniform sampler2D artwork;
  uniform float age, shown;
  varying vec2 vUv;
  ` + arrival + `
  void main() {
    vec4 ink = texture2D(artwork, vUv);
    vec2 p = vUv * 2. - 1.;
    float t = age - landing(p);
    ink.a *= smoothstep(-.09, .24, t);
    ink.rgb += vec3(.34, .44, .6) * exp(-86. * t*t);
    ink.a *= shown;
    gl_FragColor = ink;
    #include <colorspace_fragment>
  }
`

const lightVertex = `
  attribute vec3 seed;
  varying vec4 light;
  uniform float age, clock, pixel;
  ` + arrival + `
  void main() {
    vec3 p = position;
    float phase = seed.x * 6.2831853;
    vec3 ice = vec3(.55, .74, 1.);
    vec3 silver = mix(ice, vec3(1.), seed.y);
    #if defined(GATHER)
      float wing = sign(p.x);
      float t = landing(p.xy) + .21 * (seed.y - .5);
      float run = clamp((t - age) / (.42 + .48*t), 0., 1.);
      float arc = .68 * (seed.z - .5) + .46 * p.y + run * (1.7 + seed.x);
      float radius = (1.25 + 2.4 * seed.z) * run * run;
      p.xy += wing * radius * vec2(sin(arc), -cos(arc));
      p.z += run * (seed.x * 3. - 1.) + radius * .12;
      float shine = smoothstep(.01,.26,age) * (1. - smoothstep(t, t + .26, age));
      vec3 tint = seed.x > .93 ? vec3(1.,.37,.19) : silver;
      light = vec4(tint, shine * (.27 + .48 * seed.y));
      gl_PointSize = pixel * (1.5 + 2.8 * seed.x * seed.x + run);
    #elif defined(GLINT)
      float flash = pow(max(0., cos(.98 * clock + phase)), 42.);
      light = vec4(silver, smoothstep(1.16, 1.6, age) * (.13 + .83 * flash));
      gl_PointSize = pixel * (14. + 27. * flash);
    #else
      float shimmer = .8 + .2 * sin(clock * (.52 + seed.y) + phase);
      float power = seed.z * seed.z * seed.z;
      light = vec4(silver, (.19 + power * .72) * shimmer);
      gl_PointSize = max(1., pixel * (1.3 + power * 2.8));
    #endif
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`
const lightFragment = `
  varying vec4 light;
  uniform float shown;
  void main() {
    vec2 q = abs(gl_PointCoord * 2. - 1.);
    float r2 = dot(q,q);
    #ifdef GLINT
      float star = exp(-128. * q.x*q.y) * pow(max(0.,1. - length(q)),2.);
      float intensity = star + .43 * exp(-12. * r2);
    #else
      float intensity = exp(-4.8*r2);
    #endif
    gl_FragColor = vec4(light.rgb, light.a * intensity * shown);
    #include <colorspace_fragment>
  }
`

// Read the silhouette once at low resolution for the point positions only.
// The final image uses all 1440 pixels of the transparent original.
function destinations(image, random, count) {
  const mask = document.createElement('canvas'), n = 256
  mask.width = mask.height = n
  const ctx = mask.getContext('2d')
  if (!ctx) return []
  ctx.drawImage(image, 0, 0, n, n)
  let pixels
  try { pixels = ctx.getImageData(0, 0, n, n).data } catch { return [] }
  const solid = [], points = []
  for (let i = 0; i < n * n; i++) if (pixels[i * 4 + 3] > 128) solid.push(i)
  if (solid.length) for (let i = 0; i < count; i++) {
    const cell = solid[Math.floor(random() * solid.length)]
    points.push((cell % n + random()) * 2 / n - 1, 1 - (Math.floor(cell / n) + random()) * 2 / n, 0)
  }
  return points
}

export function constellation(calm) {
  const g = new T.Group(), sky = new T.Group(), mark = new T.Group()
  sky.position.y = 1
  sky.rotation.x = -Math.atan(.1)
  g.add(sky)
  sky.add(mark)
  const uniforms = { shown: { value: 1 }, age: { value: 0 }, clock: { value: 0 }, pixel: { value: 1 }, artwork: { value: null } }
  const shared = { transparent: true, depthWrite: false, toneMapped: false, uniforms }
  let state = 137
  const random = () => (state = state * 16807 % 2147483647) / 2147483647
  const small = innerWidth < 720
  function lights(type, coordinates, order) {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(coordinates, 3))
    const seeds = Float32Array.from(coordinates, (_, i) =>
      type === 'GLINT' && i % 3 === 0 ? i / coordinates.length : random())
    geometry.setAttribute('seed', new T.BufferAttribute(seeds, 3))
    const material = new T.ShaderMaterial({
      ...shared, defines: { [type]: 1 }, blending: T.AdditiveBlending,
      vertexShader: lightVertex, fragmentShader: lightFragment
    })
    const stars = new T.Points(geometry, material)
    stars.renderOrder = order
    stars.frustumCulled = false
    return stars
  }

  const field = []
  for (let i = 0; i < (small ? 1050 : 2100); i++) {
    field.push((random() - .5) * (small ? 7 : 16), (random() - .5) * 11, -.4 - random() * 3.4)
  }
  const stars = lights('STARS', field, 0)
  sky.add(stars)
  const chrome = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    ...shared, vertexShader: chromeVertex, fragmentShader: chromeFragment
  }))
  chrome.renderOrder = 1
  // Place diffraction glints on four real reflections in the chrome.
  const glints = lights('GLINT', [-.48,.61,0, .39,-.55,0, -.32,-.51,0, .28,.44,0], 3)
  mark.visible = false
  mark.add(chrome, glints)

  let burst, disposed = false, begin, last, tx = 0, ty = 0, x = 0, y = 0
  let resolve
  const loaded = new Promise(done => { resolve = done })
  const loader = new T.TextureLoader()
  function ready(texture) {
    if (disposed) { texture.dispose(); return }
    texture.colorSpace = T.SRGBColorSpace
    uniforms.artwork.value = texture
    if (!calm) {
      const points = destinations(texture.image, random, small ? 2400 : 4800)
      if (points.length) {
        burst = lights('GATHER', points, 2)
        mark.add(burst)
      }
    }
    mark.visible = true
    resolve(texture)
  }
  loader.load(AT+'../assets/mark.webp', ready, undefined, () => {
    if (!disposed) loader.load(AT+'../assets/mark-sm.webp', ready, undefined, () => resolve(null))
  })

  g.userData = {
    h: 2, w: 2, artwork: loaded,
    aim(a, b) { tx = a; ty = b },
    replay() { begin = undefined },
    show(k) { uniforms.shown.value = k },
    update(now, reduced = calm) {
      calm = reduced
      const dt = Math.min(.05, Math.max(0, (now - (last ?? now)) / 1000))
      last = now
      if (mark.visible && begin === undefined) begin = now
      if (calm) begin = now - 2000
      const age = Math.min(2, (now - (begin ?? now)) / 1000)
      uniforms.age.value = age
      uniforms.pixel.value = Math.min(devicePixelRatio || 1, 2) * (small ? .82 : 1)
      if (burst) burst.visible = age < 1.9
      glints.visible = !calm
      if (calm) {
        mark.rotation.set(0, 0, 0)
        stars.rotation.set(0, 0, 0)
        return
      }
      const t = uniforms.clock.value += dt
      const ease = 1 - Math.exp(-6 * dt)
      x += (tx - x) * ease
      y += (ty - y) * ease
      mark.rotation.set(.09 * y + .021 * Math.sin(.56 * t), .14 * x + .043 * Math.sin(.41 * t), 0)
      stars.rotation.set(.09 * y, .13 * x, .005 * t)
    },
    end() {
      disposed = true
      resolve(null)
      uniforms.artwork.value?.dispose()
      g.traverse(o => { o.geometry?.dispose(); o.material?.dispose() })
    }
  }
  return g
}
