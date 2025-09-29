'use client'
import Link from 'next/link'
import styles from './Navbar.module.css'

export default function Navbar(){
  return (
    <header className={styles.nav}>
      <div className={styles.brand}>
        <div className={styles.logo} aria-hidden>SMS</div>
        <div>
          <div style={{fontWeight:800}}>Secretaria Municipal de Saúde</div>
          <div className="muted" style={{fontSize:12}}>Campanha de Vacinação</div>
        </div>
      </div>

      <nav className={styles.links}>
        <Link className={styles.link} href="/">Início</Link>
        <Link className={styles.link} href="/sobre">Sobre</Link>
        <Link className={styles.link} href="/agendamento">Agendamento</Link>
        <Link className={styles.link} href="/contato">Contato</Link>
      </nav>
    </header>
  )
}
