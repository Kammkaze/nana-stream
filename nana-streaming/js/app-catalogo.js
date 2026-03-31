/**
 * app-catalogo.js
 * Controla a tela do catálogo: navbar, episódios, player, progresso.
 * Depende de storage.js e episodes.js.
 */

// ── Elementos ─────────────────────────────────────────────

const navAvatar        = document.getElementById('nav-avatar');
const navName          = document.getElementById('nav-name');
const episodesGrid     = document.getElementById('episodes-grid');
const episodesGrid1    = document.getElementById('episodes-grid-1');
const episodesGrid2    = document.getElementById('episodes-grid-2');
const epCount          = document.getElementById('ep-count');
const navbar           = document.getElementById('navbar');

// Hero (pode ter múltiplos)
const btnHeroPlay1     = document.getElementById('btn-hero-play-1');
const btnHeroPlay2     = document.getElementById('btn-hero-play-2');
const btnHeroInfo      = document.getElementById('btn-hero-info');

// Player
const modalPlayer      = document.getElementById('modal-player');
const playerIframe     = document.getElementById('player-iframe');
const playerTitle      = document.getElementById('player-title');
const btnClosePlayer   = document.getElementById('btn-close-player');
const btnMarkWatched   = document.getElementById('btn-mark-watched');
const playerProgressFill = document.getElementById('player-progress-fill');

// ── Estado ────────────────────────────────────────────────

let activeProfile = null;
let currentEpisodeNumber = null;

// ════════════════════════════════════════════════════════════
// INICIALIZAÇÃO
// ════════════════════════════════════════════════════════════

/**
 * Evento: Página carregada
 * Executa funções de inicialização
 */
document.addEventListener('DOMContentLoaded', () => {
    // Recupera o perfil selecionado do localStorage
    activeProfile = Storage.getActiveProfile();
    
    // Se não há perfil ativo, redireciona para a tela de seleção de perfis
    if (!activeProfile) {
        window.location.href = '../index.html';
        return;
    }

    // Se houver dois grids (página filmes.html), renderiza em ambos
    if (episodesGrid1 && episodesGrid2) {
        renderMovies();
    } else if (episodesGrid) {
        // Caso contrário, renderiza normalmente (página catalogo.html)
        renderEpisodes();
    }

    // Carrega dados do perfil na navbar
    loadNavProfile();
    
    // Conecta todos os event listeners (cliques, ESC, etc)
    bindEvents();
});

// ════════════════════════════════════════════════════════════
// NAVBAR (Topo da página)
// ════════════════════════════════════════════════════════════

/**
 * Carrega e exibe dados do perfil ativo na navbar
 * Mostra: avatar e nome do perfil
 */
function loadNavProfile() {
    // Define o nome do perfil
    navName.textContent = activeProfile.name;
    
    // Define a imagem do avatar
    navAvatar.src       = `../assets/${activeProfile.avatar}`;
    navAvatar.alt       = activeProfile.name;
}

/**
 * Navbar sólida ao rolar a página
 * Quando rola mais de 20px, a navbar ganha fundo solid
 */
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Renderização dos episódios ────────────────────────────

/**
 * Renderiza os filmes em duas grades separadas (para filmes.html)
 */
function renderMovies() {
    const progress = Storage.getProgress(activeProfile.id);
    
    // Grade 1: Filme 1 (Nana)
    if (episodesGrid1) renderMovieGrid(episodesGrid1, progress, 0);
    
    // Grade 2: Filme 2 (Nana 2)
    if (episodesGrid2) renderMovieGrid(episodesGrid2, progress, 1);
}

/**
 * Renderiza um filme em um grid específico
 */
function renderMovieGrid(grid, progress, filmIndex) {
    grid.innerHTML = '';
    
    if (filmIndex >= EPISODES.length) return;
    
    const ep = EPISODES[filmIndex];
    const epProgress = progress[ep.ep];
    const isWatched  = epProgress?.watched ?? false;
    const pct        = epProgress && epProgress.duration > 0
        ? Math.round((epProgress.seconds / epProgress.duration) * 100)
        : 0;
    const hasLink    = !!ep.driveId;

    const card = document.createElement('div');
    card.className = `ep-card${isWatched ? ' watched' : ''}`;
    card.dataset.ep = ep.ep;

    card.innerHTML = `
        <div class="ep-thumb">
            <div class="ep-thumb-fallback">${String(ep.ep).padStart(2, '0')}</div>
            ${!hasLink ? '<div class="ep-play-icon" style="opacity:1;background:rgba(0,0,0,0.6);font-size:0.9rem;color:#666;">Em breve</div>' : '<div class="ep-play-icon">▶</div>'}
            <div class="ep-progress-bar">
                <div class="ep-progress-fill" style="width: ${pct}%"></div>
            </div>
            <span class="ep-watched-badge">✓ Assistido</span>
        </div>
        <div class="ep-info">
            <span class="ep-number">EP ${ep.ep}</span>
            <span class="ep-title">${ep.title}</span>
        </div>
    `;

    if (hasLink) {
        card.addEventListener('click', () => openPlayer(ep));
    }

    grid.appendChild(card);
}

