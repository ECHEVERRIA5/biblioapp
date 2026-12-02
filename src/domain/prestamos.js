// Reglas de las actividades. Son funciones puras: reciben datos y devuelven
// un resultado, sin tocar la pantalla.

export function actividadesActivas(actividades, usuario) {
  return actividades.filter((a) => a.usuario === usuario)
}

export function agregarActividad(actividades, { titulo, fecha, usuario }) {
  const nuevo = {
    id: `A${Date.now()}`,
    titulo,
    fecha,
    usuario,
  }
  return [...actividades, nuevo]
}

export function quitarActividad(actividades, id) {
  return actividades.filter((a) => a.id !== id)
}
