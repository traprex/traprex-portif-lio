


import { profile } from '../data/profile'
import type { AppId } from '../types/window'
import RetroIcon from '../components/RetroIcon'
import avatar from '../assets/avatar.png'
import '../styles/about.css'


interface AboutProps {
  onOpen: (id: AppId) => void
}

export default function About({ onOpen }: AboutProps) {

  return (
    <article className="about-app">

      {/* Identificação profissional */}

      <header className="about-header">

        <img
          src={avatar}
          alt="Foto de perfil em pixel art"
          className="about-avatar"
        />

        <div className="about-identity">

          <h1>{profile.name}</h1>

          <h2>{profile.role}</h2>

          <p>
            {profile.occupation} | {profile.company}
          </p>

          <p>{profile.location}</p>

        </div>

      </header>

      <div className="about-divider" />

      {/* Apresentação */}

      <section className="about-bio">

        {profile.bio.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

      </section>

      {/* Tecnologias */}

      <h3>Tecnologias em estudo</h3>

      <div className="about-technologies">

        {profile.technologies.map(technology => (
          <span key={technology}>
            {technology}
          </span>
        ))}

      </div>

      {/* Botões de navegação */}

      <div className="about-actions">

        <button
          className="about-primary"
          onClick={() => onOpen('projects')}
        >
          <RetroIcon id="projects" size={20} />
          Projetos
        </button>

        <button onClick={() => onOpen('resume')}>
          <RetroIcon id="resume" size={20} />
          Currículo
        </button>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <button onClick={() => onOpen('contact')}>
          <RetroIcon id="contact" size={20} />
          Contato
        </button>

      </div>

      {/* Informações complementares */}

      <div className="about-details">

        <details>

          <summary>Experiência profissional</summary>

          <div className="about-detail-content">

            {profile.experience.map(item => (

              <div key={item.company}>

                <h3>{item.company}</h3>

                <strong>{item.role}</strong>

                <p>{item.period}</p>

                <ul>
                  {item.activities.map(activity => (
                    <li key={activity}>
                      {activity}
                    </li>
                  ))}
                </ul>

              </div>

            ))}

          </div>

        </details>

        <details>

          <summary>Formação acadêmica</summary>

          <div className="about-detail-content">

            {profile.education.map(item => (

              <div
                className="education-item"
                key={item.course}
              >

                <strong>{item.course}</strong>

                <p>{item.institution}</p>

                <small>{item.period}</small>

              </div>

            ))}

          </div>

        </details>

      </div>

      {/* Barra de status */}

      <footer className="about-statusbar">

        <span>● Learning in progress...</span>

        <span>UTF-8</span>

      </footer>

    </article>
  )
}
