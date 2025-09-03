// ===============================================
// CORE UI & NAVIGATION
// ===============================================

// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobileMenuButton');
const mobileMenu = document.getElementById('mobileMenu');
mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

function toggleMobileMenu() {
    mobileMenu.classList.add('hidden');
}

// Page navigation
let currentPage = 'home';
let projectBeingEdited = null; // Variável para rastrear o projeto em edição

function showPage(pageId, event) {
    if (event) event.preventDefault(); // Evita o comportamento padrão do link

    // Esconde todas as seções da página
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));

    // Exibe a seção da página selecionada
    const page = document.getElementById(pageId + 'Page');
    if (page) {
        page.classList.remove('hidden');
        currentPage = pageId;
        updateNavbarActive();
        loadPageContent(pageId);
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Esconde ou exibe o rodapé
        const footer = document.getElementById('mainFooter');
        if (['login', 'cadastro', 'dashboard'].includes(pageId)) {
            footer.style.display = 'none';
        } else {
            footer.style.display = 'block';
        }
    }
}

function updateNavbarActive() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        // Check if the link text contains the current page name
        if (link.textContent.trim().toLowerCase().includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

// Load page specific content (e.g., projects, blog posts)
function loadPageContent(pageId) {
    switch (pageId) {
        case 'projetos':
            loadProjetos();
            break;
        case 'blog':
            loadBlog();
            break;
        case 'dashboard':
            loadDashboard();
            break;
        default:
            // No specific content to load for other pages
            break;
    }
}


// ===============================================
// DATABASE SIMULATION (LocalStorage)
// ===============================================

class Database {
    constructor() {
        this.init();
    }
    init() {
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([{
                id: 1,
                name: 'Administrador CDR',
                email: 'admin123@exemplo.com',
                institution: 'CDR Sul Tocantins',
                project: 'Sistema de Gestão CDR',
                password: '123',
                role: 'admin'
            }]));
        }
        if (!localStorage.getItem('projects')) {
            localStorage.setItem('projects', JSON.stringify([{
                id: 1,
                title: 'Agricultura Sustentável 4.0',
                description: 'Implementação de tecnologias digitais para otimização da produção agrícola sustentável na região.',
                leader: 'Dr. Vitor mendes Vilas Boas',
                institution: 'UFT - Universidade Federal do Tocantins',
                status: 'ativo',
                startDate: '2024-01-15',
                endDate: '2024-12-15',
                progress: 75,
                area: 'agricultura',
                userId: 1
            }, {
                id: 2,
                title: 'AWIRE DIGITAL',
                description: 'Desenvolvimento de sistema para divulgação do projeto AWIRE DIGITAL integrado DIVULGAÇÃO DOS ARTESANATOS INDÍGENAS.',
                leader: 'Dra. Virginia Venega',
                institution: 'IFTO - Instituto Federal do Tocantins',
                status: 'ativo',
                startDate: '2024-02-01',
                endDate: '2025-01-31',
                progress: 60,
                area: 'tecnologia', // A área foi ajustada para 'tecnologia'
                userId: 1
            }, {
                id: 3,
                title: 'Energia Solar Comunitária',
                description: 'Instalação de sistemas de energia solar em comunidades rurais, promovendo acesso à energia limpa.',
                leader: 'Eng. Dr. Rodrigo José de Sá',
                institution: 'UNITINS - Universidade do Tocantins',
                status: 'concluido',
                startDate: '2023-06-01',
                endDate: '2024-05-31',
                progress: 100,
                area: 'energia',
                userId: 1
            }]));
        }
        if (!localStorage.getItem('blogPosts')) {
            localStorage.setItem('blogPosts', JSON.stringify([{
                id: 1,
                title: 'Inovação Tecnológica Transforma Agricultura no Sul do Tocantins',
                content: 'Projeto pioneiro implementa sistema de monitoramento inteligente em propriedades rurais...',
                author: 'Dr. Vitor Mendes Vilas Boas',
                date: '2025-11-15',
                category: 'Agricultura',
                featured: true
            }, {
                id: 2,
                title: 'Sustentabilidade e Desenvolvimento Regional: Novos Horizontes',
                content: 'Análise dos impactos dos projetos sustentáveis na economia regional...',
                author: 'Dra. Virginia Venega',
                date: '2025-11-10',
                category: 'Sustentabilidade',
                featured: false
            }, {
                id: 3,
                title: 'Parcerias Estratégicas Fortalecem Pesquisa no Tocantins',
                content: 'Novas colaborações entre universidades e empresas ampliam possibilidades...',
                author: 'Dr. Rodrigo José de Sá',
                date: '2025-11-05',
                category: 'Parcerias',
                featured: false
            }]));
        }
    }
    getUsers() { return JSON.parse(localStorage.getItem('users') || '[]'); }
    getUserByEmail(email) { return this.getUsers().find(u => u.email === email); }
    validateLogin(email, password) {
        const user = this.getUserByEmail(email);
        return user && user.password === password ? user : null;
    }
    addUser(user) {
        const users = this.getUsers();
        user.id = users.length + 1;
        user.role = 'user';
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        return user;
    }
    updateUser(userId, data) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.id === userId);
        if (idx !== -1) {
            users[idx] = { ...users[idx], ...data };
            localStorage.setItem('users', JSON.stringify(users));
            return users[idx];
        }
        return null;
    }
    getProjects() { return JSON.parse(localStorage.getItem('projects') || '[]'); }
    addProject(project) {
        const projects = this.getProjects();
        project.id = projects.length + 1;
        projects.push(project);
        localStorage.setItem('projects', JSON.stringify(projects));
        return project;
    }
    getProjectsByUser(userId) {
        return this.getProjects().filter(p => p.userId === userId);
    }
    updateProject(projectId, data) {
        const projects = this.getProjects();
        const idx = projects.findIndex(p => p.id === projectId);
        if (idx !== -1) {
            projects[idx] = { ...projects[idx], ...data };
            localStorage.setItem('projects', JSON.stringify(projects));
            return projects[idx];
        }
        return null;
    }
    deleteProject(projectId) {
        const projects = this.getProjects().filter(p => p.id !== projectId);
        localStorage.setItem('projects', JSON.stringify(projects));
        return true;
    }
    getBlogPosts() { return JSON.parse(localStorage.getItem('blogPosts') || '[]'); }
}
const db = new Database();
let currentUser = null;


