/*
  CONFIGURAÇÃO DO SITE — edite os dados abaixo antes de publicar.
  whatsapp: somente números com código do país e DDD. Ex.: "5511999999999".
  Se estiver vazio, todos os botões de contato usam o Instagram.

  AVALIAÇÕES: não invente depoimentos. Insira somente avaliações reais
  com permissão de publicação. Exemplo de formato (não é uma avaliação real):
  { nome: "Nome autorizado", nota: 5, texto: "Texto autorizado", origem: "Google", data: "2026-11-20" }
  A data deve seguir AAAA-MM-DD. Evite divulgar sobrenomes ou fotos sem autorização.
*/
const CONFIG = {
  whatsapp: "5513996374944",
  instagram: "https://www.instagram.com/adrielyneiva/",
  mensagemWhatsapp: "Olá, Dra. Adriely! Gostaria de saber mais sobre os atendimentos e agendar uma consulta.",
  avaliacoes: [
    // Cole aqui avaliações reais e autorizadas.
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
  typeof review.texto === 'string' && review.texto.trim() &&
  Number.isInteger(review.nota) && review.nota >= 1 && review.nota <= 5
);
const reviewList = document.getElementById('reviews-list');
const reviewEmpty = document.getElementById('reviews-empty');
const reviewSummary = document.getElementById('reviews-summary');
if (validReviews.length && reviewList && reviewEmpty && reviewSummary) {
  reviewEmpty.hidden = true;
  reviewEmpty.style.display = 'none';
  reviewSummary.hidden = false;
  const average = validReviews.reduce((sum, review) => sum + review.nota, 0) / validReviews.length;
  reviewSummary.textContent = `${average.toFixed(1).replace('.', ',')} / 5 • ${validReviews.length} ${validReviews.length === 1 ? 'avaliação publicada' : 'avaliações publicadas'}`;
  validReviews.forEach(review => {
    const card = document.createElement('article');
    card.className = 'review-card';
    const stars = document.createElement('div');
    stars.className = 'review-stars';
    stars.setAttribute('aria-label', `${review.nota} de 5 estrelas`);
    stars.textContent = '★'.repeat(review.nota) + '☆'.repeat(5 - review.nota);
    const quote = document.createElement('blockquote');
    quote.textContent = `“${review.texto}”`;
    const footer = document.createElement('footer');
    footer.textContent = review.nome;
    if (review.origem || review.data) {
      const detail = document.createElement('span');
      let dateLabel = '';
      if (typeof review.data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(review.data)) {
        const [y, m, d] = review.data.split('-');
        dateLabel = `${d}/${m}/${y}`;
      }
      detail.textContent = [review.origem, dateLabel].filter(Boolean).join(' • ');
      footer.appendChild(detail);
    }
    card.append(stars, quote, footer);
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
