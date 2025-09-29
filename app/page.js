import Hero from '../components/Hero'
import Features from '../components/Features'
import Testimonial from '../components/Testimonial'

export default function Home(){
  return (
    <>
      <Hero />
      <Features />
      <section style={{marginTop:18}}>
        <h3 style={{margin:0, fontSize:18, fontWeight:800}}>Depoimentos</h3>
        <div style={{marginTop:12, display:'grid', gap:12}}>
          <Testimonial name="Maria S." text="Atendimento organizado e rápido, sem filas." />
          <Testimonial name="João P." text="Informações claras e equipe atenciosa." />
        </div>
      </section>

      <section style={{marginTop:18}} className="card">
        <h4 style={{margin:0}}>Locais e horários</h4>
        <p className="muted" style={{marginTop:8}}>Posto Central — Seg a Sex 8h–17h · Unidade Norte — Seg a Sex 9h–16h</p>
      </section>
    </>
  )
}
