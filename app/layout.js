import './globals.css'
import Navbar from '../components/Navbar'
export const metadata = {
  title: 'Campanha de Vacinação — Institucional',
  description: 'Site institucional da campanha de vacinação'
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container">
          <Navbar />
          <main style={{marginTop:20}}>{children}</main>
          <footer style={{marginTop:40, textAlign:'center', color:'#475569'}}>
            <small>© {new Date().getFullYear()} Secretaria Municipal de Saúde — Todos os direitos reservados</small>
          </footer>
        </div>
      </body>
    </html>
  )
}
