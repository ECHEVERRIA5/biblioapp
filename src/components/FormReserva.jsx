import { useState } from 'react'
import Boton from './Boton.jsx'

export default function FormActividad({ onAgregar }) {
  const [titulo, setTitulo] = useState('')
  const [fecha, setFecha] = useState('')

  function enviar(e) {
    e.preventDefault()
    if (!titulo.trim()) return
    onAgregar({ titulo, fecha })
    setTitulo('')
    setFecha('')
  }

  return (
    <form onSubmit={enviar} className="mb-6 space-y-3 rounded-lg bg-tarjeta p-4 shadow">
      <h2 className="text-xl font-semibold">Agregar una actividad</h2>
      
      <div>
        <label htmlFor="titulo" className="block text-sm">
          Título
        </label>
        <input
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="min-h-11 w-full rounded-lg border border-primario/30 bg-tarjeta p-2"
        />
      </div>

      <div>
        <label htmlFor="fecha" className="block text-sm">
          Fecha
        </label>
        <input
          id="fecha"
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="min-h-11 w-full rounded-lg border border-primario/30 bg-tarjeta p-2"
        />
      </div>

      <Boton type="submit">Agregar actividad</Boton>
    </form>
  )
}
