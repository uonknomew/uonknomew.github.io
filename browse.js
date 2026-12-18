// A direct route to every project and individual track, even off the visible rail.
;(()=>{
 const launch=$('#browse')
 const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').replace(/['’]/g,'').toLowerCase()
 function browse(){
  if(dialog.open)return
  const panel=document.createElement('section')
  panel.id='library'
  panel.innerHTML='<header><h2>All work</h2><input type="search" placeholder="Find a project" aria-label="Find a project"></header><div class="results"></div>'
  const field=panel.querySelector('input'),results=panel.lastChild
  function select(g,item,track){
   dialog.close()
   if(root.classList.contains('listening'))exitAlbum()
   const i=groups[g].indexOf(item)
   if(track)switchGroup(g,i,track,true)
   else if(item.stage&&inRotation&&!audio.paused&&item.pic!==song.pic)switchGroup(g,i,null,true)
   else switchGroup(g,i)
   window.scrollTo(0,0)
   $('h1').tabIndex=-1;$('h1').focus({preventScroll:true})
  }
  function draw(){
   results.replaceChildren()
   const query=fold(field.value.trim())
   function section(title,list,g){
    if(!list.length)return
    const heading=document.createElement('h3')
    heading.textContent=title
    const grid=document.createElement('div')
    grid.className='wall'
    results.append(heading,grid)
    for(const {item,track} of list){
     const tile=document.createElement('button')
     const label=document.createElement('strong'),meta=document.createElement('span')
     label.textContent=track?.name||item.stage||item.title
     meta.textContent=track?item.stage+' · '+clockTime(track.duration):item.title===album?album:item.meta
     const image=new Image()
     image.alt='';image.loading='lazy';image.src=thumb(item.pic)
     tile.dataset.shape=item.stage?'cover':item.format||'wide'
     tile.append(image,label,meta)
     tile.onclick=()=>select(g,item,track||(query&&item.stage===item.title?tracks.find(t=>t.pic===item.pic&&t.name===item.title):undefined))
     grid.append(tile)
    }
   }
   const shown=new Set()
   for(const [g,title] of [[4,'Banners'],[3,'Blender'],[1,'Videos']]){
    const list=groups[g].filter(item=>(g!==4||item.clip)&&fold([item.title,item.stage,item.meta,item.client,title].join(' ')).includes(query))
    const unique=list.filter(item=>!shown.has(item))
    unique.forEach(item=>shown.add(item))
    section(title,unique.map(item=>({item})),g)
   }
   if(query)section('Tracks',tracks.filter(t=>fold(t.name).includes(query)&&!Array.from(shown).some(m=>m.pic===t.pic&&m.title===t.name)).map(track=>({track,item:music.find(m=>m.pic===track.pic)})),2)
   if(!results.children.length)results.textContent='No matches. Try a project name or song title.'
   dialog.scrollTop=0
  }
  field.oninput=draw
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();results.querySelector('button')?.click()}}
  draw()
  openViewer(panel)
  field.focus({preventScroll:true})
 }
 launch.onclick=browse
 document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input')){
   e.preventDefault();browse()
  }
 })
})()
