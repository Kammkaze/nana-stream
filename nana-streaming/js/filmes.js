/**
 * episodes.js
 * Dados dos 47 episódios de Nana.
 *
 * COMO ADICIONAR SEUS LINKS DO GOOGLE DRIVE:
 * ------------------------------------------
 * 1. No Drive, clique com botão direito no vídeo → "Compartilhar" → "Qualquer pessoa com o link"
 * 2. Copie o link. Ele terá o formato:
 *    https://drive.google.com/file/d/ID_DO_ARQUIVO/view?usp=sharing
 * 3. Substitua o valor de `driveId` pelo ID_DO_ARQUIVO (só a parte entre /d/ e /view)
 *
 * Exemplo:
 *   Link:    https://drive.google.com/file/d/1aBcDeFgHiJkLmNoPqRsTuVw/view?usp=sharing
 *   driveId: '1aBcDeFgHiJkLmNoPqRsTuVw'
 *
 * Se não tiver o link ainda, deixe driveId como '' — o episódio aparecerá com
 * um aviso "Em breve".
 */

const EPISODES = [
    { ep: 1,  title: 'NANA 1',                    driveId: '1Myy3lPV2jDHvwxGJWjz0pV5-HE0fGNNd' },
    { ep: 2,  title: 'NANA 2',                    driveId: '1mXmsw6fch6vXIx-rzjmJ6xaGdSjCW2OF' },
 
];

/**
 * Converte o driveId para a URL de embed do Google Drive
 * Usada para inserir vídeos em iframe na página de catálogo
 * 
 * @param {string} driveId - ID do arquivo no Google Drive (parte entre /d/ e /view)
 * @returns {string|null} URL de embed ou null se driveId vazio (mostra "Em breve")
 * 
 * Exemplo:
 *   getDriveEmbedUrl('1aBcDeFgHiJkLmNoPqRsTuVw')
 *   → 'https://drive.google.com/file/d/1aBcDeFgHiJkLmNoPqRsTuVw/preview'
 */
function getDriveEmbedUrl(driveId) {
    // Se não houver driveId, retorna null (será mostrado "Em breve")
    if (!driveId) return null;
    
    // Monta a URL de embed do Google Drive
    return `https://drive.google.com/file/d/${driveId}/preview`;
}
