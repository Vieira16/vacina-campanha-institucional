'use client'
import { useState } from 'react'

export default function Contato(){
  const [status, setStatus] = useState(null)

  const handle = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    try {
      const res = await fetch('/api/contact', { method:'POST', body: JSON.stringify(f), headers:{'Content-Type':'application/json'} })
      const data = await res.json()
      if(data.ok) setStatus('Mensagem recebida — responderemos em até 48h (simulação).')
      else setStatus('Erro ao enviar mensagem.')
    } catch (err){ setStatus('Erro de conexão.') }
  }

  return (
    <section>
      <h2 style={{fontSize:20, fontWeight:800}}>Contato</h2>
      <div style={{marginTop:12}} className="card">
        <form onSubmit={handle} style={{display:'grid', gap:10}}>
          <label>Nome</label>
          <input name="nome" required style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}} />

          <label>Email</label>
          <input name="email" type="email" required style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}} />

          <label>Mensagem</label>
          <textarea name="mensagem" rows="4" required style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}} />

          <div style={{marginTop:6}}>
            <button className="btn-primary" type="submit">Enviar mensagem</button>
          </div>

          {status && <p style={{marginTop:8}} className="muted">{status}</p>}
        </form>
      </div>
    </section>
  )
}
