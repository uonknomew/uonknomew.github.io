import * as T from 'three'

// 16-inch ANSI deck. The caps share a mesh, with the legends UV-mapped
// onto their dished surfaces. Coordinates here are in millimetres.
export function keyboard(tray){
  const c=document.createElement('canvas'),dpi=12
  const w=279.5,h=115,top=-99.3
  c.width=w*dpi;c.height=h*dpi
  const ctx=c.getContext('2d')
  ctx.scale(dpi,dpi)
  ctx.translate(w/2,-top)
  ctx.lineJoin=ctx.lineCap='round'
  ctx.textBaseline='middle'
  const vertices=[],colors=[],uv=[],indices=[]
  const tau=Math.PI*2
  function key(x,z,width,height){
    // Rim, shoulder, bevel, shallow dish. A darker skirt catches the
    // shadow from each cap without a second shadow pass.
    let prev=-1
    for(const [inset,y,light] of [[0,6.76,.18],[.07,7.53,.39],[.19,7.79,1.8],[.37,7.88,1.12],[.75,7.9,1],[1.5,7.87,.98],[3.3,7.77,.91]]){
      const start=vertices.length/3, a=width/2-inset,b=height/2-inset
      const r=Math.min(a,b,Math.max(.35,1.78-inset*.44))
      for(let corner=0;corner<4;corner++){
        const sx=corner===0||corner===3?1:-1,sz=corner<2?1:-1
        for(let j=0;j<=6;j++){
          const t=(corner+j/6)*tau/4
          const X=x+sx*(a-r)+Math.cos(t)*r,Z=z+sz*(b-r)+Math.sin(t)*r
          vertices.push(X,y,Z)
          const value=light*(1-(Z-z)/height*.22)
          colors.push(value,value,value)
          uv.push(.5+X/w,1-(Z-top)/h)
        }
      }
      if(prev>=0)for(let k=0;k<28;k++){
        const l=(k+1)%28
        indices.push(prev+k,start+k,prev+l,prev+l,start+k,start+l)
      }
      prev=start
    }
    for(let i=1;i<27;i++)indices.push(prev,prev+i+1,prev+i)
  }
  const glyph='#f7f7fa'
  function label(value,size,x=0,y=0,align='center',weight=400){
    ctx.fillStyle=glyph;ctx.textAlign=align
    ctx.font=weight+' '+size+'px Arial, sans-serif'
    ctx.fillText(value,x,y)
  }
  function line(...p){
    ctx.beginPath();ctx.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1])
    ctx.stroke()
  }
  function dot(x,y,r,fill=false,a=0,b=tau){
    ctx.beginPath();ctx.arc(x,y,r,a,b)
    if(fill)ctx.fill();else ctx.stroke()
  }
  function triangle(x,y,r,angle){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle)
    ctx.beginPath();ctx.moveTo(r,0);ctx.lineTo(-r*.75,r);ctx.lineTo(-r*.75,-r);ctx.closePath();ctx.fill();ctx.restore()
  }
  function fn(i){
    label('F'+i,2.1,0,5.03)
    ctx.translate(0,-1.12)
    if(i<3){
      const r=i===1?1.1:1.55
      dot(0,0,r)
      for(let k=0;k<8;k++){line(0,r+.61,0,r*1.6+.54);ctx.rotate(tau/8)}
    }else if(i===3){
      for(const row of [[-2.95,-2.16,3.54,1.9],[1.3,-2.16,1.6,1.9],[-2.95,.57,1.9,1.6],[-.35,.57,3.25,1.6]]){
        ctx.beginPath();ctx.roundRect(...row,.3);ctx.stroke()
      }
    }else if(i===4){
      dot(-.53,-.44,1.91);line(.83,.94,2.63,2.74)
    }else if(i===5){
      ctx.beginPath();ctx.roundRect(-1,-2.92,2,3.98,1);ctx.stroke()
      dot(0,0,1.99,false,-.15,Math.PI+.15);line(0,2,0,3.04);line(-1,3.04,1,3.04)
    }else if(i===6){
      ctx.beginPath();ctx.arc(0,0,2.56,.14,4.59);ctx.bezierCurveTo(-.72,-.16,.41,.83,2.54,.35);ctx.stroke()
    }else if(i===8){
      triangle(-1.28,0,1.96,0);ctx.fillRect(1,-1.96,.6,3.92);ctx.fillRect(2.44,-1.96,.6,3.92)
    }else if(i===7||i===9){
      for(const x of [-1.62,1.62])triangle(x,0,1.9,i===7?Math.PI:0)
    }else{
      ctx.translate(i===10?1.14:0,0)
      line(-.5,-1.99,-2,-.81,-3,-.81,-3,.81,-2,.81,-.5,1.99,-.5,-1.99)
      for(let j=0;j<(i===10?0:i===11?1:3);j++)dot(-1.02,0,1.86+1.11*j,false,-.65,.65)
    }
  }
  function modifier(name,x){
    ctx.save();ctx.translate(x,-4.16)
    if(name==='control')line(-1.23,.61,0,-.62,1.23,.61)
    if(name==='option'){line(-1.68,-1, -.41,-1,.71,1,1.66,1);line(.44,-1,1.66,-1)}
    if(name==='command'){
      ctx.strokeRect(-.72,-.72,1.44,1.44)
      for(let i=0;i<4;i++){dot(1.27,1.27,.55,false,Math.PI,Math.PI*2.5);ctx.rotate(tau/4)}
    }
    ctx.restore()
  }
  function cap(start,end,row,text,small=false){
    const width=(end-start)/2.70,height=small?7.68:16.3
    const x=((start+end)/2-650)/2.70,z=(313+row*50.1-551.5)/2.70
    key(x,z,width,height)
    ctx.save();ctx.translate(x,z)
    ctx.lineWidth=.285;ctx.fillStyle=ctx.strokeStyle=glyph
    const inside=width/2-1.59
    if(typeof text==='number')fn(text)
    else if(text==='touch'){
      ctx.fillStyle='#111114';dot(0,0,5.48,true)
      ctx.strokeStyle='#4b4a4b';ctx.lineWidth=.17;dot(0,0,5.58)
      ctx.fillStyle='#222226';dot(0,.1,5.11,true)
    }else if(text==='fn'){
      label('fn',2.55,inside,-4.54,'right')
      ctx.translate(-4.52,4.5);dot(0,0,1.99)
      ctx.beginPath();ctx.ellipse(0,0,1,2,0,0,tau);ctx.stroke();line(-2,0,2,0)
      for(let j of [-1,1])line(-1.6,j*1.06,1.6,j*1.06)
    }else if(text.length>2){
      const right=text==='delete'||text==='return'||(text==='shift'&&x>0)
      const mod=['control','option','command'].includes(text)
      if(mod)modifier(text,x<0?inside-1.92:1.92-inside)
      if(text==='caps lock'){ctx.fillStyle='#454549';dot(-inside+1.22,-4.73,.69,true)}
      label(text,mod?2.45:2.73,mod?0:right?inside:-inside,4.98,mod?'center':right?'right':'left')
    }else if(text.length===2){
      label(text[0],3.72,0,-3.15);label(text[1],3.72,0,3.03)
    }else if(text){
      label(text,5.18,0,.24)
      if(text==='J'||text==='F'){
        ctx.fillStyle='#0c0c0d';ctx.fillRect(-2.2,5.67,4.4,.51)
        ctx.fillStyle='#454548';ctx.fillRect(-2.2,5.6,4.4,.21)
      }
    }
    ctx.restore()
  }
  const surface=ctx.createLinearGradient(0,-100,0,17)
  surface.addColorStop(0,'#262629');surface.addColorStop(1,'#19191b')
  ctx.fillStyle=surface;ctx.fillRect(-w/2,top,w,h)
  function run(start,row,letters){Array.from(letters).forEach((a,i)=>cap(start+i*51.3,start+45+i*51.3,row,a))}
  cap(281,352,0,'esc')
  run(358,0,[1,2,3,4,5,6,7,8,9,10,11,12,'touch'])
  run(281,1,['~`','!1','@2','#3','$4','%5','^6','&7','*8','(9',')0','_-','+='])
  cap(949,1019,1,'delete')
  cap(281,352,2,'tab');run(358,2,[...'QWERTYUIOP','{[','}]','|\\'])
  cap(281,365,3,'caps lock');run(371,3,[...'ASDFGHJKL',':;','"\'']);cap(935,1019,3,'return')
  cap(281,391,4,'shift');run(397,4,[...'ZXCVBNM','<,','>.','?/']);cap(909,1019,4,'shift')
  run(281,5,['fn','control','option'])
  cap(435,493,5,'command');cap(499,750,5,'');cap(756,814,5,'command');cap(820,865,5,'option')
  for(const [x,row,angle] of [[871,5.25,Math.PI],[922,4.78,-Math.PI/2],[922,5.25,Math.PI/2],[973,5.25,0]]){
    cap(x,x+45,row,'',true);ctx.fillStyle=glyph
    triangle((x+22.5-650)/2.70,(313+row*50.1-551.5)/2.70,1.07,angle)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  const caps=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.57,metalness:.04,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.3})
  tray.add(new T.Mesh(geo,caps))
}
