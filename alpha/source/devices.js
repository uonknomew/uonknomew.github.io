import {emblem} from './emblem.js'
import * as T from 'three'
import {keyboard} from './keyboard.js'

// Dimensions within each assembly are millimetres. All the hard edges catch
// a small studio highlight, including the camera rings and the laptop lid.
const finish = (color, metalness=.25, roughness=.32) => new T.MeshStandardMaterial({color,metalness,roughness})
const black = 0x08090c
// A broad strip light and fill whose reflections move across the surface
// with the viewing angle. Local positions preserve the falloff on flat panels.
function softbox(material,glass=false){
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 localPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPoint=position;')
    shader.fragmentShader='varying vec3 localPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',(glass?`
      float t=localPoint.x/70.+localPoint.y/160.+normal.x*.64;
      float shine=1.-smoothstep(.09,.24,abs(t-.21));
      outgoingLight=mix(outgoingLight,vec3(.99,.967,.94),.46)*(.79+.1*t)+.18*shine;
    `:`
      float t=localPoint.y/251.-localPoint.x/600.;
      float shine=1.-smoothstep(.0,.32,abs(t-.28+normal.x*.7));
      outgoingLight=outgoingLight*clamp(.86+.33*t,.55,1.3)+.011*shine;
    `)+'\n#include <opaque_fragment>')
  }
  material.customProgramCacheKey=()=>glass?'frost':'anodized'
  return material
}
function assembly(repaint){
  const root = new T.Group(), metal=finish(0xcacbd0,.83,.285), satin=finish(0xfaf6ee,.12,.19)
  const glass=finish(black,.32,.115), rubber=finish(0x171719,.08,.56), steel=finish(0xeeeef1,.9,.155)
  const optic=finish(0x0b1021,.56,.14), glint=finish(0x638cca,.41,.19)
  const mesh=(o,geo,mat,x,y,z)=>{
    const part=new T.Mesh(geo,mat)
    part.position.set(x,y,z);o.add(part)
    return part
  }
  const shapes=new Map()
  const panel=(o,m,x,y,z,w,h,d,r,b=0)=>{
    const code=[w,h,d,r,b].join(',')
    if(shapes.has(code)) return mesh(o,shapes.get(code),m,x,y,z)
    const a=w/2-b,c=h/2-b,k=Math.max(.001,Math.min(r-b,a,c))
    const s=new T.Shape()
    s.moveTo(a-k,c)
    for (let j=0;j<4;j++)s.absarc((j===0||j===3?1:-1)*(a-k),(j<2?1:-1)*(c-k),k,j*Math.PI/2,(j+1)*Math.PI/2)
    s.closePath()
    const geo=new T.ExtrudeGeometry(s,{depth:d-b*2,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:r<3?2:4,curveSegments:r<3?4:12})
    shapes.set(code,geo.translate(0,0,-d/2+b))
    return mesh(o,geo,m,x,y,z)
  }
  const flat=(...args)=>{const a=panel(...args);a.rotation.x=-Math.PI/2;return a}
  const circle=(o,m,x,y,z,r,d,ax='z')=>{
    const a=mesh(o,new T.CylinderGeometry(r,r,d,64),m,x,y,z)
    if(ax==='z')a.rotation.x=Math.PI/2
    if(ax==='x')a.rotation.z=Math.PI/2
    return a
  }
  const print=(o,x,y,z,w,h,m)=>mesh(o,new T.PlaneGeometry(w,h),m,x,y,z)
  const logo=(o,y,z,w)=>{
    const points=a=>a.map(([x,y])=>new T.Vector2(x,y))
    const outlines=emblem.map(([rim,...holes])=>{
      const path=new T.Shape(points(rim))
      path.holes=holes.map(h=>new T.Path(points(h)))
      return path
    })
    const geo=new T.ExtrudeGeometry(outlines,{depth:2.4,bevelSegments:2,bevelThickness:1.55,bevelSize:.72})
    // Flush polished metal. Reflect a pair of tall windows as the case turns.
    const mirror=finish(0x48484a,1,.12)
    mirror.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 stamp;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstamp=position.xy/2048.;')
      shader.fragmentShader='varying vec2 stamp;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 ray=reflect(normalize(-vViewPosition),normal);
        float s=dot(stamp,vec2(.65,.46))+dot(ray,vec3(.82,.48,.0));
        float a=smoothstep(.22,.255,s)*(1.-smoothstep(.26,.65,s));
        float b=1.-smoothstep(.02,.045,abs(s+.48));
        float edge=pow(1.-abs(normal.z),2.);
        outgoingLight=outgoingLight*.28+vec3(.94,.97,1.)*(.018+.64*a+.37*b+.16*edge+.055*abs(s));
        #include <opaque_fragment>`)
    }
    const inlay=mesh(o,geo,mirror,0,y,z)
    inlay.name='Polished inlay'
    inlay.scale.setScalar(w/2048)
    inlay.rotation.y=Math.PI
  }
  const ink=(w,h,draw)=>{
    const c=document.createElement('canvas');c.width=w;c.height=h
    draw(c.getContext('2d'))
    const map=new T.CanvasTexture(c);map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
    return new T.MeshBasicMaterial({map,toneMapped:false,transparent:true})
  }
  return {root,metal,satin,glass,rubber,steel,optic,glint,panel,flat,circle,print,logo,ink}
}

