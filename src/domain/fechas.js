const MS_DIA = 86_400_000

function aUTC(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1, d))
}

export function hoyISO() {
  const d = new Date()
  const a = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${a}-${m}-${dia}`
}

export function diasEntre(desdeISO, hastaISO) {
  return Math.round((aUTC(hastaISO) - aUTC(desdeISO)) / MS_DIA)
}

export function sumarDias(iso, dias) {
  const f = aUTC(iso)
  f.setUTCDate(f.getUTCDate() + dias)
  return f.toISOString().slice(0, 10)
}

export function formatoFecha(iso) {
  const [a, m, d] = iso.split('-')
  return `${d}/${m}/${a}`
}
