/**
 * profiles.js
 * CRUD de perfis. Depende de storage.js.
 * 
 * Este módulo gerencia todas as operações com perfis de usuário:
 * - Criar novos perfis
 * - Atualizar dados de perfis existentes
 * - Deletar perfis
 * - Recuperar informações de perfis
 * 
 * Todos os dados são persistidos em localStorage através do módulo Storage
 */

/**
 * Objeto Profiles: Camada de negócio para perfis
 * Implementa o padrão CRUD (Create, Read, Update, Delete)
 */
const Profiles = {

    /**
     * Retorna array com TODOS os perfis salvos
     * @returns {Array} Lista completa de perfis
     */
    getAll() {
        return Storage.getProfiles();
    },

    /**
     * Cria um novo perfil e salva em localStorage
     * @param {string} name - Nome do perfil
     * @param {string} avatar - Nome do arquivo de imagem (ex: 'perfil_3.jpg')
     * @returns {Object} Objeto do perfil criado { id, name, avatar }
     */
    create(name, avatar) {
        // Recupera lista atual de perfis
        const profiles = Storage.getProfiles();
        
        // Gera ID único usando timestamp (ex: p_1704067200000)
        const id = 'p_' + Date.now();
        
        // Cria objeto do novo perfil com trim() para remover espaços
        const newProfile = { id, name: name.trim(), avatar };
        
        // Adiciona o novo perfil à lista
        profiles.push(newProfile);
        
        // Salva lista atualizada no localStorage
        Storage.saveProfiles(profiles);
        
        // Inicializa registro de progresso vazio para este perfil
        // (rastreará quais episódios foram assistidos)
        Storage.saveProgress(id, {});
        
        return newProfile;
    },

    /**
     * Atualiza nome e/ou avatar de um perfil existente
     * @param {string} id - ID único do perfil (ex: 'p_1704067200000')
     * @param {string} name - Novo nome do perfil
     * @param {string} avatar - Novo arquivo de imagem
     * @returns {Object|null} Perfil atualizado ou null se não encontrado
     */
    update(id, name, avatar) {
        // Recupera lista atual de perfis
        const profiles = Storage.getProfiles();
        
        // Busca índice do perfil com o ID fornecido
        const idx = profiles.findIndex(p => p.id === id);
        
        // Se não encontrou, retorna null
        if (idx === -1) return null;
        
        // Atualiza o perfil mantendo o ID e atualizando nome/avatar
        profiles[idx] = { ...profiles[idx], name: name.trim(), avatar };
        
        // Salva alterações no localStorage
        Storage.saveProfiles(profiles);
        
        return profiles[idx];
    },

    /**
     * Deleta um perfil e todo seu histórico de progresso
     * @param {string} id - ID único do perfil a deletar
     */
    delete(id) {
        // Remove o perfil da lista (filtra mantendo apenas os que têm ID diferente)
        const profiles = Storage.getProfiles().filter(p => p.id !== id);
        
        // Salva nova lista sem o perfil deletado
        Storage.saveProfiles(profiles);
        
        // Apaga todo histórico de progresso (episódios assistidos) deste perfil
        Storage.deleteProfileData(id);
        
        // Se este perfil era o ativo, remove a seleção
        const active = Storage.getActiveProfile();
        if (active && active.id === id) Storage.clearActiveProfile();
    },

    /**
     * Busca um perfil específico pelo ID
     * @param {string} id - ID único do perfil
     * @returns {Object|null} Objeto do perfil ou null se não encontrado
     */
    getById(id) {
        return Storage.getProfiles().find(p => p.id === id) || null;
    },
};


/**
 * AVATARS: Array com nomes dos arquivos de imagem disponíveis
 * Estas imagens estão localizadas em: nana-streaming/assets/
 * 
 * Cada perfil deve usar um destes nomes para seu avatar
 * Ex: { id: 'p_123', name: 'João', avatar: 'perfil_3.jpg' }
 */
const AVATARS = [
    'perfil_3.jpg',    // Avatar disponível 1
    'perfil_4.jpg',    // Avatar disponível 2
    'perfil_5.jpg',    // Avatar disponível 3
    'perfil_7.jpg',    // Avatar disponível 4
    'perfil_9.jpg',    // Avatar disponível 5
    'perfil_10.jpg',   // Avatar disponível 6
    'perfil_11.jpg',   // Avatar disponível 7
];