// ===============================================
// HELPER FUNCTIONS
// ===============================================

function getProjectImage(area) {
    switch (area) {
        case 'agricultura':
            return 'tecnologia.png';
        case 'tecnologia':
            return 'awire.jpg';
        case 'energia':
            return 'instalacao.png';
        default:
            return 'placeholder.png'; // Uma imagem padrão, caso a área não seja encontrada
    }
}

function getProjectIcon(area) {
    return {
        agricultura: 'seedling',
        energia: 'solar-panel',
        agua: 'tint',
        tecnologia: 'microchip'
    } [area] || 'project-diagram';
}

function getStatusText(status) {
    return {
        ativo: 'Em Andamento',
        concluido: 'Concluído',
        planejamento: 'Em Planejamento',
        rascunho: 'Rascunho'
    } [status] || status;
}

function getStatusClass(status) {
    return {
        ativo: 'bg-green-100 text-green-800',
        concluido: 'bg-blue-100 text-blue-800',
        planejamento: 'bg-yellow-100 text-yellow-800',
        rascunho: 'bg-gray-100 text-gray-800'
    } [status] || 'bg-gray-100 text-gray-800';
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}


// ===============================================
// PAGE CONTENT LOADERS
// ===============================================

function loadProjetos() {
    const projects = db.getProjects();
    const container = document.getElementById('listaProjetos');
    if (!container) return;
    container.innerHTML = projects.map(p => `
        <article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition flex flex-col">
            <img src="${getProjectImage(p.area)}" alt="${p.title}" class="w-full h-48 object-cover">
            <div class="p-6 flex flex-col flex-grow">
                <span class="inline-block ${getStatusClass(p.status)} rounded-full px-3 py-1 text-sm font-semibold mb-2">${getStatusText(p.status)}</span>
                <h3 class="text-xl font-semibold mb-2">${p.title}</h3>
                <p class="text-gray-600 flex-grow">${p.description}</p>
                <small class="text-gray-500 mt-3 block"><i class="fas fa-building mr-1"></i>${p.institution}</small>
                <div class="mt-4">
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="bg-[var(--primary-green)] h-2.5 rounded-full" style="width: ${p.progress}%;"></div>
                    </div>
                    <small class="text-gray-500">${p.progress}% concluído</small>
                </div>
            </div>
        </article>
    `).join('');
}

