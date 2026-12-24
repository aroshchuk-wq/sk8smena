import mark from './mark.svg?raw'

const glyph: Record<string, string> = {
  С: 'M63 3 Q7 -11 4 50 Q1 109 64 97 L61 73 Q28 83 30 49 Q31 17 61 28Z',
  К: 'M5 1L28 3 26 41 48 0 70 6 41 51 71 96 44 101 26 64 28 99 3 98Z',
  Е: 'M3 3L63 0 62 23 29 24 28 40 56 39 55 60 28 61 27 77 65 74 64 99 2 100Z',
  Й: 'M2 4L25 3 24 53 48 1 69 2 68 99 45 100 46 49 23 99 1 97Z M14 -15 Q37 -7 54 -19 L58 -7 Q35 5 10 -4Z',
  И: 'M2 4L25 3 24 53 48 1 69 2 68 99 45 100 46 49 23 99 1 97Z',
  Т: 'M0 2L69 0 70 26 47 25 46 100 20 99 23 26 0 28Z',
  М: 'M0 98L8 0 25 1 43 48 65 -1 79 1 86 99 61 98 60 55 42 94 27 55 23 101Z',
  Н: 'M3 1L26 0 27 37 45 36 44 2 69 1 67 99 43 100 45 60 26 61 27 98 2 100Z',
  А: 'M0 99L24 2 50 0 76 98 50 100 47 80 27 81 24 99Z M30 60L43 59 36 28Z',
  Г: 'M4 99L2 1 62 0 59 26 28 25 30 100Z',
  О: 'M36 0C86 -4 83 102 34 100C-12 99 -6 2 36 0Z M36 23C22 23 23 79 35 78C49 78 47 22 36 23Z',
  Р: 'M4 101L2 2C85 -13 87 69 28 70L29 98Z M28 22L28 49Q57 33 28 22Z',
  Д: 'M0 76L9 76 18 2 65 1 69 75 78 75 77 109 58 110 57 97 20 97 19 111 0 110Z M33 75L45 75 43 25 37 26Z',
  П: 'M3 100L2 2 68 0 70 99 43 100 45 23 26 24 28 98Z',
  Ш: 'M1 1L23 2 24 77 34 76 34 0 54 1 53 76 65 75 65 1 87 0 88 100 2 98Z',
  В: 'M4 99L2 2Q65 -9 63 26Q62 42 46 46C82 55 76 107 4 99Z M25 20L26 39Q50 27 25 20Z M26 58L27 80Q57 68 26 58Z',
  У: 'M0 4L25 1 37 41 49 0 72 3 36 102 11 96 25 68Z',
  Л: 'M0 98L16 2 59 0 72 99 47 100 38 24 34 24 25 100Z',
  З: 'M6 4Q68 -11 62 28Q61 43 46 48C82 62 65 112 1 98L3 74Q55 82 22 58L15 58 15 39Q60 20 6 26Z',
  Ы: 'M3 0L27 2 26 33C80 32 84 108 3 99Z M27 53L27 78Q51 72 27 53Z M69 1L91 0 92 100 69 99Z',
  Б: 'M3 0L61 1 60 23 26 23 26 35C84 32 83 108 3 99Z M27 54L27 78Q54 69 27 54Z',
  Я: 'M68 100L44 99 44 63 26 101 0 97 22 59C-12 43 2 -7 69 1Z M44 22L44 46Q14 36 44 22Z',
  Ю: 'M2 99L2 1 24 1 24 38 33 38C44 -26 102 -8 99 50C97 118 39 111 33 61L24 61 25 100Z M66 24C54 23 54 78 66 78C79 77 77 24 66 24Z',
  Ж: 'M0 5L22 1 40 41 39 1 61 0 60 40 79 0 102 5 76 50 103 97 78 101 60 62 61 100 39 99 40 61 23 101 0 96 26 50Z',
  Э: 'M4 2Q66 -9 66 50Q64 110 2 98L4 75Q35 80 39 60L15 60 17 41 39 40Q35 22 4 26Z',
  Ч: 'M3 1L27 0Q20 51 44 43L43 2 68 1 67 99 43 100 44 65Q-4 74 3 1Z',
  '?': 'M5 3C85 -13 78 47 45 55L42 68 20 68 20 41Q59 19 5 27Z M18 79L43 78 44 100 19 99Z',
  '!': 'M3 0L31 1 25 68 7 69Z M5 78L29 77 30 99 4 100Z',
  '-': 'M0 44L41 40 42 58 0 61Z',
}
const poster: Record<string, string> = {
  С: 'M63 40C73 -24 7 -8 3 55C-2 124 64 108 65 47L41 58C36 86 19 89 24 48C29 13 48 10 43 41Z',
  К: 'M3 2L27 0 23 40 51 -1 72 0 40 48 70 101 43 96 24 58 26 98 0 102Q10 51 3 2Z',
  Е: 'M64 0Q41 13 29 38L58 34 48 58 25 54Q31 72 47 76L66 59 51 102Q10 83 0 46Q21 9 64 0Z',
  Й: 'M2 96L9 -1 28 8 21 55 65 -1 69 99 44 97 49 47Z M26 -15L47 -20 36 -2Z',
  Т: 'M0 1L71 -1 66 23Q44 17 44 36L29 104 22 33Q21 19 0 24Z',
  В: 'M0 0Q96 -2 41 45Q108 63 1 101Q8 44 0 0Z M24 18L24 36Q52 24 24 18Z M24 57L24 76Q58 62 24 57Z',
  И: 'M3 99L6 3 27 0 21 56 67 0 69 99 43 97 49 51Z',
  Н: 'M5 0L25 5 25 39 48 33 51 2 70 0 64 100 41 95 45 56 23 62 23 99 0 101Z',
  Д: 'M0 80L12 78 46 -1 69 76 81 72 74 109 57 94 17 97 2 112Z M33 76L50 74 43 46Z',
}
export function Word({
  text,
  sharp = false,
}: {
  text: string
  sharp?: boolean
}) {
  let x = 0
  const letters = [...text].map((c, i) => {
    const start = x
    x +=
      (
        {
          М: 89,
          Ш: 91,
          Ж: 105,
          Ы: 96,
          Ю: 104,
          С: 68,
          Е: 68,
          А: 78,
          Г: 65,
          Д: 81,
          ' ': 28,
          '!': 34,
          '-': 46,
        } as Record<string, number>
      )[c] || 73
    return (
      <path
        key={i}
        d={(sharp && poster[c]) || glyph[c]}
        fillRule="evenodd"
        transform={`translate(${start} ${[2, -2, 1, -1, 2][i % 5]}) rotate(${[-3, 2, -1, 3, -2][i % 5]} 35 50) scale(1 ${[1, 0.996, 0.966, 1, 1.02][i % 5]})`}
      />
    )
  })
  return (
    <svg
      className="word"
      role="img"
      aria-label={text}
      viewBox={`-3 -4 ${x + 6} 111`}
      preserveAspectRatio="none"
    >
      <g>{letters}</g>
    </svg>
  )
}
export function Title({ lines }: { lines: string[] }) {
  return (
    <h2>
      {lines.map((line) => (
        <Word key={line} text={line} />
      ))}
    </h2>
  )
}
const poses = [
  [
    'translate(4 46) rotate(5)',
    'M36 22Q27 48 23 70M35 21Q45 50 62 68M34 22Q34 7 59 -4M36 24Q52 39 69 39',
  ],
  [
    'translate(67 1) rotate(14)',
    'M36 22Q30 49 11 63M34 27Q68 29 63 63M34 21Q10 16 -4 35M37 20Q49 22 81 15',
  ],
  [
    'translate(150 20) rotate(19)',
    'M36 22Q27 29 30 49L20 66M34 26Q47 27 61 66M34 21Q4 19 -11 4M37 20Q57 15 71 29',
  ],
  [
    'translate(137 111) rotate(-13)',
    'M36 26Q13 38 14 67M34 24Q42 55 61 67M34 21Q13 26 -6 22M37 20Q59 13 55 -9',
  ],
  [
    'translate(78 121) rotate(-5)',
    'M36 26Q18 49 18 68M34 24Q65 42 57 67M34 21Q17 12 9 -10M37 20Q65 26 84 19',
  ],
]
export function Gang({ end = false }: { end?: boolean }) {
  const id = end ? 'last' : 'first'
  return (
    <svg
      className="gang"
      viewBox="0 0 222 203"
      aria-label="Скейтеры SK8SMENA"
      role="img"
    >
      <path className={id + 'Seal'} d={mark.match(/ d="([^"]+)/)?.[1]} />
      {poses.map(([transform, d], i) => (
        <g key={i} className={id} opacity="0">
          <g transform={transform}>
            <ellipse
              cx="38"
              cy="10"
              rx="8"
              ry="11"
              transform="rotate(22 38 10)"
            />
            <path
              d="M37 24L33 38"
              stroke="black"
              strokeWidth="17"
              strokeLinecap="round"
            />
            <path
              d={d}
              fill="none"
              stroke="black"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 67Q12 76 65 71L75 65"
              fill="none"
              stroke="black"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="18" cy="76" r="3" />
            <circle cx="58" cy="76" r="3" />
          </g>
        </g>
      ))}
    </svg>
  )
}
export function Arrow() {
  return (
    <svg
      width="51"
      height="26"
      viewBox="0 0 51 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 15 Q26 11 47 13 M31 3L48 13 32 23" />
    </svg>
  )
}

