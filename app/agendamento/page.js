'use client'
import { useState } from 'react'

export default function Agendamento(){
  const [form, setForm] = useState({nome:'', email:'', unidade:'Posto Central', data:''})
  const [status, setStatus] = useState(null)

  const handle = async (e) => {
    e.preventDefault()
    // Simulação de POST para API interna
    try {
      const res = await fetch('/api/appointments', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
      const data = await res.json()
      if(data.ok){ setStatus('Agendamento registrado (simulação).'); setForm({nome:'', email:'', unidade:'Posto Central', data:''}) }
      else setStatus('Erro ao salvar agendamento.')
    } catch (err) { setStatus('Erro de conexão.') }
  }

  return (
    <section>
      <h2 style={{fontSize:20, fontWeight:800}}>Agendamento</h2>
      <div style={{marginTop:12}} className="card">
        <form onSubmit={handle} style={{display:'grid', gap:10}}>
          <label>Nome</label>
          <input value={form.nome} onChange={e=>setForm({...form,nome:e.target.value})} required style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}} />

          <label>Email</label>
          <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}} />

          <label>Unidade</label>
          <select value={form.unidade} onChange={e=>setForm({...form,unidade:e.target.value})} style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}}>
            <option>Posto Central</option>
            <option>Unidade Norte</option>
            <option>Unidade Sul</option>
          </select>

          <label>Data</label>
          <input type="date" value={form.data} onChange={e=>setForm({...form,data:e.target.value})} required style={{padding:10,borderRadius:6,border:'1px solid #e6eef2'}} />

          <div style={{marginTop:6}}>
            <button type="submit" className="btn-primary">Solicitar agendamento</button>
          </div>

          {status && <p style={{marginTop:8}} className="muted">{status}</p>}
        </form>
      </div>
    </section>
  )
}
