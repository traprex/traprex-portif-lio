
import '../styles/skills.css'

const categories = [
  {
    name: 'Programação',
    icon: '💻',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    name: 'Frontend',
    icon: '🎨',
    skills: ['React'],
  },
  {
    name: 'Backend',
    icon: '⚙️',
    skills: ['FastAPI'],
  },
  {
    name: 'Banco de Dados',
    icon: '🗄️',
    skills: ['SQL', 'PostgreSQL'],
  },
  {
    name: 'Ferramentas e Sistemas',
    icon: '🐧',
    skills: ['Git', 'Linux'],
  },
]

export default function Skills() {
  return (
    <article className="skills-app">
      <header className="skills-header">
        <h1>Habilidades do Sistema</h1>
        <p>Conhecimentos técnicos em desenvolvimento e tecnologia.</p>
      </header>

      <div className="skills-grid">
        {categories.map(category => (
          <section className="skill-category" key={category.name}>
            <h2>
              <span>{category.icon}</span>
              {category.name}
            </h2>

            <div className="skill-list">
              {category.skills.map(skill => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="skills-statusbar">
        <span>● Skills database loaded</span>
        <span>TrapRex OS</span>
      </footer>
    </article>
  )
}
