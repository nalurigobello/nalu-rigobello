/* ============================================================
   NALU, É AQUI QUE VOCÊ EDITA.
   Coloque fotos e vídeos na pasta "midia" e escreva o caminho
   entre aspas, assim: "midia/retrato.jpg"
   ============================================================ */
const CONTEUDO = {
  whatsapp: "5516994024286",
  instagram: "nalurigobello",
  logo: "",                    // ex.: "midia/logo.png"

  fotos: {
    hero: "midia/nalu-hero.jpg", sobre1: "midia/espelho.jpg", sobre2: "midia/cafe.jpg", sobre3: "midia/prato.jpg",
    videomaker: "", storymaker: "midia/personagens.jpg", estrategia: "midia/capa-estrategia.jpg", fotografia: "midia/fr-risos.jpg", direcao: "midia/rp-capa.jpg"
  },

  /* Cada bloco é um projeto.
     categoria: audiovisual | storymaking | fotografia | criativos
     formato:   "vertical" (9:16) | "horizontal" | "retrato"
     capa: imagem.  video: arquivo .mp4 (deixe "" se for só foto)  */
  projetos: [
    { categoria: "criativos", formato: "vertical", titulo: "vídeo corporativo", cliente: "RP Fisioterapia", descricao: "RPC, Método de Controle Corporal.", capa: "midia/rp-corporativo.jpg", video: "midia/rp-corporativo.mp4" },
    { categoria: "fotografia", formato: "vertical", titulo: "a sacola", cliente: "Flor de Algodão", descricao: "Inauguração da loja.", capa: "midia/fa-sacola.jpg", video: "" },
    { categoria: "fotografia", formato: "vertical", titulo: "a escolha", cliente: "Flor de Algodão", descricao: "Inauguração da loja.", capa: "midia/fa-peca.jpg", video: "" },
    { categoria: "fotografia", formato: "vertical", titulo: "as araras", cliente: "Flor de Algodão", descricao: "Inauguração da loja.", capa: "midia/fa-araras.jpg", video: "" },
    { categoria: "fotografia", formato: "horizontal", titulo: "a turma", cliente: "Life Cycle", descricao: "Flashback Ride.", capa: "midia/fr-turma.jpg", video: "" },
    { categoria: "fotografia", formato: "horizontal", titulo: "risos neon", cliente: "Life Cycle", descricao: "Flashback Ride.", capa: "midia/fr-risos.jpg", video: "" },
    { categoria: "fotografia", formato: "horizontal", titulo: "anos 80", cliente: "Life Cycle", descricao: "Flashback Ride.", capa: "midia/fr-brilho.jpg", video: "" },
    { categoria: "fotografia", formato: "vertical", titulo: "exploradoras", cliente: "Peg Mais", descricao: "Dia das Crianças.", capa: "midia/pm-equipe.jpg", video: "" },
    { categoria: "storymaking", formato: "vertical", titulo: "Pequeno Explorador", cliente: "Peg Mais", descricao: "Cobertura de stories do Dia das Crianças.", capa: "midia/pm-missao.jpg", video: "midia/pm-missao.mp4" },
    { categoria: "fotografia", formato: "vertical", titulo: "passaporte", cliente: "Peg Mais", descricao: "Dia das Crianças.", capa: "midia/pm-passaporte.jpg", video: "" },
    { categoria: "storymaking", formato: "vertical", titulo: "cardápio do dia", cliente: "Restaurante Casa Verde", descricao: "Gravação diária do cardápio, com apresentação no restaurante.", capa: "midia/cardapio.jpg", video: "midia/cardapio.mp4" },
    { categoria: "storymaking", formato: "vertical", titulo: "como vai ser seu almoço?", cliente: "Restaurante Casa Verde", descricao: "Story com enquete para chamar o público a responder.", capa: "midia/enquete.jpg", video: "midia/enquete.mp4" },
    { categoria: "storymaking", formato: "vertical", titulo: "mesa de sobremesa", cliente: "Restaurante Casa Verde", descricao: "Story para dar vontade: a sobremesa de perto.", capa: "midia/sobremesa.jpg", video: "midia/sobremesa.mp4" },
    { categoria: "fotografia", formato: "vertical", titulo: "doces na mesa", cliente: "Restaurante Casa Verde", descricao: "Fotografia para stories.", capa: "midia/doces.jpg", video: "" },
    { categoria: "fotografia", formato: "vertical", titulo: "recém-fritos", cliente: "Restaurante Casa Verde", descricao: "Fotografia para stories.", capa: "midia/salgados.jpg", video: "" },
    { categoria: "storymaking", formato: "vertical", titulo: "neve na praça", cliente: "Prefeitura de Igarapava", descricao: "Cobertura do Natal de Igarapava, na Igreja Matriz.", capa: "midia/neve.jpg", video: "midia/neve.mp4" },
    { categoria: "storymaking", formato: "vertical", titulo: "direto de Arendelle", cliente: "Prefeitura de Igarapava", descricao: "Cobertura do Natal de Igarapava.", capa: "midia/arendelle.jpg", video: "midia/arendelle.mp4" },
    { categoria: "storymaking", formato: "vertical", titulo: "show de Natal", cliente: "Prefeitura de Igarapava", descricao: "Cobertura de palco.", capa: "midia/show.jpg", video: "midia/show.mp4" },
    { categoria: "fotografia", formato: "vertical", titulo: "personagens ao entardecer", cliente: "Prefeitura de Igarapava", descricao: "Natal de Igarapava.", capa: "midia/personagens.jpg", video: "" },
    { categoria: "fotografia", formato: "vertical", titulo: "doçura de Natal", cliente: "Prefeitura de Igarapava", descricao: "Natal de Igarapava.", capa: "midia/doces-natal.jpg", video: "" },
    { categoria: "fotografia", formato: "vertical", titulo: "no palco", cliente: "Prefeitura de Igarapava", descricao: "Natal de Igarapava.", capa: "midia/palco.jpg", video: "" },
    { categoria: "bastidores", formato: "vertical", titulo: "antes de gravar", cliente: "", descricao: "", capa: "midia/espelho.jpg", video: "" },
    { categoria: "bastidores", formato: "vertical", titulo: "pausa pro café", cliente: "", descricao: "", capa: "midia/cafe.jpg", video: "" },
    { categoria: "bastidores", formato: "vertical", titulo: "correria na cozinha", cliente: "", descricao: "", capa: "midia/cozinha.jpg", video: "" },
    { categoria: "bastidores", formato: "vertical", titulo: "entre mesas", cliente: "", descricao: "", capa: "midia/prato.jpg", video: "" },
    { categoria: "bastidores", formato: "vertical", titulo: "lugares que inspiram", cliente: "", descricao: "", capa: "midia/bar.jpg", video: "" },
    { categoria: "audiovisual", formato: "vertical", titulo: "", cliente: "", descricao: "", capa: "", video: "" },
  ],

  /* mostrar: false esconde a seção inteira.
     preco vazio aparece como "sob consulta". */
  investimento: {
    mostrar: true,
    itens: [
      { servico: "Videomaker",       preco: "" },
      { servico: "Storymaker",       preco: "" },
      { servico: "Estratégia de stories", preco: "" },
      { servico: "Fotografia",       preco: "" },
      { servico: "Direção criativa", preco: "" }
    ]
  },

  /* Só depoimentos reais. Ex.: { texto: "...", nome: "...", marca: "..." } */
  depoimentos: [
    { imagem: "midia/dep-4.jpg", texto: "Eu tô emocionada com o vídeo. Obrigada por fazer parte de todos os momentos especiais." },
    { imagem: "midia/dep-1.jpg", texto: "Muito obrigada por tudo, seu trabalho é impecável, ano que vem estaremos juntas novamente para novas realizações." },
    { imagem: "midia/dep-2.jpg", texto: "Ficou muito bom. Uau, você é maravilhosa! Eu amei, ficou tão natural." },
    { imagem: "midia/dep-3.jpg", texto: "Adorei, Ana! Muito obrigada." }
  ]
};
