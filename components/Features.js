"use client";

import styles from './Features.module.css'

export default function Features(){
  const items = [
    {title:'Atendimento Gratuito', text:'Vacinação sem custo para toda a população.'},
    {title:'Protocolos de Segurança', text:'Segurança e controle de qualidade em todas as unidades.'},
    {title:'Unidades de Saúde', text:'Diversos pontos espalhados pela cidade para facilitar o acesso.'}
  ]
  return (
    <section style={{marginTop:18}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3 style={{margin:0, fontSize:18, fontWeight:800}}>Serviços da campanha</h3>
      </div>
      <div className={styles.grid} style={{marginTop:12}}>
        {items.map((it, i)=>(
          <div key={i} className={styles.item}>
            <h4>{it.title}</h4>
            <p>{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
