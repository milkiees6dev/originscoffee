'use client'
import {useState,useEffect,useRef} from 'react'
import {ArrowUpRight,ArrowRight,ArrowLeft,ArrowDown,Instagram,Menu,X,MapPin,Clock,Phone,CakeSlice,ArrowUp} from 'lucide-react'
import {motion,MotionConfig} from 'framer-motion'

const photos=process.env.NEXT_PUBLIC_PHOTOS || ''
const instagram='https://www.instagram.com/origins_coffee_shop/'
const placeId='ChIJcRURIQBfy0AR3KK3I2HJcSs'
const placeCid='3130504635047453404'
const mapQuery=encodeURIComponent('Origins Coffee Shop, Bălți, Moldova')
const mapLink='https://www.google.com/maps/search/?api=1&query='+mapQuery+'&query_place_id='+placeId
const ids=['home','menu','kitchen','cakes','about','visit']
const slides=['hero','facade','terrace','reading']
const prices=[30,45,50,55,60,55,45,45,60,75,70,65]
function Logo(){return <a className="logo" href="#home"><span className="seal"><img src={photos+'/origins-logo.webp'} alt="" width="800" height="800"/></span><span>ORIGINS<small>COFFEE SHOP</small></span></a>}
function photo(n:number|string,alt='',className=''){return <img loading="lazy" className={className} src={photos+'/'+n+'.webp'} alt={alt}/>}
function Social(){return <a className="social" href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19}/> @origins_coffee_shop <ArrowUpRight size={17}/></a>}
export default function Page(){
const [lang,setLang]=useState('RU'),[slide,change]=useState(0),[cat,choose]=useState(0),[open,toggle]=useState(false),[cake,setCake]=useState(0),[active,mark]=useState('home')
const dialog=useRef<HTMLDialogElement>(null)
const t=(ru:string,ro:string)=>lang==='RU'?ru:ro
const nav=t('Главная|Меню|Кухня|Торты на заказ|О нас|Контакты','Acasă|Meniu|Bucătărie|Torturi la comandă|Despre noi|Contact').split('|')
const categories=t('Кофе|Холодные напитки|Чай|Десерты','Cafea|Băuturi reci|Ceai|Deserturi').split('|')
const items=t('Эспрессо|Капучино|Латте|Айс-латте|Эспрессо-тоник|Малиновый лимонад|Чёрный чай|Зелёный чай|Облепиховый чай|Баскский чизкейк|Тирамису|Шоколадный тарт','Espresso|Cappuccino|Latte|Latte cu gheață|Espresso tonic|Limonadă cu zmeură|Ceai negru|Ceai verde|Ceai de cătină|Cheesecake basc|Tiramisu|Tartă cu ciocolată').split('|')
const cakes=t('Праздничные торты|Торты на день рождения|Индивидуальный дизайн|Бенто-торты','Torturi festive|Torturi aniversare|Design personalizat|Torturi bento').split('|')
const facade=t('Фасад ORIGINS в Бельцах','Fațada ORIGINS din Bălți')
const terrace=t('Столик на террасе ORIGINS','O masă pe terasa ORIGINS')
const reading=t('Айс-латте, цветы и книга','Latte cu gheață, flori și o carte')
const create=t('Создать свой торт','Creează-ți tortul')
const close=t('Закрыть','Închide')
const links=nav.map((label,i)=><a key={i} href={'#'+ids[i]} aria-current={active===ids[i]?'location':undefined} onClick={()=>toggle(false)}>{label}</a>)
useEffect(()=>{document.documentElement.lang=lang.toLowerCase()},[lang])
useEffect(()=>{
function spy(){mark(window.innerHeight+window.scrollY>=document.body.scrollHeight-4?'visit':ids.find(id=>{const r=document.getElementById(id)!.getBoundingClientRect();return r.top<=100&&r.bottom>100})||'')}
function esc(e:KeyboardEvent){if(e.key==='Escape')toggle(false)}
spy();window.addEventListener('scroll',spy);window.addEventListener('keydown',esc)
return ()=>{window.removeEventListener('scroll',spy);window.removeEventListener('keydown',esc)}
},[])
function show(i:number){setCake(i);dialog.current?.showModal()}
return <MotionConfig reducedMotion="user">
<header className={open||active!=='home'?'dark':''}>
<div onClick={()=>toggle(false)}><Logo/></div>
<nav className={open?'opened':''}>{links}</nav>
<div className="flex items-center gap-5"><div className="langs">{['RO','RU'].map(l=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)}>{l}</button>)}</div>
<button className="burger" aria-label={open?close:nav[1]} aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div>
</header>
<main>
<section id="home">
{slides.map((s,i)=><img key={s} fetchPriority={i===0?'high':'low'} src={photos+'/'+s+'.webp'} className={'scene '+(slide===i?'visible':'')} alt=""/>)}
<motion.div className="copy" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.85}}>
<div className="eyebrow"><MapPin size={16}/> {t('Бельцы, Молдова','Bălți, Moldova')}</div>
<h1>ORIGINS</h1>
<em>{t('Больше, чем кофе.','Mai mult decât cafea.')}</em>
<p>{t('Место, где аромат кофе встречается с теплом настоящих моментов.','Locul unde aroma cafelei întâlnește căldura momentelor autentice.')}</p>
<div className="actions"><a className="btn light" href="#menu">{t('Посмотреть меню','Vezi meniul')} <ArrowUpRight/></a><a className="btn outline" href="#cakes"><CakeSlice/>{nav[3]}</a></div>
</motion.div>
<div className="base flex justify-between items-center">
<a href="#about" className="scroll"><span><ArrowDown/></span>{t('Листайте вниз','Derulează')}</a>
<div className="slider flex items-center"><b>0{slide+1}</b><div className="track"><div style={{transform:'translateX('+slide*100+'%)'}}/></div>0{slides.length}
{[0,1].map(i=><button key={i} aria-label={i?t('Следующее фото','Imaginea următoare'):t('Предыдущее фото','Imaginea precedentă')} onClick={()=>change((slide+(i?1:slides.length-1))%slides.length)}>{i?<ArrowRight/>:<ArrowLeft/>}</button>)}</div>
</div>
</section>
<section id="about" className="pad duo">
<div className="collage">{photo('facade',facade)}{photo('reading',reading)}</div>
<div><div className="label">{nav[4]}</div><h2>{t('Наша','Atmosfera')} <i>{t('атмосфера','noastră')}</i></h2>
<p>{t('Утренний свет на деревянном столе, тихий стук чашек и первая ложка чизкейка. В ORIGINS можно задержаться за разговором или провести полчаса наедине с собой.','Lumina dimineții pe masa de lemn, clinchetul ceștilor și prima linguriță de cheesecake. La ORIGINS ai timp pentru o conversație lungă sau o jumătate de oră doar pentru tine.')}</p>
{photo('terrace',terrace,'detail')}</div></section>
<section id="menu" className="pad text-center"><h2>{t('Наше','Meniul')} <i>{t('меню','nostru')}</i></h2>
<div className="tabs">{categories.map((c,i)=><button key={i} onClick={()=>choose(i)} aria-pressed={cat===i}>{c}</button>)}</div>
<motion.div key={cat} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="products">{[0,1,2].map(i=>{const n=cat*3+i;return <figure key={n}>{photo(n===0?'espresso':n,items[n])}<figcaption>{items[n]}<small>{prices[n]} MDL</small></figcaption></figure>})}</motion.div>
<small>{t('Меню и цены предварительные.','Meniul și prețurile sunt orientative.')}</small></section>
<section id="kitchen" className="pad">{photo('breakfast',nav[2])}<div className="relative"><div className="label">{t('Скоро открытие','În curând')}</div><h2>{t('Кухня','Bucătăria')} <i>Origins</i></h2>
<p>{t('Скоро в ORIGINS откроется кухня. Представьте утро с горячим круассаном и завтраком к любимому кофе.','În curând deschidem bucătăria ORIGINS. Imaginează-ți un croasant cald și un mic dejun alături de cafeaua preferată.')}</p></div></section>
<section className="pad duo" id="cakes"><div><div className="label">{nav[3]}</div><h2>{t('Торты для','Torturi pentru')} <i>{t('особых дней','zile speciale')}</i></h2>
{cakes.map((c,i)=><button className="row" key={i} onClick={()=>show(i)}>{c}<ArrowUpRight/></button>)}<button className="btn" onClick={()=>show(0)}>{create}<ArrowUpRight/></button></div>{photo('cake',nav[3])}</section>
<section className="pad gallery"><div className="flex flex-wrap items-center justify-between gap-4"><h2>{t('Галерея','Galeria')} <i>Origins</i></h2><Social/></div>
<div className="gridpics">
<div>{photo('reading',reading)}</div>
<div>{photo('facade',facade)}</div>
<div>{photo('espresso',t('Эспрессо в фирменной чашке ORIGINS','Espresso în ceașca ORIGINS'))}</div>
<div>{photo('coffee-table',t('Четыре чашки кофе на деревянном столике','Patru cești de cafea pe o masă de lemn'))}</div>
<div>{photo('terrace',terrace)}</div>
</div>
</section>
<section id="visit" className="pad duo">
<div className="contact">
<div className="label">{nav[5]}</div>
<h2>{t('Ждём вас в','Vino la')} <i>Origins</i></h2>
<a className="contactline" href={mapLink} target="_blank" rel="noopener noreferrer"><MapPin/>{t('ул. Дечебал, 144/a, Бельцы','Str. Decebal 144/a, Bălți')}<ArrowUpRight size={16}/></a>
<a className="contactline" href="tel:+37378994384"><Phone/>078 994 384</a>
<div className="hours"><Clock/><div>
<strong>{t('Часы работы','Program de lucru')}</strong>
<div><span>{t('Понедельник – суббота','Luni – sâmbătă')}</span><span>08:00–23:00</span></div>
<div><span>{t('Воскресенье','Duminică')}</span><span>13:00–23:00</span></div>
</div></div>
<Social/>
</div>
<div className="location">
<iframe key={lang} title={t('Карта проезда к ORIGINS','Localizarea ORIGINS pe hartă')} src={'https://www.google.com/maps?cid='+placeCid+'&q='+mapQuery+'&ll=47.780144,27.892029&z=18&output=embed&hl='+lang.toLowerCase()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
<a href={mapLink} target="_blank" rel="noopener noreferrer">{t('Открыть в Google Картах','Deschide în Google Maps')}<ArrowUpRight size={18}/></a>
</div>
</section>
</main>
<footer><Logo/><nav>{links}</nav><div className="flex gap-6"><a aria-label="Instagram" href={instagram}><Instagram/></a><a href="#home" aria-label={nav[0]}><ArrowUp/></a></div></footer>
<dialog ref={dialog} aria-label={create} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
<form method="dialog"><button type="button" aria-label={close} onClick={()=>dialog.current?.close()} className="absolute right-5 top-5"><X/></button>
<h3>{create}</h3><p>{t('Демо • заявка не отправляется','Demo • comanda nu se trimite')}</p>
<label>{t('Стиль','Stil')}<select value={cake} onChange={e=>setCake(+e.target.value)}>{cakes.map((c,i)=><option key={i} value={i}>{c}</option>)}</select></label>
<label>{t('Вкус','Aromă')}<select>{t('Ваниль|Шоколад|Малина','Vanilie|Ciocolată|Zmeură').split('|').map(f=><option key={f}>{f}</option>)}</select></label>
<label>{t('Количество порций','Număr de porții')}<input type="number" min="1" defaultValue="6"/></label>
<label>{t('Надпись на торте','Mesaj pe tort')}<input maxLength={60}/></label>
<button className="btn w-full" formNoValidate>{close}</button></form></dialog>
</MotionConfig>}
