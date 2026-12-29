import * as T from 'three'
import {display} from './feed.js'
import {AT} from './items.js'

// Captures of the live shops at 1600 px, with the banner back in its own
// place: [file, domain, left, top, width, height of that place, scrolled by].
const shops={
 solstice:['inca','incabotanica.com',0,157,1600,576,0],
 aguaje:['inca','incabotanica.com',0,157,1600,576,0],
 winter:['desi','www.desistore.cz',112,415,1376,502,121],
 aqua:['sacred','www.sacred-gallery.com',120,893,1360,333,560]
}
const width=1600, height=1039, bar=144
function page(it,items,repaint){
 const [shop,domain,margin,top,w,place,scroll]=shops[it.src]
 const index=items.indexOf(it), h=w/it.ar, y=bar+top-scroll
 const box=new T.Vector4((margin-.7)/width,(y-.7)/height,(w+1.4)/width,(h+1.4)/height) // covers the captured edge
 const el=document.createElement('canvas')
 el.width=2400;el.height=1559
 const c=el.getContext('2d')
 c.scale(1.5,1.5)
 c.fillStyle='#f9f9fa';c.fillRect(0,0,width,height)
 const pill=(x,y,w,h,r,color)=>{
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
 }
 c.fillStyle='#232327'; c.fillRect(0,0,width,bar)
 c.fillStyle='#17171b'; c.fillRect(0,0,width,38)
 c.textAlign='left'; c.font='600 17px -apple-system, system-ui'
 c.fillStyle='#f8f8fa';c.fillText('Safari     File     Edit     View     History',26,25)
 c.fillStyle='#aaaab0';c.fillText('Bárt Brabec',width-143,25)
 ;['#ff6258','#ffc12f','#26cc42'].forEach((col,i)=>pill(24+26*i,58,16,16,8,col))
 c.font='32px system-ui';c.fillStyle='#b4b4ba';c.fillText('‹    ›',135,74)
 pill(404,46,792,39,11,'#3b3b40')
 c.textAlign='center'; c.font='500 21px system-ui'
 c.fillStyle='#f6f6f7'; c.fillText(domain,800,73)
 c.font='30px system-ui';c.fillText('+',1556,76)
 for(let i=0;i<items.length;i++){
  const t=items[i],x=width*i/items.length
  if(i===index)pill(x+5,95,width/items.length-10,46,12,'#515157')
  pill(x+36,109,18,18,5,t.bg[0])
  c.font=(i===index?'650':'500')+' 21px system-ui'
  c.fillStyle=i===index?'#fff':'#c3c3c9'
  c.fillText(t.name+'  ·  '+t.client,x+width/items.length/2+12,125,width/items.length-100)
 }
 const map=new T.CanvasTexture(el)
 map.anisotropy=4
 const img=new Image()
 let dead=false
 img.src=AT+'media/store-'+shop+'.webp?v=real1'
 const ready=img.decode().then(()=>{
  if(dead)return
  const k=img.naturalWidth/width, rest=height-y-h
  c.drawImage(img,0,scroll*k,width*k,(top-scroll)*k,0,bar,width,y-bar)
  c.drawImage(img,0,top*k,width*k,h*k,0,y,width,h)
  if(rest>0)c.drawImage(img,0,(top+place)*k,width*k,rest*k,0,y+h,width,rest)
  map.needsUpdate=true
  repaint()
 }).catch(()=>{})
 return {box,map,ready,end(){dead=true;map.dispose();el.width=el.height=1}}
}
export function browserFeed(reduced,changed,repaint,items,upload){
 const u={slip:{value:new T.Vector2()},progress:{value:1},signX:{value:1},waiting:{value:0}}
 for(const k of ['oldPage','newPage','oldAd','newAd','oldBox','newBox'])u[k]={value:null}
 const material=new T.ShaderMaterial({
  uniforms:u,toneMapped:false,
  vertexShader:`varying vec2 p0;
   void main(){p0=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p0;
   uniform vec2 slip;
   uniform sampler2D oldPage,newPage,oldAd,newAd;
   uniform vec4 oldBox,newBox;
   uniform float progress,signX,waiting;
   vec4 layer(sampler2D page,sampler2D ad,vec4 rect,vec2 point){
    vec2 v=(point-rect.xy)/rect.zw;
    if(min(v.x,v.y)>=0. && max(v.x,v.y)<=1.)return texture2D(ad,vec2(v.x,1.-v.y));
    return texture2D(page,vec2(point.x,1.-point.y));
   }
   void main(){
    vec2 p=p0+slip;
    if(p.x<0. || p.x>1.)discard;
    float t=progress;
    if(p.y<.139){
     gl_FragColor=texture2D(newPage,vec2(p.x,1.-p.y));
     if(p.y>.134 && p.x<.18+.82*t && (t<1. || waiting>.5))gl_FragColor=vec4(.15,.55,1.,1.);
    }else if(waiting>.5){
     gl_FragColor=layer(oldPage,oldAd,oldBox,p);
    }else if(t<1.){
     vec2 a=p+vec2(.036*t*signX,0.), b=p-vec2(.085*(1.-t)*signX,0.);
     gl_FragColor=mix(layer(oldPage,oldAd,oldBox,a),layer(newPage,newAd,newBox,b),smoothstep(.0,.84,t));
    }else gl_FragColor=layer(newPage,newAd,newBox,p);
   }`
 })
 let active,prior,begin=0,ended=false,running=false
 function select(it,direction=1){
  // If a second tab was tapped before the first loaded, keep the last
  // completed page under the toolbar until the newest page is ready.
  if(prior && u.waiting.value)active.end()
  else {prior?.end();prior=active}
  prior?.feed.video?.pause()
  const feed=display(changed,repaint,upload)
  const frame=page(it,items,repaint)
  const slot=active={feed,frame,end(){feed.end();frame.end()}}
  feed.select(it)
  if(running)feed.start()
  u.newPage.value=frame.map;u.newBox.value=frame.box
  u.oldPage.value=(prior||active).frame.map;u.oldBox.value=(prior||active).frame.box
  u.oldAd.value=(prior||active).feed.material.uniforms.currentFrame.value
  u.signX.value=direction
  u.progress.value=prior?0:1;u.waiting.value=prior?1:0;begin=0
  slot.ready=Promise.all([feed.ready,Promise.race([frame.ready,new Promise(resolve=>setTimeout(resolve,700))])]).then(()=>{
   if(active!==slot||ended)return
   u.waiting.value=0
   if(prior)begin=performance.now()
   repaint()
  })
 }
 return {
  material,select,
  slide(x){u.slip.value.set(x,0)},
  start(){running=true;active?.feed.start()},
  stop(){running=false;active?.feed.stop()},
  tab(uv){return uv && uv.y>.86 && uv.y<.914 ? items[Math.floor(uv.x*items.length)] : null},
  get video(){return active?.feed.video},
  get ready(){return active?.ready},
  update(now){
   if(!active)return false
   u.newAd.value=active.feed.material.uniforms.currentFrame.value
   if(begin){
    const t=reduced()?1:Math.min(1,Math.max(0,(now-begin)/390))
    u.progress.value=1-(1-t)**3
    if(t===1){
     begin=0
     prior.end();prior=null
     u.oldPage.value=u.newPage.value;u.oldAd.value=u.newAd.value
    }
    return true
   }
   return active.feed.update()
  },
  end(){ended=true;prior?.end();active?.end();material.dispose()}
 }
}
