const full = import.meta.glob('./assets/images/*.webp', { eager: true, import: 'default' })
const thumbs = import.meta.glob('./assets/images/t/*.webp', { eager: true, import: 'default' })

const byName = (files) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]))

export const IMG = byName(full)
export const TH = byName(thumbs)
