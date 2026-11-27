// ============================================================
// ARQUIVO DE EDIÇÃO — altere apenas os textos entre aspas "..."
// Salve o arquivo e atualize o site para ver as mudanças.
// ============================================================
const conteudo = {
  marca: "ABC By English",
  logo: "imagens/logo.jpeg",
  frasePrincipal: "Aprender inglês é algo importantíssimo, leve e capaz de transformar o seu futuro!",
  descricaoPrincipal: "Aulas de inglês 100% online para crianças a partir de 8 anos, adolescentes e adultos, com uma proposta de aprendizado envolvente e educativo.",
  modalidade: "Aulas 100% online",
  idadeMinima: 8,
  imagemDestaque: "imagens/foto-principal.jpeg", // adicione aqui uma imagem de destaque quando desejar

  // CORES — troque pelos tons exatos do Instagram (códigos hexadecimais)
  cores: {
    principal: "#151E4F",   // cor da marca (provisória)
    destaque: "#C52B21",    // cor de apoio (provisória)
    fundo: "#FFFFFF",
    texto: "#2E3440"
  },

  historia: {
    titulo: "ABC-By-English",
    blocos: [
      { titulo: "Sobre mim", texto: "Prazer, sou a Teacher Larissa! Sou esposa, mãe, empresária e apaixonada pelo ensino de inglês.\n Cursei o ensino médio na Califórnia, nos Estados Unidos, sou formada em Administração de Empresas, possuo certificação internacional CAE e mais de 10 anos de experiência no ensino da língua inglesa.\n Em 2022, assumi a ABC by English, escola fundada em 2008, implementando uma metodologia própria de ensino. \nMeu propósito é transformar o aprendizado do inglês em uma experiência natural, prazerosa e eficaz, desenvolvendo a confiança e a autonomia de cada aluno." },
      { titulo: "Nossa História", texto: "Um sonho que começou em 2008.\n A ABC by English nasceu de um sonho compartilhado entre mãe e filha: transformar vidas por meio do ensino de inglês.\nEm 2022, sob a direção da Teacher Larissa, a escola iniciou uma nova etapa, com uma metodologia própria, tornando o aprendizado mais natural, dinâmico e eficiente. \nUma história de família, dedicação e conquistas, que continua sendo escrita por cada um dos nossos alunos." },
      { titulo: "Nossa Missão, Visão e Valores", texto: "Missão: Oferecer um ensino de inglês de qualidade, acessível e humanizado, transformando vidas por meio da educação. \n\nVisão: Ser referência no ensino de inglês, destacando-se pela excelência, inovação e compromisso com os resultados dos alunos.\n\n Valores: Comprometimento, qualidade, respeito, responsabilidade, acolhimento, confiança e evolução contínua." },
      { titulo: "Sobre o curso", texto: "Aprenda inglês de forma natural, prática e eficiente! Nosso curso é 100% on-line e ao vivo, com aulas individuais ou em pequenos grupos, duas ou três vezes por semana, para crianças, adolescentes e adultos. \nCom uma metodologia própria, baseada na repetição, na associação de vocabulário e na construção de frases, desenvolvemos a conversação desde o início, incentivando a confiança e a autonomia no idioma.\n Já são dezenas de alunos formados e fluentes!" },
      { titulo: "Metodologia", texto: "Nossa metodologia é inspirada no processo de como aprendemos a língua materna.\n\nRepetição: Repetir diversas vezes até o conteúdo ser absorvido.\n\nAssociação: Associar o conteúdo a coisas do seu dia a dia.\n\nConstrução: Construir novas frases com o que você aprendeu." }
    ],
    foto: "imagens/foto-professora.jpeg" // ex.: "images/professora.jpg"
  },

  // MATERIAIS — copie um bloco { } para adicionar; apague para remover
  materiais: [
    { nome: "Coleção de material didático", imagem: "imagens/foto-livro.jpeg", descricao: "Nosso material didático é composto por uma coleção de 10 livros, organizados de forma progressiva para acompanhar a evolução do aluno. \nInspirado na aquisição natural da linguagem, nosso método trabalha a repetição, a associação de vocabulário e a construção de frases, desenvolvendo segurança, autonomia e confiança para falar inglês.", contribuicao: "Os conteúdos avançam gradualmente e ajudam o aluno a desenvolver suas habilidades em inglês." },

  ],

  // CURSOS — copie um bloco { } para adicionar; apague para remover
  cursos: [
    {
      nome: "ingles",
      imagem: "imagens/foto-curso.jpeg",
      
      descricao: "Curso de Inglês A partir de 8 anos \n• 100% on-line e ao vivo \n O curso de inglês da ABC by English conta com uma metodologia própria, prática e eficiente, que transforma o aprendizado em um processo natural, progressivo e prazeroso. \nAs aulas são realizadas duas ou três vezes por semana, de forma individual ou em pequenos grupos.\n O curso é destinado a crianças, adolescentes e adultos que desejam aprender inglês de maneira sólida e eficaz. \nNossa metodologia funciona como uma verdadeira alfabetização em um segundo idioma, inspirada no processo natural de aquisição da língua materna.\n Por meio da repetição, da associação de vocabulário a situações reais e da construção de frases, o aluno desenvolve a capacidade de se comunicar desde o início, adquirindo gradativamente confiança, autonomia e fluência para pensar e se expressar em inglês.\n Dezenas de alunos já concluíram o nosso curso e conquistaram a fluência no idioma, demonstrando a eficácia da nossa metodologia.\n Agende uma aula experimental, conheça nossa metodologia e solicite o valor do investimento.",
      idade: "A partir de 8 anos",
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
