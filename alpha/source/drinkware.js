import { AT } from './items.js'
import * as T from 'three'

// Shop-photo measurements in millimetres. Y is height, +Z faces the viewer.
// Every part is closed around the back, where the flat artwork meets itself.
const tau = Math.PI * 2
const range = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))
const smooth = x => { x = Math.min(1, Math.max(0, x)); return x*x * (3 - 2*x) }
const mix = (a, b, t) => a + (b - a) * t
const finish = (color, roughness, metalness = 0, props) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...props })

// Indexed strips with a duplicate UV seam. Share the normals across that seam
// so a moving studio reflection can cross the back without a sharp line.
function skin(group, name, mat, across, rows, point, wrap = true) {
  const pos = [], uv = [], indices = [], stride = across + 1
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j <= across; j++) {
      const [x,y,z,u = j / across,v = i / (rows.length - 1)] = point(j / across, rows[i], i, j)
      pos.push(x,y,z)
      uv.push(u,v)
      if (!i || !j) continue
      const k = i * stride + j
      indices.push(k-stride-1,k-stride,k, k-stride-1,k,k-1)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  if (wrap) {
    const n = geo.attributes.normal, a = new T.Vector3(), b = new T.Vector3()
    for (let k = 0; k < n.count; k += stride) {
      a.fromBufferAttribute(n,k).add(b.fromBufferAttribute(n,k+across)).normalize()
      n.setXYZ(k, a.x,a.y,a.z)
      n.setXYZ(k+across, a.x,a.y,a.z)
    }
  }
  const mesh = new T.Mesh(geo, mat)
  mesh.name = name
  mesh.castShadow = true
  mesh.receiveShadow = true
  group.add(mesh)
  return mesh
}

function turn(group, name, mat, profile, segments = 144) {
  const length = [0]
  for (let i = 1; i < profile.length; i++) {
    const [r,h] = profile[i], [r0,h0] = profile[i-1]
    length[i] = length[i-1] + Math.hypot(r-r0, h-h0)
  }
  const body = skin(group, name, mat, segments, profile, (u,[r,h],i) =>
    [r * Math.sin((u-.5)*tau), h, r * Math.cos((u-.5)*tau), u, length[i] / length.at(-1)])
  if (mat.anisotropy) {
    // At grazing angles a tangent reconstructed from UV derivatives breaks
    // into bands. The true brushing direction follows each lathe ring.
    const tangent = new Float32Array(4 * body.geometry.attributes.position.count)
    for (let i=0; i<tangent.length; i+=4) {
      const a = ((i/4) % (segments+1) / segments - .5) * tau
      tangent.set([Math.cos(a),0,-Math.sin(a),1],i)
    }
    body.geometry.setAttribute('tangent',new T.BufferAttribute(tangent,4))
  }
  return body
}

// Parametric racetrack outline. The two semicircles stay round even as the
// straight portions lengthen towards the narrow opening of the bottle.
function slot(u, width, length) {
  const half = u % 1 < .5 ? 1 : -1
  const d = length - width, arc = width*tau/4, halfway = 2*(d+arc)
  const s = (u % .5) * 2 * halfway
  if (s >= arc && s <= halfway - arc) return [half*width,half*(d+arc-s)]
  const a = Math.min(s,halfway-s)/width
  return [half*width*Math.sin(a), half*(s < arc ? 1 : -1)*(d+width*Math.cos(a))]
}

// The lettering is separate from the printed finish. It reflects the lights
// on the steel, catches shadows on the rubber and sinks into the bamboo.
function stamp(group, mask, width, color, metal, coords, relief = 0) {
  const ink = finish(color, .34, metal, {
    alphaMap: mask, transparent: true, depthWrite: false, alphaTest: .015,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    ...(relief && { bumpMap: mask, bumpScale: relief })
  })
  const logo = skin(group, 'Quokka', ink, 64, [0,1], (u,v) =>
    [...coords((u-.5)*width, (v-.5)*width*704/2544), u,v], false)
  logo.castShadow = false
}
function band(group, mask, radius, height, width, color, metal, relief) {
  stamp(group, mask, width, color, metal, (x,y) =>
    [radius * Math.sin(x/radius), height+y, radius * Math.cos(x/radius)], relief)
}

