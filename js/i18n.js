/**
 * Internationalization (i18n) - Bilingual Support (PT-BR / EN)
 * José Miguel Pereira Neto Portfolio
 */

const translations = {
  pt: {
    // Navigation
    nav_home: "home",
    nav_about: "sobre",
    nav_portfolio: "portifólio",
    nav_services: "serviços",
    nav_resume: "resumo",
    nav_contact: "contato",

    // Hero Section
    hero_greeting: "Olá pessoas,",
    hero_title_1: "EU SOU UM ",
    hero_title_highlight: "PROGRAMADOR",
    hero_title_2: " & ANALISTA DE DADOS",
    hero_tagline: "Seja bem-vindo ao meu portfólio website",
    hero_cta: "Saiba mais sobre mim",
    badge_python: "Python & DAX",
    badge_js: "JavaScript",
    badge_data: "Power BI Analytics",

    // About Section
    about_subtitle: "Conheça-me",
    about_title: "Sobre Mim",
    about_description: "Perfil focado em soluções tecnológicas eficientes, análise rigorosa e código limpo.",
    about_heading: "Desenvolvedor de Sistemas & Especialista em Dados",
    about_paragraph_1: "Sou estudante de Tecnologia no 3º módulo de <strong>Desenvolvimento de Sistemas no SENAC</strong> e Pós-Graduado em <strong>Ciência de Dados e Big Data Analytics</strong> pela Estácio. Tenho como foco aplicar conhecimentos práticos em desenvolvimento de software e análise de dados para gerar resultados reais.",
    about_paragraph_2: "Possuo sólida base acadêmica em lógica de programação, orientação a objetos, banco de dados e ferramentas visuais de business intelligence como o Power BI.",
    
    label_location: "Localização",
    val_location: "Jaboatão, PE",
    label_education: "Formação",
    val_education: "Pós em Ciência de Dados / SENAC",
    label_availability: "Disponibilidade",
    val_availability: "Estágio & Oportunidades",
    label_languages: "Idiomas",
    val_languages: "Português & Inglês (PROLINFO)",
    btn_download_cv: "Baixar Currículo (PDF)",

    skills_heading: "Principais Competências",
    skill_1: "<strong>JavaScript (ES6+)</strong> & Lógica de Programação",
    skill_2: "<strong>Python</strong> para Data Science e Automações",
    skill_3: "<strong>Power BI & DAX</strong> (Ciência de Dados & BI)",
    skill_4: "<strong>HTML5 & CSS3</strong> Responsive UI",
    skill_5: "<strong>Redes & Banco de Dados</strong> (SQL)",

    // Portfolio Section
    portfolio_subtitle: "Meus Trabalhos",
    portfolio_title: "Portfólio & GitHub",
    portfolio_description: "Projetos em destaque sincronizados ao vivo do meu GitHub (<code>github.com/miguelpnetto</code>).",
    filter_all: "Todos",
    filter_js: "JavaScript",
    filter_python: "Python & Dados",
    project_featured: "★ Destaque",
    project_view_repo: "Ver Repo",
    project_lang: "Código",

    // Services Section
    services_subtitle: "O Que Faço",
    services_title: "Serviços & Especialidades",
    services_description: "Soluções que posso agregar para sua equipe ou projeto.",
    
    service_1_title: "Desenvolvimento Web",
    service_1_desc: "Criação de páginas e sistemas web responsivos utilizando HTML5, CSS3, JavaScript e integração com APIs REST.",
    
    service_2_title: "Ciência & Análise de Dados",
    service_2_desc: "Tratamento de dados, construção de dashboards estratégicos em Power BI, consultas SQL e fórmulas DAX.",
    
    service_3_title: "Automação & Python",
    service_3_desc: "Desenvolvimento de scripts Python para automação de tarefas repetitivas, extração e análise estatística.",
    
    service_4_title: "Redes & Suporte Técnico",
    service_4_desc: "Experiência em manutenção de hardware, administração de banco de dados e suporte a infraestruturas de rede.",

    // Resume Section
    resume_subtitle: "Trajetória",
    resume_title: "Resumo Acadêmico & Profissional",
    resume_description: "Histórico de estudos, graduações e experiências de mercado.",
    col_education: "Educação & Cursos",
    col_experience: "Experiência & Atividades",

    edu_1_date: "EM ANDAMENTO (Previsão: Out/2025)",
    edu_1_title: "Técnico em Desenvolvimento de Sistemas",
    edu_1_inst: "SENAC Pernambuco (3º Módulo)",
    edu_1_desc: "Foco em engenharia de software, lógica de programação avançada e projetos práticos em equipe.",

    edu_2_date: "FEV/2022 – JUL/2023",
    edu_2_title: "Pós-Graduação em Ciência de Dados e Big Data Analytics",
    edu_2_inst: "Faculdade Estácio (Digital)",
    edu_2_desc: "Especialização em mineração de dados, visualização de dados, estatística aplicada e ecossistema Big Data.",

    edu_3_date: "FEV/2019 – DEZ/2021",
    edu_3_title: "Graduação em Análise e Desenvolvimento de Sistemas",
    edu_3_inst: "Unibratec / Estácio, Recife",
    edu_3_desc: "Formação superior com sólida base em análise de requisitos, sistemas orientados a objetos e banco de dados.",

    edu_4_date: "FEV/2014 – DEZ/2017",
    edu_4_title: "Técnico em Informática para Internet",
    edu_4_inst: "Unibratec, Recife",
    edu_4_desc: "Conceitos fundamentais de tecnologia web, redes de computadores e desenvolvimento de sites.",

    exp_1_date: "FEV/2015 – OUT/2016",
    exp_1_title: "Gerente de Rede",
    exp_1_inst: "Agência do Trabalhador, Jaboatão dos Guararapes",
    exp_1_desc: "Responsável pela manutenção preventiva e corretiva de hardware, administração do banco de dados local e manutenção da rede interna.",

    exp_2_date: "PROJETO PRÁTICO",
    exp_2_title: "Desenvolvedor de Projetos Práticos",
    exp_2_inst: "SENAI Areias & Bootcamps em Python/Data Science",
    exp_2_desc: "Desenvolvimento do projeto <code>Ateli-MB-criative</code> em JavaScript e participação ativa em imersões práticas de Python e análise preditiva.",

    exp_3_date: "IDIOMAS",
    exp_3_title: "Aperfeiçoamento em Inglês",
    exp_3_inst: "PROLINFO / UPE - POLI, Recife",
    exp_3_desc: "Desenvolvimento contínuo de proficiência no idioma inglês voltado para leitura técnica e documentações.",

    // Contact Section
    contact_subtitle: "Entre em Contato",
    contact_title: "Vamos Conversar?",
    contact_description: "Estou disponível para novas oportunidades de estágio, projetos e networking.",
    
    contact_phone_label: "Telefone / WhatsApp",
    contact_email_label: "E-mail Direct",
    contact_linkedin_label: "LinkedIn",
    contact_github_label: "GitHub",

    form_name_label: "Seu Nome",
    form_name_ph: "Digite seu nome completo",
    form_email_label: "Seu E-mail",
    form_email_ph: "seuemail@exemplo.com",
    form_subject_label: "Assunto",
    form_subject_ph: "Oportunidade de Estágio / Projeto / Contato",
    form_message_label: "Mensagem",
    form_message_ph: "Escreva sua mensagem aqui...",
    form_submit_btn: "Enviar Mensagem",
    form_submitting: "Enviando...",
    form_success_msg: "Mensagem enviada com sucesso! Em breve responderei.",

    // Footer
    footer_rights: "© 2026 José Miguel. Todos os direitos reservados."
  },

  en: {
    // Navigation
    nav_home: "home",
    nav_about: "about",
    nav_portfolio: "portfolio",
    nav_services: "services",
    nav_resume: "resume",
    nav_contact: "contact",

    // Hero Section
    hero_greeting: "Hello world,",
    hero_title_1: "I AM A ",
    hero_title_highlight: "SOFTWARE DEVELOPER",
    hero_title_2: " & DATA ANALYST",
    hero_tagline: "Welcome to my portfolio website",
    hero_cta: "Learn more about me",
    badge_python: "Python & DAX",
    badge_js: "JavaScript",
    badge_data: "Power BI Analytics",

    // About Section
    about_subtitle: "Get to know me",
    about_title: "About Me",
    about_description: "Focused on efficient technology solutions, rigorous data analysis, and clean code.",
    about_heading: "Software Developer & Data Specialist",
    about_paragraph_1: "I am a Systems Development student in the 3rd module at <strong>SENAC Pernambuco</strong> and hold a Postgraduate Degree in <strong>Data Science & Big Data Analytics</strong> from Estácio. My focus is on applying practical software development and data analysis skills to deliver real results.",
    about_paragraph_2: "I have a strong academic foundation in programming logic, object-oriented design, databases, and business intelligence tools such as Power BI.",

    label_location: "Location",
    val_location: "Jaboatão, Pernambuco, Brazil",
    label_education: "Education",
    val_education: "Postgrad in Data Science / SENAC",
    label_availability: "Availability",
    val_availability: "Internship & Full-time Roles",
    label_languages: "Languages",
    val_languages: "Portuguese (Native) & English (PROLINFO)",
    btn_download_cv: "Download Resume (PDF)",

    skills_heading: "Core Competencies",
    skill_1: "<strong>JavaScript (ES6+)</strong> & Programming Logic",
    skill_2: "<strong>Python</strong> for Data Science & Automation",
    skill_3: "<strong>Power BI & DAX</strong> (Data Science & BI)",
    skill_4: "<strong>HTML5 & CSS3</strong> Responsive UI",
    skill_5: "<strong>Networking & Databases</strong> (SQL)",

    // Portfolio Section
    portfolio_subtitle: "My Work",
    portfolio_title: "Portfolio & GitHub",
    portfolio_description: "Featured projects live-synced from my GitHub (<code>github.com/miguelpnetto</code>).",
    filter_all: "All",
    filter_js: "JavaScript",
    filter_python: "Python & Data",
    project_featured: "★ Featured",
    project_view_repo: "View Repo",
    project_lang: "Code",

    // Services Section
    services_subtitle: "What I Do",
    services_title: "Services & Specialties",
    services_description: "Solutions I can bring to your team or project.",

    service_1_title: "Web Development",
    service_1_desc: "Building responsive web applications and pages using HTML5, CSS3, JavaScript, and RESTful API integrations.",

    service_2_title: "Data Science & Analytics",
    service_2_desc: "Data processing, strategic dashboard building in Power BI, SQL queries, and DAX calculations.",

    service_3_title: "Automation & Python",
    service_3_desc: "Developing Python scripts for repetitive task automation, data extraction, and statistical analysis.",

    service_4_title: "Networking & IT Support",
    service_4_desc: "Experience in hardware maintenance, local database administration, and internal network support.",

    // Resume Section
    resume_subtitle: "Trajectory",
    resume_title: "Academic & Professional Resume",
    resume_description: "History of studies, degrees, and industry experiences.",
    col_education: "Education & Courses",
    col_experience: "Experience & Activities",

    edu_1_date: "IN PROGRESS (Expected: Oct/2025)",
    edu_1_title: "Systems Development Degree (Technical)",
    edu_1_inst: "SENAC Pernambuco (3rd Module)",
    edu_1_desc: "Focus on software engineering, advanced programming logic, and practical team projects.",

    edu_2_date: "FEB/2022 – JUL/2023",
    edu_2_title: "Postgraduate Degree in Data Science & Big Data Analytics",
    edu_2_inst: "Estácio University (Digital)",
    edu_2_desc: "Specialization in data mining, data visualization, applied statistics, and Big Data ecosystems.",

    edu_3_date: "FEB/2019 – DEC/2021",
    edu_3_title: "Bachelor Degree in Systems Analysis and Development",
    edu_3_inst: "Unibratec / Estácio, Recife",
    edu_3_desc: "Higher education degree with strong foundation in requirements analysis, object-oriented systems, and databases.",

    edu_4_date: "FEB/2014 – DEC/2017",
    edu_4_title: "Web Development & IT Technical Certificate",
    edu_4_inst: "Unibratec, Recife",
    edu_4_desc: "Fundamental concepts of web technology, computer networking, and website development.",

    exp_1_date: "FEB/2015 – OCT/2016",
    exp_1_title: "Network Manager",
    exp_1_inst: "Agência do Trabalhador, Jaboatão",
    exp_1_desc: "Responsible for preventive and corrective hardware maintenance, local database administration, and internal network infrastructure.",

    exp_2_date: "PRACTICAL PROJECT",
    exp_2_title: "Practical Projects Developer",
    exp_2_inst: "SENAI Areias & Python/Data Science Bootcamps",
    exp_2_desc: "Development of the <code>Ateli-MB-criative</code> project in JavaScript and active participation in Python and predictive analytics bootcamps.",

    exp_3_date: "LANGUAGES",
    exp_3_title: "English Language Advancement",
    exp_3_inst: "PROLINFO / UPE - POLI, Recife",
    exp_3_desc: "Continuous English language skill improvement focused on technical reading and documentation.",

    // Contact Section
    contact_subtitle: "Get In Touch",
    contact_title: "Let's Talk?",
    contact_description: "Available for new internship opportunities, software projects, and networking.",

    contact_phone_label: "Phone / WhatsApp",
    contact_email_label: "Direct Email",
    contact_linkedin_label: "LinkedIn",
    contact_github_label: "GitHub",

    form_name_label: "Your Name",
    form_name_ph: "Enter your full name",
    form_email_label: "Your Email",
    form_email_ph: "youremail@example.com",
    form_subject_label: "Subject",
    form_subject_ph: "Internship Opportunity / Project / Contact",
    form_message_label: "Message",
    form_message_ph: "Write your message here...",
    form_submit_btn: "Send Message",
    form_submitting: "Sending...",
    form_success_msg: "Message sent successfully! I will reply shortly.",

    // Footer
    footer_rights: "© 2026 José Miguel. All rights reserved."
  }
};

