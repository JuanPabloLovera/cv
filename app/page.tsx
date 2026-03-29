const expertise = [
  'Operación crítica y continuidad de servicio',
  'Troubleshooting avanzado y soporte L3',
  'Observabilidad, análisis de logs y diagnóstico técnico',
  'Automatización operativa con scripting, jobs y Crontab'
];

const metrics = [
  { label: 'Años de experiencia', value: '+12' },
  { label: 'Entornos de alta criticidad', value: 'L3' },
  { label: 'Foco actual', value: 'IA + Automatización' },
  { label: 'Base técnica', value: 'Linux · SQL · Observabilidad' }
];

const cases = [
  {
    title: 'Estabilización de operación crítica',
    context:
      'Intervención en servicios sensibles con alta presión operativa, necesidad de diagnóstico rápido y coordinación entre áreas.',
    action:
      'Análisis técnico estructurado, revisión de logs, validación de hipótesis, correlación operativa y ordenamiento de acciones.',
    result:
      'Mayor velocidad para aislar causas probables, reducir fricción operativa y recuperar control sobre la continuidad del servicio.'
  },
  {
    title: 'Automatización de tareas repetitivas',
    context:
      'Procesos manuales con riesgo de error, alta dependencia humana y ejecución inconsistente.',
    action:
      'Estandarización operativa mediante scripting, jobs programados y Crontab, con controles básicos de validación y seguimiento.',
    result:
      'Menor carga manual, mejor consistencia de ejecución y reducción del error operativo evitable.'
  },
  {
    title: 'IA aplicada a análisis técnico',
    context:
      'Escenarios con alta ambigüedad, mucho ruido y necesidad de acelerar razonamiento técnico sin perder criterio.',
    action:
      'Uso de IA como apoyo para estructurar hipótesis, resumir señales relevantes y acelerar la exploración de causas.',
    result:
      'Mejor capacidad para ordenar la complejidad, responder con claridad y transformar información dispersa en decisiones técnicas útiles.'
  }
];

const stacks = [
  {
    title: 'Observabilidad',
    items: ['Dynatrace', 'Splunk', 'Cacti', 'Monitoreo', 'Análisis de logs']
  },
  {
    title: 'Sistemas y soporte',
    items: ['Linux', 'Windows Server', 'Active Directory', 'Soporte L2/L3', 'Troubleshooting']
  },
  {
    title: 'Datos y plataformas',
    items: ['PostgreSQL', 'SQL Server', 'Qlik', 'SAP S/4HANA', 'SWIFT']
  },
  {
    title: 'Automatización',
    items: ['Bash', 'Jenkins', 'Crontab', 'VBA', 'Estandarización operativa']
  }
];

const timeline = [
  {
    period: '2022 — Actualidad',
    role: 'Analista / soporte técnico senior',
    description:
      'Enfoque en continuidad operativa, resolución de incidentes complejos, análisis técnico y soporte a procesos críticos.'
  },
  {
    period: '2018 — 2022',
    role: 'Especialista de soporte y operación',
    description:
      'Experiencia en plataformas empresariales, diagnóstico de fallas, coordinación operativa y mejora de estabilidad.'
  },
  {
    period: '2013 — 2018',
    role: 'Base técnica y crecimiento profesional',
    description:
      'Consolidación en infraestructura, soporte, sistemas, atención de incidentes y disciplina operativa.'
  }
];

const contacts = {
  email: 'tu-correo@ejemplo.com',
  whatsapp: 'https://wa.me/56900000000',
  cvText: 'Agrega tu PDF real dentro de /public y cambia este botón.'
};

