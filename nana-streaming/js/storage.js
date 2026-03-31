/**
 * storage.js
 * Camada de acesso ao localStorage.
 * 
 * Este módulo centraliza TODAS as operações com localStorage, funcionando como
 * camada de abstração. Nenhum outro arquivo acessa localStorage diretamente.
 * 
 * Dados armazenados:
 * 1. PERFIS - lista de todos os perfis de usuário
 * 2. PERFIL ATIVO - qual perfil está selecionado momentaneamente
 * 3. PROGRESSO - histórico de episódios assistidos por perfil
 */

/**
 * KEYS: Objeto com todas as chaves usadas no localStorage
 * Centralizar as chaves evita erros de digitação
 */
const KEYS = {
    PROFILES:       'nana_profiles',           // Chave para armazenar lista de perfis
    ACTIVE_PROFILE: 'nana_active_profile',     // Chave para perfil selecionado
    PROGRESS:       (profileId) => `nana_progress_${profileId}`, // Chave dinâmica por perfil
};

/**
 * Storage: Camada de acesso a localStorage
 * Todos os métodos lêm e escrevem em localStorage de forma centralizada
 */
const Storage = {

    // ════════════════════════════════════════════════════════════
    // SEÇÃO 1: GERENCIAR PERFIS
    // ════════════════════════════════════════════════════════════

    /**
     * Recupera lista completa de todos os perfis salvos
     * @returns {Array} Lista de perfis ou [] se vazio
     */
    getProfiles() {
        const raw = localStorage.getItem(KEYS.PROFILES);
        return raw ? JSON.parse(raw) : [];
    },

    /**
     * Salva lista completa de perfis no localStorage
     * @param {Array} profiles - Array de objetos perfil
     */
    saveProfiles(profiles) {
        localStorage.setItem(KEYS.PROFILES, JSON.stringify(profiles));
    },

    // ════════════════════════════════════════════════════════════
    // SEÇÃO 2: PERFIL ATIVO (qual está selecionado agora)
    // ════════════════════════════════════════════════════════════

    /**
     * Retorna o perfil que está ativo/selecionado no momento
     * @returns {Object|null} Objeto do perfil ativo ou null se nenhum selecionado
     */
    getActiveProfile() {
        const raw = localStorage.getItem(KEYS.ACTIVE_PROFILE);
        return raw ? JSON.parse(raw) : null;
    },

    /**
     * Define qual perfil é o ativo (selecionado)
     * Usado quando usuário clica em um perfil para entrar no catálogo
     * @param {Object} profile - Objeto completo do perfil a ativar
     */
    setActiveProfile(profile) {
        localStorage.setItem(KEYS.ACTIVE_PROFILE, JSON.stringify(profile));
    },

    /**
     * Remove a seleção do perfil ativo
     * Usado quando usuário clica "Trocar perfil" ou loga out
     */
    clearActiveProfile() {
        localStorage.removeItem(KEYS.ACTIVE_PROFILE);
    },

    // ════════════════════════════════════════════════════════════
    // SEÇÃO 3: PROGRESSO DE EPISÓDIOS
    // ════════════════════════════════════════════════════════════
    // Estrutura: { [episodeNumber]: { watched, seconds, duration, updatedAt } }
    // Exemplo: { "1": { watched: true, seconds: 2400, duration: 2400, updatedAt: 123456 } }

    /**
     * Recupera histórico de progresso de um perfil
     * Mostra quais episódios foram assistidos e quanto
     * @param {string} profileId - ID do perfil
     * @returns {Object} Objeto com progresso de cada episódio ou {} se vazio
     */
    getProgress(profileId) {
        const raw = localStorage.getItem(KEYS.PROGRESS(profileId));
        return raw ? JSON.parse(raw) : {};
    },

    /**
     * Salva histórico completo de progresso de um perfil
     * @param {string} profileId - ID do perfil
     * @param {Object} progress - Objeto com progresso de cada episódio
     */
    saveProgress(profileId, progress) {
        localStorage.setItem(KEYS.PROGRESS(profileId), JSON.stringify(progress));
    },

    /**
     * Atualiza progresso de um episódio ESPECÍFICO
     * Marca automaticamente como "assistido" se ultrapassou 90% do tempo
     * @param {string} profileId - ID do perfil
     * @param {number} episodeNumber - Número do episódio
     * @param {number} seconds - Segundos assistidos neste episódio
     * @param {number} duration - Duração total do episódio em segundos
     */
    setEpisodeProgress(profileId, episodeNumber, seconds, duration) {
        // Carrega progresso atual deste perfil
        const progress = Storage.getProgress(profileId);
        
        // Atualiza ou cria entrada para este episódio
        progress[episodeNumber] = {
            seconds,                                      // Tempo assistido
            duration,                                     // Duração total
            watched: duration > 0 && (seconds / duration) >= 0.9,  // true se >= 90%
            updatedAt: Date.now(),                       // Timestamp da atualização
        };
        
        // Salva progresso atualizado
        Storage.saveProgress(profileId, progress);
    },

    /**
     * Deleta TODO o histórico de um perfil (usado ao deletar perfil)
     * @param {string} profileId - ID do perfil a limpar
     */
    deleteProfileData(profileId) {
        localStorage.removeItem(KEYS.PROGRESS(profileId));
    },
};
