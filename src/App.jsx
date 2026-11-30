import { useState } from 'react'
import heroImg from './assets/hero-iquitos.jpg'
import apoyoImg from './assets/apoyo-cem.jpg'
import comunidadImg from './assets/iquitos-comunidad.jpg'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('alerta')
  const [apoyosCount, setApoyosCount] = useState(128)
  const [yaApoyo, setYaApoyo] = useState(false)
  const [filtroTipo, setFiltroTipo] = useState('todos')

  const sumarApoyo = () => {
    if (!yaApoyo) {
      setApoyosCount(prev => prev + 1)
      setYaApoyo(true)
    }
  }

  const tiposViolencia = [
    {
      id: 'psicologica',
      categoria: 'psicologica',
      icono: '🧠',
      titulo: 'Violencia Psicológica',
      descripcion: 'Causa daño emocional y disminuye la autoestima mediante insultos, humillaciones, amenazas y control sobre tus decisiones o vida cotidiana.',
      ejemplos: [
        'Revisar tu celular o redes sin permiso',
        'Burlarse de tu cuerpo o tu manera de expresarte',
        'Amenazar con abandonarte o hacerte daño',
        'Hacerte dudar de tu propia memoria o criterio (gaslighting)'
      ]
    },
    {
      id: 'fisica',
      categoria: 'fisica',
      icono: '✋',
      titulo: 'Violencia Física',
      descripcion: 'Cualquier acción involuntaria que cause dolor, daño o lesión corporal mediante el uso de la fuerza física, empujones o cualquier objeto.',
      ejemplos: [
        'Empujones, jaloneos de cabello o de brazos',
        'Bofetadas, pellizcos o golpes directos',
        'Arrojar objetos hacia ti durante discusiones',
        'Encerrarte o impedir que salgas de un espacio'
      ]
    },
    {
      id: 'sexual',
      categoria: 'sexual',
      icono: '🚫',
      titulo: 'Violencia Sexual',
      descripcion: 'Cualquier acto de naturaleza sexual no consentido, acoso callejero, tocamientos indebidos o imposición de relaciones sin tu voluntad plena.',
      ejemplos: [
        'Acoso verbal o silbidos denigrantes en las calles de Iquitos',
        'Tocamientos o acercamientos indebidos en el transporte o vía pública',
        'Obligarte o chantajearte para enviar fotos íntimas',
        'Exigir relaciones sexuales sin tu consentimiento'
      ]
    },
    {
      id: 'economica',
      categoria: 'economica',
      icono: '💼',
      titulo: 'Violencia Económica',
      descripcion: 'Restricción, control o negación de recursos económicos y bienes necesarios para tu bienestar, desarrollo educativo o el de tus hijos.',
      ejemplos: [
        'Impedirte estudiar, emprender o salir a trabajar',
        'Quitarte el dinero que ganas o controlar cada gasto',
        'Negar la manutención de los hijos como castigo',
        'Destruir o apropiarse de tus pertenencias o documentos'
      ]
    }
  ]

  const itemsViolentometro = {
    alerta: {
      colorClase: 'nivel-alerta',
      titulo: 'Nivel 1: ¡Ten Cuidado! La violencia suele empezar aquí',
      consejo: 'No normalices estas actitudes. Conversa con personas de confianza y pon límites firmes.',
      puntos: [
        'Bromas hirientes o con doble sentido que te hacen sentir mal',
        'Chantaje emocional para lograr lo que la otra persona quiere',
        'Ignorarte deliberadamente como castigo ("ley del hielo")',
        'Celos disfrazados de "preocupación" o amor',
        'Monitorear tus horarios, amistades y salidas'
      ]
    },
    reacciona: {
      colorClase: 'nivel-reacciona',
      titulo: 'Nivel 2: ¡Reacciona! La situación está escalando',
      consejo: 'Estas acciones ya son agresiones directas. Acude al CEM o comunícate con la Línea 100.',
      puntos: [
        'Destruir o romper objetos durante momentos de cólera',
        'Manosear o tocar sin consentimiento',
        'Controlar tu dinero o prohibirte salir con tu familia',
        'Empujones, jaloneos y caricias agresivas',
        'Amenazas verbales sobre quitarte a tus hijos o dañarte'
      ]
    },
    urgente: {
      colorClase: 'nivel-urgente',
      titulo: 'Nivel 3: ¡Alerta Roja! Tu integridad o tu vida están en riesgo',
      consejo: 'Pide auxilio de inmediato. Llama al 100 o al 105 o acude a la comisaría más cercana.',
      puntos: [
        'Golpes, bofetadas, patadas o heridas visibles',
        'Amenazas de muerte directas hacia ti o tus seres queridos',
        'Forzar o violentar relaciones sexuales',
        'Uso de armas u objetos para intimidar',
        'Encierro forzado y privación de la libertad'
      ]
    }
  }

  const tiposMostrados = filtroTipo === 'todos' 
    ? tiposViolencia 
    : tiposViolencia.filter(t => t.categoria === filtroTipo)

  return (
    <div className="app-container">
      {/* Navegación */}
      <header className="navbar">
        <div className="nav-content">
          <div className="brand">
            <span className="brand-icon">💜</span>
            <div>
              <span className="brand-name">La Violencia en Iquitos</span>
              <span className="brand-sub">Por Las Chicas Poderosas</span>
            </div>
          </div>
          <nav className="nav-links">
            <a href="#inicio">Inicio</a>
            <a href="#iquitos">Realidad Iquitos</a>
            <a href="#tipos">Tipos</a>
            <a href="#violentometro">Violentómetro</a>
            <a href="#ayuda">Centros de Ayuda</a>
            <a href="tel:100" className="nav-cta">
              📞 Línea 100
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section con imagen integrada */}
      <section id="inicio" className="hero-section">
        <div className="hero-container">
          <div className="hero-text-col">
            <div className="hero-badge">
              <span>🛡️ Alza la voz por una Amazonía sin violencia</span>
            </div>
            <h1 className="hero-title">
              Juntas y juntos construimos un <span className="highlight-text">Iquitos seguro</span>, justo y libre de miedo
            </h1>
            <p className="hero-description">
              La violencia no es costumbre ni destino. Desde el corazón de Loreto, brindamos información,
              herramientas de detección temprana y los canales oficiales de ayuda para que ninguna mujer,
              niña o familia se sienta sola.
            </p>

            <div className="hero-actions">
              <a href="#ayuda" className="btn-primary">
                🚨 Necesito Ayuda Ahora
              </a>
              <a href="#violentometro" className="btn-secondary">
                📊 Medir Señales de Riesgo
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <span className="stat-num">100</span>
                <span className="stat-desc">Línea gratuita 24h y confidencial</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">4</span>
                <span className="stat-desc">Distritos clave (Maynas, Belén, Punchana, San Juan)</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">100%</span>
                <span className="stat-desc">Apoyo gratuito en el CEM</span>
              </div>
            </div>
          </div>

          <div className="hero-image-col">
            <div className="image-frame">
              <img 
                src={heroImg} 
                alt="Mujeres y jóvenes de Iquitos unidas en solidaridad contra la violencia" 
                className="hero-main-img"
              />
              <div className="image-caption">
                <span>💜 Las Chicas Poderosas • Por una vida sin violencia en Loreto</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contexto en Iquitos con imagen comunitaria */}
      <section id="iquitos" className="section-container bg-soft">
        <div className="section-header">
          <span className="section-tag">Nuestra Realidad Local</span>
          <h2>La Situación en Iquitos y Loreto</h2>
          <p>
            Vivir en la cuenca amazónica presenta desafíos únicos: grandes distancias fluviales, 
            creencias tradicionales y barreras de acceso a la justicia que debemos transformar juntas.
          </p>
        </div>

        {/* Feature visual con imagen de comunidad */}
        <div className="feature-community-card">
          <div className="feature-img-wrapper">
            <img 
              src={comunidadImg} 
              alt="Comunidad unida en Iquitos a orillas del río por la paz" 
              className="feature-img"
            />
          </div>
          <div className="feature-text-wrapper">
            <span className="feature-badge">Unión Comunitaria</span>
            <h3>Tejiendo redes de protección en los barrios y caseríos</h3>
            <p>
              En la selva amazónica, la solidaridad vecinal es clave. Ante las dificultades de transporte
              fluvial o lejanía de las autoridades, una comunidad informada y organizada puede alertar,
              acompañar y salvar vidas frente a cualquier situación de violencia familiar.
            </p>
            <div className="feature-points">
              <div className="point-item">
                <span className="point-icon">🤝</span>
                <span>Acompañamiento a víctimas sin juzgar</span>
              </div>
              <div className="point-item">
                <span className="point-icon">📢</span>
                <span>Denuncia comunitaria y oportuna</span>
              </div>
            </div>
          </div>
        </div>

        <div className="iquitos-grid">
          <div className="iquitos-card">
            <div className="card-icon-bubble">🌊</div>
            <h3>Aislamiento y Conectividad Fluvial</h3>
            <p>
              A lo largo de los ríos Amazonas, Nanay e Itaya, denunciar a tiempo es un reto por la distancia.
              Por eso es fundamental conocer los números de emergencia y no dejar a nadie aislada.
            </p>
          </div>

          <div className="iquitos-card">
            <div className="card-icon-bubble">💬</div>
            <h3>Derribando Mitos y Silencios</h3>
            <p>
              Ideas como "quien te quiere te aporrea" o "los problemas de pareja se quedan en casa"
              perpetúan el abuso. Reconocer que ninguna agresión es justificable es el primer paso.
            </p>
          </div>

          <div className="iquitos-card">
            <div className="card-icon-bubble">✊</div>
            <h3>El Poder de la Juventud</h3>
            <p>
              Como estudiantes y ciudadanas, el grupo <strong>Las Chicas Poderosas</strong> cree
              firmemente en la educación, la empatía y la sororidad como motores para transformar nuestra ciudad.
            </p>
          </div>
        </div>
      </section>

      {/* Tipos de Violencia */}
      <section id="tipos" className="section-container">
        <div className="section-header">
          <span className="section-tag">Educación y Detección</span>
          <h2>Identifica las Formas de Violencia</h2>
          <p>
            La agresión no siempre deja marcas visibles. Conoce cómo se manifiesta para poder frenarla a tiempo.
          </p>

          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filtroTipo === 'todos' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('todos')}
            >
              Todos
            </button>
            <button 
              className={`filter-btn ${filtroTipo === 'psicologica' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('psicologica')}
            >
              Psicológica
            </button>
            <button 
              className={`filter-btn ${filtroTipo === 'fisica' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('fisica')}
            >
              Física
            </button>
            <button 
              className={`filter-btn ${filtroTipo === 'sexual' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('sexual')}
            >
              Sexual
            </button>
            <button 
              className={`filter-btn ${filtroTipo === 'economica' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('economica')}
            >
              Económica
            </button>
          </div>
        </div>

        <div className="tipos-grid">
          {tiposMostrados.map(tipo => (
            <div key={tipo.id} className="tipo-card">
              <div className="tipo-header">
                <span className="tipo-icon">{tipo.icono}</span>
                <div>
                  <span className="tipo-tag-lila">Forma de Violencia</span>
                  <h3>{tipo.titulo}</h3>
                </div>
              </div>
              <p className="tipo-desc">{tipo.descripcion}</p>
              <div className="tipo-ejemplos">
                <h4>Señales y manifestaciones:</h4>
                <div className="cuadritos-container">
                  {tipo.ejemplos.map((ej, index) => (
                    <div key={index} className="cuadrito-alerta">
                      <span className="cuadrito-icono">💜</span>
                      <span>{ej}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Violentómetro Interactivo */}
      <section id="violentometro" className="section-container bg-soft">
        <div className="section-header">
          <span className="section-tag">Herramienta Interactiva</span>
          <h2>El Violentómetro</h2>
          <p>
            Selecciona cada nivel para evaluar la gravedad de una relación o situación. La violencia suele ser progresiva.
          </p>
        </div>

        <div className="violentometro-box">
          <div className="tabs-container">
            <button 
              className={`tab-btn tab-alerta ${activeTab === 'alerta' ? 'active' : ''}`}
              onClick={() => setActiveTab('alerta')}
            >
              ⚠️ 1. ¡Ten Cuidado!
            </button>
            <button 
              className={`tab-btn tab-reacciona ${activeTab === 'reacciona' ? 'active' : ''}`}
              onClick={() => setActiveTab('reacciona')}
            >
              ⚡ 2. ¡Reacciona!
            </button>
            <button 
              className={`tab-btn tab-urgente ${activeTab === 'urgente' ? 'active' : ''}`}
              onClick={() => setActiveTab('urgente')}
            >
              🚨 3. ¡Alerta Roja!
            </button>
          </div>

          <div className={`tab-content ${itemsViolentometro[activeTab].colorClase}`}>
            <h3>{itemsViolentometro[activeTab].titulo}</h3>
            <p className="tab-consejo">{itemsViolentometro[activeTab].consejo}</p>
            <ul className="tab-list">
              {itemsViolentometro[activeTab].puntos.map((punto, idx) => (
                <li key={idx}>
                  <span className="check-bullet">✓</span>
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Directorio de Ayuda en Iquitos con imagen de orientación y apoyo */}
      <section id="ayuda" className="section-container">
        <div className="section-header">
          <span className="section-tag">Rutas de Atención en Iquitos</span>
          <h2>¿Dónde pedir ayuda o denunciar?</h2>
          <p>
            No estás sola. En Iquitos existen instituciones públicas obligadas por ley a brindarte
            protección, orientación y refugio de forma inmediata.
          </p>
        </div>

        {/* Banner destacado con imagen de apoyo psicológico/legal */}
        <div className="support-banner-card">
          <div className="support-banner-img">
            <img 
              src={apoyoImg} 
              alt="Atención y orientación profesional en el Centro de Emergencia Mujer" 
              className="support-img"
            />
          </div>
          <div className="support-banner-content">
            <span className="support-tag">Atención Profesional Gratuita</span>
            <h3>Encuentra un espacio seguro, sin juzgar y totalmente confidencial</h3>
            <p>
              Tanto en la <strong>Línea 100</strong> como en los <strong>Centros de Emergencia Mujer (CEM)</strong> 
              de Maynas, Iquitos, Belén y Punchana, serás recibida por psicólogas, abogadas y trabajadoras
              sociales capacitadas para acompañarte a cada paso.
            </p>
            <div className="support-actions">
              <a href="tel:100" className="btn-call-100">
                📞 Llamar gratis a la Línea 100
              </a>
              <a href="https://chat100.mimp.gob.pe" target="_blank" rel="noreferrer" className="btn-chat-100">
                💬 Abrir Chat 100 Virtual
              </a>
            </div>
          </div>
        </div>

        <div className="contactos-grid">
          <div className="contacto-card destacado">
            <div className="contacto-badge">Gratuito • 24 Horas</div>
            <h3>Línea 100 (MIMP)</h3>
            <p>Servicio telefónico nacional gratuito de orientación, consejería psicológica y soporte legal.</p>
            <div className="contacto-detalle">
              <span>📞 Marca al <strong>100</strong> desde cualquier celular o fijo</span>
            </div>
            <a href="tel:100" className="btn-contacto">Llamar a Línea 100</a>
          </div>

          <div className="contacto-card">
            <div className="contacto-badge">Atención Presencial</div>
            <h3>Centro Emergencia Mujer (CEM)</h3>
            <p>Servicios multidisciplinarios con abogadas/os, psicólogas/os y trabajadoras/es sociales en Maynas.</p>
            <div className="contacto-detalle">
              <span>📍 <strong>CEM Iquitos:</strong> Calle Morona N° 174 (Comisaría Iquitos)</span>
              <span>📍 <strong>CEM Maynas:</strong> Atención distrital en Belén, Punchana y San Juan</span>
            </div>
            <a href="https://www.gob.pe/mimp" target="_blank" rel="noreferrer" className="btn-contacto outline">
              Más información MIMP
            </a>
          </div>

          <div className="contacto-card">
            <div className="contacto-badge">Denuncias Inmediatas</div>
            <h3>Policía Nacional del Perú (PNP)</h3>
            <p>Toda comisaría tiene la obligación de recibir tu denuncia de violencia familiar de manera inmediata.</p>
            <div className="contacto-detalle">
              <span>🚨 <strong>Central de Emergencia:</strong> 105</span>
              <span>📍 Comisarías: Iquitos, Moronacocha, Punchana, 9 de Octubre</span>
            </div>
            <a href="tel:105" className="btn-contacto outline">Llamar al 105</a>
          </div>

          <div className="contacto-card">
            <div className="contacto-badge">Digital y Confidencial</div>
            <h3>Chat 100</h3>
            <p>Orientación virtual en tiempo real por especialistas del Ministerio de la Mujer y Poblaciones Vulnerables.</p>
            <div className="contacto-detalle">
              <span>💻 Acceso seguro desde tu navegador o smartphone</span>
            </div>
            <a 
              href="https://chat100.mimp.gob.pe" 
              target="_blank" 
              rel="noreferrer" 
              className="btn-contacto outline"
            >
              Ir a Chat 100
            </a>
          </div>
        </div>
      </section>

      {/* Muro de Solidaridad */}
      <section className="solidaridad-section">
        <div className="solidaridad-card">
          <h2>Suma tu compromiso por un Iquitos sin violencia</h2>
          <p>
            Cada persona que alza la voz rompe el ciclo de violencia y ayuda a que más víctimas
            encuentren el valor para buscar apoyo.
          </p>

          <div className="apoyo-interactivo">
            <button 
              onClick={sumarApoyo} 
              className={`btn-apoyo ${yaApoyo ? 'apoyado' : ''}`}
              disabled={yaApoyo}
            >
              {yaApoyo ? '💜 ¡Gracias por tu compromiso!' : '💜 Me comprometo a decir ¡Basta!'}
            </button>
            <p className="apoyo-contador">
              <strong>{apoyosCount}</strong> personas en Loreto ya se han sumado a esta causa.
            </p>
          </div>
        </div>
      </section>

      {/* Frase Motivadora en Color Rosado con Flores de Colores */}
      <section className="frase-motivadora-section">
        <div className="frase-motivadora-card">
          <div className="flores-guirnalda top">
            <span className="flor-animada" title="Flor rosada">🌸</span>
            <span className="flor-animada" title="Girasol">🌻</span>
            <span className="flor-animada" title="Flor roja">🌹</span>
            <span className="flor-animada" title="Flor amarilla">🌼</span>
            <span className="flor-animada" title="Tulipán">🌷</span>
            <span className="flor-animada" title="Flor tropical">🌺</span>
            <span className="flor-animada" title="Ramillete de flores">💐</span>
          </div>

          <div className="frase-insignia">
            <span>🌸 Frase de Esperanza y Valentía 🌸</span>
          </div>

          <blockquote className="frase-principal">
            “Tu voz tiene un poder infinito, tu vida es valiosa y tu futuro florece sin miedo.
            En cada rincón de Iquitos florecemos juntas con amor propio, dignidad y libertad.”
          </blockquote>

          <p className="frase-autor">
            💐 <span>Las Chicas Poderosas • Por una vida libre de violencia en nuestra Amazonía</span> 🌺
          </p>

          <div className="flores-guirnalda bottom">
            <span className="flor-animada" title="Ramillete de flores">💐</span>
            <span className="flor-animada" title="Flor tropical">🌺</span>
            <span className="flor-animada" title="Tulipán">🌷</span>
            <span className="flor-animada" title="Flor amarilla">🌼</span>
            <span className="flor-animada" title="Flor roja">🌹</span>
            <span className="flor-animada" title="Girasol">🌻</span>
            <span className="flor-animada" title="Flor rosada">🌸</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>💜 La Violencia en Iquitos</h3>
            <p>Una iniciativa de concientización social escolar y comunitaria.</p>
            <span className="autor-tag">Creado con dedicación por <strong>Las Chicas Poderosas</strong></span>
          </div>

          <div className="footer-links">
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#iquitos">Realidad en Loreto</a></li>
              <li><a href="#tipos">Tipos de Violencia</a></li>
              <li><a href="#violentometro">Violentómetro</a></li>
              <li><a href="#ayuda">Directorio de Ayuda</a></li>
            </ul>
          </div>

          <div className="footer-alerta">
            <h4>Importante</h4>
            <p>
              Si te encuentras en una situación de peligro inminente o requieres auxilio policial urgente, 
              llama al <strong>105</strong> o a la <strong>Línea 100</strong> de inmediato.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Proyecto Escolar / Comunitario "Las Chicas Poderosas" • Iquitos, Perú.</p>
        </div>
      </footer>
    </div>
  )
}

export default App