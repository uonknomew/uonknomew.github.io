import * as T from 'three'

// Dimensions within each assembly are millimetres. All the hard edges catch
// a small studio highlight, including the camera rings and the laptop lid.
const finish = (color, metalness=.25, roughness=.32) => new T.MeshStandardMaterial({color,metalness,roughness})
const black = 0x08090c
function assembly(){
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
    const map=new T.TextureLoader().load('../assets/mark-sm.webp')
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

export async function phone(material,aspect,pause){
  const {root,metal,satin,glass,rubber,steel,optic,glint,panel,flat,circle,print,logo,ink}=assembly()
  const ivory=finish(0xe4d9c7,.77,.26), blackGlass=finish(0x030305,.04,.47)
  const p=new T.Group();root.add(p)
  p.position.set(0,12,10);p.rotation.x=-.108
  panel(p,ivory,0,0,0,71.5,146.7,7.65,11.6,.72)
  panel(p,satin,0,0,-3.65,70.2,145.5,1.05,11.15,.42)
  panel(p,glass,0,0,3.54,70.55,145.72,.99,11.05,.44)
  if(pause) await pause()
  panel(p,blackGlass,0,0,4.049,68.6,143.84,.045,10.4)
  // 9:16 edits fit between the notch and the home indicator without cropping.
  const face=print(p,0,0,4.09,64.6,64.6/aspect,material)
  panel(p,glass,0,66.84,4.12,26.8,5.75,.15,2.52)
  circle(p,optic,-9.6,66.5,4.23,1.92,.1)
  circle(p,glint,-9.9,66.9,4.3,.57,.07)
  panel(p,rubber,0,70.2,4.12,12,1.05,.15,.5)
  for(let i=0;i<20;i++)circle(p,blackGlass,-5.43+i*.57,70.2,4.23,.14,.08)
  panel(p,satin,0,-66.37,4.12,24.5,.9,.04,.45)
  print(p,0,65.8,4.126,63,7,ink(1260,140,c=>{
    c.fillStyle='#fff';c.font='bold 63px Arial';c.fillText('9:41',94,92)
    for(let i=0;i<4;i++)c.fillRect(945+i*16,90-10*(i+1),11,10*(i+1))
    c.lineWidth=4;c.strokeStyle='#eee';c.strokeRect(1031,53,78,38);c.fillRect(1037,59,61,26);c.fillRect(1115,62,5,20)
  }))
  // Diagonal cameras, individual polished retaining rings and recessed lenses.
  if(pause) await pause()
  panel(p,satin,16,53,-5.32,31.8,32.2,2.6,8,1.08)
  for(const [x,y] of [[22.35,59.64],[9.55,46.6]]){
    circle(p,ivory,x,y,-7.3,7.63,1.76)
    circle(p,steel,x,y,-8.22,7.24,.32)
    circle(p,rubber,x,y,-8.43,6.85,.3)
    circle(p,glass,x,y,-8.62,6.32,.2)
    circle(p,optic,x,y,-8.77,4.47,.16)
    circle(p,glass,x,y,-8.88,2.6,.11)
    circle(p,glint,x+1.5,y+1.33,-8.98,.61,.09)
  }
  circle(p,metal,9.3,60,-6.66,3.08,.3)
  circle(p,finish(0xffe6bd),9.3,60,-6.9,2.57,.23)
  circle(p,rubber,22.9,46.5,-6.75,.72,.36)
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
  circle(p,satin,0,0,-5.05,27.8,1.7)
  circle(p,metal,0,0,-7.8,28.1,4.4)
  circle(p,steel,0,0,-10,27.45,.42)
  circle(p,satin,0,0,-10.4,26.95,.49)
  circle(p,metal,0,0,-14,10.7,7)
  panel(root,metal,0,-36,-8,17,110,7,7.9,2.9).rotation.x=.023
  circle(root,rubber,0,-94.5,-5,39.6,2.4,'y')
  circle(root,metal,0,-91,-5,42.1,6,'y')
  circle(root,steel,0,-88,-5,41.6,.48,'y')
  circle(root,satin,0,-87.29,-5,40.86,1.05,'y')
  // The centre of the phone is covered by the charger. Put the mark below it.
  logo(p,-46,-4.21,21)
  logo(p,9,-10.71,13)
  root.scale.setScalar(.0117)
  root.userData={face,h:2.22,w:1,r:.54,device:'phone'}
  return root
}

export async function laptop(material,aspect,client,pause){
  const {root,metal,glass,rubber,steel,optic,glint,panel,flat,circle,print,logo,ink}=assembly()
  const bed=finish(0x101012,.24,.52), key=finish(0x242427,.09,.41)
  const tray=new T.Group(),lid=new T.Group()
  root.add(tray,lid)
  tray.position.set(0,-120,71);lid.position.set(0,-112,-49)
  lid.rotation.x=-.16
  flat(tray,metal,0,0,0,355.7,248.1,11.9,15,4.5)
  if(pause) await pause()
  flat(tray,metal,0,4,0,355.8,248.1,4.95,15,.95)
  panel(tray,rubber,0,1.75,124.02,80,5,.24,2.4)
  for(const x of [-152,152])for(const z of [-100,100])circle(tray,rubber,x,-6.7,z,11,2.6,'y')
  panel(tray,bed,0,8,-118,312,6.4,12,2.7,1.3)
  if(pause) await pause()
  flat(tray,bed,0,6.56,-46,282,116,.55,6)
  flat(tray,rubber,0,6.55,66,161,100,.42,6.7)
  flat(tray,metal,0,6.8,66,159.7,98.8,.47,6.2,.2)
  for(const [x,z,len] of [[1,-94,15],[1,-71,9], [1,-41,28],[-1,-94,12],[-1,-70,9],[-1,-51,9],[-1,-22,4]]){
    panel(tray,rubber,x*177.94,1,z,len,3.8,.15,1.72).rotation.y=Math.PI/2
  }
  if(pause) await pause()
  const grilles=ink(92,628,c=>{
    c.fillStyle='#29292a'
    for(let i=1;i<23;i++)for(let j=1;j<157;j++)c.fillRect(i*4,j*4,2.4,2.4)
  })
  for(const x of [-157,157])print(tray,x,6.62,-46,17,115,grilles).rotation.x=-Math.PI/2
  // Reuse key geometry. All legends share one high-resolution texture.
  const rows=[
    'esc ☼ ☀ ▦ ⌕ ◉ ☾ ◀ ▶ ► ⌁ – + ●','~ 1 2 3 4 5 6 7 8 9 0 - = ⌫','⇥ Q W E R T Y U I O P [ ] |',
    '⇪ A S D F G H J K L : " ↵','⇧ Z X C V B N M , . / ⇧','fn ⌃ ⌥ ⌘ _ ⌘ ⌥ ◁ △ ▷'
  ]
  if(pause) await pause()
  const tops=ink(2240,928,c=>{
    c.fillStyle='#eee';c.font='500 38px system-ui';c.textAlign='center';c.textBaseline='middle'
    rows.forEach((s,j)=>{
      const labels=s.split(' '), widths=labels.map((l,i)=>l==='_'?6:l==='⌘'?1.3:(j===1&&i===13)||(j===2&&i===0)?1.5:j===3&&(i===0||i===12)?1.8:j===4&&(i===0||i===11)?2.35:1)
      const unit=276/widths.reduce((a,b)=>a+b)
      let x=-138
      labels.forEach((l,i)=>{
        const w=widths[i]*unit,y=-93.5+19*j
        flat(tray,key,x+w/2,7.55,y,w-1.6,17.45,1.65,2.15,.46)
        if(l!=='_')c.fillText(l,(140+x+w/2)*8,(y+104)*8)
        x+=w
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
    // The full banner stays uncropped. Surrounding light extends onto the desktop.
    const desk=ink(2048,1330,c=>{
      const g=c.createLinearGradient(0,0,2048,1330)
      g.addColorStop(0,'#1c1c25');g.addColorStop(.58,'#303444');g.addColorStop(1,'#0e1019')
      c.fillStyle=g;c.fillRect(0,0,2048,1330)
      c.font='600 25px system-ui';c.fillStyle='white';c.fillText('Bárt Brabec',28,36)
      const t=665-1024/aspect-56
      c.fillStyle='#ececef';c.beginPath();c.roundRect(0,t,2048,70,21);c.fill()
      ;['#fa6057','#fabd2e','#29c842'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.arc(36+i*35,t+28,10,0,Math.PI*2);c.fill()})
      c.fillStyle='#fff';c.beginPath();c.roundRect(625,t+8,798,40,9);c.fill()
      c.fillStyle='#35363b';c.textAlign='center';c.font='500 25px system-ui';c.fillText(client,1024,t+37)
    })
    print(lid,0,124.4,3.26,344.6,223.78,desk).renderOrder=-1
    desk.transparent=false
  }
  panel(lid,glass,0,233.6,3.38,35.7,7.3,.33,2.9)
  circle(lid,optic,0,233.5,3.58,2,.22)
  circle(lid,glint,.33,233.8,3.74,.61,.11)
  logo(lid,122,-2.72,54)
  root.scale.setScalar(.00885)
  root.userData={face,h:2.32,w:3.17,r:1.75,device:'mac'}
  return root
}