function loadBlog() {
    const posts = db.getBlogPosts();
    const container = document.getElementById('listaBlog');
    if (!container) return;
    container.innerHTML = posts.map(post => `
      <article class="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition">
        <div class="flex items-center justify-center h-48 bg-gradient-to-tr from-[var(--secondary-green)] to-[var(--light-green)] text-white text-4xl p-8">
          <i class="fas fa-newspaper"></i>
        </div>
        <div class="p-6 flex flex-col flex-grow">
          <time class="text-[var(--secondary-green)] mb-2">${formatDate(post.date)}</time>
          <h3 class="text-xl font-semibold mb-2">${post.title}</h3>
          <p class="text-gray-600 flex-grow">${post.content.substring(0, 100)}...</p>
          <div class="flex justify-between items-center mt-4">
            <small class="text-gray-500">Por ${post.author}</small>
            <span class="bg-blue-600 text-white rounded-full px-3 py-1 text-sm font-semibold">${post.category}</span>
          </div>
          <button onclick="showBlogPost(${post.id})" class="mt-4 bg-[var(--primary-green)] hover:bg-[var(--secondary-green)] text-white font-semibold rounded-lg px-6 py-2 transition self-start">Ler Mais</button>
        </div>
      </article>
    `).join('');
}

function showBlogPost(id) {
    alert('Funcionalidade de visualização de post individual será implementada em breve!');
}

// API URL
const API_URL = 'http://localhost/CDR_JOEL/api/';
// ===============================================
// AUTHENTICATION
// ===============================================

document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const user = db.validateLogin(email, password);
    if (user) {
        currentUser = user;
        document.getElementById('loginAlert').classList.add('hidden');
        showPage('dashboard');
    } else {
        document.getElementById('loginAlert').classList.remove('hidden');
    }
});

document.getElementById('cadastroForm').addEventListener('submit', e => {
    e.preventDefault();
    const nome = document.getElementById('cadastroNome').value.trim();
    const email = document.getElementById('cadastroEmail').value.trim();
    const instituicao = document.getElementById('cadastroInstituicao').value.trim();
    const projeto = document.getElementById('cadastroProjeto').value.trim();
    const senha = document.getElementById('cadastroSenha').value;
    const confirmarSenha = document.getElementById('cadastroConfirmarSenha').value;
    if (senha !== confirmarSenha) {
        alert('As senhas não coincidem!');
        return;
    }
    if (!/(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}/.test(senha)) {
        alert('A senha deve ter pelo menos 6 caracteres com letras e números!');
        return;
    }
    if (db.getUserByEmail(email)) {
        alert('Este e-mail já está cadastrado!');
        return;
    }
    db.addUser({
        name: nome,
        email,
        institution: instituicao,
        project: projeto,
        password: senha
    });
    document.getElementById('cadastroAlert').classList.remove('hidden');
    e.target.reset();
    setTimeout(() => showPage('login'), 2000);
});


