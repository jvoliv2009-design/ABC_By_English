// ============================================================
// ARQUIVO DE EDIÇÃO — altere apenas os textos entre aspas "..."
// Salve o arquivo e atualize o site para ver as mudanças.
// ============================================================
const conteudo = {
  marca: "ABC By English",
  logo: "imagens/logo.jpeg",
  frasePrincipal: "Aprender inglês é algo importantíssimo, leve e capaz de transformar o seu futuro!",
  descricaoPrincipal: "Aulas de inglês 100% online para crianças a partir de 9 anos, adolescentes e adultos, com uma proposta de aprendizado envolvente e educativo.",
  modalidade: "Aulas 100% online",
  idadeMinima: 9,
  imagemDestaque: "imagens/foto-principal.jpeg", // adicione aqui uma imagem de destaque quando desejar

  // CORES — troque pelos tons exatos do Instagram (códigos hexadecimais)
  cores: {
    principal: "#151E4F",   // cor da marca (provisória)
    destaque: "#C52B21",    // cor de apoio (provisória)
    fundo: "#FFFFFF",
    texto: "#2E3440"
  },

  historia: {
    titulo: "Sobre nós",
    blocos: [
      { titulo: "Quem é a professora", texto: "Sou a Teacher Larissa: Tenho mais 10 anos de experiência, estudei na Califórnia, formada em Administração com CAE. Assumi a ABC by English em 2022 para ensinar inglês de forma natural, prazerosa e transformadora." },
      { titulo: "Como surgiu o ABC By English", texto: "A ABC by English nasceu em 2008, do sonho de mãe e filha de transformar vidas com o inglês. Em 2022 assumi a escola com metodologia própria, mais natural e eficiente. Hoje é uma história de família, escrita por cada aluno." },
      { titulo: "Missão", texto: "Oferecer um ensino de língua inglesa de qualidade, acessível e significativo, promovendo o desenvolvimento dos alunos por meio de uma educação comprometida, humanizada e eficiente." },
      { titulo: "Metodologia", texto: "Nossa metodologia é inspirada no processo de como aprendemos a língua materna.\n\nRepetição: Repetir diversas vezes até o conteúdo ser absorvido.\n\nAssociação: Associar o conteúdo a coisas do seu dia a dia.\n\nConstrução: Construir novas frases com o que você aprendeu." }
    ],
    foto: "imagens/foto-professora.jpeg" // ex.: "images/professora.jpg"
  },

  // MATERIAIS — copie um bloco { } para adicionar; apague para remover
  materiais: [
    { nome: "Coleção de material didático", imagem: "imagens/foto-livro.jpeg", descricao: "Uma coleção de 10 livros, organizada de forma progressiva para acompanhar a evolução do aluno ao longo do curso.", contribuicao: "Os conteúdos avançam gradualmente e ajudam o aluno a desenvolver suas habilidades em inglês." },

  ],

  // CURSOS — copie um bloco { } para adicionar; apague para remover
  cursos: [
    {
      nome: "ingles",
      imagem: "imagens/bandeira-estados-unidos.png",
      
      descricao: "O curso de inglês da ABC by English é 100% online e ao vivo, com metodologia própria, prática e eficiente, que transforma o aprendizado em um processo natural, progressivo e prazeroso. As aulas podem ser 2 ou 3 vezes por semana, individuais ou em pequenos grupos. É voltado para crianças, adolescentes e adultos que desejam aprender inglês de forma sólida e eficaz. A metodologia funciona como uma verdadeira alfabetização de um segundo idioma: começa com palavras e expressões do dia a dia, amplia o vocabulário com contextos reais, ensina a formar frases, incentiva a conversação desde o início e desenvolve a autonomia para pensar em inglês.  alunos já se tornaram fluentes com os nossos resultados!",
      idade: "A partir de 9 anos",
      informacoes: "Valores, horários e duração: a combinar com a professora." // edite quando quiser
    },
  ],

  // DEPOIMENTOS REAIS — adicione somente comentários autorizados pelos alunos/responsáveis.
  depoimentos: [ { nome: "Bianca Fortes", texto: "ABC by English é uma escola maravilhosa! A Teacher Larissa é uma pessoa incrível, muito dedicada, atenciosa, amorosa e apaixonada pelo que faz. É nítido o carinho que ela tem pelos alunos e o quanto se preocupa com a evolução de cada um. A escola mudou minha vida! Aprendi muito, evoluí demais e consegui destravar minha fala. Sou muito grata por todo o carinho e dedicação.", relacao: "Aluna" },
    { nome: "Kleysson Alves", texto: "Estudar na ABC by English tem sido uma experiência muito especial para mim. Gosto muito da forma como a Teacher Larissa ensina, sempre com muita paciência, atenção e dedicação. Dá para perceber o quanto ela ama o que faz e se importa de verdade com o aprendizado dos alunos. A cada aula, sinto que estou evoluindo e ganhando mais confiança com o inglês. O que mais gosto é de me sentir à vontade para perguntar, errar e aprender, sem medo ou vergonha. Ainda tenho muito a aprender, mas fico muito feliz em perceber o meu progresso. Eu sou muito grato por todo o incentivo, carinho e por tornar esse processo de aprendizagem mais leve e prazeroso. 🎓🚀", relacao: "Aluno" },

    // Exemplo de estrutura: { nome: "Nome autorizado", texto: "Depoimento real", relacao: "Aluno(a)" }
  ],

  contato: {
    titulo: "Fale conosco",
    texto: "Venha conhecer nossos cursos! Fale com a professora e tire todas as suas dúvidas.",
    whatsappNumero: "55 35 9840-9319", // ex.: "5535 " (55 + DDD + número, só números)
    instagram: "https://www.instagram.com/abcbyenglish/",
    mensagemWhatsApp: "Olá! Conheci o ABC By English pelo site e gostaria de saber mais sobre o curso de inglês online para crianças. Poderia me passar mais informações?"
  }
};
