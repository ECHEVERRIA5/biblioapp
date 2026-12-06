import { prestamosActivos } from '../domain/prestamos.js'
import { formatoFecha } from '../domain/fechas.js'
import Boton from './Boton.jsx'

export default function Prestamos({ datos, usuario, onCancelar }) {
  const activos = prestamosActivos(datos.prestamos, usuario)

  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">Mis préstamos</h2>
      {activos.length === 0 ? (
        <p className="text-sm text-gray-500">No tienes préstamos activos.</p>
      ) : (
        <ul className="space-y-3">
          {activos.map((p) => {
            const libro = datos.libros.find((l) => l.id === p.libroId)
            return (
              <li key={p.id} className="rounded-lg bg-tarjeta p-4 shadow">
                <p className="font-semibold">{libro.titulo}</p>
                <p className="text-sm">Devolución: {formatoFecha(p.vence)}</p>
                {onCancelar && (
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
      )}
    </section>
  )
}


