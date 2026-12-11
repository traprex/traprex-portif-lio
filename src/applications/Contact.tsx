
import '../styles/contact.css'

export default function Contact() {
  return (
    <div className="contact-app">
      <div className="contact-header">
        <h2>CONTATO.EXE</h2>
        <p>Vamos conversar e construir algo juntos!</p>
      </div>

      <div className="contact-card">
        <span className="contact-label">GITHUB</span>
        <p>Meus projetos e códigos</p>
        <a
          href="https://github.com/traprex"
          target="_blank"
          rel="noreferrer"
        >
          github.com/traprex ↗
        </a>
      </div>

      <div className="contact-card">
        <span className="contact-label">WHATSAPP</span>
        <p>Entre em contato comigo diretamente</p>
        <a
          href="https://wa.me/5519996865243"
          target="_blank"
          rel="noreferrer"
        >
          (19) 99686-5243 ↗
        </a>
      </div>

      <div className="contact-card">
        <span className="contact-label">LOCALIZAÇÃO</span>
        <p>Campinas - SP, Brasil</p>
      </div>

      <div className="contact-footer">
        <span>STATUS: AGUARDANDO CONEXÃO...</span>
        <span>TRAPREX LINUX © 2026</span>
      </div>
    </div>
  )
}