function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Juan Pablo Lovera Romero',
    jobTitle: 'Consultor senior en IA aplicada, automatización y operación crítica',
    description:
      'Perfil orientado a soporte L3, observabilidad, troubleshooting avanzado, automatización e IA aplicada al análisis técnico.',
    email: contacts.email,
    knowsAbout: [
      'Operación crítica',
      'Troubleshooting',
      'Observabilidad',
      'Linux',
      'SQL',
      'Automatización',
      'Crontab',
      'IA aplicada'
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="pill">IA aplicada, automatización y operación crítica</div>
            <h1>Juan Pablo Lovera Romero</h1>
            <p className="lead">
              Consultor senior orientado a destrabar incidentes complejos, estabilizar servicios sensibles y convertir fricción operativa en soluciones ejecutables.
            </p>
            <p className="supporting-text">
              Trabajo donde la continuidad no es negociable y el criterio técnico importa. Integro observabilidad, troubleshooting, automatización e IA para ordenar la complejidad y acelerar decisiones útiles.
            </p>

            <div className="cta-row">
              <a className="button primary" href={contacts.whatsapp} target="_blank" rel="noreferrer">
                Contactar
              </a>
              <a className="button secondary" href={`mailto:${contacts.email}`}>
                Escribir correo
              </a>
              <a className="button ghost" href="#publicacion">
                Ajustar antes de publicar
              </a>
            </div>

            <div className="expertise-grid">
              {expertise.map((item) => (
                <article key={item} className="mini-card">
                  <span className="mini-icon" aria-hidden="true">
                    ✓
                  </span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="summary-card" aria-label="Resumen ejecutivo">
            <div className="profile-mark">JP</div>
            <p className="summary-label">Resumen ejecutivo</p>
            <h2>Perfil orientado a resultado real</h2>
            <div className="metric-grid">
              {metrics.map((metric) => (
                <div key={metric.label} className="metric-box">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <p className="summary-note">
              Profesional senior con experiencia en soporte avanzado, operación crítica, automatización y uso práctico de IA para análisis técnico. Foco en claridad, criterio y ejecución.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Propuesta de valor"
            title="Qué resuelvo"
            description="No vendo discurso técnico. Entro donde hay complejidad real, incertidumbre operativa y necesidad de ordenar el problema con criterio, velocidad y foco en continuidad."
          />
          <div className="three-col-grid">
            <article className="card">
              <h3>Diagnóstico bajo presión</h3>
              <p>
                Capacidad para estructurar problemas complejos, separar señal de ruido y acelerar hipótesis con base operativa y ejecución disciplinada.
              </p>
            </article>
            <article className="card">
              <h3>Puente entre áreas</h3>
              <p>
                Traducción entre lenguaje técnico, prioridades operativas y necesidad de ejecución concreta.
              </p>
            </article>
            <article className="card">
              <h3>Mejora sostenible</h3>
              <p>
                No solo resolver incidentes: también dejar orden, estándar, automatización útil y menor dependencia de improvisación.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section muted-section">
        <div className="container">
          <SectionTitle
            eyebrow="Casos de impacto"
            title="Experiencia explicada como resultado"
            description="Los textos ya están listos para publicar, pero puedes reemplazarlos por casos exactos cuando quieras subir la versión final."
          />
          <div className="three-col-grid">
            {cases.map((item, index) => (
              <article key={item.title} className="card impact-card">
                <div className="card-index">0{index + 1}</div>
                <h3>{item.title}</h3>
                <p>
                  <strong>Contexto:</strong> {item.context}
                </p>
                <p>
                  <strong>Acción:</strong> {item.action}
                </p>
                <p>
                  <strong>Resultado:</strong> {item.result}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Capacidades y herramientas"
            title="Base técnica con orientación operativa"
            description="Primero criterio y capacidad de resolución. Después herramientas. El diseño está pensado para ser claro en escritorio, tablet y móvil."
          />
          <div className="four-col-grid">
            {stacks.map((group) => (
              <article key={group.title} className="card stack-card">
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted-section">
        <div className="container">
          <SectionTitle
            eyebrow="Trayectoria"
            title="Experiencia resumida para lectura rápida"
            description="La idea aquí es mostrar evolución, seniority y contexto sin saturar la pantalla con bloques largos de texto."
          />
          <div className="timeline-list">
            {timeline.map((item) => (
              <article key={item.period} className="timeline-card">
                <div className="timeline-period">{item.period}</div>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="publicacion">
        <div className="container">
          <div className="publish-box">
            <div>
              <p className="eyebrow inverse">Cierre</p>
              <h2>Proyecto listo para ajustar y publicar</h2>
              <p>
                Esta versión ya está estructurada para convertir mejor: mensaje claro, casos legibles, base técnica visible y contacto directo. Antes de publicar, solo necesitas cambiar correo, WhatsApp y, si quieres, agregar tu PDF real en la carpeta public.
              </p>
            </div>
            <div className="publish-actions">
              <a className="button light" href={contacts.whatsapp} target="_blank" rel="noreferrer">
                Probar contacto
              </a>
              <a className="button outline-light" href={`mailto:${contacts.email}`}>
                Probar correo
              </a>
            </div>
          </div>
          <p className="helper-text">{contacts.cvText}</p>
        </div>
      </section>
    </main>
  );
}