// ===============================================
// DASHBOARD
// ===============================================

function loadDashboard() {
    if (!currentUser) {
        showPage('login');
        return;
    }
    document.getElementById('dashboardUserName').textContent = currentUser.name;
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('pt-BR');
    loadDashboardProjects();
    loadUserProfile();
    showDashboardSection('overview');
}

function loadDashboardProjects() {
    const userProjects = db.getProjectsByUser(currentUser.id);
    const tableBody = document.getElementById('dashboardProjectsTable');
    if (tableBody) {
        tableBody.innerHTML = userProjects.slice(0, 5).map(p => `
            <tr class="border-b border-gray-300">
                <td class="py-2 px-4">${p.title}</td>
                <td class="py-2 px-4"><span class="${getStatusClass(p.status)} rounded-full px-3 py-1 text-sm font-semibold">${getStatusText(p.status)}</span></td>
                <td class="py-2 px-4">
                    <div class="w-full bg-gray-200 rounded-full h-2.5 mb-1">
                        <div class="bg-[var(--primary-green)] h-2.5 rounded-full" style="width: ${p.progress}%;"></div>
                    </div>
                    ${p.progress}%
                </td>
                <td class="py-2 px-4">${p.endDate ? formatDate(p.endDate) : '-'}</td>
                <td class="py-2 px-4">
                    <button class="text-[var(--primary-green)] hover:text-[var(--secondary-green)]" onclick="editProject(${p.id})" aria-label="Editar projeto ${p.title}">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
    const projectsList = document.getElementById('dashboardProjectsList');
    if (projectsList) {
        projectsList.innerHTML = userProjects.map(p => `
            <article class="bg-white rounded-xl shadow-lg p-6 flex flex-col hover:shadow-2xl transition">
                <div class="flex justify-between items-start mb-3">
                    <h4 class="font-semibold">${p.title}</h4>
                    <span class="${getStatusClass(p.status)} rounded-full px-3 py-1 text-sm font-semibold">${getStatusText(p.status)}</span>
                </div>
                <p class="text-gray-600 text-sm flex-grow mb-4">${p.description}</p>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                    <div class="bg-[var(--primary-green)] h-2.5 rounded-full" style="width: ${p.progress}%;"></div>
                </div>
                <div class="flex justify-between items-center">
                    <small class="text-gray-500">${p.progress}% concluído</small>
                    <div class="space-x-2">
                        <button class="text-[var(--primary-green)] hover:text-[var(--secondary-green)]" onclick="editProject(${p.id})" aria-label="Editar projeto ${p.title}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="text-red-600 hover:text-red-800" onclick="deleteProject(${p.id})" aria-label="Excluir projeto ${p.title}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }
}

function loadUserProfile() {
    if (!currentUser) return;
    document.getElementById('perfilNome').value = currentUser.name;
    document.getElementById('perfilEmail').value = currentUser.email;
    document.getElementById('perfilInstituicao').value = currentUser.institution;
}

function showDashboardSection(section, event) {
    if (event) event.preventDefault();
    document.querySelectorAll('.dashboard-section').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById('dashboard' + section.charAt(0).toUpperCase() + section.slice(1));
    if (target) target.classList.remove('hidden');
    document.querySelectorAll('.dashboard-menu-item').forEach(link => link.classList.remove('active'));
    if (event) event.currentTarget.classList.add('active');
}

// ===============================================
// FORMS (New Project, Profile, Contact)
// ===============================================

document.getElementById('novoProjetoForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!currentUser) return;
    const projectData = {
        title: document.getElementById('projetoTitulo').value.trim(),
        description: document.getElementById('projetoDescricao').value.trim(),
        leader: document.getElementById('projetoLider').value.trim(),
        institution: document.getElementById('projetoInstituicao').value.trim(),
        status: document.getElementById('projetoStatus').value,
        startDate: document.getElementById('projetoDataInicio').value,
        endDate: document.getElementById('projetoDataFim').value,
        link: document.getElementById('projetoLink').value.trim(),
        progress: projectBeingEdited ? projectBeingEdited.progress : 0,
        area: 'tecnologia',
        userId: currentUser.id
    };

    if (projectBeingEdited) {
        db.updateProject(projectBeingEdited.id, projectData);
        alert('Projeto atualizado com sucesso!');
        projectBeingEdited = null;
    } else {
        db.addProject(projectData);
        alert('Projeto criado com sucesso!');
    }

    e.target.reset();
    document.querySelector('#novoProjetoForm button[type="submit"]').innerHTML = '<i class="fas fa-save mr-2"></i> Salvar Projeto';
    document.querySelector('#dashboardNovoProjeto h2').textContent = 'Novo Projeto';
    showDashboardSection('projetos', null);
    loadDashboardProjects();
});