let currentLanguage = localStorage.getItem('preferred_lang') || 'pt';

// Local Storage Cache for Dynamic Auto-Translations
const translationCache = JSON.parse(localStorage.getItem('auto_trans_cache') || '{}');

/**
 * Automatically translates text from PT to EN using Google Translate free endpoint
 */
async function autoTranslate(text, targetLang = 'en') {
  if (!text || text.trim() === '') return text;
  const cleanText = text.trim();
  const cacheKey = `${targetLang}:${cleanText}`;
  if (translationCache[cacheKey]) {
    return translationCache[cacheKey];
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl=${targetLang}&dt=t&q=${encodeURIComponent(cleanText)}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data && data[0]) {
      const translatedText = data[0].map(item => item[0]).join('');
      translationCache[cacheKey] = translatedText;
      localStorage.setItem('auto_trans_cache', JSON.stringify(translationCache));
      return translatedText;
    }
  } catch (err) {
    console.warn('Auto-translation failed, falling back to original text:', err);
  }
  return text;
}

/**
 * Set current active language and update UI elements
 */
async function setLanguage(lang) {
  if (lang !== 'pt' && lang !== 'en') return;
  currentLanguage = lang;
  localStorage.setItem('preferred_lang', lang);

  // Update text elements with data-i18n attribute
  const i18nElements = document.querySelectorAll('[data-i18n]');
  for (const element of i18nElements) {
    if (!element.dataset.initialPt) {
      element.dataset.initialPt = element.innerHTML;
    }
    const key = element.getAttribute('data-i18n');
    const currentPtHtml = element.dataset.initialPt;

    if (lang === 'pt') {
      element.innerHTML = currentPtHtml;
    } else {
      const originalDictPt = translations.pt ? translations.pt[key] : null;
      const isEdited = originalDictPt && (currentPtHtml.trim() !== originalDictPt.trim());

      if (translations.en && translations.en[key] && !isEdited) {
        element.innerHTML = translations.en[key];
      } else {
        // If content was edited in index.html or doesn't exist in dict, auto-translate!
        element.innerHTML = currentPtHtml; // show fallback while translating
        autoTranslate(currentPtHtml, 'en').then(translated => {
          if (currentLanguage === 'en') {
            element.innerHTML = translated;
          }
        });
      }
    }
  }

  // Update input placeholders with data-i18n-ph attribute
  const phElements = document.querySelectorAll('[data-i18n-ph]');
  for (const element of phElements) {
    if (!element.dataset.initialPtPh) {
      element.dataset.initialPtPh = element.placeholder;
    }
    const key = element.getAttribute('data-i18n-ph');
    const currentPtPh = element.dataset.initialPtPh;

    if (lang === 'pt') {
      element.placeholder = currentPtPh;
    } else {
      const originalDictPtPh = translations.pt ? translations.pt[key] : null;
      const isEditedPh = originalDictPtPh && (currentPtPh.trim() !== originalDictPtPh.trim());

      if (translations.en && translations.en[key] && !isEditedPh) {
        element.placeholder = translations.en[key];
      } else {
        autoTranslate(currentPtPh, 'en').then(translated => {
          if (currentLanguage === 'en') {
            element.placeholder = translated;
          }
        });
      }
    }
  }

  // Update toggle button appearance
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  if (langToggleBtn) {
    if (lang === 'en') {
      langToggleBtn.innerHTML = `<span style="font-size: 1rem;">🇺🇸</span> <strong>EN</strong> / PT`;
      langToggleBtn.title = "Switch to Portuguese / Mudar para Português";
    } else {
      langToggleBtn.innerHTML = `<span style="font-size: 1rem;">🇧🇷</span> <strong>PT</strong> / EN`;
      langToggleBtn.title = "Switch to English / Mudar para Inglês";
    }
  }

  // Event trigger for github projects re-render if needed
  document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

/**
 * Toggle language between PT and EN
 */
function toggleLanguage() {
  const newLang = currentLanguage === 'pt' ? 'en' : 'pt';
  setLanguage(newLang);
}

document.addEventListener('DOMContentLoaded', () => {
  // Apply saved language preference
  setLanguage(currentLanguage);

  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) {
    langBtn.addEventListener('click', toggleLanguage);
  }
});
