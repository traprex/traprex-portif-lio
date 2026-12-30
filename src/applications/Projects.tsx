
import '../styles/projects.css'

const projects = [
  {
    name: 'StockFlow',
    category: 'Backend / Java',
    icon: '📦',
    description:
      'Laboratório de estoque com movimentações, validação de quantidades, regras transacionais e testes automatizados.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/stockflow/',
    source: 'https://github.com/traprex/stockflow',
  },
  {
    name: 'DevOps Lab',
    category: 'DevOps / Engenharia',
    icon: '🚀',
    description:
      'Aplicação de laboratório com health checks, testes, definição de pipeline e imagem Docker.',
    technologies: ['Python', 'Docker', 'GitHub Actions'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/devops-lab/',
    source: 'https://github.com/traprex/devops-lab',
  },
  {
    name: 'JobTrack',
    category: 'Full Stack',
    icon: '🎯',
    description:
      'Laboratório de gerenciamento de candidaturas e entrevistas, com indicadores e autenticação no backend.',
    technologies: ['API REST', 'SQL', 'JavaScript'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/jobtrack/',
    source: 'https://github.com/traprex/jobtrack',
  },
  {
    name: 'Estudos de caso técnicos',
    category: 'Arquitetura / Engenharia',
    icon: '🧩',
    description:
      'Exploração interativa de arquitetura, fluxos, decisões técnicas, desafios e limites dos projetos do portfólio.',
    technologies: ['Arquitetura', 'APIs', 'Testes', 'JavaScript'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/traprex-case-studies/',
    source: 'https://github.com/traprex/traprex-case-studies',
  },
  {
    name: 'SprintBoard',
    category: 'Full Stack',
    icon: '📋',
    description:
      'Laboratório de gestão de projetos e tarefas em Kanban, com fluxo de trabalho, histórico e autenticação no backend local.',
    technologies: ['Python', 'FastAPI', 'SQL', 'JavaScript'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/sprintboard/',
    source: 'https://github.com/traprex/sprintboard',
  },
  {
    name: 'TrapRex Drive',
    category: 'Backend / Full Stack',
    icon: '📁',
    description:
      'Gerenciador de arquivos para estudar upload, download, organização em pastas, pesquisa, integridade e segurança de armazenamento.',
    technologies: ['Python', 'FastAPI', 'SQLite', 'JavaScript'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/traprex-drive/',
    source: 'https://github.com/traprex/traprex-drive',
  },
  {
    name: 'API Studio',
    category: 'Ferramentas de desenvolvimento',
    icon: '🔌',
    description:
      'Cliente de requisições HTTP para explorar métodos REST, parâmetros, headers, JSON, respostas, coleções e histórico.',
    technologies: ['JavaScript', 'HTTP', 'REST', 'Node Test'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/api-studio/',
    source: 'https://github.com/traprex/api-studio',
  },
  {
    name: 'AlgoLab',
    category: 'Algoritmos',
    icon: '🧮',
    description:
      'Visualizador interativo de algoritmos de ordenação e busca e de estruturas de dados, com execução passo a passo e métricas de operações.',
    technologies: ['JavaScript', 'Algoritmos', 'Estruturas de dados', 'Node Test'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/algolab/',
    source: 'https://github.com/traprex/algolab',
  },
  {
    name: 'FinTrack',
    category: 'Front-end',
    icon: '📊',
    description:
      'Laboratório financeiro com receitas e despesas fictícias. Inclui CRUD, cálculos em centavos, filtros, gráficos, persistência local e exportação de dados.',
    technologies: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Node Test'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/fintrack-lab/',
    source: 'https://github.com/traprex/fintrack-lab',
  },
  {
    name: 'NetPulse',
    category: 'Backend / Full Stack',
    icon: '📡',
    description:
      'Laboratório de gestão de incidentes com API REST, alertas idempotentes, SLA, histórico de alterações e painel demonstrativo bilíngue.',
    technologies: ['Python', 'FastAPI', 'SQLite', 'JavaScript'],
    status: 'Demonstração disponível',
    demo: 'https://traprex.github.io/netpulse/',
    source: 'https://github.com/traprex/netpulse',
  },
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
            Projetos e laboratórios de estudo em desenvolvimento de software.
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

            {project.demo && (
              <div>
                <a className="projects-github" href={project.demo} target="_blank" rel="noreferrer">
                  Abrir demonstração ↗
                </a>
                {' '}
                <a className="projects-github" href={project.source} target="_blank" rel="noreferrer">
                  Código-fonte ↗
                </a>
              </div>
            )}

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