document.getElementById('perfilForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!currentUser) return;
    const updatedData = {
        name: document.getElementById('perfilNome').value.trim(),
        institution: document.getElementById('perfilInstituicao').value.trim()
    };
    const updatedUser = db.updateUser(currentUser.id, updatedData);
    if (updatedUser) {
        currentUser = updatedUser;
        alert('Perfil atualizado com sucesso!');
    }
});

document.getElementById('senhaForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!currentUser) return;
    const senhaAtual = document.getElementById('senhaAtual').value;
    const novaSenha = document.getElementById('novaSenha').value;
    const confirmarNovaSenha = document.getElementById('confirmarNovaSenha').value;
    if (senhaAtual !== currentUser.password) {
        alert('Senha atual incorreta!');
        return;
    }
    if (novaSenha !== confirmarNovaSenha) {
        alert('As senhas não coincidem!');
        return;
    }
    if (!/(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}/.test(novaSenha)) {
        alert('A nova senha deve ter pelo menos 6 caracteres com letras e números!');
        return;
    }
    const updatedUser = db.updateUser(currentUser.id, { password: novaSenha });
    if (updatedUser) {
        currentUser = updatedUser;
        alert('Senha alterada com sucesso!');
        e.target.reset();
    }
});

document.getElementById('contatoForm').addEventListener('submit', e => {
    e.preventDefault();
    const alertBox = document.getElementById('contatoAlert');
    alertBox.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => alertBox.classList.add('hidden'), 5000);
});

// ===============================================
// ACTIONS (Edit, Delete, Logout, Reports)
// ===============================================

function editProject(id) {
    const projectToEdit = db.getProjects().find(p => p.id === id);
    if (!projectToEdit) return;

    projectBeingEdited = projectToEdit;

    document.getElementById('projetoTitulo').value = projectToEdit.title;
    document.getElementById('projetoDescricao').value = projectToEdit.description;
    document.getElementById('projetoLider').value = projectToEdit.leader;
    document.getElementById('projetoInstituicao').value = projectToEdit.institution;
    document.getElementById('projetoStatus').value = projectToEdit.status;
    document.getElementById('projetoDataInicio').value = projectToEdit.startDate;
    document.getElementById('projetoDataFim').value = projectToEdit.endDate;
    document.getElementById('projetoLink').value = projectToEdit.link;

    showDashboardSection('novo-projeto', null);
    document.querySelector('#novoProjetoForm button[type="submit"]').innerHTML = '<i class="fas fa-save mr-2"></i> Salvar Alterações';
    document.querySelector('#dashboardNovoProjeto h2').textContent = 'Editar Projeto';
}

function deleteProject(id) {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
        db.deleteProject(id);
        loadDashboardProjects();
        alert('Projeto excluído com sucesso!');
    }
}

function logout() {
    currentUser = null;
    showPage('home');
}

