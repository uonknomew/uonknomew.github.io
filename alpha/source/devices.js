import * as T from 'three'

// Dimensions within each assembly are millimetres. All the hard edges catch
// a small studio highlight, including the camera rings and the laptop lid.
const finish = (color, metalness=.25, roughness=.32) => new T.MeshStandardMaterial({color,metalness,roughness})
const black = 0x08090c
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
    const map=new T.TextureLoader().load('../assets/mark.webp',()=>repaint?.())
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    print(o,0,y,z,w,w,new T.MeshBasicMaterial({map,transparent:true,toneMapped:false})).rotation.y=Math.PI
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
  const ivory=finish(0xe4d9c7,.77,.26), blackGlass=finish(0x030305,.04,.47)
  const p=new T.Group(), stand=new T.Group();root.add(p,stand)
  p.position.set(0,6.6,10);p.rotation.x=-.061
  panel(p,ivory,0,0,0,71.5,146.7,7.65,11.6,.72)
  panel(p,satin,0,0,-3.65,70.2,145.5,1.05,11.15,.42)
  panel(p,glass,0,0,3.54,70.55,145.72,.99,11.05,.44)
  if(pause) await pause()
  // The OLED sits inside the black glass. The camera cutout grows out of
  // the top edge of the display, with a separate speaker in the rim above.
  const oled=new T.MeshBasicMaterial({color:0x171719,toneMapped:false})
  panel(p,oled,0,0,4.049,66.45,141.25,.045,9.3)
  const face=print(p,0,0,4.09,66.4,66.4/aspect,material)
  const cutout=ink(800,200,c=>{
    c.fillStyle='#020204'
    c.beginPath()
    c.moveTo(0,0);c.lineTo(800,0);c.lineTo(800,24)
    c.bezierCurveTo(696,24,778,195,655,195)
    c.lineTo(145,195);c.bezierCurveTo(22,195,104,24,0,24)
    c.fill()
  })
  print(p,0,67.1,4.125,32,8,cutout)
  circle(p,blackGlass,-9.6,66.8,4.149,1.9,.04)
  circle(p,optic,-9.6,66.8,4.18,1.42,.04)
  circle(p,glint,-9.89,67.1,4.22,.43,.045)
  panel(p,rubber,0,71.54,4.105,12,.83,.09,.4)
  print(p,0,71.54,4.17,11.4,.61,ink(342,18,c=>{
    c.fillStyle='#07070a'
    for(let i=3;i<342;i+=6)for(let y=3;y<18;y+=6)c.fillRect(i,y,4,4)
  }))
  const white=new T.MeshBasicMaterial({color:0xfafafa,toneMapped:false})
  panel(p,white,0,-68.5,4.105,23.2,.88,.04,.43)
  print(p,0,65.83,4.127,60,7,ink(1200,140,c=>{
    c.fillStyle=c.strokeStyle='#fff';c.font='bold 61px system-ui';c.fillText('9:41',94,92)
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
  const porcelain=finish(0xfdfbf5,.09,.32), edge=finish(0xcbbfad,.6,.36)
  const dark=finish(0x040408,.18,.3),coating=finish(0x101324,.38,.16)
  panel(p,edge,16,53,-4.48,33.3,33.65,1.16,8.48,.46)
  panel(p,porcelain,16,53,-5.17,33,33.35,2.52,8.35,1.08)
  panel(p,finish(0xf0ede5,.12,.43),16,53,-6.32,31.05,31.4,.3,7.29,.135)
  for(const [x,y] of [[22.53,59.68],[9.46,46.32]]){
    circle(p,edge,x,y,-6.56,7.95,.36)
    circle(p,ivory,x,y,-7.22,7.66,1.44)
    circle(p,steel,x,y,-7.96,7.39,.15)
    circle(p,rubber,x,y,-8.05,7.01,.12)
    circle(p,dark,x,y,-8.14,6.71,.12)
    circle(p,coating,x,y,-8.24,4.82,.12)
    circle(p,blackGlass,x,y,-8.325,4.23,.07)
    circle(p,optic,x,y,-8.39,3.54,.08)
    circle(p,glass,x,y,-8.46,2.45,.07)
    circle(p,glint,x+1.5,y+1.33,-8.53,.39,.09)
    circle(p,coating,x-1.6,y-1.25,-8.53,.82,.09)
  }
  circle(p,edge,9.2,60.3,-6.54,3.12,.27)
  circle(p,porcelain,9.2,60.3,-6.71,2.88,.18)
  circle(p,finish(0xffe6bd),9.2,60.3,-6.845,2.23,.13)
  circle(p,white,9.2,60.3,-6.935,1.55,.09)
  circle(p,rubber,22.9,46.5,-6.53,.73,.19)
  circle(p,blackGlass,22.9,46.5,-6.68,.46,.15)
  for(const [side,y,len] of [[1,15,17.9],[-1,39,6.3],[-1,24,10.2],[-1,10,10.2]]){
    panel(p,ivory,side*35.89,y,0,2.94,len,.82,1.35,.27).rotation.y=Math.PI/2
  }
  if(pause) await pause()
  for(const x of [-35.74,35.74])for(const y of [-55,55])
    panel(p,satin,x,y,0,6.9,1.17,.09,.19).rotation.y=Math.PI/2
  flat(p,rubber,0,-73.38,0,8.35,2.6,.16,1.26)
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
  logo(p,0,-4.24,26)
  root.scale.setScalar(.0117)
  root.userData={face,h:1.955,w:.91,r:.54,device:'phone',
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
  // and dark insets. Keep all legends on one atlas above the sculpted caps.
  metal.color.set(0x363638)
  metal.roughness=.38
  metal.metalness=.73
  const bed=finish(0x09090a,.21,.53), key=finish(0x171719,.05,.47)
  const graphite=finish(0x363638,.51,.48), polished=finish(0x56565a,.8,.25)
  const tray=new T.Group(),lid=new T.Group()
  root.add(tray,lid)
  tray.position.set(0,-120,71);lid.position.set(0,-112,-49)
  lid.rotation.x=-.16
  flat(tray,metal,0,0,0,355.7,248.1,11.9,15,4.5)
  if(pause) await pause()
  flat(tray,metal,0,4,0,355.8,248.1,4.95,15,.95)
  panel(tray,graphite,0,3.8,123.99,85,4,.26,2)
  panel(tray,polished,0,2.1,124.15,81,.5,.1,.25)
  for(const x of [-152,152])for(const z of [-100,100])circle(tray,rubber,x,-6.7,z,11,2.6,'y')
  panel(tray,bed,0,8,-118,312,6.4,12,2.7,1.3)
  if(pause) await pause()
  flat(tray,bed,0,6.56,-46,283,117,.55,5)
  flat(tray,bed,0,6.55,66,161,100,.42,6.7)
  flat(tray,graphite,0,6.66,66,160,99,.41,6.2,.19)
  for(const [x,z,len,h,r] of [[1,-94,15,4.7,.7],[1,-71,9,3.3,1.65],[1,-41,28,2.8,.4],[-1,-94,13,3.5,1.6],[-1,-70,9,3.3,1.65],[-1,-51,9,3.3,1.65],[-1,-22,4,4,2]]){
    panel(tray,polished,x*177.94,1,z,len+.68,h+.68,.15,r+.34).rotation.y=Math.PI/2
    panel(tray,bed,x*178.05,1,z,len,h,.14,r).rotation.y=Math.PI/2
    if(len===9) panel(tray,graphite,x*178.14,1,z,6.66,.72,.08,.2).rotation.y=Math.PI/2
  }
  if(pause) await pause()
  const grilles=ink(204,1380,c=>{
    c.fillStyle='#070708'
    for(let i=0;i<34;i++)for(let j=0;j<230;j++){
      c.beginPath();c.arc(i*6+(j%2?4:1),j*6+3,1.98,0,2*Math.PI);c.fill()
    }
  })
  for(const x of [-157,157])print(tray,x,6.62,-46,17,115,grilles).rotation.x=-Math.PI/2
  const rows=[
    ['esc','☼','☀','▥','⌕','♩','☾','◀◀','▶Ⅱ','▶▶','◁','◁)','◁))','touch'],
    ['~`','!1','@2','#3','$4','%5','^6','&7','*8','(9',')0','_-','+=','delete'],
    ['tab',...'QWERTYUIOP','{[','}]','|\\'],
    ['caps lock',...'ASDFGHJKL',':;', String.fromCharCode(34,39),'return'],
    ['shift',...'ZXCVBNM','<,','>.','?/','shift'],
    ['fn','control','option','command',' ','command','option','left','up','right']
  ]
  const span=(j,i)=>{
    if(!j) return i===0 ? 1.5 : i===13 ? 1 : 12.5/12
    if(j===1) return i===13 ? 2 : 1
    if(j===2) return i===0 || i===13 ? 1.5 : 1
    if(j===3) return i===0 ? 1.75 : i===12 ? 2.25 : 1
    if(j===4) return i===0 ? 2.25 : i===11 ? 2.75 : 1
    return i===4 ? 5.5 : i===3 || i===5 ? 1.25 : 1
  }
  if(pause) await pause()
  const tops=ink(2800,1160,c=>{
    c.scale(10,10)
    c.translate(140,104)
    c.fillStyle='#f6f6f6';c.textAlign='center';c.textBaseline='middle'
    const text=(s,x,y,sz=4)=>{c.font='500 '+sz+'px system-ui';c.fillText(s,x,y)}
    const arrows={left:-Math.PI/2,up:0,down:Math.PI,right:Math.PI/2}
    function arrow(name,x,z,w){
      flat(tray,key,x,7.53,z,w-1.6,8.35,1.65,1.8,.43)
      c.save();c.translate(x,z);c.rotate(arrows[name])
      c.beginPath();c.moveTo(0,-1.62);c.lineTo(2.42,1.5);c.lineTo(-2.42,1.5);c.fill()
      c.restore()
    }
    rows.forEach((labels,j)=>{
      let cursor=-139.5
      labels.forEach((l,i)=>{
        const w=span(j,i)*18.6, x=cursor+w/2, z=-93.5+19*j
        cursor+=w
        if(l in arrows){
          if(l==='up')arrow('up',x,z-4.64,w)
          arrow(l==='up'?'down':l,x,z+4.64,w)
          return
        }
        flat(tray,key,x,7.53,z,w-1.58,17.42,1.65,2.1,.48)
        if(l==='touch'){
          circle(tray,polished,x,8.44,z,6.48,.19,'y')
          circle(tray,bed,x,8.57,z,6.12,.18,'y')
        }else if(!j && i>0){
          text(l,x,z-2.25,4.3)
          text('F'+i,x,z+4.65,2.45)
        }else if(l.length===2 && l!=='fn'){
          text(l[0],x,z-3.1,3.85);text(l[1],x,z+3.1,3.85)
        }else if(l.length>1){
          const side=i>4?1:-1
          c.textAlign=side===1?'right':'left'
          text(l,x+side*(w/2-3),z+4.35,2.82)
          c.textAlign='center'
          const mark={fn:'⊕',command:'⌘',option:'⌥',control:'⌃'}[l]
          if(mark)text(mark,x-side*(w/2-5),z-3.4,4.55)
          if(l==='caps lock') {c.fillStyle='#424244';c.fillRect(x-w/2+3,z-6,1.5,1.5);c.fillStyle='#fff'}
        }else{
          text(l,x,z,4.8)
          if(l==='F'||l==='J') c.fillRect(x-2.1,z+6.05,4.2,.3)
        }
      })
    })
  })
  print(tray,0,8.43,-46,280,116,tops).rotation.x=-Math.PI/2
  if(pause) await pause()
  panel(lid,metal,0,122,0,355.7,245.5,5.25,12.3,1.92)
  panel(lid,glass,0,122,2.54,354.1,244.3,1.15,11.3,.5)
  panel(lid,bed,0,124.4,3.12,346,224.1,.14,7)
  const face=print(lid,0,124.4,3.34,344.6,344.6/aspect,material)
  if(pause) await pause()
  if (aspect>2) {
    // A restrained browser bar. The film plane covers the entire width.
    const desk=ink(2800,1818,c=>{
      const g=c.createLinearGradient(0,0,2800,1818)
      g.addColorStop(0,'#26262a');g.addColorStop(.58,'#101013');g.addColorStop(1,'#19191e')
      c.fillStyle=g;c.fillRect(0,0,2800,1818)
      const y=909-1400/aspect-85
      c.fillStyle='#303033';c.fillRect(0,y,2800,86)
      ;['#ff5e58','#febd30','#28c841'].forEach((col,i)=>{
        c.fillStyle=col;c.beginPath();c.arc(42+i*39,y+43,12.5,0,Math.PI*2);c.fill()
      })
      c.fillStyle='#48484b';c.beginPath();c.roundRect(825,y+16,1150,54,14);c.fill()
      c.fillStyle='#fbfbfd';c.textAlign='center';c.font='500 29px system-ui';c.fillText(client,1400,y+54)
      c.strokeStyle='#c8c8cd';c.lineWidth=3.3;c.lineCap='round'
      for(const [x,d] of [[200,-1],[273,1]]){
        c.beginPath();c.moveTo(x,y+30);c.lineTo(x+d*13,y+43);c.lineTo(x,y+56);c.stroke()
      }
      c.beginPath();c.moveTo(2744,y+29);c.lineTo(2744,y+57);c.moveTo(2730,y+43);c.lineTo(2758,y+43);c.stroke()
    })
    print(lid,0,124.4,3.26,344.6,223.78,desk)
    desk.transparent=false
  }
  panel(lid,glass,0,234.1,3.38,35.7,8.2,.33,2.9)
  circle(lid,optic,0,233.5,3.58,2,.22)
  circle(lid,glint,.33,233.8,3.74,.61,.11)
  logo(lid,122,-2.72,61)
  root.scale.setScalar(.00885)
  root.userData={face,h:2.32,w:3.17,r:1.75,device:'mac'}
  return root
}
