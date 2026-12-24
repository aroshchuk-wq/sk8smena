import { useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { nav, links, copy, crew, questions, photos } from './content'
import { archive, formats } from './schedule'
import { Gang, Arrow, Word, Title, Filmer } from './Ink'
import { Journey } from './Journey'
import './style.css'

function Header() {
  const [open, set] = useState(false)
  return (
    <header onKeyDown={(e) => e.key === 'Escape' && set(false)}>
      <a href="#top" onClick={() => set(false)}>
        <img width="190" height="36" src="./logo.svg" alt="SK8SMENA" />
      </a>
      <nav id="menu" className={open ? 'show' : ''}>
        {Object.entries(nav).map(([id, label]) => (
          <a key={id} href={'#' + id} onClick={() => set(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a href="#join" className="signup" onClick={() => set(false)}>
        Записаться <Arrow />
      </a>
      <button
        aria-controls="menu"
        aria-label="Меню"
        aria-expanded={open}
        className="burger"
        onClick={() => set(!open)}
      >
        {open ? '×' : '☰'}
      </button>
    </header>
  )
}
function Hero() {
  return (
    <section id="top">
      <Header />
      <div className="firmament" aria-hidden="true" />
      <svg
        className="sky"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="ink" x="-10%" y="-30%" width="120%" height="160%">
            <feTurbulence baseFrequency=".09" numOctaves="3" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" />
          </filter>
        </defs>
        <g fill="#ffe59c">
          {[
            [118, 188],
            [794, 148],
            [79, 492],
            [668, 712],
            [310, 118],
            [882, 412],
          ].map(([x, y]) => (
            <path
              key={x}
              transform={`translate(${x} ${y})`}
              d="M0 -15L3 -3 12 0 3 2 0 15 -2 2 -12 0 -2 -3Z"
            />
          ))}
        </g>
      </svg>
      <img
        className="city"
        src="./city.webp"
        alt="Московская высотка над скейт-спотом"
      />
      <div className="intro">
        <h1>
          <Word sharp text="СКЕЙТ" />
          <Word sharp text="СМЕНА" />
        </h1>
        <p>
          Городской скейт-лагерь
          <br />
          для детей и подростков
        </p>
        <div className="facts">
          Москва <b>/</b> 5 дней <b>/</b> 12–16 лет
        </div>
        <a className="cta" href="#join">
          Хочу кататься <Arrow />
        </a>
      </div>
      <div className="cast">
        <Gang />
        <svg
          className="sparks"
          viewBox="0 0 500 450"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <path d="M83 47L54 19M74 63L31 50M74 82L55 84M419 326L448 340M411 338L430 363M136 342L66 357M125 357L91 367M297 422L355 414" />
        </svg>
      </div>
      <div className="aside">
        Выходи кататься!
        <svg
          viewBox="0 0 100 74"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        >
          <path d="M4 3Q13 49 90 62L69 36M90 62L59 70" />
        </svg>
      </div>
    </section>
  )
}
function Photo({ id }: { id: number }) {
  return <img loading="lazy" src={'./' + id + '.webp'} alt={photos[id] || ''} />
}
function About() {
  return (
    <section id="about">
      <div className="spread">
        <article>
          <Title lines={['ГОРОД - НАШ', 'СКЕЙТПАРК']} />
          <p>{copy.about}</p>
        </article>
        <figure className="tape">
          <Photo id={20} />
          <figcaption>Спот нашли!</figcaption>
        </figure>
      </div>
      <div className="pan">
        <img loading="lazy" src="./city.webp" alt="" />
        <figure className="tape">
          <Photo id={17} />
        </figure>
        <Filmer />
      </div>
    </section>
  )
}
const frames = [18, 16, 3, 6, 4]
function Program() {
  const [index, set] = useState(0)
  const change = (by: number) =>
    set((index + by + frames.length) % frames.length)
  return (
    <section id="program">
      <div className="spread">
        <div className="cam">
          <div className="iris">
            <button
              className="lens"
              aria-label="Следующий кадр"
              onClick={() => change(1)}
            >
              <Photo id={frames[index]} />
              <span className="rec">● REC</span>
              <span className="battery">▮▮▮</span>
              <i />
              <time>00:0{index}:12:08</time>
            </button>
          </div>
          <div className="controls">
            <button aria-label="Предыдущий кадр" onClick={() => change(-1)}>
              ◀◀
            </button>
            {photos[frames[index]]}
            <button aria-label="Следующий кадр" onClick={() => change(1)}>
              ▶▶
            </button>
          </div>
          <span className="note">Это снял?!</span>
        </div>
        <article>
          <Title lines={['СНИМАЕМ', 'СВОЙ СКЕЙТ-ПАРТ']} />
          <p>{copy.program}</p>
          <p>{copy.culture}</p>
        </article>
      </div>
    </section>
  )
}
function Nature() {
  return (
    <section id="nature">
      <img
        loading="lazy"
        src="./train.webp"
        alt="Электричка, речка и привал в лесу"
      />
      <article>
        <Title lines={['СВАЛИЛИ', 'ЗА ГОРОД']} />
        <p>{copy.nature}</p>
      </article>
      <figure className="tape">
        <Photo id={5} />
        <figcaption>Тут раньше был спот</figcaption>
      </figure>
    </section>
  )
}
function Team() {
  const [selected, set] = useState(-1)
  return (
    <section id="team">
      <Title lines={['С КЕМ КАТАЕМСЯ']} />
      <div className="crew">
        {crew.map(([name, bio], i) => (
          <article key={name}>
            <button
              className="tape"
              aria-label={'Сменить фото — ' + name}
              aria-pressed={selected === i}
              onClick={() => set(selected === i ? -1 : i)}
            >
              <Photo id={9 + i * 2} />
              <Photo id={8 + i * 2} />
              <strong>{name}</strong>
            </button>
            <p>{bio}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
const reel = [19, 16, 18, 4, 17, 20, 5, 6, 3]
function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, set] = useState(0)
  const point = useRef({ x: 0, y: 0, left: 0, top: 0 })
  const layer = useRef(10)
  const step = (by: number) => set((i) => (i + by + reel.length) % reel.length)
  const open = (i: number) => {
    set(i)
    dialog.current?.showModal()
  }
  return (
    <section id="gallery">
      <Title lines={['КАК ЭТО БЫЛО']} />
      <div className="pile">
        <span className="scribble">Ещё одну и домой!</span>
        {reel.map((id, i) => (
          <button
            key={id}
            aria-label={'Открыть фото — ' + photos[id]}
            onPointerDown={(e) => {
              const el = e.currentTarget
              el.setPointerCapture(e.pointerId)
              el.style.zIndex = String(++layer.current)
              point.current = {
                x: e.clientX,
                y: e.clientY,
                left: el.offsetLeft,
                top: el.offsetTop,
              }
            }}
            onPointerMove={(e) => {
              const el = e.currentTarget
              if (e.pointerType === 'touch') return
              if (!el.hasPointerCapture(e.pointerId)) return
              const { x, y, left, top } = point.current
              const box = el.parentElement!
              el.style.left =
                Math.min(
                  box.clientWidth - el.offsetWidth,
                  Math.max(0, left + e.clientX - x),
                ) + 'px'
              el.style.top =
                Math.min(
                  box.clientHeight - el.offsetHeight,
                  Math.max(0, top + e.clientY - y),
                ) + 'px'
            }}
            onClick={(e) => {
              if (
                !e.detail ||
                Math.hypot(
                  point.current.x - e.clientX,
                  point.current.y - e.clientY,
                ) < 8
              )
                open(i)
            }}
            style={{
              left: (i % 3) * 32 + '%',
              top: Math.floor(i / 3) * 30 + '%',
              rotate: [-7, 5, -3, 6, -6, 9, -4, 4, -8][i] + 'deg',
            }}
          >
            <Photo id={id} />
            {i === 1 && (
              <svg className="arc" viewBox="0 0 200 130" aria-hidden="true">
                <path
                  d="M4 94Q58 -34 184 73L159 65M184 73L174 50"
                  fill="none"
                  stroke="#ffdf40"
                  strokeWidth="3"
                  strokeDasharray="9 3"
                />
              </svg>
            )}
            {i === 5 && <img className="sticker" src="./mark.svg" alt="" />}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Фотографии смен"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onTouchStart={(e) => (point.current.x = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = point.current.x - e.changedTouches[0].clientX
          if (Math.abs(d) > 40) step(Math.sign(d))
        }}
      >
        <button
          className="close"
          aria-label="Закрыть"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <img src={'./' + reel[index] + '.webp'} alt={photos[reel[index]]} />
        <div className="controls">
          <button aria-label="Назад" onClick={() => step(-1)}>
            ←
          </button>
          {index + 1} / {reel.length}
          <button aria-label="Вперёд" onClick={() => step(1)}>
            →
          </button>
        </div>
      </dialog>
    </section>
  )
}
function Dates({ choose }: { choose: (s: string) => void }) {
  return (
    <section id="dates">
      <Title lines={['КОГДА КАТАЕМСЯ?']} />
      <div className="posters">
        {formats.map((f) => (
          <article key={f.name}>
            <h3>
              <Word sharp text="СКЕЙТ" />
              <Word sharp text={f.name.split('-')[1].toUpperCase()} />
            </h3>
            <b>{f.duration} / 12–16 лет</b>
            <p>
              {f.dates.join(' · ') || 'Ждём новые даты'}
              <br />
              {f.price || 'Стоимость уточняется'}
            </p>
            <small>{f.terms}</small>
            <a href="#join" onClick={() => choose(f.name)}>
              {f.dates.length ? 'Записаться' : 'Узнать о старте'} <Arrow />
            </a>
          </article>
        ))}
      </div>
      <details className="archive">
        <summary>Архив смен</summary>
        {archive}
      </details>
      <div id="faq">
        <Title lines={['ВОПРОСЫ']} />
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
function Join({
  format,
  choose,
}: {
  format: string
  choose: (s: string) => void
}) {
  const [status, set] = useState('')
  const [busy, lock] = useState(false)
  const policy = useRef<HTMLDialogElement>(null)
  const url = import.meta.env.VITE_FORM_ENDPOINT
  return (
    <section id="join">
      <div className="spread">
        <article>
          <Title lines={['УВИДИМСЯ', 'НА СПОТЕ!']} />
          <Gang end />
        </article>
        <form
          onChange={() => set('')}
          onSubmit={async (e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            if (!url) {
              set(
                'Отправка на сайте пока недоступна. Напишите команде в Telegram. Данные не отправлены.',
              )
              return
            }
            lock(true)
            try {
              const result = await fetch(url, { method: 'POST', body: data })
              if (!result.ok || !(await result.json()).success) throw Error()
              set('Заявка отправлена!')
            } catch {
              set(
                'Не удалось подтвердить отправку. Свяжитесь с нами в Telegram.',
              )
            } finally {
              lock(false)
            }
          }}
        >
          <label>
            Имя
            <input name="name" autoComplete="name" required pattern=".*\S.*" />
          </label>
          <label>
            Телефон
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+7"
              pattern="\+?(?:[ \(\)\-]*[0-9]){10,15}"
              required
            />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Выбор смены
            <select
              name="format"
              value={format}
              onChange={(e) => choose(e.target.value)}
            >
              {formats
                .flatMap((f) => [
                  f.name,
                  ...f.dates.map((d) => f.name + ' · ' + d),
                ])
                .map((s) => (
                  <option key={s}>{s}</option>
                ))}
            </select>
          </label>
          <label className="agree">
            <input name="consent" type="checkbox" required />
            Даю согласие на обработку персональных данных
          </label>
          <button className="cta" disabled={busy}>
            Я с вами! <Arrow />
          </button>
          <small role="status">
            {status ||
              (!url &&
                'Форма в режиме просмотра. Для записи напишите в Telegram.')}
          </small>
          <a href={links.telegram}>Telegram @blessitbless ↗</a>
        </form>
      </div>
      <img
        className="end"
        loading="lazy"
        src="./end.webp"
        alt="Компания скейтеров на набережной Москвы на закате"
      />
      <footer>
        <a href={links.telegram}>Telegram</a>
        <a href={links.instagram}>Instagram</a>
        <button onClick={() => policy.current?.showModal()}>
          Политика конфиденциальности
        </button>
        <a href="#top">Ну ладно, ещё одну попытку ↑</a>
      </footer>
      <dialog ref={policy}>
        <button
          className="close"
          aria-label="Закрыть"
          onClick={() => policy.current?.close()}
        >
          ×
        </button>
        <h3>Конфиденциальность</h3>
        <p>
          В локальной версии форма не сохраняет и не передаёт введённые данные.
          При переходе в Telegram и Instagram действуют правила этих сервисов.
          Вопросы о записи можно задать команде в Telegram.
        </p>
      </dialog>
    </section>
  )
}
function App() {
  const [format, choose] = useState(formats[0].name)
  return (
    <main>
      <Hero />
      <About />
      <Program />
      <Nature />
      <Team />
      <Gallery />
      <Dates choose={choose} />
      <Join format={format} choose={choose} />
      <Journey />
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

// Resolve deep links after React has mounted the target section.
if (location.hash) {
  requestAnimationFrame(() => {
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: 'instant' })
  })
}