export async function phone(material,aspect,pause,repaint){
  const {root,metal,satin,glass,rubber,steel,optic,glint,panel,flat,circle,print,logo,ink}=assembly(repaint)
  const ivory=finish(0xf1ebe2,.72,.24), blackGlass=finish(0x030305,.04,.47)
  const p=new T.Group(), stand=new T.Group();root.add(p,stand)
  p.position.set(0,6.6,10);p.rotation.x=-.061
  panel(p,ivory,0,0,0,71.5,146.7,7.65,12.35,.58)
  const backing=softbox(finish(0xfffcf8,.04,.16),true)
  panel(p,backing,0,0,-3.35,70.42,145.6,.96,11.82,.38)
  panel(p,glass,0,0,3.39,70.55,145.72,1.3,11.82,.45)
  if(pause) await pause()
  // The OLED sits inside the black glass. The camera cutout grows out of
  // the top edge of the display, with a separate speaker in the rim above.
  const oled=new T.MeshBasicMaterial({color:0x050506,toneMapped:false})
  panel(p,oled,0,0,4.049,64.65,139.8,.045,9.3)
  const face=print(p,0,0,4.09,64.55,64.55/aspect,material)
  const cutout=ink(800,200,c=>{
    c.fillStyle='#020204'
    c.beginPath()
    c.moveTo(0,0);c.lineTo(800,0);c.lineTo(800,24)
    c.bezierCurveTo(696,24,778,195,655,195)
    c.lineTo(145,195);c.bezierCurveTo(22,195,104,24,0,24)
    c.fill()
  })
  print(p,0,67.38,4.125,30,6.32,cutout)
  circle(p,blackGlass,-9.17,67.1,4.149,1.9,.04)
  circle(p,optic,-9.17,67.1,4.18,1.42,.04)
  circle(p,glint,-9.45,67.36,4.22,.23,.045)
  panel(p,rubber,0,71.13,4.105,12,.83,.09,.4)
  print(p,0,71.13,4.17,11.4,.61,ink(342,18,c=>{
    c.fillStyle='#07070a'
    for(let i=3;i<342;i+=6)for(let y=3;y<18;y+=6)c.fillRect(i,y,4,4)
  }))
  const white=new T.MeshBasicMaterial({color:0xfafafa,toneMapped:false})
  panel(p,white,0,-67.61,4.105,23.2,.87,.04,.43)
  print(p,0,66.3,4.127,59,7,ink(1200,140,c=>{
    c.fillStyle=c.strokeStyle='#fff';c.font='600 58px system-ui';c.fillText('9:41',90,92)
    const box=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
    for(let i=0;i<4;i++)box(931+i*14,94-11*(i+1),10,11*(i+1),3)
    c.lineWidth=7
    for(const r of [6,18,31]){
      c.beginPath();c.arc(1020,91,r,Math.PI*1.24,Math.PI*1.76);c.stroke()
    }
    c.lineWidth=3;c.beginPath();c.roundRect(1060,59,76,36,9);c.stroke()
    box(1065,64,61,26,5);box(1139,70,4,14,2)
  }))
  // The backing is solid all the way into the white glass. Layer the
  // chamfer, lens seals and sapphire windows on top of it.
  if(pause) await pause()
  const porcelain=finish(0xfffdf7,.03,.35), edge=finish(0xe1dbd0,.58,.23)
  const dark=finish(0x040408,.18,.3)
  panel(p,backing,17.75,55.2,-4.24,30.92,30.53,1.82,8.94,.86)
  panel(p,porcelain,17.75,55.2,-5.04,30.1,29.7,.45,8.5,.20)
  // The lens stacks have a metal barrel, black seal and sapphire cover.
  // The aperture and the small internal reflections sit inside the seal.
  const seal=finish(0x101018,.14,.42)
  const rim=finish(0xfaf2e6,.8,.2)
  const sapphire=finish(0x111320,.25,.12)
  sapphire.transparent=true;sapphire.opacity=.115;sapphire.depthWrite=false
  const iris=finish(0x040411,.42,.09)
  iris.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 r=reflect(normalize(-vViewPosition),normal);
      float a=length(r.xy-vec2(-.18,.23));
      float b=length(r.xy-vec2(.19,-.17));
      outgoingLight=outgoingLight*.42+vec3(.022,.035,.092)*pow(abs(r.x),2.)
          +vec3(.13,.21,.53)*(1.-smoothstep(.01,.125,a))
          +vec3(.064,.046,.16)*(1.-smoothstep(.025,.175,b));
      #include <opaque_fragment>`)
  }
  for(const [x,y,k] of [[23.82,61.35,.86],[11.57,49,1]]){
    // Section through each machined barrel, outside edge up to the lip,
    // then back down into the well. Positive profile height faces the rear.
    const lathe=(m,points)=>{
      const profile=points.map(([r,d])=>new T.Vector2(r,d))
      const part=new T.Mesh(new T.LatheGeometry(profile,80),m)
      part.position.set(x,y,-5.24);part.rotation.x=-Math.PI/2;p.add(part)
    }
    lathe(edge,[[7.67,0],[7.54,.06],[7.33,.105],[7.22,.19],[7.2,.3]])
    lathe(rim,[[7.22,.11],[7.22,1.31],[7.19,1.42],[7.1,1.51],[6.98,1.56],[6.27,1.56],[6.2,1.49],[6.18,1.32]])
    lathe(steel,[[7.155,1.46],[7.1,1.525],[7.01,1.565],[6.92,1.56]])
    lathe(seal,[[6.23,.09],[6.21,1.44],[6.14,1.51],[5.98,1.51],[5.93,1.4],[5.92,.1]])
    circle(p,dark,x,y,-5.34,6.12,.13)
    lathe(glass,[[5.97,.45],[5.97,1.36],[5.85,1.4],[4.36*k,1.4],[4.11*k,1.29],[3.91*k,.94],[3.6*k,.72]])
    lathe(optic,[[3.96*k,1.05],[3.72*k,.92],[3.35*k,.82],[3.22*k,.61]])
    lathe(iris,[[3.58*k,.55],[3.12*k,.76],[2.5*k,.91],[1.75*k,1.035],[1.1*k,1.11],[.5*k,1.15],[0,1.16]])
    lathe(sapphire,[[6.03,1.39],[5.98,1.47],[5.76,1.49],[0,1.49]])
  }
  circle(p,edge,9.9,63.15,-5.26,3.06,.22)
  circle(p,white,9.9,63.15,-5.39,2.77,.1)
  print(p,9.9,63.15,-5.48,5.32,5.32,ink(200,200,c=>{
    const g=c.createLinearGradient(0,0,200,0)
    for(const [t,col] of [[0,'#fcf5dd'],[.47,'#ffe0ab'],[.53,'#fff5ce'],[1,'#faf9ef']])g.addColorStop(t,col)
    c.fillStyle=g;c.beginPath();c.arc(100,100,100,0,Math.PI*2);c.fill()
    c.strokeStyle='#ffffff91'
    for(let i=14;i<100;i+=4){c.beginPath();c.arc(100,100,i,0,Math.PI*2);c.stroke()}
  })).rotation.y=Math.PI
  circle(p,edge,25.17,47.5,-5.3,1.21,.17)
  circle(p,finish(0x454648),25.17,47.5,-5.41,1.03,.12)
  for(const [side,y,len] of [[1,15,17.9],[-1,39,6.3],[-1,24,10.2],[-1,10,10.2]]){
    panel(p,rubber,side*35.75,y,0,3.15,len+.19,.14,1.42,.05).rotation.y=Math.PI/2
    panel(p,ivory,side*35.96,y,0,2.92,len,.75,1.35,.23).rotation.y=Math.PI/2
  }
  if(pause) await pause()
  for(const x of [-35.74,35.74])for(const y of [-55,55])
    panel(p,satin,x,y,0,6.9,1.17,.09,.19).rotation.y=Math.PI/2
  flat(p,steel,0,-73.38,0,8.76,3,.16,1.46)
  flat(p,rubber,0,-73.5,0,8.35,2.6,.11,1.26)
  for(const sign of [-1,1])circle(p,edge,sign*5.93,-73.39,0,.68,.2,'y')
  for(const sign of [-1,1]) for(let i=0;i<(sign===1?6:3);i++)circle(p,rubber,sign*(8.4+i*2.35),-73.38,0,.68,.2,'y')
  if(pause) await pause()
  // Rear puck, brushed aluminium arm, weighted dish and non-slip foot.
  const puck=new T.Group()
  puck.position.copy(p.position);puck.rotation.copy(p.rotation);stand.add(puck)
  circle(puck,satin,0,0,-5.05,27.8,1.7)
  circle(puck,metal,0,0,-7.8,28.1,4.4)
  circle(puck,steel,0,0,-10,27.45,.42)
  circle(puck,satin,0,0,-10.4,26.95,.49)
  circle(puck,metal,0,0,-14,10.7,7)
  panel(stand,metal,0,-34,-8,17,99,7,7.9,2.9).rotation.x=.023
  circle(stand,rubber,0,-82.4,-5,36,1.9,'y')
  circle(stand,metal,0,-79.1,-5,37.8,5.1,'y')
  circle(stand,steel,0,-76.55,-5,37.42,.48,'y')
  circle(stand,satin,0,-75.99,-5,36.89,.81,'y')
  logo(p,0,-3.9,26)
  root.scale.setScalar(.0117)
  root.userData={face,h:1.955,w:.91,r:.54,device:'phone',
    // Off the magnet, or turned on it.
    rig(m,unit){p.position.y=6.6+m.off*unit/.0117;p.rotation.z=m.roll},
    pose(pitch,yaw){
      // Release the phone from the puck as it turns away from the viewer.
      // Keep the rear mark in the centre of the glass, under the magnet.
      const k=T.MathUtils.smoothstep(Math.cos(pitch)*Math.cos(yaw),-.15,.6)
      stand.visible=k>0
      stand.position.z=-15*(1-k)
      stand.position.y=-39*(1-k)
      stand.scale.setScalar(k)
    }}
  return root
}