// Small repeatable material maps. Grain follows each part's local UVs.
// On the cover the V coordinate tracks the profile from the rim to the axis.
function grain(bamboo) {
  const w = bamboo ? 192 : 64, h = 512, data = new Uint8Array(4*w*h)
  let seed = 997
  const noise = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5
  const fibres = Array.from({ length: w }, noise)
  for (let j = 0; j < h; j++) {
    const ring = noise()
    for (let i = 0; i < w; i++) {
      const k = (j*w+i)*4
      if (bamboo) {
        const f = i + .52 * Math.sin(j * .022 + i * .12)
        const q = Math.floor(f + w), x = f + w - q
        const stripe = mix(fibres[q%w], fibres[(q+1)%w], x)
        const a = stripe * 24 + Math.sin(.33*f)*5 + Math.sin(.085*f)*7 + noise()*12
        data.set([226+a*.76,178+a,129+a,255], k)
      } else {
        const v = 204 + ring * 47 + noise() * 15
        data.set([v,v,v,255], k)
      }
    }
  }
  const t = new T.DataTexture(data, w, h)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.generateMipmaps = true
  t.minFilter = T.LinearMipmapLinearFilter
  t.magFilter = T.LinearFilter
  if (bamboo) t.colorSpace = T.SRGBColorSpace
  else t.repeat.set(3, 2)
  t.needsUpdate = true
  return t
}

function shell(group, map, jar, H, mask) {
  const enamel = new T.MeshPhysicalMaterial({
    map, roughness: jar ? .5 : .36, clearcoat: jar ? .22 : .47, clearcoatRoughness: jar ? .31 : .2
  })
  const base = finish(jar ? 0xd4d3d0 : 0xbfc4c9, .37, jar ? .14 : .89)
  const foot = jar
    ? [[0,3.2],[37,3.2],[41,3.12],[43.5,2.9],[44.5,2.55],[45,2.1],[46,.6],[46.5,.19],[47,0],[48,.02],[49,.35]]
    : [[0,2.6],[18,2.6],[23,2.53],[23.6,2.4],[24.3,2],[25,1.2],[25.8,.25],[26.6,0],[27.6,.05],[28.3,.45]]
  turn(group,'Recessed base',base,foot)
  const wrap = jar
    ? [[49,.35],[50.2,.75],[51.4,1.5],[53.2,3.4],[54.8,6],[55.95,9.2],[56.6,12.8],[56.8,17],
       [56.8,24],[56.8,53],[56.8,71],[56.8,76.4],[56.8,79.8],[56.8,80.8],[56.73,81.1],[56.6,81.25]]
    : [[28.3,.45],[28.9,1.1],[29.6,2.3],[31,4.4],[32.6,6.7],[34,8.9],[34.95,11.2],[35.4,13.8],
       [35.5,16.5],[35.5,H-49.4],[35.42,H-49.24],[35.2,H-49.06]]
  const print=turn(group,'Glazed print',enamel,wrap,192)
  if(jar) {
    // Occlusion under the rolled lip and between the two jars is fixed
    // relative to the print. It should not follow the camera highlights.
    const pos=print.geometry.attributes.position
    const colors=new Float32Array(pos.count*3)
    const side=map.name==='autumn'?1:-1
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i)*side, y=pos.getY(i)
      const lip=.43*Math.exp(-Math.max(0,81-y)/2.45)
      const foot=.34*Math.exp(-y/6)
      const inward=.23*smooth((x-29)/28)
      colors.fill((1-lip-foot)*(1-inward),i*3,i*3+3)
    }
    print.geometry.setAttribute('color',new T.BufferAttribute(colors,3))
    enamel.vertexColors=true
  }
  turn(group,'Edge under seal',base,jar
    ? [[56.6,81.25],[56.1,81.4],[54,81.4]]
    : [[35.2,H-49.06],[34.8,H-48.98],[33,H-48.98]])
  if (jar) band(group,mask,56.84,map.name === 'autumn' ? 32.6 : 35.2,31,0xb7b8b8,.85)
  else band(group,mask,35.54,H===231 ? 32 : 28,34.65,0xe2e1d9,.86)
}

async function whim(group, map, mask, brush, color, pause) {
  shell(group, map, true, 106.7, mask)
  turn(group,'Seal',finish(0x161617,.71),[[54,80.8],[56.15,80.9],[56.3,81.3],[56.3,82.6],[54,82.8]])
  if(pause) await pause()
  const top = new T.MeshPhysicalMaterial({
    color, roughness: .48, metalness: .91, anisotropy: .48, anisotropyRotation: Math.PI/2,
    roughnessMap: brush, bumpMap: brush, bumpScale: .00006
  })
  turn(group,'Radially brushed lid',top,[
    [55.6,83.4],[56.3,82],[56.8,81.85],[57.15,82],[57.35,82.4],[57.35,83],
    ...range(14, t => [54.85+2.5*Math.cos(t*tau/4),104.1+2.5*Math.sin(t*tau/4)]),
    [54,106.6],[23.4,106.6],[22.6,106.64],[22,106.78],[21.5,106.82],[21,106.72],[20.6,106.45],
    [20.3,106.05],[19.9,105.5],[19.5,105.05],[19,104.72],[18.4,104.55],[17.6,104.5],
    [17,104.5],[1,104.5],[0,104.5]
  ],192)
  stamp(group,mask,29.3,0xe6ded4,.65,(x,y) => [x,104.55,-y])
}

