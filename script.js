/*
  CONFIGURAÇÃO DO SITE — edite os dados abaixo antes de publicar.
  whatsapp: somente números com código do país e DDD. Ex.: "5511999999999".
  Se estiver vazio, todos os botões de contato usam o Instagram.

  Avaliações: depoimentos fornecidos pelo responsável pelo site, atribuídos
  aos autores indicados. Nota geral de 5,0 informada pelo responsável.
  Os três autores receberam 5 estrelas cada, conforme confirmação do responsável. Não inventar datas absolutas.
*/
const CONFIG = {
  whatsapp: "5513996374944",
  instagram: "https://www.instagram.com/adrielyneiva/",
  mensagemWhatsapp: "Olá, Dra. Adriely! Gostaria de saber mais sobre os atendimentos e agendar uma consulta.",
  notaGeralGoogle: 5.0, // Nota geral informada pelo responsável pelo site, não recalculada pelos 3 comentários.
  avaliacoes: [
    {
      nome: "Larissa Pestana",
      nota: 5,
      texto: "Excelente profissional, super atenciosa aos detalhes e carinhosa, cuida do meu doguinho como ninguém. Obrigada, Dra Adriely por toda atenção, indico de olhos fechados!",
      origem: "Avaliação no Google",
      url: "https://www.google.com/maps/contrib/112177643061183202358/reviews?hl=pt-BR"
    },
    {
      nome: "Lucca Benetti",
      nota: 5,
      texto: "Excelente profissional, salvou meu bichinho quando eu achava que o caso não teria mais solução, de fato um anjo, obrigado por isso!",
      origem: "Avaliação no Google",
      url: "https://www.google.com/maps/contrib/108364380148748064727/reviews?hl=pt-BR"
    },
    {
      nome: "Eduarda Belonio",
      nota: 5,
      texto: "Médica Veterinária excelente! Meu cachorrinho passou mal e não conhecia nenhuma clínica de confiança, Dra. Adriely veio até minha casa e graças a Deus resolveu o problema do meu bebê.\nExtremamente atenciosa, compreensiva e ágil! Indico de olhos fechados! Obrigada Dra.",
      origem: "Avaliação no Google",
      url: "https://www.google.com/maps/contrib/110401955059659496669/reviews?hl=pt-BR"
    }
  ]
};

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    nav.classList.toggle('open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
  }));
}

const whatsapp = CONFIG.whatsapp.replace(/\D/g, '');
const contato = whatsapp
  ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(CONFIG.mensagemWhatsapp)}`
  : CONFIG.instagram;
document.querySelectorAll('.js-contact').forEach(link => {
  link.href = contato;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});


// Chamada exclusiva para atendimento domiciliar: não altera as demais consultas.
const mensagemDomiciliar = 'Olá, Dra. Adriely! Gostaria de solicitar um atendimento veterinário domiciliar para meu pet. Poderia me informar sobre a disponibilidade e as regiões atendidas?';
const contatoDomiciliar = whatsapp
  ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagemDomiciliar)}`
  : CONFIG.instagram;
document.querySelectorAll('.js-home-visit').forEach(link => {
  link.href = contatoDomiciliar;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const validReviews = CONFIG.avaliacoes.filter(review =>
  review && typeof review.nome === 'string' && review.nome.trim() &&
  typeof review.texto === 'string' && review.texto.trim()
);
const reviewList = document.getElementById('reviews-list');
const reviewEmpty = document.getElementById('reviews-empty');
const reviewSummary = document.getElementById('reviews-summary');
if (validReviews.length && reviewList && reviewEmpty && reviewSummary) {
  reviewEmpty.hidden = true;
  reviewEmpty.style.display = 'none';
  reviewSummary.hidden = false;
  reviewSummary.innerHTML = '';

  // A nota de 5,0 refere-se ao perfil Google, conforme informação do responsável.
  // Ela não é uma média calculada a partir dos três depoimentos abaixo.
  const overall = document.createElement('div');
  overall.className = 'google-rating-overall';
  const score = document.createElement('strong');
  score.textContent = CONFIG.notaGeralGoogle.toFixed(1).replace('.', ',') + ' / 5';
  const stars = document.createElement('span');
  stars.className = 'review-stars';
  stars.setAttribute('aria-label', 'Nota geral informada: 5 de 5 estrelas');
  stars.textContent = '★★★★★';
  const detail = document.createElement('small');
  detail.textContent = 'Nota geral do perfil no Google (informada pela responsável) · 3 depoimentos selecionados';
  overall.append(score, stars, detail);
  reviewSummary.appendChild(overall);

  validReviews.forEach(review => {
    const card = document.createElement('article');
    card.className = 'review-card';
    const source = document.createElement('span');
    source.className = 'review-source';
    source.textContent = 'Depoimento publicado no Google';
    const individualStars = document.createElement('div');
    individualStars.className = 'review-stars review-stars-individual';
    individualStars.textContent = '★★★★★';
    individualStars.setAttribute('aria-label', `${review.nota} de 5 estrelas`);
    const quote = document.createElement('blockquote');
    quote.textContent = `“${review.texto}”`;
    const footer = document.createElement('footer');
    const name = document.createElement('strong');
    name.textContent = review.nome;
    footer.appendChild(name);
    if (review.url && /^https:\/\/www\.google\.com\/maps\/contrib\//.test(review.url)) {
      const link = document.createElement('a');
      link.href = review.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Ver avaliações do autor no Google';
      link.className = 'review-author-link';
      footer.appendChild(link);
    }
    card.append(source, individualStars, quote, footer);
    reviewList.appendChild(card);
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
}


// Galeria: foto clicada abre em tamanho ampliado, com navegação por setas.
const galleryButtons = [...document.querySelectorAll('.gallery-item')];
const galleryDialog = document.getElementById('foto-ampliada');
const galleryLargeImage = document.getElementById('gallery-large-image');
const galleryCaption = document.getElementById('gallery-caption');
let currentPhoto = 0;
let lastGalleryFocus = null;
function showGalleryPhoto(index) {
  if (!galleryButtons.length || !galleryLargeImage) return;
  currentPhoto = (index + galleryButtons.length) % galleryButtons.length;
  const thumbnail = galleryButtons[currentPhoto].querySelector('img');
  galleryLargeImage.src = thumbnail.src;
  galleryLargeImage.alt = thumbnail.alt;
  galleryCaption.textContent = `Foto ${currentPhoto + 1} de ${galleryButtons.length}`;
}
if (galleryDialog && typeof galleryDialog.showModal === 'function') {
  galleryButtons.forEach((button, index) => button.addEventListener('click', () => {
    lastGalleryFocus = button;
    showGalleryPhoto(index);
    galleryDialog.showModal();
  }));
  galleryDialog.querySelector('.gallery-close').addEventListener('click', () => galleryDialog.close());
  galleryDialog.addEventListener('close', () => lastGalleryFocus?.focus());
  galleryDialog.addEventListener('click', event => { if (event.target === galleryDialog) galleryDialog.close(); });
  galleryDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showGalleryPhoto(currentPhoto - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showGalleryPhoto(currentPhoto + 1); }
  });
}
