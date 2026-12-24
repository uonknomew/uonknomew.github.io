import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// A small tiling swatch, with a different warp for the narrow woven tapes.
// Build it once per visit to the bag. No source artwork or model files are requested.
function weave(webbing) {
  const size = 256, data = new Uint8Array(size*size*4)
  let seed = 261
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
  const yarn = Float32Array.from({length:64}, () => rand()-.5)
  for (let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const n=4*(x+y*size), i=x>>2, j=y>>2, a=(x%4-1.5)/1.5, b=(y%4-1.5)/1.5
    const vertical = webbing ? (i + 2*j)%4 < 2 : (2*i+j)%4 === 0
    const height=1-(vertical?a*a:b*b)*.44
    const light=height*(211+59*(rand()-.5)+49*(vertical?yarn[i]:yarn[j])+12*yarn[(i+j*3)%64]+(webbing ? 15*(i%2) : 0))
    data[n]=data[n+1]=data[n+2]=Math.min(255,light)
    data[n+3]=255
  }
  const map=new T.DataTexture(data,size,size)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.anisotropy=4
  map.colorSpace=T.SRGBColorSpace
  map.needsUpdate=true
  return map
}

// The two-line pocket print is only 55 px across on the reference photograph.
// Redraw the small lettering with paths to avoid magnifying a blurred photograph.
function badge() {
  const canvas=document.createElement('canvas')
  canvas.width=512; canvas.height=128
  const c=canvas.getContext('2d')
  c.setTransform(8,0,-1.7,8,24,0)
  c.strokeStyle=c.fillStyle='#eeeef0'
  c.lineWidth=1.1
  c.beginPath(); c.arc(7.7,8,6.8,0,Math.PI*2); c.stroke()
  c.fill(new Path2D('M5.5 2h4.4v4H14v4H9.9v4H5.5v-4h-4V6h4Z'))
  c.font='900 10px Arial, sans-serif'
  for(const [text,baseline] of [['SWISS',7.4],['PEAK',15]]) {
    c.save(); c.translate(16.4,baseline)
    c.scale((text==='SWISS'?43:39)/c.measureText(text).width,.91)
    c.fillText(text,0,0); c.restore()
  }
  c.lineWidth=.42; c.beginPath(); c.arc(57,11.5,1.3,0,2*Math.PI); c.stroke()
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  return map
}

