import { WA, PROPS } from './data'

export const wa = (message) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`

export const campName = (id) =>
  id === 'both' ? 'Both camps' : PROPS.find((p) => p.id === id).name.replace('Wild Water Creek ', '')
