import { actividadesActivas } from '../domain/prestamos.js'
import { formatoFecha } from '../domain/fechas.js'
import Boton from './Boton.jsx'

export default function Prestamos({ datos, usuario, onCancelar }) {
  const activas = actividadesActivas(datos.actividades, usuario)

  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">Mis actividades</h2>
      <ul className="space-y-3">
        {activas.map((a) => (
          <li key={a.id} className="rounded-lg bg-tarjeta p-4 shadow">
            <p className="font-semibold">{a.titulo}</p>
            {a.fecha && (
              <p className="text-sm">Fecha: {formatoFecha(a.fecha)}</p>
            )}
            {onCancelar && (
              <div className="mt-3">
                <Boton
                  variante="peligro"
                  onClick={() => onCancelar(a.id)}
                  aria-label={'Quitar actividad ' + a.titulo}
                >
                  Quitar actividad
                </Boton>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

