
import { useState } from 'react'
import '../styles/resume.css'

export default function Resume() {
  const resumeUrl = '/documents/curriculo-thomas.pdf'

  const [loading, setLoading] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)
  const [pdfError, setPdfError] = useState(false)

  return (
    <div className="resume-app">
      {/* CABEÇALHO */}
      <header className="resume-header">
        <div>
          <h2>RESUME.EXE</h2>
          <p>Currículo profissional — Thomas Henrique Ferreira</p>
        </div>

        <span className="resume-status">
          ● PDF DISPONÍVEL
        </span>
      </header>

      {/* INFORMAÇÕES DO ARQUIVO */}
      <div className="resume-info">
        <div>
          <span className="resume-label">DOCUMENTO</span>
          <strong>curriculo-thomas.pdf</strong>
        </div>

        <div>
          <span className="resume-label">FORMATO</span>
          <strong>PDF / A4</strong>
        </div>

        <div>
          <span className="resume-label">STATUS</span>
          <strong>{pdfError ? 'ERRO' : loading ? 'CARREGANDO' : 'PRONTO'}</strong>
        </div>
      </div>

      {/* BOTÕES */}
      <div className="resume-actions">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="resume-button"
        >
          ↗ VISUALIZAR PDF
        </a>

        <a
          href={resumeUrl}
          download="Curriculo-Thomas-Henrique-Ferreira.pdf"
          className="resume-button secondary"
        >
          ↓ BAIXAR PDF
        </a>

        <button
          className="resume-button secondary"
          onClick={() => setFullscreen(!fullscreen)}
        >
          {fullscreen ? '⊡ SAIR DA TELA CHEIA' : '⛶ TELA CHEIA'}
        </button>
      </div>

      {/* VISUALIZADOR */}
      <div
        className={`resume-preview ${
          fullscreen ? 'fullscreen' : ''
        }`}
      >
        {loading && !pdfError && (
          <div className="resume-loading">
            <div className="resume-loader"></div>
            <span>CARREGANDO DOCUMENTO...</span>
          </div>
        )}

        {pdfError ? (
          <div className="resume-error">
            <h3>ERRO AO CARREGAR PDF</h3>
            <p>Não foi possível visualizar o currículo.</p>

            <button
              className="resume-button"
              onClick={() => {
                setPdfError(false)
                setLoading(true)
              }}
            >
              TENTAR NOVAMENTE
            </button>
          </div>
        ) : (
          <iframe
            key={loading ? 'retry' : 'loaded'}
            src={`${resumeUrl}#toolbar=1&navpanes=0`}
            title="Currículo de Thomas Henrique Ferreira"
            onLoad={() => setLoading(false)}
            onError={() => {
              setLoading(false)
              setPdfError(true)
            }}
          />
        )}
      </div>

      {/* RODAPÉ */}
      <footer className="resume-footer">
        <span>TRAPREX LINUX — DOCUMENT VIEWER</span>
        <span>THOMAS HENRIQUE FERREIRA © 2026</span>
      </footer>
    </div>
  )
}
