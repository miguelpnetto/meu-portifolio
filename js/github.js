/**
 * GitHub API Integration & Project Renderer
 * User: miguelpnetto
 */

const GITHUB_USERNAME = 'miguelpnetto';

// Curated featured projects from PDF & GitHub
const FEATURED_PROJECTS = [
  {
    name: 'Ateli-MB-criative',
    description_pt: 'Projeto web desenvolvido em JavaScript durante a formação técnica no SENAI Areias. Interface de catálogo criativo.',
    description_en: 'Web project developed in JavaScript during technical training at SENAI Areias. Creative catalog interface.',
    html_url: 'https://github.com/miguelpnetto/Ateli-MB-criative',
    language: 'JavaScript',
    topics: ['javascript', 'frontend', 'senai', 'web-app'],
    stargazers_count: 3,
    forks_count: 1,
    is_featured: true
  },
  {
    name: 'Data-Science-BigData-Analytics',
    description_pt: 'Repositório de análises estatísticas, tratamentos de dados e modelos preditivos em Python e Power BI (DAX).',
    description_en: 'Repository of statistical analysis, data processing, and predictive models in Python and Power BI (DAX).',
    html_url: 'https://github.com/miguelpnetto',
    language: 'Python',
    topics: ['python', 'pandas', 'powerbi', 'big-data', 'dax'],
    stargazers_count: 5,
    forks_count: 2,
    is_featured: true
  },
  {
    name: 'Sistema-Analise-Preditiva',
    description_pt: 'Modelagem e análise de séries de dados para identificação de padrões e inteligência de negócios.',
    description_en: 'Data series modeling and analysis for pattern recognition and business intelligence.',
    html_url: 'https://github.com/miguelpnetto',
    language: 'Python',
    topics: ['python', 'machine-learning', 'analytics'],
    stargazers_count: 2,
    forks_count: 0,
    is_featured: false
  },
  {
    name: 'Web-System-SENAC',
    description_pt: 'Módulo prático de desenvolvimento de sistemas e algoritmos no SENAC Pernambuco.',
    description_en: 'Practical module of systems development and algorithms at SENAC Pernambuco.',
    html_url: 'https://github.com/miguelpnetto',
    language: 'JavaScript',
    topics: ['javascript', 'html5', 'css3', 'senac'],
    stargazers_count: 1,
    forks_count: 0,
    is_featured: false
  }
];

let allProjects = [...FEATURED_PROJECTS];

/**
 * Fetch repositories live from GitHub API
 */
async function fetchGitHubProjects() {
  const container = document.getElementById('github-projects-grid');
  if (!container) return;

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`);
    
    if (response.ok) {
      const repos = await response.json();
      if (repos && repos.length > 0) {
        // Merge real API repos with custom featured meta
        const fetchedRepos = repos.map(repo => ({
          name: repo.name,
          description_pt: repo.description || 'Repositório público no GitHub com foco em desenvolvimento e dados.',
          description_en: repo.description || 'Public GitHub repository focused on development and data.',
          html_url: repo.html_url,
          language: repo.language || 'Code',
          topics: repo.topics || [repo.language ? repo.language.toLowerCase() : 'dev'],
          stargazers_count: repo.stargazers_count || 0,
          forks_count: repo.forks_count || 0,
          is_featured: repo.name.toLowerCase().includes('ateli') || repo.stargazers_count > 0
        }));

        const repoMap = new Map();
        [...FEATURED_PROJECTS, ...fetchedRepos].forEach(p => {
          repoMap.set(p.name, p);
        });
        allProjects = Array.from(repoMap.values());
      }
    }
  } catch (error) {
    console.warn('API do GitHub indisponível ou offline. Exibindo projetos em cache.', error);
  }

  renderProjects(allProjects);
}

/**
 * Render project cards into container
 */
function renderProjects(projectsToRender) {
  const container = document.getElementById('github-projects-grid');
  if (!container) return;

  const currentLang = localStorage.getItem('preferred_lang') || 'pt';
  const labelFeatured = currentLang === 'en' ? '★ Featured' : '★ Destaque';
  const labelViewRepo = currentLang === 'en' ? 'View Repo' : 'Ver Repo';
  const labelNoProjects = currentLang === 'en' ? 'No projects found for this category.' : 'Nenhum projeto encontrado para esta categoria.';

  if (projectsToRender.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 2rem; color: #64748b;">${labelNoProjects}</div>`;
    return;
  }

  container.innerHTML = projectsToRender.map(project => {
    const isFeatured = project.is_featured ? 'featured' : '';
    const lang = project.language || 'Code';
    const description = currentLang === 'en' ? (project.description_en || project.description_pt) : (project.description_pt || project.description_en);
    const topics = project.topics && project.topics.length > 0 
      ? project.topics.slice(0, 3).map(t => `<span class="tag">#${t}</span>`).join('') 
      : `<span class="tag">#${lang.toLowerCase()}</span>`;

    return `
      <div class="project-card ${isFeatured}" ${project.is_featured ? `data-featured="${labelFeatured}"` : ''}>
        <div>
          <div class="project-header">
            <div class="project-icon"><i class="fa-solid fa-folder-closed"></i></div>
            <h3 class="project-title">${project.name}</h3>
          </div>
          <p class="project-desc">${description}</p>
          <div class="project-tags">
            ${topics}
          </div>
        </div>

        <div class="project-footer">
          <div class="project-stats">
            <span class="stat-item" title="Linguagem Principal"><i class="fa-solid fa-code"></i> ${lang}</span>
            <span class="stat-item" title="Stars"><i class="fa-regular fa-star"></i> ${project.stargazers_count}</span>
            <span class="stat-item" title="Forks"><i class="fa-solid fa-code-fork"></i> ${project.forks_count}</span>
          </div>
          <a href="${project.html_url}" target="_blank" rel="noopener noreferrer" class="project-link">
            ${labelViewRepo} <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Filter projects by category
 */
function setupProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      if (filter === 'all') {
        renderProjects(allProjects);
      } else {
        const filtered = allProjects.filter(p => {
          const langMatch = p.language && p.language.toLowerCase().includes(filter.toLowerCase());
          const topicMatch = p.topics && p.topics.some(t => t.toLowerCase().includes(filter.toLowerCase()));
          const nameMatch = p.name.toLowerCase().includes(filter.toLowerCase());
          return langMatch || topicMatch || nameMatch;
        });
        renderProjects(filtered);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  fetchGitHubProjects();
  setupProjectFilters();

  // Re-render projects on language change event
  document.addEventListener('languageChanged', () => {
    renderProjects(allProjects);
  });
});
