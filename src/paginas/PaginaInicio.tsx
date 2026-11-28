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

// Pantalla P01: irAIngreso() e irARegistro().
export function PaginaInicio() {
  return (
    <>
      <section
        className="banner"
        style={{
          minHeight: 600,
          paddingBottom: 60,
          backgroundImage: 'linear-gradient(100deg, rgba(19,57,43,.92) 0%, rgba(19,57,43,.78) 45%, rgba(19,57,43,.25) 100%), url(/imagenes/ganado.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="cuerpo" style={{ paddingTop: 20, position: 'relative', zIndex: 2 }}>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 28, minHeight: 56 }}>
            <Marca claro tam={22} />
            <div style={{ flex: 1 }} />
            <Link to="/ingresar" className="btn lima chico">
              Ingresar
            </Link>
          </nav>
          <div style={{ maxWidth: 640, marginTop: 70 }}>
            <div style={{ color: '#9bcb3c', fontWeight: 700, fontSize: 15, letterSpacing: 1 }}>GESTIÓN Y CONTROL GANADERO</div>
            <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 5vw, 54px)', lineHeight: 1.08, letterSpacing: -1.5, marginTop: 14 }}>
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
        </div>
      </section>
      <section className="cuerpo">
        <h1 style={{ textAlign: 'center' }}>
          ¿Qué ganas con <span style={{ color: '#2f9e52' }}>HatoControl</span>?
        </h1>
        <div className="rejilla" style={{ marginTop: 30 }}>
          {VENTAJAS.map(([icono, titulo, texto]) => (
            <div key={titulo} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div className="ico">
                <Icono nombre={icono} />
              </div>
              <div>
                <h3>{titulo}</h3>
                <div className="sub">{texto}</div>
              </div>
            </div>
          ))}
        </div>
        <p className="ayuda" style={{ textAlign: 'center', marginTop: 28 }}>
          Foto de ganado en Úmbita, Boyacá: Gabriela Ríos (Unsplash).
        </p>
      </section>
    </>
  )
}
