"use client";

import styles from './Testimonial.module.css'

export default function Testimonial({name, text}){
  return (
    <div className={styles.wrap}>
      <div style={{width:44, height:44, borderRadius:8, background:'#e6eefc', display:'flex', alignItems:'center', justifyContent:'center', color:'#0b63b8', fontWeight:800}} aria-hidden>{name[0]}</div>
      <div>
        <div className={styles.name}>{name}</div>
        <div className={styles.text} style={{marginTop:6}}>{text}</div>
      </div>
    </div>
  )
}