function renderEpisodes() {
    const progress = Storage.getProgress(activeProfile.id);
    episodesGrid.innerHTML = '';
    epCount.textContent    = `${EPISODES.length} episódios`;

    EPISODES.forEach((ep) => {
        const epProgress = progress[ep.ep];
        const isWatched  = epProgress?.watched ?? false;
        const pct        = epProgress && epProgress.duration > 0
            ? Math.round((epProgress.seconds / epProgress.duration) * 100)
            : 0;
        const hasLink    = !!ep.driveId;

        const card = document.createElement('div');
        card.className = `ep-card${isWatched ? ' watched' : ''}`;
        card.dataset.ep = ep.ep;

        card.innerHTML = `
            <div class="ep-thumb">
                <div class="ep-thumb-fallback">${String(ep.ep).padStart(2, '0')}</div>
                ${!hasLink ? '<div class="ep-play-icon" style="opacity:1;background:rgba(0,0,0,0.6);font-size:0.9rem;color:#666;">Em breve</div>' : '<div class="ep-play-icon">▶</div>'}
                <div class="ep-progress-bar">
                    <div class="ep-progress-fill" style="width: ${pct}%"></div>
                </div>
                <span class="ep-watched-badge">✓ Assistido</span>
            </div>
            <div class="ep-info">
                <span class="ep-number">EP ${ep.ep}</span>
                <span class="ep-title">${ep.title}</span>
            </div>
        `;

        if (hasLink) {
            card.addEventListener('click', () => openPlayer(ep));
        }

        episodesGrid.appendChild(card);
    });
}

// ── Player ────────────────────────────────────────────────

function openPlayer(ep) {
    const embedUrl = getDriveEmbedUrl(ep.driveId);
    if (!embedUrl) return;

    currentEpisodeNumber = ep.ep;

    playerTitle.textContent = `EP ${ep.ep} — ${ep.title}`;
    playerIframe.src        = embedUrl;

    // Carrega progresso existente na barra
    const progress = Storage.getProgress(activeProfile.id);
    const saved    = progress[ep.ep];
    const pct      = saved && saved.duration > 0
        ? Math.round((saved.seconds / saved.duration) * 100)
        : (saved?.watched ? 100 : 0);
    playerProgressFill.style.width = `${pct}%`;

    modalPlayer.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closePlayer() {
    // Para o vídeo removendo o src
    playerIframe.src    = '';
    modalPlayer.hidden  = true;
    document.body.style.overflow = '';
    currentEpisodeNumber = null;
    // Atualiza os cards com progresso atual
    if (episodesGrid1 && episodesGrid2) {
        renderMovies();
    } else {
        renderEpisodes();
    }
}

function markCurrentWatched() {
    if (!currentEpisodeNumber || !activeProfile) return;
    // Salva como 100% assistido (sem duração real, pois Drive não expõe isso facilmente)
    Storage.setEpisodeProgress(activeProfile.id, currentEpisodeNumber, 1, 1);
    playerProgressFill.style.width = '100%';
    // Atualiza badge do episódio no card (sem fechar o player)
    let card = null;
    if (episodesGrid1 && episodesGrid2) {
        card = episodesGrid1.querySelector(`[data-ep="${currentEpisodeNumber}"]`) || 
               episodesGrid2.querySelector(`[data-ep="${currentEpisodeNumber}"]`);
    } else if (episodesGrid) {
        card = episodesGrid.querySelector(`[data-ep="${currentEpisodeNumber}"]`);
    }
    if (card) {
        card.classList.add('watched');
        const fill = card.querySelector('.ep-progress-fill');
        if (fill) fill.style.width = '100%';
    }
}

// ════════════════════════════════════════════════════════════
// SEÇÃO HERO (Destaque no topo)
// ════════════════════════════════════════════════════════════

/**
 * Botão "Play" na seção hero
 * Abre o primeiro episódio não assistido (ou o primeiro se todos forem novos)
 */
function heroPlay() {
    // Carrega progresso deste perfil
    const progress = Storage.getProgress(activeProfile.id);
    
    // Procura o primeiro episódio que:
    // 1. Tem link do Drive
    // 2. Não foi assistido ainda
    // Se encontrar, abre; senão, abre o primeiro disponível
    const nextEp = EPISODES.find(ep => ep.driveId && !progress[ep.ep]?.watched)
                || EPISODES.find(ep => ep.driveId);
    
    if (nextEp) openPlayer(nextEp);
}

/**
 * Botão "Mais Info" na seção hero
 * Faz scroll suave para a seeção de episódios
 */
function heroScrollToEpisodes() {
    document.getElementById('episodes-section')?.scrollIntoView({ behavior: 'smooth' });
}

// ════════════════════════════════════════════════════════════
// EVENT LISTENERS (Listener de eventos/cliques)
// ════════════════════════════════════════════════════════════

/**
 * Conecta todos os event listeners (cliques, teclado, etc)
 */
function bindEvents() {
    // Botões da seção hero (pode haver até 2 na página de filmes)
    if (btnHeroPlay1) btnHeroPlay1.addEventListener('click', heroPlay);
    if (btnHeroPlay2) btnHeroPlay2.addEventListener('click', heroPlay);
    if (btnHeroInfo) btnHeroInfo.addEventListener('click', heroScrollToEpisodes);

    // Botões do player
    btnClosePlayer.addEventListener('click', closePlayer);
    btnMarkWatched.addEventListener('click', markCurrentWatched);

    // Fechar player clicando fora dele (no fundo escuro)
    modalPlayer.addEventListener('click', (e) => {
        if (e.target === modalPlayer) closePlayer();
    });

    // Fechar player pressionando ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalPlayer.hidden) closePlayer();
    });
}
