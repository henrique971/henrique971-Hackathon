// SiteList.jsx
// UC-04: Lista de sites mais acessados com tempo de uso

export default function SiteList({ sites = [] }) {
  return (
    <div className="site-list">
      <h3>Sites Mais Acessados</h3>
      {sites.length === 0 && <p>Nenhum dado ainda. O monitoramento coletará informações conforme você navega.</p>}
      {sites.map((site) => (
        <div key={site.domain} className="site-row">
          <span className="site-domain">{site.domain}</span>
          <span className="site-time">{site.minutes}min</span>
          <div className="site-bar">
            <div className="site-fill" style={{ width: `${site.percent}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