// Sweep the cap and carry loop as one uninterrupted silicone part. Every
// cross section has rolled edges and the underside of the loop is hollowed.
function carryLoop(group, rubber, H) {
  const edge = [
    [-34.8,-1.7,.01],[-34.6,-1.7,3.1],[-33.7,-1.65,5.7],[-32,-1.5,7.4],[-29.8,-1.3,8.2],
    [-27.6,-.65,8.9],[-25.3,-.08,10.1],[-23,0,11.7],[-20.2,0,13.1],[-17,0,13.75],
    [-13,0,13.95],[0,0,13.95],[13,0,13.95],[17,0,13.7],[20.4,0,12.7],[23,0,11.2],
    [25.2,0,10.1],[27.5,0,9.7],[31.5,0,9.4],[36,-1,9.15],[40.2,-4.1,8.87],
    [43.2,-9.2,8.8],[44.4,-15.4,8.8],[43.9,-22,8.8],[42,-29,8.9],[39.6,-35,9.15],
    [37.6,-39.4,9.3],[36.6,-41.3,9.3],[35.8,-42.25,9.3],[34.7,-42.83,9.3],[32,-43,9.3]
  ]
  const path = new T.CatmullRomCurve3(edge.map(p => new T.Vector3(...p)))
  const strips = range(150, t => {
    const {x:back, y, z:w} = path.getPoint(t)
    const v = path.getTangent(t)
    const angle = Math.atan2(v.y,v.x)
    const thickness = 4 - 1.1*smooth((-back-24)/9) - 1.7*smooth((back-27.5)/8)
    const r = Math.min(w*.95, thickness*.42, 1.35), a = w-r
    const verts = [[-a,0],[-a*.88,0],[0,0],[a*.88,0]]
    function corner(x, q, k) {
      for (let i=0; i<=6; i++) {
        const theta = (k + i/6)*tau/4
        verts.push([x+r*Math.cos(theta), q+r*Math.sin(theta)])
      }
    }
    corner(a,r,-1)
    corner(a,thickness-r,0)
    for (let i=1; i<16; i++) {
      const f = 1 - i/8
      verts.push([a*f,thickness - .7*smooth((back-29)/7)*(1-f**6)])
    }
    corner(-a,thickness-r,1)
    corner(-a,r,2)
    return verts.map(([x, q]) => [x, H+y-q*Math.cos(angle), -back-q*Math.sin(angle)])
  })
  skin(group,'Silicone cap and carry loop',rubber,strips[0].length-1,strips,(_,row,i,j) => row[j])
}

