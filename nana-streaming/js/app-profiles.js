/**
 * app-profiles.js
 * Controla a tela index.html: renderiza perfis, abre/fecha modais, gerencia eventos.
 * Depende de storage.js e profiles.js.
 */

// ── Elementos do DOM ─────────────────────────────────────

const grid        = document.getElementById('profiles-grid');
const btnManage   = document.getElementById('btn-manage');

// Modal criar
const modalCreate       = document.getElementById('modal-create');
const inputCreateName   = document.getElementById('input-create-name');
const inputCreateAvatar = document.getElementById('input-create-avatar');
const pickerCreate      = document.getElementById('avatar-picker-create');
const btnConfirmCreate  = document.getElementById('btn-confirm-create');

// Modal editar
const modalEdit         = document.getElementById('modal-edit');
const inputEditId       = document.getElementById('input-edit-id');
const inputEditName     = document.getElementById('input-edit-name');
const inputEditAvatar   = document.getElementById('input-edit-avatar');
const pickerEdit        = document.getElementById('avatar-picker-edit');
const btnConfirmEdit    = document.getElementById('btn-confirm-edit');

// Modal deletar
const modalDelete       = document.getElementById('modal-delete');
const inputDeleteId     = document.getElementById('input-delete-id');
const btnConfirmDelete  = document.getElementById('btn-confirm-delete');

// Estado
let manageMode = false;

// ════════════════════════════════════════════════════════════
// INICIALIZAÇÃO
// ════════════════════════════════════════════════════════════

/**
 * Evento: Página carregada
 * Executa funções de inicialização
 */
document.addEventListener('DOMContentLoaded', () => {
    // Cria os pickers de avatar nos modais (cria e edita)
    buildAvatarPickers();
    
    // Renderiza perfis existentes + botão de adicionar
    renderGrid();
    
    // Conecta todos os event listeners
    bindEvents();
});

// ── Construção dos pickers de avatar ─────────────────────

function buildAvatarPickers() {
    [pickerCreate, pickerEdit].forEach(picker => {
        picker.innerHTML = '';
        AVATARS.forEach(file => {
            const div = document.createElement('div');
            div.className = 'avatar-option';
            div.dataset.file = file;
            div.innerHTML = `<img src="assets/${file}" alt="${file}">`;
            div.addEventListener('click', () => selectAvatar(picker, file));
            picker.appendChild(div);
        });
    });
    // Seleciona o primeiro por padrão no picker de criar
    selectAvatar(pickerCreate, AVATARS[0]);
}

function selectAvatar(picker, file) {
    picker.querySelectorAll('.avatar-option').forEach(el => {
        el.classList.toggle('selected', el.dataset.file === file);
    });
    // Atualiza o input hidden correspondente
    if (picker === pickerCreate) inputCreateAvatar.value = file;
    if (picker === pickerEdit)   inputEditAvatar.value   = file;
}

// ── Renderização do grid ──────────────────────────────────

function renderGrid() {
    grid.innerHTML = '';

    const profiles = Profiles.getAll();

    profiles.forEach((profile, i) => {
        const li = document.createElement('li');
        li.className = 'profile-card';
        li.dataset.id = profile.id;
        li.style.animationDelay = `${0.1 + i * 0.08}s`;

        li.innerHTML = `
            <div class="profile-avatar-wrap">
                <img src="assets/${profile.avatar}" alt="${profile.name}" draggable="false">
                <div class="edit-overlay" title="Editar perfil">✎</div>
                <button class="btn-delete-profile" title="Excluir perfil" aria-label="Excluir ${profile.name}">✕</button>
            </div>
            <span class="profile-name">${profile.name}</span>
        `;

        // Clicar no perfil → vai ao catálogo (fora do modo gerenciar)
        li.addEventListener('click', (e) => {
            if (manageMode) return;
            if (e.target.closest('.btn-delete-profile')) return;
            selectProfile(profile);
        });

        // Clicar no overlay de editar
        li.querySelector('.edit-overlay').addEventListener('click', (e) => {
            e.stopPropagation();
            openEditModal(profile);
        });

        // Clicar no X de deletar
        li.querySelector('.btn-delete-profile').addEventListener('click', (e) => {
            e.stopPropagation();
            openDeleteModal(profile.id);
        });

        grid.appendChild(li);
    });

    // Botão de adicionar sempre no final
    const addLi = document.createElement('li');
    addLi.className = 'profile-card card-add';
    addLi.innerHTML = `
        <div class="profile-avatar-wrap">
            <span class="add-icon">+</span>
        </div>
        <span class="profile-name">Adicionar</span>
    `;
    addLi.addEventListener('click', openCreateModal);
    grid.appendChild(addLi);

    // Reaplica o modo gerenciar se estiver ativo
    if (manageMode) grid.classList.add('manage-mode');
}

