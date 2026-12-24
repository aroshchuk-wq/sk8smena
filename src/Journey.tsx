import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const clamp = (t: number) => Math.max(0, Math.min(1, t))
export function Journey() {
  const rider = useRef<HTMLButtonElement>(null)
  const route = useRef<SVGPathElement>(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('section')]
    const resize = new ResizeObserver(() => ScrollTrigger.refresh())
    sections.forEach((s) => resize.observe(s))
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle('away', !e.isIntersecting),
      ),
    )
    sections.forEach((s) => observer.observe(s))
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      const top = sections[0],
        about = sections[1],
        program = sections[2],
        join = sections[7]
      const skater = rider.current!,
        path = route.current!
      const gang = [...document.querySelectorAll<SVGGElement>('.first,.last')]
      const steps = [
        [-44, 70, -12],
        [-90, -14, -22],
        [96, -19, 18],
        [74, 60, 8],
        [-15, 98, -11],
      ]
      const legs = skater.querySelectorAll('path')
      let w = 0,
        h = 0,
        start = 0,
        end = 0,
        stops: number[] = [],
        lengths: number[] = [],
        total = 0
      function layout() {
        w = top.clientWidth
        h = top.offsetHeight
        start = h * 0.76
        end = join.offsetTop + join.offsetHeight * (w < 741 ? 0.16 : 0.26)
        stops = [
          start,
          h + about.offsetHeight * 0.81,
          ...sections
            .slice(2, 7)
            .map((s) => s.offsetTop + s.offsetHeight * 0.91),
          end,
        ]
        lengths = [0]
        let d = 'M' + w * 0.43 + ' ' + start
        stops.slice(1).forEach((to, i) => {
          const from = stops[i],
            mid = i === 5 ? to - 45 : to - (to - from) * 0.17
          const x = w * (i % 2 ? 0.95 : 0.05),
            next = i === 6 ? w * 0.87 : w * (i % 2 ? 0.05 : 0.95)
          d += ` Q${x} ${from + 30} ${x} ${mid - 60} Q${x} ${mid} ${x + (next - x) * 0.15} ${mid} L${next - (next - x) * 0.17} ${mid} Q${next} ${mid} ${next} ${to}`
          path.setAttribute('d', d)
          lengths.push(path.getTotalLength())
        })
        path.setAttribute('d', d + ' l-23 -46 43 23 -48 8 33 -39 -5 54')
        total = path.getTotalLength()
      }
      function render() {
        const y = window.scrollY
        const leave = clamp(y / (h * 0.63)),
          arrive = clamp((end - y - innerHeight * 0.65) / (innerHeight * 0.63))
        document.querySelector<SVGUseElement>('.firstSeal')!.style.opacity =
          String(1 - clamp(leave * 10))
        document.querySelector<SVGUseElement>('.lastSeal')!.style.opacity =
          String(1 - clamp(arrive * 10))
        gang.forEach((g, i) => {
          const [x, t, r] = steps[i % 5],
            p = i < 5 ? leave : arrive
          g.style.transform = `translate(${x * p}% ,${t * p}%) rotate(${r * p}deg)`
          g.style.opacity = String(clamp(p * 10) * (1 - clamp((p - 0.6) * 2.5)))
        })
        top.style.setProperty('--shift', leave * 10 + '%')
        about.style.setProperty(
          '--pan',
          -22 *
            clamp((y + innerHeight - h) / (about.offsetHeight + innerHeight)) +
            '%',
        )
        const focus = clamp(
          (y + innerHeight - program.offsetTop) / (innerHeight * 0.63),
        )
        about.style.setProperty('--focus', String(focus))
        program.style.setProperty('--zoom', String(1 + (1 - focus) * 0.45))
        program.style.setProperty('--iris', 12 + focus * 67 + '%')
        const pos = y + Math.min(innerHeight * 0.76, h * 0.76)
        let i = stops.findIndex((v) => v > pos) - 1
        if (i < 0) {
          path.style.strokeDashoffset = pos < start ? '1' : '0'
          skater.hidden = true
          return
        }
        const travel = (pos - stops[i]) / (stops[i + 1] - stops[i])
        // Hold for the camera before crossing the next spread.
        const progress =
          i !== 1
            ? travel
            : travel < 0.35
              ? travel / 0.875
              : travel < 0.475
                ? 0.4
                : 0.4 + ((travel - 0.475) * 0.6) / 0.525
        const length = lengths[i] + progress * (lengths[i + 1] - lengths[i])
        const dist = length / total,
          pt = path.getPointAtLength(length)
        path.style.strokeDashoffset = String(1 - dist)
        skater.hidden = leave < 0.1 || arrive < 0.07
        const t = Math.round(progress * 32) / 32
        const jump = clamp((t - 0.52) * 3.1),
          lift = 4 * jump * (1 - jump)
        const pull = Math.sin(Math.PI * jump)
        const push = t < 0.48 ? Math.sin(t * 13) : 0
        const dir = i % 2 ? -1 : 1
        const fall = i === 2 ? Math.sin(Math.PI * clamp((t - 0.71) * 4)) : 0
        skater.style.setProperty('--fall', fall * 78 + 'deg')
        skater.style.setProperty('--roll', Math.round(length / 8) * 45 + 'deg')
        skater.style.transform = `translate(${pt.x}px,${pt.y - lift * skater.offsetWidth * 0.85}px) translate(-50%,-94%) scaleX(${dir})`
        legs[0].setAttribute(
          'd',
          `M44 50 Q${43 + pull * 21} ${67 - pull * 20} ${29 - push * 23} ${85 - push * push * 12 - pull * 8}`,
        )
        legs[1].setAttribute(
          'd',
          `M48 51 Q${70 + pull * 11} ${60 - pull * 14} 70 ${84 - pull * 11}`,
        )
        skater.style.setProperty(
          '--crouch',
          5 * Math.sin(t * 14) - pull * 8 + 'px',
        )
        skater.style.setProperty('--flip', (i % 2 ? jump * 360 : 0) + 'deg')
        skater.style.setProperty('--tilt', -25 * Math.sin(jump * 6.28) + 'deg')
      }
      layout()
      render()
      ScrollTrigger.create({
        onRefresh: () => {
          layout()
          render()
        },
        onUpdate: render,
      })
      return () => {
        gang.forEach((g) => g.removeAttribute('style'))
        document
          .querySelectorAll('.firstSeal,.lastSeal')
          .forEach((el) => el.removeAttribute('style'))
      }
    })
    return () => {
      media.revert()
      observer.disconnect()
      resize.disconnect()
    }
  }, [])
  return (
    <>
      <svg className="route" aria-hidden="true">
        <path
          ref={route}
          pathLength="1"
          strokeDasharray="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
      <button
        hidden
        className="rider"
        aria-label="Сделать флип"
        ref={rider}
        onClick={(e) =>
          e.currentTarget
            .querySelector('svg')
            ?.animate(
              [
                { translate: '0' },
                { translate: '0 -55px', rotate: '-16deg' },
                { translate: '0' },
              ],
              500,
            ) &&
          e.currentTarget
            .querySelector('.deck')
            ?.animate(
              [{ transform: 'rotateX(0)' }, { transform: 'rotateX(360deg)' }],
              500,
            )
        }
      >
        <svg
          viewBox="0 0 100 104"
          fill="none"
          stroke="black"
          strokeWidth="12"
          strokeLinecap="round"
        >
          <path />
          <path />
          <g className="body" fill="black">
            <ellipse
              cx="60"
              cy="14"
              rx="8"
              ry="10"
              strokeWidth="4"
              transform="rotate(25 60 14)"
            />
            <path d="M56 27Q37 34 39 52L52 55Z" />
            <path
              d="M49 32Q28 25 8 45M51 31Q68 48 93 38"
              strokeWidth="9"
              fill="none"
            />
          </g>
          <g className="deck" strokeWidth="7">
            <path d="M7 86Q14 96 87 90L95 85" />
            {[25, 76].map((x) => (
              <g key={x} className="wheel">
                <circle cx={x} cy="98" r="5" fill="#ffda38" strokeWidth="2" />
                <path d={'M' + x + ' 98l3 -2'} strokeWidth="2" />
              </g>
            ))}
          </g>
        </svg>
      </button>
    </>
  )
}