function steel(group, map, mask, bamboo, H, color) {
  shell(group,map,false,H,mask)
  const white = finish(0xebeae7,.36), rubber = finish(color,.49)
  turn(group,'Seal',finish(0x161617,.71),[[34.2,H-50],[34.2,H-34]])
  turn(group,'Lip',white,[[33.5,H-49],[35,H-49],[35.3,H-48.88],[35.42,H-48.6],
    [35.42,H-47.85],[35.3,H-47.63],[33.5,H-47.55]])
  turn(group,'Silicone collar',rubber,[[34,H-47.45],[35.3,H-47.4],[35.5,H-47.27],
    [35.59,H-47.05],[35.62,H-46.75],[35.62,H-36.4],[35.59,H-36.1],[35.5,H-35.88],
    [35.3,H-35.75],[34,H-35.7]])
  band(group,mask,35.655,H-41.48,35.8,rubber.color.clone().multiplyScalar(.63),0,-.004)

  // A round shoulder tapers into an oblong neck, with four small hollows.
  const profile = new T.CatmullRomCurve3([
    [35.15,0,35.2],[33.3,5,35],[30.3,9.3,34],[24.6,14.8,31.2],
    [17.2,20.3,27.8],[13.9,24,25.9],[12.75,27,24.6],[12.4,31.6,24]
  ].map(p => new T.Vector3(...p)))
  const rows = [new T.Vector3(33.8,0,33.8),...profile.getPoints(64),new T.Vector3(11.9,32.2,23.5)]
  skin(group,'Moulded shoulder',white,144,rows,(u,{x:w, y:h, z:l}) => {
    const [sx,sz] = slot(u,w,l), k = smooth((h-7)/14.5)
    const x = mix(w*Math.sin(u*tau),sx,k), z = mix(l*Math.cos(u*tau),sz,k)
    const angular = (Math.atan2(Math.abs(x),Math.abs(z))*360/tau - 39)/13
    const d = 2.3*Math.exp(-angular*angular - ((h-20)/5.6)**2)*(1-smooth((h-27)/4))
    const f = 1-d/Math.hypot(x,z)
    return [x*f,H-35.55+h,z*f]
  })
  carryLoop(group,rubber,H)
  const wood = finish(0xffffff,.48,0,{map:bamboo,bumpMap:bamboo,bumpScale:.00012})
  skin(group,'Bamboo inlay',wood,96,[[.25,-.6],[.1,.09],[0,.28],[-.1,.42],[-.3,.5],[-10.2,.5]],
    (u,[dr,h]) => {
      const [x,z] = slot(u,10.2+dr,20.6+dr)
      return [x,H+h,z,.5+x/21,.5+z/42]
    })
  stamp(group,mask,35.3,0x855536,0,(x,y) => [-y,H+.56,-x],-.004)
  skin(group,'Magnet',wood,96,[[0,-.6],[0,.75],[.1,1.05],[.35,1.3],[.8,1.42],[1.3,1.45],[8.6,1.45]],
    (u,[inset,h]) => {
      const [x,y] = slot(u,8.6-inset,20.5-inset), r = 35.5+h, a = x/35.5+Math.PI
      return [r*Math.sin(a),(H-49.4)/2+4-y,r*Math.cos(a),.5+x/18,.5+y/42]
    })
}

export async function drinkware(src,pause) {
  const group = new T.Group(), loader = new T.TextureLoader(), pending = []
  function load(name) {
    let map
    pending.push(new Promise((resolve,reject) => {
      map = loader.load(AT+'materials/' + src + '-' + name + '.webp',resolve,undefined,reject)
    }))
    // Textures can finish before assembly. The group below propagates errors.
    pending.at(-1).catch(()=>{})
    map.name = name
    map.anisotropy = 4
    if (name !== 'brand') map.colorSpace = T.SRGBColorSpace
    return map
  }
  const bottles = src === 'steel', scale = bottles ? .00905 : .0106
  const h = (bottles ? 231.5 : 106.82)*scale
  const mask = load('brand'), surface = grain(bottles)
  // Contact follows the actual foot of each vessel, not the group centre.
  // Single-sided so the bases stay clean when inspected from underneath.
  const pad=document.createElement('canvas')
  pad.width=pad.height=256
  const ctx=pad.getContext('2d'), falloff=ctx.createRadialGradient(128,128,0,128,128,128)
  for(const [k,v] of [[0,.76],[.46,.65],[.54,.4],[.64,.15],[.8,.048],[1,0]])
    falloff.addColorStop(k,'rgba(0,0,0,'+v+')')
  ctx.fillStyle=falloff
  ctx.fillRect(0,0,256,256)
  const contact=new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),transparent:true,depthWrite:false})
  const size=bottles?107:183
  const plane=new T.PlaneGeometry(size,size)
  for (const side of [-1,1]) {
    if(pause) await pause()
    const one = new T.Group(), left = side < 0
    if (bottles) steel(one,load(left ? 'geo' : 'season'),mask,surface,left ? 231 : 192,left ? 0x22708f : 0x97393b)
    else await whim(one,load(left ? 'autumn' : 'tropical'),mask,surface,left ? 0xbf8656 : 0x668867,pause)
    const shadow=new T.Mesh(plane,contact)
    shadow.rotation.x=-Math.PI/2
    shadow.position.y=-.12
    one.add(shadow)
    one.scale.setScalar(scale)
    one.position.set(side*(bottles ? .43 : .68),-h/2,side*.073)
    one.rotation.y = bottles ? -.61 : side*.04
    group.add(one)
  }
  const parts = group.children.map(o => ({ o, x: o.position.x, turn: o.rotation.y }))
  group.userData = {h,w:bottles ? 1.51 : 2.58,r:1.35,ready:Promise.all(pending),
    rig({gap,spin}, unit) {
      parts.forEach(({o,x,turn},k) => { o.position.x = x + Math.sign(x) * gap * unit; o.rotation.y = turn + (spin ? spin[k] : 0) })
    }}
  return group
}