export function Filmer() {
  return (
    <svg className="filmer" viewBox="0 0 310 184" aria-hidden="true">
      <g
        stroke="#11100d"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          fill="none"
          strokeWidth="16"
          d="M75 100Q40 114 57 153L88 163M65 98Q123 93 98 151L124 153M55 85Q111 96 128 53"
        />
        <ellipse cx="70" cy="82" rx="18" ry="31" transform="rotate(32 70 82)" />
        <ellipse cx="89" cy="40" rx="14" ry="18" transform="rotate(17 89 40)" />
        <g fill="#fffae6">
          <path d="M136 39L184 31 182 18 143 25Z M136 34L121 27 109 33 120 51 139 52Z M141 44L141 19 191 11 204 30 194 37 187 21 153 26 154 45Z" />
          <path d="M124 44L188 31 229 43 218 112 139 121 125 101Z" />
          <path d="M125 46L176 54 184 112 139 121 125 101Z M177 55L196 47" />
          <ellipse cx="219" cy="78" rx="42" ry="48" />
          <ellipse cx="226" cy="78" rx="37" ry="45" fill="#12110f" />
          <ellipse
            cx="227"
            cy="78"
            rx="26"
            ry="33"
            fill="#356982"
            stroke="#fff9de"
            strokeWidth="3"
          />
          <path d="M214 78Q215 56 231 55Q220 66 221 74Z" strokeWidth="1" />
          <circle
            className="light"
            cx="141"
            cy="63"
            r="6"
            fill="#f43119"
            strokeWidth="2"
          />
          <path
            d="M154 64L165 66M152 72L164 74M151 80L165 82M149 93L166 96M150 103L159 104"
            strokeWidth="3"
          />
        </g>
        <path fill="none" strokeWidth="13" d="M70 78Q98 142 156 112" />
        <path
          fill="none"
          d="M283 59L304 49M285 75L294 77M281 92L304 101M21 164Q39 177 130 164L148 155"
        />
        <circle cx="52" cy="177" r="4" />
        <circle cx="113" cy="173" r="4" />
      </g>
    </svg>
  )
}
