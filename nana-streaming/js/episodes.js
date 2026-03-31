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
    { ep: 1,  title: 'Duas Nanas',                    driveId: '1758fgICMmFry1p7YJS4_NjUaCXN5dX_z' },
    { ep: 2,  title: 'Uma Questão de Coração',        driveId: '1kXbJKHxsENK245XSpb3vxhO278CrJqqj' },
    { ep: 3,  title: 'Primeiro Passo em Tóquio',      driveId: '1Y1f8rqKEiKaz656OuChv3GomavcAS_fB' },
    { ep: 4,  title: 'O Apartamento 707',             driveId: '1IGNHDAobjzHbgsc8OB2tAZ1iXwQ2uOH-' },
    { ep: 5,  title: 'Blast e Trapnest',              driveId: '1Pca2YBpvkWbdh4Mo8hQ9XYEqPVnvBJr0' },
    { ep: 6,  title: 'Sonhos e Realidade',            driveId: '1FNkmiL8nuRRyDlqpKojOiLPOBAiwUsIb' },
    { ep: 7,  title: 'Segredos do Passado',           driveId: '1wsfwwnf_CTYRFtcRZK34upZm8HWZNIBn' },
    { ep: 8,  title: 'A Estrela Que Brilha',          driveId: '15Sfvu8tmkxYzg6pkNEn80HlZQtTtBQ3P' },
    { ep: 9,  title: 'Reencontro',                    driveId: '1r3YolA6U5gcXvH8ptbtLZl8X2EKx_DvT' },
    { ep: 10, title: 'Promessas',                     driveId: '1IcIMtkZoUzsb_RIbP2J9LirA6zR0dFaS' },
    { ep: 11, title: 'O Peso do Amor',                driveId: '1ek55-hIMpOnNprQiTtfl85HhAS_r1wWG' },
    { ep: 12, title: 'Destinos Cruzados',             driveId: '1XMi9IBPZ4FbASPpEsczUHwqv7PdMOjkL' },
    { ep: 13, title: 'Noite de Reveillon',            driveId: '1e9JjotmhI6b_ok4ZJ6POrUkdKiS6MWfY' },
    { ep: 14, title: 'Coração Partido',               driveId: '1YyPMTnE4CUnDmH9YKuDymYXbVGiprykQ' },
    { ep: 15, title: 'Blast na TV',                   driveId: '1kYq3x7SHOEa0LIzRgT9x9TqP98ERHShX' },
    { ep: 16, title: 'Ciúme',                         driveId: '1LYQWH20wwpGTzGvNiUC6gAgmv0b6J54p' },
    { ep: 17, title: 'Primeiro Beijo',                driveId: '10YTp7ge5Gm_TUdDbevWwKabzoloKEfX-' },
    { ep: 18, title: 'A Verdade Sobre Ren',           driveId: '1boWwt_8EQND1PHBmo_a-vd0ApmYrDRWy' },
    { ep: 19, title: 'Caminhos Separados',            driveId: '1a-7SQcTvYsVwK9e76ACPRnpAZrvnTvw6' },
    { ep: 20, title: 'Gravação',                      driveId: '1WOvMO7A3yzsuxcy-sQFpK6x0ajyAWE7B' },
    { ep: 21, title: 'Escolhas',                      driveId: '15cdc3-0naBV0iPCV7ywAa6qRn9dR5VxJ' },
    { ep: 22, title: 'Amor e Ambição',                driveId: '1b4CHi_AGbYN9MzGORJBvH222Oh1hPYBE' },
    { ep: 23, title: 'O Preço da Fama',               driveId: '1zOVr3WRtgG1HyumT6XRhL0r-ECaYJy9O' },
    { ep: 24, title: 'Segredos Revelados',            driveId: '1glv5m_OYZbB76-yiQO_rQzMy4Hqgha5L' },
    { ep: 25, title: 'Saudade',                       driveId: '1rohExUyqybU7Sdn35Uc8DfuVWRxEE6zg' },
    { ep: 26, title: 'Nova Fase',                     driveId: '1AmMtf3obxa-7qpvkNE0kXpJyKaylJlMn' },
    { ep: 27, title: 'Blast Decolando',               driveId: '1LA8Bx64wfyLPFOQKaG3fQjfNeVi-aMk4' },
    { ep: 28, title: 'Tensão',                        driveId: '1Lm1Gbt2VaLdTsBGCouxBX5Gqg0ughSyn' },
    { ep: 29, title: 'Entre Dois Mundos',             driveId: '1-xD17PvjYXa5OautEuvbuJAryiNKJ-5c' },
    { ep: 30, title: 'Laços',                         driveId: '13l56glZqtE97vfLPjmh3mjsjNYZbcBHx' },
    { ep: 31, title: 'Traição',                       driveId: '1nupfwRsf2I-Dhh4Kvd0Zb4mWJOVC0tAB' },
    { ep: 32, title: 'Arrependimento',                driveId: '1uziYsauwkdVK2yF-2ZFfPtKZZokp2OEX' },
    { ep: 33, title: 'A Noite Mais Longa',            driveId: '1oe8WpsGeKjxCn7N4tmvvtbC3KTLVM43k' },
    { ep: 34, title: 'Fragmentos',                    driveId: '188WtIHSSvSloH2LZQJLmPx2b63zbFfKw' },
    { ep: 35, title: 'Recomeço',                      driveId: '1jkClKmzScH7-aEa_0iyT3xoDJjaYHDLp' },
    { ep: 36, title: 'Distância',                     driveId: '1yKzwMwo8WShlEX6IWdY8vkw-WxBbzVGX' },
    { ep: 37, title: 'Cartas',                        driveId: '1j3fWH2E_jYYNm2hptCpdl_aK5V5mNVZe' },
    { ep: 38, title: 'Além das Palavras',             driveId: '1oZZLTO0VFE3PSEC1XGIgmQWuRFf8lfrl' },
    { ep: 39, title: 'Palco Final',                   driveId: '1eaOkTiT-jLqheZaupBvz_JaR8mWEXbgy' },
    { ep: 40, title: 'Silêncio',                      driveId: '1BhHmpKp0tvPHLTEAWnyf36SAfZ2QamHO' },
    { ep: 41, title: 'Espelhos',                      driveId: '1it87yHTLbfXYG0K3cqH33aty-XyYaizI' },
    { ep: 42, title: 'Tempestade',                    driveId: '1skFAGMtDAEaWACn4BZf-aaA0nCxifqbS' },
    { ep: 43, title: 'Decisão',                       driveId: '1H47zu-ng4m024oE6FmPHrcq80oGesplf' },
    { ep: 44, title: 'Últimas Notas',                 driveId: '1F9SzE11CBRO5wXuHSvPlJaJ3rjJ90hUE' },
    { ep: 45, title: 'O Que Resta',                   driveId: '1BAIzLzDOvafySKvKDmHzkccU3piQtYix' },
    { ep: 46, title: 'Adeus, Querida',                driveId: '19EcZHp2RngglmZwpC1VW7N1cCmdwacHt' },
    { ep: 47, title: 'Para Sempre, Nana',             driveId: '13E7ptcp82B_7zjFwSopU3jiY7qxr89qt' },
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
