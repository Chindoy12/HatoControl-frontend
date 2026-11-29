import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useSesion } from '../App'
import { Mensaje } from '../componentes/piezas'
import { enviar } from '../servicios/ClienteApi'
import type { EventoSanitarioResponse } from '../tipos/dto'

// Pantallas P05 y P22: bienvenida y mostrarPendientes(). Los accesos están en el menú superior.
export function PaginaPanel() {
  const sesion = useSesion()
  const [pendientes, setPendientes] = useState<number | null>(null)

  useEffect(() => {
    enviar<EventoSanitarioResponse[]>({ metodo: 'GET', ruta: '/sanitario/pendientes' })
      .then((p) => setPendientes(p.length))
      .catch(() => setPendientes(null))
  }, [])

  const ganadero = sesion.rol === 'GANADERO'

  return (
    <main
      className="bienvenida"
      style={{
        backgroundColor: '#13392b',
        backgroundImage: 'linear-gradient(0deg, rgba(19,57,43,.9) 0%, rgba(19,57,43,.35) 55%, rgba(19,57,43,.1) 100%), url(/imagenes/finca.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="cuerpo" style={{ width: '100%' }}>
        <h1 style={{ color: '#fff', fontSize: 'clamp(30px, 5vw, 52px)', lineHeight: 1.1, letterSpacing: -1 }}>
          {ganadero ? `Bienvenido a tu finca, ${sesion.nombre}` : `Bienvenido a la finca ${sesion.nombreFinca}, ${sesion.nombre}`}
        </h1>
        <div style={{ color: '#e3eedd', fontSize: 18, marginTop: 10 }}>
          {ganadero ? `Finca ${sesion.nombreFinca}` : 'Cuenta de administrador'} · Usa el menú para registrar lo de hoy.
        </div>
        {pendientes !== null && (
          <Link to="/sanidad" style={{ textDecoration: 'none', display: 'inline-block', marginTop: 22 }}>
            {pendientes > 0 ? (
              <Mensaje tipo="info">Tienes {pendientes} {pendientes === 1 ? 'actividad sanitaria pendiente' : 'actividades sanitarias pendientes'}</Mensaje>
            ) : (
              <Mensaje tipo="ok">No hay actividades sanitarias vencidas</Mensaje>
            )}
          </Link>
        )}
      </div>
    </main>
  )
}