function generatePDF() {
    if (!currentUser) {
        alert('Você precisa estar logado para gerar relatórios.');
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const projects = db.getProjectsByUser(currentUser.id);
    const date = new Date().toLocaleDateString('pt-BR');
    
    let y = 20;
    doc.setFontSize(16);
    doc.text(`Relatório de Projetos - CDR Sul Tocantins`, 10, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`Gerado em: ${date}`, 10, y);
    y += 15;

    projects.forEach((p, index) => {
        if (y > 280) { // Nova página se o conteúdo for muito longo
            doc.addPage();
            y = 20;
        }
        doc.setFontSize(14);
        doc.text(`${index + 1}. ${p.title}`, 10, y);
        y += 7;
        doc.setFontSize(10);
        doc.text(`  Status: ${getStatusText(p.status)}`, 15, y);
        y += 5;
        doc.text(`  Progresso: ${p.progress}%`, 15, y);
        y += 5;
        doc.text(`  Prazo: ${p.endDate ? formatDate(p.endDate) : '-'}`, 15, y);
        y += 5;
        doc.text(`  Líder: ${p.leader}`, 15, y);
        y += 10;
    });
    
    doc.save(`Relatorio_Projetos_${date}.pdf`);
    alert('Relatório PDF gerado com sucesso!');
}

function generateExcel() {
    if (!currentUser) {
        alert('Você precisa estar logado para gerar relatórios.');
        return;
    }
    
    const projects = db.getProjectsByUser(currentUser.id);
    
    const data = projects.map(p => ({
        'Título do Projeto': p.title,
        'Descrição': p.description,
        'Líder': p.leader,
        'Instituição': p.institution,
        'Status': getStatusText(p.status),
        'Progresso (%)': p.progress,
        'Data de Início': p.startDate,
        'Data de Fim': p.endDate,
        'Link': p.link,
    }));
    
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Projetos");
    
    const date = new Date().toLocaleDateString('pt-BR').replace(/\//g, '-');
    XLSX.writeFile(wb, `Relatorio_Projetos_${date}.xlsx`);
    
    alert('Relatório Excel gerado com sucesso!');
}

// ===============================================
// INITIALIZATION
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    showPage('home');

    // Filters for projects page
    const filtroStatus = document.getElementById('filtroStatus');
    const filtroArea = document.getElementById('filtroArea');
    const buscaProjeto = document.getElementById('buscaProjeto');

    function filterProjects() {
        let projects = db.getProjects();
        const status = filtroStatus.value;
        const area = filtroArea.value;
        const search = buscaProjeto.value.toLowerCase();

        if (status) projects = projects.filter(p => p.status === status);
        if (area) projects = projects.filter(p => p.area === area);
        if (search) projects = projects.filter(p => p.title.toLowerCase().includes(search) || p.description.toLowerCase().includes(search));

        const container = document.getElementById('listaProjetos');
        if (!container) return;
        container.innerHTML = projects.map(p => `
            <article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition flex flex-col">
                <img src="${getProjectImage(p.area)}" alt="${p.title}" class="w-full h-48 object-cover">
                <div class="p-6 flex flex-col flex-grow">
                    <span class="inline-block ${getStatusClass(p.status)} rounded-full px-3 py-1 text-sm font-semibold mb-2">${getStatusText(p.status)}</span>
                    <h3 class="text-xl font-semibold mb-2">${p.title}</h3>
                    <p class="text-gray-600 flex-grow">${p.description}</p>
                    <small class="text-gray-500 mt-3 block"><i class="fas fa-building mr-1"></i>${p.institution}</small>
                    <div class="mt-4">
                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                            <div class="bg-[var(--primary-green)] h-2.5 rounded-full" style="width: ${p.progress}%;"></div>
                        </div>
                        <small class="text-gray-500">${p.progress}% concluído</small>
                    </div>
                </div>
            </article>
        `).join('');
    }
    filtroStatus.addEventListener('change', filterProjects);
    filtroArea.addEventListener('change', filterProjects);
    buscaProjeto.addEventListener('input', filterProjects);
});