export function peak() {
  const root=new T.Group(), parts=new T.Group(), V=T.Vector3, pi=Math.PI
  root.add(parts)
  // 560 : 393 : 87 is the shop's 420 x 295 x 65 mm case.
  const scale=2.6/695
  parts.scale.setScalar(scale)
  parts.position.y=-232*scale
  root.userData={w:695*scale,h:464*scale,r:1.28}
  const cloth=weave(false), tape=weave(true)
  const material=(color,roughness,metalness=0,props={})=>new T.MeshStandardMaterial({color,roughness,metalness,vertexColors:true,...props})
  const fabric=material(0x656669,.78,0,{map:cloth,bumpMap:cloth,bumpScale:.0012})
  const web=material(0x39393b,.83,0,{map:tape,bumpMap:tape,bumpScale:.0016})
  const binding=material(0x232225,.75), rubber=material(0x19181a,.63)
  const steel=material(0x696970,.25,.95), teeth=material(0x39393c,.4,.55)
  const thread=material(0x69696a,.9)
  const ink=material(0xffffff,.63,0,{map:badge(),transparent:true,alphaTest:.01,depthWrite:false})
  const buckets=new Map()
  function add(mat) {
    if(!buckets.has(mat))buckets.set(mat,{xyz:[],uv:[],rgb:[],idx:[]})
    return buckets.get(mat)
  }
  // Sweep a rectangular grid along a continuous path. Vertex shading is used
  // only at the sewn joins, where layers of cloth occlude one another.
  function grid(mat,nu,nv,at,reverse=false) {
    const {xyz,uv,rgb,idx}=add(mat), start=xyz.length/3, row=nu+1
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
      const [x,y,z,u=0,v=0,l=1]=at(i/nu,j/nv,i,j)
      xyz.push(x,y,z); uv.push(u,v);rgb.push(l,l,l)
      if(!i||!j)continue
      const d=start+j*row+i, a=d-row-1,b=a+1,c=d-1
      if(reverse)idx.push(a,c,b,b,c,d)
      else idx.push(a,b,c,b,d,c)
    }
  }
  function geometry(mat,g) {
    const {xyz,uv,rgb,idx}=add(mat), start=xyz.length/3
    for(const n of g.attributes.position.array)xyz.push(n)
    for(const n of g.attributes.uv.array)uv.push(n)
    for(let i=0;i<g.attributes.position.count;i++) {
      rgb.push(1,1,1)
      if(!g.index)idx.push(i+start)
    }
    if(g.index)for(const n of g.index.array)idx.push(start+n)
    g.dispose()
  }
  function box(mat,x,y,z,w,h,d,r=1,angle=0) {
    geometry(mat,new RoundedBoxGeometry(w,h,d,2,r).rotateZ(angle).translate(x,y,z))
  }
  const curve=(coords,closed=false)=>new T.CatmullRomCurve3(coords.map(p=>new V(...p)),closed)
  function cord(mat,coords,r,n=48,closed=false) {
    geometry(mat,new T.TubeGeometry(curve(coords,closed),n,r,7,closed))
  }
  // Individual zip teeth and stitches batched into one mesh per finish.
  function seam(mat,coords,pitch=5,r=.46) {
    const path=curve(coords), count=Math.floor(path.getLength()/pitch)
    const up=new V(0,0,1)
    for (let i=0;i<count;i++) {
      const p=path.getPointAt(i/count), q=path.getPointAt((i+.67)/count)
      const n=q.clone().sub(p).normalize(), b=new V().crossVectors(n,up).normalize().multiplyScalar(r)
      const a=new V().crossVectors(b,n)
      grid(mat,4,1,(u,v)=>{
        const theta=u*2*pi
        const pt=(v?q:p).clone().addScaledVector(a,Math.cos(theta)).addScaledVector(b,Math.sin(theta))
        return pt.toArray()
      })
    }
  }

  // Rounded perimeter of the padded shell, with soft crown and tapered sides.
  const taper=y=>1-.025*(y/393)**2
  function border(u,inset=0) {
    const r=48-inset*.7, A=280-inset-r, B=196.5-inset-r
    const t=u*8,s=Math.floor(t)%8,f=t-Math.floor(t)
    const k=Math.floor(s/2), a=k*pi/2
    let x,y
    if(s%2) {
      x=(k===0||k===3?A:-A)+r*Math.cos(a+f*pi/2)
      y=(k<2?B:-B)+r*Math.sin(a+f*pi/2)
    }else{
      x=[A+r,A*(1-2*f),-A-r,A*(2*f-1)][k]
      y=[B*(2*f-1),B+r,B*(1-2*f),-B-r][k]
    }
    y+=196.5
    return [x*taper(y),y]
  }
  const crown=(x,y)=>(1-(x/280)**2)*(1-((y-196.5)/196.5)**2)
  const face=(x,y)=>39.5+8*crown(x,y)+.78*Math.sin(x*.039+y*.035)+.39*Math.sin(y*.055-x*.02)
  const edge=[[-38,16],[-37,11],[-34,7],[-30,4],[-25,2],[-17,.5],[-8,0],[0,.5],[12,0],[23,1.5],[30,4],[35,8],[38,16]]
  grid(fabric,160,edge.length-1,(u,v,i,j)=>{
    const [z,gap]=edge[j], [x,y]=border(u,gap)
    return [x,y,z,u*27,z/64,1-.34*Math.exp(-z*z/64)]
  })
  for(const s of [-1,1]){
    grid(fabric,160,26,(u,v)=>{
      const [X,Y]=border(u,16), x=X*(1-v),y=Y*(1-v)+v*196.5
      const z=38+(face(x,y)-38)*Math.min(1,v*8)
      return [x,y,s*z,x/82,y/82,Math.min(1,.58+v*6)]
    },s<0)
    const rim=Array.from({length:80},(_,i)=>[...border(i/80,13),s*37.4])
    cord(binding,rim,2.4,185,true)
    if(s>0)for(const sign of [-1,1]) {
      const hem=[[sign*244,17,39],[sign*241,34,40],[sign*241,80,40]]
      cord(binding,hem,1.1,14)
    }
  }
  grid(ink,14,4,(u,v)=>{
    const x=150+u*56, y=37+v*14+x*.015
    return [x,y,face(x,y)+.88,u,v]
  })
  // Front insert with a shallow drape across the width of the pocket.
  function pocket(u,v) {
    const x=(u-.5)*545
    const y=59+9*(x/270)**2+v*(179-17*(x/270)**2)+1.4*Math.sin(x*.018)
    const z=face(x,y)+5+3*Math.sin(v*pi)-9*(x/272)**18
    return [x,y,z,x/79,y/79,.72+.28*Math.sin(v*pi)**.3]
  }
  grid(fabric,90,18,pocket)
  for(const s of [0,1]) {
    grid(binding,2,18,(u,v)=>{const [x,y,z]=pocket(s,v);return [x,y,z-15*u]},!s)
  }
  for(const v of [0,1]) {
    const edge=Array.from({length:28},(_,i)=>pocket(i/27,v).slice(0,3))
    cord(binding,edge,1.6,72)
    seam(thread,edge.map(([x,y,z])=>[x,y+(v?-4:4),z+1]))
    grid(binding,90,1,(u,k)=>{const [x,y,z]=pocket(u,v);return [x,y,z-8*k]},!v)
  }
  // Main and organizer zippers.
  const front=[[-241,231],[-239,299],[-229,344],[-205,361],[-146,365],[0,365],[150,365],[205,361],[229,342],[239,290],[240,231]].map(([x,y])=>[x,y,face(x,y)+.4])
  const top=Array.from({length:61},(_,i)=>[...border(.06+.505*i/60),0])
  for(const sign of [-1,1]){
    const tape=top.map(([x,y])=>[x+Math.sign(x)*Math.max(0,Math.abs(x)-228)/90,y+.5*Math.max(0,(y-345)/48),sign*8])
    cord(binding,tape,1.3,136)
    seam(thread,tape.map(([x,y,z])=>[x+Math.sign(x)*Math.max(0,Math.abs(x)-228)/64,y+Math.max(0,(y-345)/48),z+sign*3]),4.4,.43)
  }
  for(const path of [front,top]){
    cord(rubber,path,5.25,145)
    seam(teeth,path.map(([x,y,z])=>z?[x,y,z+4.75]:[x+Math.sign(x)*Math.max(0,Math.abs(x)-228)/12,y+4*Math.max(0,(y-345)/48),z]),3.5,1.53)
  }
  box(steel,-241,246,48,10,15,6,2)
  cord(steel,[[-245,245,49],[-245,234,54],[-241,230,55],[-237,234,54],[-237,245,49]],1.5,20)
  box(rubber,-241,216,54,10,32,5,1.7,-.018)
  for(const s of [-1,1]){
    box(steel,9*s,399,0,16,5,10,1.8)
    cord(steel,[[5*s,401,0],[10*s,405,0],[20*s,402,0],[21*s,398,0]],1.7,15)
    box(steel,34*s,399,0,28,3,9,1.4)
  }

  const clamp=x=>Math.min(1,Math.max(0,x))
  const smooth=x=>clamp(x)**2*(3-2*clamp(x))
  // Woven tapes swept along their actual length. Keep one continuous frame even
  // where the hanging strap twists down onto the ground behind the case.
  function ribbon(coords,width,depth,axis,mat=web,n=46,stitch=true) {
    const path=curve(coords), l=path.getLength()
    const frame=Array.from({length:n+1},(_,i)=>{
      const u=i/n, c=path.getPointAt(u), t=path.getTangentAt(u), a=new V(...axis(c,u))
      a.addScaledVector(t,-t.dot(a)).normalize()
      const b=new V().crossVectors(t,a).normalize()
      const w=typeof width==='function'?width(c):width
      const d=typeof depth==='function'?depth(c):depth
      return (x,y)=>c.clone().addScaledVector(a,w*.5*x).addScaledVector(b,d*.5*y).toArray()
    })
    const profile=[[-1,0],[-.98,-.84],[-.93,-1],[0,-1.12],[.93,-1],[.98,-.84],[1,0],[.98,.84],[.93,1],[0,1.12],[-.93,1],[-.98,.84],[-1,0]]
    grid(mat,12,n,(_,v,i,j)=>{
      const [x,y]=profile[i]
      return [...frame[j](x,y),x*(+width||42)/98,v*l/49]
    })
    for(const end of [0,n]){
      grid(mat,12,1,(_,v,i)=>frame[end](...profile[i].map(a=>a*(1-v))),!end)
    }
    if(stitch)for(const x of [-.85,.85])for(const y of [-1.04,1.04])
      seam(thread,frame.map(p=>p(x,y)),5.2,.34)
  }
  ribbon([[-299,198,0],[-309,164,-6],[-329,111,-26],[-354,55,-47],[-351,21,-62],[-327,6,-77],[-286,4,-82],[0,3,-95],[270,4,-86],[307,9,-75],[327,25,-63],[334,48,-53],[328,92,-34],[299,198,0]],
    42,4,({x,y})=>[Math.sign(x)*Math.sin(pi*Math.min(1,y/198)**(x<0?2:1))*.86,0,1],web,168)
  ribbon([[-263,195,-37],[-235,195,-48],[0,193,-57],[235,195,-48],[263,195,-37]],54,4,()=>[0,1,0])
  for(const s of [-1,1]){
    // Soft handles with a reinforced grip, sling clip and stitched anchor tab.
    const handle=[[-107,381,25],[-102,403,23],[-89,423,20],[-70,439,16],[-44,447,13],[0,449,13],[44,447,13],[70,439,16],[89,423,20],[102,403,23],[107,381,25]]
    ribbon(handle.map(([x,y,z])=>[x,y,s*z]),({y})=>23+25*smooth((433-y)/37),7,
      ({x,y})=>[x/115,clamp((y-395)/52),-.27*s*smooth((y-392)/18)*smooth((444-y)/18)],web,72)
    ribbon([[-78,435,17*s],[-64,442,15*s],[-40,447,13*s],[0,449,13*s],[40,447,13*s],[64,442,15*s],[78,435,17*s]],27,
      ({x})=>13+7*smooth((78-Math.abs(x))/27),()=>[0,1,0],web,38)
    ribbon([[s*108,392,-25],[s*108,388,-37],[s*108,376,-41],[s*108,350,-43]],45,5,()=>[1,0,0],web,16)
    seam(thread,[[s*126,353,-46],[s*90,353,-46]])
    box(web,278*s,279,0,19,24,39,4)
    cord(steel,[[284*s,290,-21],[289*s,290,-20],[290*s,286,0],[289*s,290,20],[284*s,290,21],[284*s,268,18],[287*s,263,0],[284*s,268,-18]],2.2,38,true)
    cord(steel,[[286*s,244,0],[283*s,254,-3],[287*s,268,-3],[293*s,267,0],[295*s,258,1],[293*s,246,1]],2.2,36,true)
    box(steel,293*s,231,0,10,26,10,2.5,s*.23)
    box(steel,294*s,221,0,14,5,14,2)
    cord(steel,[[296*s,219,0],[296*s,215,-23],[299*s,196,-23],[299*s,196,0],[299*s,196,23],[296*s,215,23]],1.8,42,true)
    ribbon([[299*s,197,0],[301*s,190,-1],[304*s,179,-3]],44,6,()=>[0,0,1],web,8,false)
  }
  box(rubber,-280,125,1,14,46,22,6)
  box(steel,-287,126,1,1,17,9,.5)
  box(rubber,-287.7,126,1,1,15,7,.4)
  box(binding,-288.5,126,3,1,12,2,.4)
  for(const [mat,{xyz,uv,rgb,idx}] of buckets){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(idx)
    g.computeVertexNormals()
    const obj=new T.Mesh(g,mat)
    obj.castShadow=obj.receiveShadow=true
    parts.add(obj)
  }
  return root
}
