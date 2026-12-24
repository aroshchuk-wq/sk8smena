export interface Format {
  name: string
  duration: string
  dates: string[]
  price: string
  terms: string
}
export const formats: Format[] = [
  {
    name: 'Скейт-смена',
    duration: '5 дней',
    dates: [],
    price: '',
    terms:
      'Летом 2026 года смена стоила 35 000 ₽. В стоимость входили программа, трансфер и мерч. Питание и страховку оплачивали отдельно.',
  },
  {
    name: 'Скейт-викенд',
    duration: '2 дня',
    dates: [],
    price: '',
    terms: 'Условия участия и список включённых расходов уточняйте у команды.',
  },
]
export const archive = 'Лето 2026 · 1–5 и 22–26 июня, 6–10 июля, 3–7 августа'
