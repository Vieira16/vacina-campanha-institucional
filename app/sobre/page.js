export default function Sobre(){
  return (
    <section>
      <h2 style={{fontSize:20, fontWeight:800, margin:0}}>Sobre a campanha</h2>
      <div style={{marginTop:12, display:'grid', gap:12}}>
        <div className="card">
          <h4 style={{margin:0}}>Objetivo</h4>
          <p className="muted" style={{marginTop:8}}>Reduzir a circulação de doenças e proteger a população através de vacinação em massa e orientações de saúde pública.</p>
        </div>
        <div className="card">
          <h4 style={{margin:0}}>Contato institucional</h4>
          <p className="muted" style={{marginTop:8}}>Secretaria Municipal de Saúde — atendimento@saude.exemplo.gov.br · (00) 1234-5678</p>
        </div>
      </div>
    </section>
  )
}
