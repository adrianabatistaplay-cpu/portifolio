// Lista de projetos - Você pode adicionar mais aqui seguindo o mesmo padrão
const projects = [
    {
        title: "Em Construção",
        description: "Projeto em andamento. Atualmente focado na estruturação do sistema.",
        technologies: ["HTML", "CSS"],
        image: "foto2.jpeg", // Nome da sua imagem aleatória
        link: "#" // Link para o projeto no futuro
    }
];

function renderProjects() {
    const container = document.getElementById('projects-container');
    
    // Verifica se o container existe para não dar erro
    if (!container) return;

    container.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        // Cria os badges de tecnologia
        const techBadges = project.technologies.map(tech => 
            `<span class="tech-badge">${tech}</span>`
        ).join('');
        
        projectCard.innerHTML = `
            <div class="project-img-container">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-tech">
                    ${techBadges}
                </div>
                <a href="${project.link}" target="_blank" class="project-link">Ver projeto →</a>
            </div>
        `;
        
        container.appendChild(projectCard);
    });
}

// Inicia a função quando a página termina de carregar
document.addEventListener('DOMContentLoaded', renderProjects);