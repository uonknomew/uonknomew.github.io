// The same gallery is available from the Czech and English portfolios.
const museumLanguage = (() => {
  const params = new URLSearchParams(location.search)
  let saved
  try { saved = localStorage.getItem('folio-language') } catch {}
  const cz = /^(cs|cz|sk)/i.test(params.get('lang') || saved || navigator.language)
  const t = (cs,en) => cz ? cs : en
  document.documentElement.lang = t('cs','en')
  const find = s => document.querySelector(s)
  find('.toFolio').href = '../?lang=' + t('cs','en')
  if (!cz) return t
  document.title='Bárt Brabec · Muzeum'
  const headings=['Bárt Brabec','Střih videa','Animace a 3D','Grafika a fotky','Krátká videa','Pro značky']
  const hints=[
    'Vítejte! Otevřete v každé místnosti jeden obraz a odemknete noční prohlídku.',
    'Stříhám od roku 2017. Tady najdete videa z her i příběhy z mého života.',
    'Zkuste tašku Swiss Peak. Můžete si ji otočit a prohlédnout i jednotlivé stehy.',
    'Najděte stejnou pohovku dvakrát. Jednou na fotce a jednou v pokoji, který jsem vytvořil ve 3D.',
    'Videa na mobil. Střih i titulky jsem načasoval podle toho, co se děje na obrazovce.',
    'Otevřete si reklamu a uvidíte ji v pohybu. Za zelenými dveřmi najdete kontakt.'
  ]
  const notes=[
    ['Průvodce a návštěvník procházejí osmi sály inspirovanými hudbou Edwarda Skeletrixe. Exponáty mají vlastní plány.'],
    ['Ze zmatku při hraní Minecraftu jsem sestříhal šestiminutový příběh.','Dvacet vteřin o tom, proč si radši napsat scénář.','Série nehod z mého druhého videa o RLCraftu.','Co se stane, když vezmete hudební vkus až moc vážně?','Krátké video o hledání práce.','Kolik času jsem vlastně strávil hraním?','Jak vnímám věci, které jsou pro ostatní samozřejmé.','Zkuste v některé místnosti napsat na klávesnici 9+10.','Jeden z mých prvních herních sestřihů.','Tři minuty videa, patnáct hodin střihu.','Starší sestřih z Apex Legends.','Jedno z mých prvních videí z Apex Legends.'],
    ['Sestříhal jsem video, ve kterém Klei_Wright představuje své úpravy Minecraftu.','V krátké animaci ukazuji, jak moje aplikace pro Mac usnadňuje přepínání hudebních přehrávačů.','Krátký pokus s animací.','Tašku jsem vymodeloval až po švy a zuby zipu.'],
    ['','Výraznější verze prvního obrázku.','','','Podle fotky jsem ve 3D postavil pokoj ve stylu hry Cruelty Squad.','Podle rohů stolku jsem nastavil stejný úhel kamery jako na fotce.','Gotické písmo, brýle a zelená postava.','Bígl s laserovýma očima.'],
    ['Animované rty doprovázejí termonádobu z kuchyně až do parku.','Pětisekundový návrh příspěvku na Instagram.','K narozeninám Adele jsem propojil záběry z koncertů s rozhovory.','Zkrátil jsem rozhovor ze studia a načasoval titulky tak, aby neprozradily pointu.','Krátká scénka s ochutnávkou čaje venku.','Kamera se proplétá mezi tropickými listy a květy.','Pětisekundový návrh příspěvku na Instagram.','Část reklamy na čaj matcha s číslovanými titulky.'],
    ['Mezi listy ve světle zlatého měsíce poletují světlušky.','Jedna nabídka ve čtyřech velikostech pro počítač, tablet i mobil.','Listy a lahvičky jsem přeskládal tak, aby byl nadpis čitelný i na mobilu.','Pro vánoční výlohu jsem rozpohyboval termonádobu Quokka.','Taška na notebook ve vánoční výloze e-shopu DESISTORE.','Šest vůní mezi větvemi stromu.']
  ]
  const names={'prague':'Pražský hrad','bird':'Pták','couch-photo':'Původní fotka','soup':'Polévka s sebou','adele':'Narozeniny Adele','langos':'Pokuta za langoš','smile':'Ochutnávka čaje','jungle':'Prales','sale':'Akce na čaj matcha','solstice':'Vánoce v tropech','mikulas':'Mikulášská nadílka','art-01':'Bez názvu','beagle':'Bígl'}
  const meta={'3D film':'3D film','Gaming edit':'Herní sestřih','Short':'Krátké video','Video essay':'Videoesej','Animation':'Animace','3D product model':'3D model produktu','Artwork':'Grafika','Photograph':'Fotografie','faces blurred':'rozmazané tváře','3D scene':'3D scéna','Social video':'Video pro sociální sítě','Instagram concept':'Návrh pro Instagram','Animated banner':'Animovaná reklama','3D animation':'3D animace','Campaign design':'Grafika pro kampaň'}
  document.querySelectorAll('.wall').forEach((w,i)=>{
    w.dataset.say=hints[i]
    w.setAttribute('aria-label',headings[i])
    w.querySelector('h2').textContent=headings[i]
    w.querySelectorAll('.ex').forEach((ex,j)=>{
      ex.dataset.say=notes[i][j]
      if(names[ex.id]) ex.querySelector('b').textContent=names[ex.id]
      ex.querySelector('i').textContent=ex.dataset.meta=ex.dataset.meta.split(' · ').map(s=>meta[s]||s).join(' · ')
      if(ex.id==='swiss-peak'){ex.dataset.go='Otočit tašku'; ex.dataset.href=ex.dataset.href.replace('lang=en','lang=cs')}
      if(ex.dataset.href?.startsWith('../desistore/')) ex.dataset.go='Návrh obchodu'
    })
  })
  for(const [selector,txt] of Object.entries({'#mapKey span':'Mapa','#mapHeading':'Mapa muzea','.top [data-exit]':'Odkazy','.doortxt':'Všechny odkazy','.door .exitsign':'VEN','.plinth i:last-child':'Video a 3D od roku 2017','#exits h2':'BÁRT BRABEC · KONTAKT'}))find(selector).textContent=txt
  document.querySelectorAll('.cols h3').forEach((el,i)=>el.textContent=['Sledujte mě','Další odkazy','Napište mi'][i])
  document.querySelectorAll('.cols small').forEach((el,i)=>el.textContent=['Filmy a sestřihy','bartolomejbrabec@icloud.com','Pouze SMS, prosím nevolejte','Projekty a kontakt'][i])
  document.querySelector('.cols [href^="sms"] b').firstChild.textContent='SMS'
  document.querySelectorAll('button[data-close]').forEach(x=>x.classList.contains('dismiss')?x.setAttribute('aria-label','Zavřít'):x.textContent='Zpět')
  for(const [sel,name] of [['.turn','Místnosti'],['#insert','Dílo'],['#exits','Odkazy']])find(sel).setAttribute('aria-label',name)
  return t
})()
