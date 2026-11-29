import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Icono, Marca, type NombreIcono } from '../componentes/piezas'

const VENTAJAS: [NombreIcono, string, string][] = [
  ['doc', 'Adiós al cuaderno', 'La historia de cada animal queda guardada y la encuentras en segundos, aunque cambie quien la anota.'],
  ['jeringa', 'No se te pasa una vacuna', 'El sistema te recuerda las vacunas y tratamientos que vienen y los que ya están vencidos.'],
  ['leche', 'Sabes cuánto produce cada vaca', 'Promedios de leche por semana, por mes o por parto, para decidir con datos.'],
  ['bascula', 'Ves si tus animales ganan peso', 'Cada pesaje se compara con el anterior, para saber quién va bien y quién no.'],
  ['personas', 'Tu equipo te ayuda', 'Crea cuentas para quienes trabajan en tu finca; cada uno ve solo lo que le corresponde.'],
  ['grafica', 'Todo en un resumen', 'Un tablero con el estado de tu hato, desde el celular o el computador.'],
]

const SEGUNDOS_POR_VENTAJA = 6

// Pantalla P01: irAIngreso() e irARegistro().
export function PaginaInicio() {
  return (
    <section className="banner fondo-foto fondo-inicio portada">
      <div className="cuerpo portada-contenido">
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28, minHeight: 56 }}>
          <Marca claro tam={22} />
          <div style={{ flex: 1 }} />
          <Link to="/ingresar" className="btn lima chico">
            Ingresar
          </Link>
        </nav>
        <div className="portada-filas">
          <div style={{ flex: '1 1 480px', maxWidth: 640 }}>
            <div style={{ color: '#9bcb3c', fontWeight: 700, fontSize: 15, letterSpacing: 1 }}>GESTIÓN Y CONTROL GANADERO</div>
            <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 5vw, 58px)', lineHeight: 1.08, letterSpacing: -1.5, marginTop: 14 }}>
              Toda la información de tu hato, en un solo lugar.
            </h1>
            <p style={{ color: '#e3eedd', fontSize: 18, lineHeight: 1.55, marginTop: 20 }}>
              HatoControl es la libreta de tu finca, pero en el celular o el computador. Anotas tus animales, sus vacunas, sus pesos,
              sus partos y la leche de cada día, y el sistema hace las cuentas por ti.
            </p>
            <div className="fila" style={{ marginTop: 34, gap: 14 }}>
              <Link to="/registro" className="btn amar" style={{ height: 52, padding: '0 30px', fontSize: 15 }}>
                Registrar mi finca
              </Link>
              <Link to="/ingresar" className="btn borde" style={{ height: 52, padding: '0 30px', fontSize: 15, background: 'transparent', color: '#fff', borderColor: '#fff' }}>
                Ya tengo cuenta
              </Link>
            </div>
          </div>
          <Ventajas />
        </div>
      </div>
    </section>
  )
}

// Las ventajas pasan de una en una cada 6 segundos, con un cambio suave.
function Ventajas() {
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const reloj = setInterval(() => setActual((i) => (i + 1) % VENTAJAS.length), SEGUNDOS_POR_VENTAJA * 1000)
    return () => clearInterval(reloj)
  }, [])

  return (
    <div className="ventajas" aria-live="polite">
      <div className="ventajas-titulo">¿Qué ganas con HatoControl?</div>
      <div className="ventajas-marco">
        {VENTAJAS.map(([icono, titulo, texto], i) => (
          <div key={titulo} className={`ventaja vidrio${i === actual ? ' activa' : ''}`} aria-hidden={i !== actual}>
            <div className="ico" style={{ width: 56, height: 56, background: 'rgba(155, 203, 60, 0.25)' }}>
              <Icono nombre={icono} color="#c9f27a" tam={28} />
            </div>
            <h2 style={{ marginTop: 18 }}>{titulo}</h2>
            <div className="sub" style={{ fontSize: 16, lineHeight: 1.5 }}>{texto}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
