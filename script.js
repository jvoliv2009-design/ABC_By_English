
// ======================================================
// ABC BY ENGLISH — SCRIPT PRINCIPAL
// Responsável pelo conteúdo dinâmico e interações do site
// ======================================================

const c = conteudo;
const $ = id => document.getElementById(id);

// ------------------------------------------------------
// CORES DO SITE
// ------------------------------------------------------

const root = document.documentElement.style;

root.setProperty('--principal', c.cores.principal || '#17245C');
root.setProperty('--destaque', c.cores.destaque || '#C52B35');
root.setProperty('--fundo', c.cores.fundo || '#FFFFFF');
root.setProperty('--texto', c.cores.texto || '#30364A');

// ------------------------------------------------------
// FUNÇÕES AUXILIARES
// ------------------------------------------------------

const esc = valor =>
  String(valor ?? '').replace(/[&<>"']/g, caractere => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[caractere]);

const foto = (imagem, classe = '') => imagem
  ? `<img class="foto ${classe}" src="${esc(imagem)}" alt="Imagem do curso" loading="lazy">`
  : '';
// ------------------------------------------------------
// IDENTIDADE E LOGO
// ------------------------------------------------------

document.title = `${c.marca} | Aulas de inglês`;

$('nomeMarca').textContent = c.marca;

const logo = $('logo');
const logoFallback = $('logoFallback');

logo.onload = () => {
  logo.classList.remove('sem-logo');
  logoFallback.hidden = true;
};

logo.onerror = () => {
  logo.classList.add('sem-logo');
  logoFallback.hidden = false;
};

logo.src = c.logo || 'assets/img/logo-abc.png';

// ------------------------------------------------------
// APRESENTAÇÃO PRINCIPAL
// ------------------------------------------------------

$('selo1').textContent = c.modalidade;
$('selo2').textContent =
  `A partir de ${c.idadeMinima} anos`;
  
$('frase').textContent = c.frasePrincipal;
$('fraseSecundaria').textContent = c.fraseSecundaria || '';
$('desc').textContent = c.descricaoPrincipal;
$('frase').classList.add('texto-formatado');
$('desc').classList.add('texto-formatado');

const hero = $('heroImg');

if (c.imagemDestaque) {
  const imagem = new Image();

  imagem.onload = () => {
    hero.style.backgroundImage =
      `url("${c.imagemDestaque}")`;

    $('heroPlaceholder').hidden = true;
  };

  imagem.src = c.imagemDestaque;
}

// ------------------------------------------------------
// NOSSA HISTÓRIA
// ------------------------------------------------------

$('histTitulo').textContent = c.historia.titulo;

$('histBlocos').innerHTML =
  (c.historia.foto
   ? `<div class="card card-professora">
    <img
      class="foto-professora"
      src="${esc(c.historia.foto)}"
      alt="Professora Larissa, da ABC By English"
    >
  </div>`
    : '') +

  (c.historia.blocos || []).map(bloco => `
    <article class="card">
      <h3>${esc(bloco.titulo)}</h3>
    <p class="texto-formatado">${esc(bloco.texto)}</p>
    </article>
  `).join('');

// ------------------------------------------------------
// MATERIAIS
// ------------------------------------------------------

$('listaMateriais').innerHTML =
  (c.materiais || []).map(material => `
    <article class="card">
      <img
  class="foto-material"
  src="${esc(material.imagem)}"
  alt="Coleção de material didático"
>

      <h3>${esc(material.nome)}</h3>

     <p class="texto-formatado">${esc(material.descricao)}</p>

      <p class="small texto-formatado">
        <strong>Como contribui:</strong>
        ${esc(material.contribuicao)}
      </p>
    </article>
  `).join('');

// ------------------------------------------------------
// CURSOS
// ------------------------------------------------------

$('listaCursos').innerHTML =
  (c.cursos || []).map(curso => `
    <article class="card">
      ${foto(curso.imagem)}

      ${curso.bandeira ? `<img class="bandeira-curso" src="${esc(curso.bandeira)}" alt="Bandeira dos Estados Unidos" loading="lazy">` : ''}
      <h3>${esc(curso.nome)}</h3>

      <span class="tag">
        ${esc(curso.idade)} · Online
      </span>

      <p class="texto-formatado">${esc(curso.descricao)}</p>
      <ul>
        ${(curso.conteudos || []).map(item =>
          `<li>${esc(item)}</li>`
        ).join('')}
      </ul>

      <p class="small texto-formatado">
        ${esc(curso.informacoes)}
      </p>

      <a class="btn zap"
         data-zap
         data-curso="${esc(curso.nome)}"
         target="_blank"
         rel="noopener">
        Agendar aula experimental
      </a>
    </article>
  `).join('');

// ------------------------------------------------------
// DEPOIMENTOS — somente relatos reais e autorizados
// ------------------------------------------------------
const listaDepoimentos = $('listaDepoimentos');
const depoimentos = Array.isArray(c.depoimentos) ? c.depoimentos : [];
if (depoimentos.length) {
  listaDepoimentos.innerHTML = depoimentos.map(item => `
    <article class="card depoimento-card">
      <div class="depoimento-aspas" aria-hidden="true">“</div>
     <p class="texto-formatado">${esc(item.texto)}</p>
      <strong>${esc(item.nome)}</strong>
      ${item.relacao ? `<span class="small">${esc(item.relacao)}</span>` : ''}
    </article>
  `).join('');
} else {
  listaDepoimentos.innerHTML = `
    <article class="card depoimento-vazio">
      <h3>Seu depoimento pode aparecer aqui!</h3>
      <p>Esta área será preenchida com opiniões reais de alunos e responsáveis, sempre com autorização.</p>
    </article>
  `;
}

// ------------------------------------------------------
// CONTATO
// ------------------------------------------------------


$('contTitulo').textContent = c.contato.titulo;
$('contTexto').textContent = c.contato.texto;
$('contTexto').classList.add('texto-formatado');

$('insta').href = c.contato.instagram;
// ------------------------------------------------------
// RODAPÉ
// ------------------------------------------------------

$('rodape').innerHTML =
  `© ${new Date().getFullYear()} ${c.marca} · Todos os direitos reservados.
  <br>
  <span class="credito-desenvolvedor">Desenvolvido por João Vitor</span>`;

// ------------------------------------------------------
// WHATSAPP
// ------------------------------------------------------

const numero = String(
  c.contato.whatsappNumero || ''
).replace(/\D/g, '');

document.querySelectorAll('[data-zap]').forEach(botao => {

  let mensagem = c.contato.mensagemWhatsApp || '';

  if (botao.dataset.curso) {
    mensagem +=
      ` Tenho interesse no curso: ${botao.dataset.curso}.`;
  }

  if (numero) {
    botao.href =
      `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  } else {
    botao.removeAttribute('href');
    botao.addEventListener('click', () => {
      alert('Configure o número do WhatsApp no arquivo conteudo.js.');
    });
  }

});

// ------------------------------------------------------
// MENU PARA CELULAR
// ------------------------------------------------------


// ------------------------------------------------------
// MENU RESPONSIVO — CELULAR E TELAS PEQUENAS
// ------------------------------------------------------

const menu = document.querySelector('.burger');
const navegacao = document.querySelector('.topo nav');

if (menu && navegacao) {

    menu.addEventListener('click', () => {

        const aberto = document.body.classList.toggle('menu-aberto');

        menu.setAttribute('aria-expanded', String(aberto));

        menu.setAttribute(
            'aria-label',
            aberto ? 'Fechar menu' : 'Abrir menu'
        );

    });

    navegacao.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            document.body.classList.remove('menu-aberto');

            menu.setAttribute('aria-expanded', 'false');
            menu.setAttribute('aria-label', 'Abrir menu');

        });

    });

}

// ------------------------------------------------------
// ANIMAÇÕES AO ROLAR A PÁGINA
// ------------------------------------------------------

const elementos = document.querySelectorAll('.card, .sec h2');

elementos.forEach(elemento => {
  elemento.classList.add('rev');
});

if ('IntersectionObserver' in window) {

  const observador = new IntersectionObserver(
    entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('on');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.rev').forEach(elemento => {
    observador.observe(elemento);
  });

} else {
  document.querySelectorAll('.rev').forEach(elemento => {
    elemento.classList.add('on');
  });
}
// Fecha o menu mobile após selecionar uma opção
document.querySelectorAll('.topo nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.body.classList.remove('menu-aberto');

        const botao = document.querySelector('.burger');

        if (botao) {
            botao.setAttribute('aria-expanded', 'false');
        }
    });
});
