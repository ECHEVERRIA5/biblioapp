import { prestamosActivos } from '../domain/prestamos.js'
import { formatoFecha } from '../domain/fechas.js'
import Boton from './Boton.jsx' // NUEVO

export default function Prestamos({ datos, usuario, onCancelar }) { // NUEVO: onCancelar
  const activos = prestamosActivos(datos.prestamos, usuario)

  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">Mis préstamos</h2>
      <ul className="space-y-3">
        {activos.map((p) => {
          const libro = datos.libros.find((l) => l.id === p.libroId)
          return (
            <li key={p.id} className="rounded-lg bg-tarjeta p-4 shadow">
              <p className="font-semibold">{libro.titulo}</p>
              <p className="text-sm">Devolución: {formatoFecha(p.vence)}</p>
              {onCancelar && ( // NUEVO
                <div className="mt-3">
                  <Boton
                    variante="peligro"
                    onClick={() => onCancelar(p.id)}
                    aria-label={'Cancelar reserva de ' + libro.titulo}
                  >
                    Cancelar reserva
                  </Boton>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