// ── Selecionar perfil e ir ao catálogo ────────────────────

function selectProfile(profile) {
    Storage.setActiveProfile(profile);
    window.location.href = 'pages/catalogo.html';
}

// ════════════════════════════════════════════════════════════
// MODO GERENCIAR
// ════════════════════════════════════════════════════════════

/**
 * Alterna entre modo NORMAL e modo GERENCIAR
 * 
 * NORMAL: clique no perfil vai para catálogo
 * GERENCIAR: botões de editar/deletar ficam visíveis
 */
function toggleManageMode() {
    // Inverte o estado
    manageMode = !manageMode;
    
    // Aplica/remove classe CSS para mostrar botões
    grid.classList.toggle('manage-mode', manageMode);
    
    // Muda o texto do botão
    btnManage.textContent = manageMode ? 'CONCLUÍDO' : 'GERENCIAR PERFIS';
    
    // Adiciona classe visual ao botão
    btnManage.classList.toggle('active', manageMode);
}

// ── Modais ────────────────────────────────────────────────

function openModal(modal) {
    modal.hidden = false;
}

function closeModal(modal) {
    modal.hidden = true;
}

function openCreateModal() {
    inputCreateName.value = '';
    selectAvatar(pickerCreate, AVATARS[0]);
    openModal(modalCreate);
    setTimeout(() => inputCreateName.focus(), 50);
}

function openEditModal(profile) {
    inputEditId.value   = profile.id;
    inputEditName.value = profile.name;
    selectAvatar(pickerEdit, profile.avatar);
    openModal(modalEdit);
    setTimeout(() => inputEditName.focus(), 50);
}

function openDeleteModal(profileId) {
    inputDeleteId.value = profileId;
    openModal(modalDelete);
}

// ── Ações dos modais ──────────────────────────────────────

function handleCreate() {
    const name = inputCreateName.value.trim();
    const avatar = inputCreateAvatar.value;
    if (!name) { inputCreateName.focus(); return; }
    Profiles.create(name, avatar);
    closeModal(modalCreate);
    renderGrid();
}

function handleEdit() {
    const id     = inputEditId.value;
    const name   = inputEditName.value.trim();
    const avatar = inputEditAvatar.value;
    if (!name) { inputEditName.focus(); return; }
    Profiles.update(id, name, avatar);
    closeModal(modalEdit);
    renderGrid();
}

function handleDelete() {
    const id = inputDeleteId.value;
    Profiles.delete(id);
    closeModal(modalDelete);
    renderGrid();
}

// ── Bind de eventos ───────────────────────────────────────

function bindEvents() {
    // Botão gerenciar
    btnManage.addEventListener('click', toggleManageMode);

    // Confirmar criar
    btnConfirmCreate.addEventListener('click', handleCreate);
    inputCreateName.addEventListener('keydown', e => { if (e.key === 'Enter') handleCreate(); });

    // Confirmar editar
    btnConfirmEdit.addEventListener('click', handleEdit);
    inputEditName.addEventListener('keydown', e => { if (e.key === 'Enter') handleEdit(); });

    // Confirmar deletar
    btnConfirmDelete.addEventListener('click', handleDelete);

    // Fechar ao clicar no fundo do overlay
    [modalCreate, modalEdit, modalDelete].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // Botões com data-close-modal
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        const targetId = btn.dataset.closeModal;
        btn.addEventListener('click', () => closeModal(document.getElementById(targetId)));
    });

    // ESC fecha qualquer modal aberto
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            [modalCreate, modalEdit, modalDelete].forEach(m => {
                if (!m.hidden) closeModal(m);
            });
        }
    });
}
