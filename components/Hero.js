"use client";

import styles from './Hero.module.css'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <motion.section initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.45}} className={styles.hero + ' card'}>
      <div className={styles['hero-grid']}>
        <h2 className={styles.title}>Campanha Municipal de Vacinação</h2>
        <p className={styles.lead}>Vacinação gratuita para população geral. Prioridade para idosos, gestantes e crianças conforme calendário.</p>
        <div style={{marginTop:10}}>
          <Link href="/agendamento"><button className="btn-primary">Agendar vacinação</button></Link>
          <a href="/sobre" style={{marginLeft:12}} className="muted">Saiba mais</a>
        </div>
      </div>

      <div className={styles.illustration} aria-hidden>
        Ilustração institucional
      </div>
    </motion.section>
  )
}
