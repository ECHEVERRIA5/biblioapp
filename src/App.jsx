import { useState } from 'react'
import { cargar, guardar, borrar } from './data/storage.js'
import { agregarActividad, quitarActividad } from './domain/prestamos.js'
import Boton from './components/Boton.jsx'
import FormReserva from './components/FormReserva.jsx'
import Prestamos from './components/Prestamos.jsx'

const USUARIO = 'ana'

const EJEMPLOS = [
  { id: 'A1', titulo: 'Inglés pre-intermedio', fecha: '2026-12-11', usuario: 'ana' },
  { id: 'A2', titulo: 'Práctica de redes', fecha: '2026-12-15', usuario: 'ana' },
]

export default function App() {
  const [actividades, setActividades] = useState(() => cargar('actividades', EJEMPLOS))
  const datos = { actividades }

  function actualizar(lista) {
    setActividades(lista)
    guardar('actividades', lista)
  }

  function agregar({ titulo, fecha }) {
    actualizar(agregarActividad(actividades, { titulo, fecha, usuario: USUARIO }))
  }

  function cancelar(id) {
    actualizar(quitarActividad(actividades, id))
  }

  function restablecer() {
    borrar('actividades')
    setActividades(EJEMPLOS)
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-fondo text-texto">
      <header className="bg-primario p-4 text-fondo">
        <h1 className="text-xl font-bold">Campus+</h1>
      </header>
      <main className="flex-1 p-4">
        <FormReserva onAgregar={agregar} />
        <Prestamos datos={datos} usuario={USUARIO} onCancelar={cancelar} />
        <div className="mt-6">
          <Boton variante="suave" onClick={restablecer}>
            Restablecer datos de ejemplo
          </Boton>
        </div>
      </main>
    </div>
  )
}



