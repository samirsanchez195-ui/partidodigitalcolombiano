import React from 'react';
import { ShieldAlert, TrendingUp, Users, Target, CheckCircle2, XCircle, AlertCircle, MessageSquare, Zap, BarChart } from 'lucide-react';
import styles from './diagnostic.module.css';

export default function DiagnosticDashboard() {
  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Diagnóstico Ejecutivo</h1>
        <p className={styles.subtitle}>
          Posicionamiento Digital del <span className={styles.highlight}>Partido Digital Colombiano</span>
        </p>
      </header>

      {/* Diagnóstico General */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <Target className="text-blue-600" /> Diagnóstico General
        </h2>
        <div className={styles.card}>
          <p className={styles.cardText}>
            El <strong>Partido Digital Colombiano</strong> presenta una propuesta diferenciadora, pero su contenido aún no logra consolidar una identidad digital contundente. Existe actividad en redes, pero no una narrativa consistente que transforme visibilidad en reconocimiento, comunidad y conversación.
          </p>
        </div>
      </section>

      {/* Problemáticas de posicionamiento */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <ShieldAlert className="text-red-600" /> Problemáticas de posicionamiento
        </h2>
        <div className={styles.grid3}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>1. Propósito político no claro</h3>
            <p className={styles.cardText}>La marca comunica tecnología, pero el ciudadano no comprende qué problemas concretos resuelve el partido.</p>
            <div className={styles.alertBox}>
              <strong>Impacto:</strong> Bajo recuerdo de marca, escasa diferenciación, baja intención de búsqueda.
            </div>
          </div>
          
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>2. Contenido poco emocional</h3>
            <p className={styles.cardText}>Predominan publicaciones explicativas (IA, Tecnología, Gobierno Digital) y falta conexión con problemas reales (inseguridad, empleo, corrupción).</p>
            <div className={styles.alertBox}>
              <strong>Resultado:</strong> La audiencia consume pero no desarrolla afinidad.
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>3. Sin narrativa permanente</h3>
            <p className={styles.cardText}>Mensajes cambiantes. No existe un concepto repetitivo.</p>
            <div className={styles.example}>
              "No somos el partido del futuro. Somos el partido que quiere arreglar el presente."
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>4. Baja humanización</h3>
            <p className={styles.cardText}>Faltan historias, rostros, testimonios. Se comunica más la organización que las personas.</p>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>5. Poca viralización</h3>
            <p className={styles.cardText}>Contenido institucional y gráfico, con poca presencia de videos cortos, debates y humor inteligente.</p>
          </div>
        </div>
      </section>

      {/* Principales consecuencias */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <AlertCircle className="text-orange-500" /> Principales consecuencias
        </h2>
        <div className={styles.grid3}>
          <div className={styles.card} style={{ textAlign: 'center', padding: '2rem' }}>
            <TrendingUp size={48} className="text-orange-500 mx-auto mb-4" />
            <h3 className={styles.cardTitle} style={{ justifyContent: 'center' }}>Bajo Alcance y Crecimiento</h3>
          </div>
          <div className={styles.card} style={{ textAlign: 'center', padding: '2rem' }}>
            <MessageSquare size={48} className="text-orange-500 mx-auto mb-4" />
            <h3 className={styles.cardTitle} style={{ justifyContent: 'center' }}>Poca Conversación</h3>
          </div>
          <div className={styles.card} style={{ textAlign: 'center', padding: '2rem' }}>
            <Zap size={48} className="text-orange-500 mx-auto mb-4" />
            <h3 className={styles.cardTitle} style={{ justifyContent: 'center' }}>Baja Recordación de Marca</h3>
          </div>
        </div>
      </section>

      {/* Ejes de crecimiento */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <Zap className="text-yellow-500" /> Ejes de crecimiento
        </h2>
        <div className={styles.grid2}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>1. Apropiarse de una conversación</h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>Gobierno Digital</li>
              <li className={styles.listItem}>IA para el ciudadano</li>
              <li className={styles.listItem}>Transparencia mediante tecnología</li>
            </ul>
          </div>
          
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>2. Construir una narrativa permanente</h3>
            <p className={styles.cardText}>Explicar beneficios, no tecnología.</p>
            <div className={styles.example}>
              "No queremos más trámites. Queremos que recuperes tiempo con tu familia."
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>3. Humanizar el partido</h3>
            <p className={styles.cardText}>Más rostros, menos logos. Incluir a candidatos, voluntarios, jóvenes, emprendedores.</p>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>4. Convertir datos en historias</h3>
            <div className={styles.alertBox} style={{ background: 'rgba(239, 68, 68, 0.08)', color: '#991b1b', borderLeft: 'none', borderLeft: '4px solid #ef4444' }}>
              <XCircle size={16} className="inline mr-2 text-red-600" /> "65% de los municipios no tienen transformación digital."
            </div>
            <div className={styles.successBox} style={{ background: 'rgba(34, 197, 94, 0.08)', color: '#166534', borderLeft: 'none', borderLeft: '4px solid #22c55e' }}>
              <CheckCircle2 size={16} className="inline mr-2 text-green-600" /> "Si hoy un campesino tarda 3 días en un trámite, el problema no es internet; es el Estado."
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>5. Aumentar contenido de autoridad</h3>
            <p className={styles.cardText}>Análisis político, datos públicos, infografías, tendencias. Posicionar como referente técnico.</p>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>6. Diseñar para compartir</h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>Reels 30-60 seg & Carruseles de datos</li>
              <li className={styles.listItem}>Opiniones coyunturales</li>
              <li className={styles.listItem}>Mitos vs Realidad</li>
            </ul>
          </div>
          
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>7. Generar conversación</h3>
            <p className={styles.cardText}>Pasar de informar a preguntar:</p>
            <ul className={styles.list}>
              <li className={styles.listItem}>¿Qué trámite eliminarías hoy?</li>
              <li className={styles.listItem}>¿Qué servicio debería ser 100% digital?</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Prioridades estratégicas */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <BarChart className="text-green-600" /> Prioridades estratégicas (90 días)
        </h2>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.tr}>
                <th className={styles.th}>Prioridad</th>
                <th className={styles.th}>Impacto esperado</th>
              </tr>
            </thead>
            <tbody>
              <tr className={styles.tr}>
                <td className={styles.td}>Definir una narrativa única y repetible</td>
                <td className={styles.tdImpact}>Mayor recordación de marca</td>
              </tr>
              <tr className={styles.tr}>
                <td className={styles.td}>Humanizar el contenido con líderes y ciudadanos</td>
                <td className={styles.tdImpact}>Incremento en confianza y cercanía</td>
              </tr>
              <tr className={styles.tr}>
                <td className={styles.td}>Publicar contenido orientado a problemas cotidianos</td>
                <td className={styles.tdImpact}>Mayor relevancia para el electorado</td>
              </tr>
              <tr className={styles.tr}>
                <td className={styles.td}>Aumentar la producción de video corto y contenido opinativo</td>
                <td className={styles.tdImpact}>Incremento del alcance orgánico y viralidad</td>
              </tr>
              <tr className={styles.tr}>
                <td className={styles.td}>Construir una agenda temática (transformación digital, transparencia)</td>
                <td className={styles.tdImpact}>Posicionamiento como autoridad</td>
              </tr>
              <tr className={styles.tr}>
                <td className={styles.td}>Medir KPIs de compartidos, guardados, tiempo de visualización</td>
                <td className={styles.tdImpact}>Optimización continua basada en datos</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <footer className={styles.card} style={{ textAlign: 'center', marginTop: '4rem', background: 'rgba(241, 245, 249, 0.8)' }}>
        <h3 className={styles.cardTitle} style={{ justifyContent: 'center' }}>Conclusión Estratégica</h3>
        <p className={styles.cardText} style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.05rem', color: '#1e293b' }}>
          El principal desafío no es la cantidad de contenido, sino su <strong>posicionamiento estratégico</strong>. 
          Consolidar una narrativa clara, emocional y repetible, apoyada en historias, datos y formatos de alto alcance, aumentará la recordación de marca, la conversación digital y convertirá la audiencia en una comunidad política activa.
        </p>
      </footer>
    </div>
  );
}
