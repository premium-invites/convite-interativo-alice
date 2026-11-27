/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.1 — EDITOR COM VISIBILIDADE
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Alice",
  idade: "XV anos",
  dataEvento: "2027-07-03T19:30:00-03:00", // ISO com fuso do local do evento
  local: "Cabana Pôr do Sol",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "+5533998780941", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença no aniversário da Alice."
  },
  mapa: "", // URL completa do Google Maps
  contatoStudio: {
    numero: "+55588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá! Vim pelo convite da Alice e gostria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.mp3
    confirmar: true,
    localizacao: false,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 4. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    musica: "assets/musica.mp3",
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // 5. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#0d1b35",
    corDestaque: "#d4adce",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 6. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 7. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "42013916809", // somente se funcionalidade pix estiver ativa
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },

  // 8. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,
    mostrarPularVideo: true
  },

  // 9. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
// Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
hotspots: {
  "confirm": {
    "left": 4,
    "top": 64.68,
    "width": 42.84,
    "height": 7.72
  },
  "map": {
    "left": 95,
    "top": 96,
    "width": 5,
    "height": 4
  },
  "gift": {
    "left": 4.81,
    "top": 74.85,
    "width": 41.89,
    "height": 7.82
  },
  "dress": {
    "left": 52.5,
    "top": 65.01,
    "width": 43.41,
    "height": 7.61
  },
  "manual": {
    "left": 51.66,
    "top": 74.33,
    "width": 42.46,
    "height": 7.29
  },
  "info": {
    "left": 42.67,
    "top": 84.68,
    "width": 14.86,
    "height": 8.03
  },
  "album": {
    "left": 45.99,
    "top": 22.72,
    "width": 9.15,
    "height": 4
  },
  "pix": {
    "left": 21.28,
    "top": 83.75,
    "width": 56.47,
    "height": 5.93
  },
  "voltarManual": {
    "left": 23.9,
    "top": 88.85,
    "width": 50.29,
    "height": 7.22
  },
  "voltarDress": {
    "left": 28.09,
    "top": 90.14,
    "width": 44.58,
    "height": 5.4
  },
  "voltarPresentes": {
    "left": 31.14,
    "top": 91.97,
    "width": 37.34,
    "height": 4.64
  },
  "contatoInfo": {
    "left": 37.61,
    "top": 69.67,
    "width": 57.12,
    "height": 9.58
  },
  "fecharInfo": {
    "left": 85.94,
    "top": 2.38,
    "width": 12,
    "height": 9
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  }
},

  // 10. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 11. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  
aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass"
},


  // 12. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
