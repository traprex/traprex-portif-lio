
import { profile } from '../data/profile'
import '../styles/experience.css'

export default function Experience() {
  return (
    <article className="experience-app">

      <header className="experience-header">
        <span className="experience-icon">💼</span>

        <div>
          <h1>Minha trajetória profissional</h1>
          <p>Experiências e conhecimentos adquiridos.</p>
        </div>
      </header>

      <div className="experience-timeline">

        {profile.experience.map((item, index) => (

          <section
            className="experience-card"
            key={item.company}
          >

            <div className="experience-marker">
              {index + 1}
            </div>

            <div className="experience-content">

              <span className="experience-period">
                {item.period}
              </span>

              <h2>{item.company}</h2>

              <h3>{item.role}</h3>

              <div className="experience-divider" />

              <h4>Atividades desenvolvidas</h4>

              <ul>
                {item.activities.map(activity => (
                  <li key={activity}>
                    {activity}
                  </li>
                ))}
              </ul>

            </div>

          </section>

        ))}

      </div>

      <footer className="experience-statusbar">
        <span>● Professional history</span>
        <span>TrapRex OS</span>
      </footer>

    </article>
  )
}
