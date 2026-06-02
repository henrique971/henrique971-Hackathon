// HomePage.jsx
// Tela de início — hero, cards de funcionalidades e steps "Como funciona"
// Renderizada após o usuário fazer login

export default function HomePage({ onNavigate }) {
  return (
    <div className="screen-home">
      <div className="hero-band">
        <div className="hero-tag">Bem-estar Digital</div>
        <h1>Cuide do seu foco. <em>Domine seu tempo.</em></h1>
        <p>
          O Manéuchos te ajuda a monitorar quanto tempo você passa nos sites que
          mais distraem — e a criar limites conscientes para que você decida como
          usar cada hora do seu dia, sem culpa e sem bloqueios agressivos.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => onNavigate('painel')}>
            Ver meu painel
          </button>
          <button className="btn-ghost" onClick={() => onNavigate('limits')}>
            Definir limites
          </button>
        </div>
      </div>

      {/* Cards RF-01 a RF-08 */}
      <div className="feature-grid">
        <FeatureCard icon="clock"  title="Controle de tempo real"   desc="Monitore quanto tempo você usa em cada site, com gráficos claros por dia e semana." />
        <FeatureCard icon="lock"   title="Limites inteligentes"      desc="Defina limites diários por domínio ou bloqueios permanentes. Você escolhe as regras." />
        <FeatureCard icon="star"   title="Sistema de recompensas"    desc="Ganhe pontos ao cumprir metas de foco. Troque por temas e personalizações visuais." />
        <FeatureCard icon="bell"   title="Alertas conscientes"       desc="Receba avisos com 10 minutos de antecedência. Frases de apoio, nunca punições." />
        <FeatureCard icon="shield" title="Janela de edição"          desc="Você define um horário para alterar limites — protegendo decisões impulsivas." />
        <FeatureCard icon="chart"  title="Estatísticas detalhadas"   desc="Veja a evolução do seu foco ao longo dos dias com gráficos e ranking de uso." />
      </div>

      <div className="how-section">
        <h2>Como funciona</h2>
        <div className="steps">
          {['Cadastre-se e faça login','Adicione os sites que quer monitorar','Defina limites diários ou bloqueios','Acompanhe seu progresso no painel','Ganhe pontos e desbloqueie recompensas'].map((s,i)=>(
            <div className="step" key={i}><div className="step-num">{i+1}</div><p>{s}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="feat-card">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
