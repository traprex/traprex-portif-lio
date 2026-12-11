
import '../styles/projects.css'

const projects = [
  {
    name: 'Sistema de E-commerce',
    category: 'Full Stack',
    icon: '🛒',
    description:
      'Desenvolvimento de um sistema de comércio eletrônico como projeto prático de estudos, trabalhando estrutura de dados, organização de informações, APIs e integração com banco de dados.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL'],
    status: 'Em desenvolvimento',
  },
  {
    name: 'Automação com Python',
    category: 'Automação',
    icon: '🐍',
    description:
      'Projeto de automação desenvolvido em Python, aplicando lógica computacional para facilitar tarefas relacionadas à área de redes.',
    technologies: ['Python', 'Lógica de Programação'],
    status: 'Projeto pessoal',
  },
  {
    name: 'Gerador de Chamados',
    category: 'Desenvolvimento',
    icon: '⚡',
    description:
      'Aplicação em JavaScript que coleta informações e padroniza automaticamente mensagens utilizadas na abertura de chamados técnicos.',
    technologies: ['JavaScript', 'Automação'],
    status: 'Projeto pessoal',
  },
]

export default function Projects() {
  return (
    <article className="projects-app">
      <header className="projects-header">
        <span className="projects-main-icon">💾</span>

        <div>
          <h1>Meus Projetos</h1>
          <p>
            Projetos pessoais e aplicações desenvolvidas durante meus estudos.
          </p>
        </div>
      </header>

      <div className="projects-grid">
        {projects.map(project => (
          <section className="project-card" key={project.name}>
            <div className="project-card-header">
              <span className="project-icon">{project.icon}</span>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h2>{project.name}</h2>

            <p className="project-description">
              {project.description}
            </p>

            <h3>Tecnologias utilizadas</h3>

            <div className="project-technologies">
              {project.technologies.map(technology => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-status">
              <span>●</span> {project.status}
            </div>
          </section>
        ))}
      </div>

      <a
        className="projects-github"
        href="https://github.com/traprex"
        target="_blank"
        rel="noreferrer"
      >
        <span>⌘</span>
        Acessar meu GitHub
      </a>

      <footer className="projects-statusbar">
        <span>● Projects database loaded</span>
        <span>TrapRex OS</span>
      </footer>
    </article>
  )
}