export async function laptop(material,aspect,client,pause,repaint){
  const {root,metal,glass,rubber,steel,optic,glint,panel,flat,circle,print,logo,ink}=assembly(repaint)
  // Space Black shell and a separate graphite trackpad, machined edges
  // and dark insets. Keep all legends on one atlas on the sculpted caps.
  softbox(metal).color.set(0x363638)
  metal.roughness=.38
  metal.metalness=.73
  const bed=finish(0x09090a,.21,.53)
  const graphite=softbox(finish(0x3c3c3f,.62,.47)), polished=finish(0x56565a,.8,.25)
  const tray=new T.Group(),lid=new T.Group()
  root.add(tray,lid)
  tray.position.set(0,-120,71);lid.position.set(0,-112,-49)
  lid.rotation.x=-.16
  flat(tray,metal,0,0,0,355.7,248.1,11.9,15,4.5)
  if(pause) await pause()
  flat(tray,metal,0,4,0,355.8,248.1,4.95,15,.95)
  panel(tray,graphite,0,3.8,123.99,54,4,.26,2)
  panel(tray,polished,0,2.1,124.15,52,.5,.1,.25)
  for(const x of [-152,152])for(const z of [-100,100])circle(tray,rubber,x,-6.7,z,11,2.6,'y')
  panel(tray,bed,0,7.3,-121,280,5.5,6,2.7,1.3)
  if(pause) await pause()
  flat(tray,bed,0,6.56,-41.8,279.5,115,.55,5)
  flat(tray,bed,0,6.55,68.5,160.8,100.8,.28,5.1)
  flat(tray,graphite,0,6.63,68.5,160,100,.35,4.7,.15)
  for(const [x,z,len,h,r] of [[1,-94,15,4.7,.7],[1,-71,9,3.3,1.65],[1,-41,28,2.8,.4],[-1,-94,13,3.5,1.6],[-1,-70,9,3.3,1.65],[-1,-51,9,3.3,1.65],[-1,-22,4,4,2]]){
    panel(tray,polished,x*177.94,1,z,len+.68,h+.68,.15,r+.34).rotation.y=Math.PI/2
    panel(tray,bed,x*178.05,1,z,len,h,.14,r).rotation.y=Math.PI/2
    if(len===9) panel(tray,graphite,x*178.14,1,z,6.66,.72,.08,.2).rotation.y=Math.PI/2
  }
  if(pause) await pause()
  const grilles=ink(420,1284,c=>{
    c.fillStyle='#060608'
    for(let i=0;i<36;i++)for(let j=0;j<125;j++){
      c.beginPath();c.arc(i*11.4+(j%2?7.2:1.5),j*10.25+5,3.8,0,2*Math.PI);c.fill()
    }
  })
  for(const x of [-159,159])print(tray,x,6.56,-41.8,35,107,grilles).rotation.x=-Math.PI/2
  keyboard(tray)
  if(pause) await pause()
  panel(lid,metal,0,122,0,355.7,245.5,5.25,12.3,1.92)
  panel(lid,glass,0,122,2.54,354.1,244.3,1.15,11.3,.5)
  panel(lid,bed,0,124.4,3.12,346,224.1,.14,7)
  const face=print(lid,0,124.4,3.34,344.6,aspect>2?223.78:344.6/aspect,material)
  if(pause) await pause()
  panel(lid,glass,0,234.1,3.38,35.7,8.2,.33,2.9)
  circle(lid,optic,0,233.5,3.58,2,.22)
  circle(lid,glint,.33,233.8,3.74,.61,.11)
  logo(lid,122,-2.72,61)
  root.scale.setScalar(.00885)
  // The hinge closes the lid over the keys, lays it back, or folds the base
  // up against the display.
  const hinge=new T.Vector3(0,-113,-51), base=tray.position.clone().sub(hinge)
  root.userData={face,h:2.32,w:3.17,r:1.75,device:'mac',
    rig({lid:k,fold}){
      lid.rotation.x=k<0?-.16+1.3*k:-.16+(Math.PI/2+.16)*k
      const a=-fold*(Math.PI/2+.13)
      tray.rotation.x=a
      tray.position.copy(base).applyAxisAngle(tray.up.set(1,0,0),a).add(hinge)
      if(fold)tray.position.z+=9*fold
    }}
  return root
}
