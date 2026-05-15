const typing = document.getElementById('typing');
const words = ['Administrateure reseaux', 'Scientifique des Données', 'Analyste reseaux', 'Passionnée par les Réseaux et la Science des Données'];
let i = 0, j = 0, del = false;

function type() {
  const w = words[i];
  typing.textContent = w.slice(0, j);

  if (!del && j < w.length) j++;
  else if (del && j > 0) j--;
  else {
    del = !del;
    if (!del) i = (i + 1) % words.length;
  }

  setTimeout(type, del ? 40 : 80);
}
type();

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.onclick = () => navMenu.classList.toggle('open');
document.querySelectorAll('.nav__link').forEach(a => a.onclick = () => navMenu.classList.remove('open'));

const skills = [
  ['Fibres optiques', 95], ['Base de données', 95], ['Informatique Bureautique', 88],
];

document.getElementById('skillsGrid').innerHTML = skills.map(([n, p]) => `
  <div class="skill glass">
    <strong>${n}</strong>
    <div class="bar"><span style="width:${p}%"></span></div>
    <small>${p}%</small>
  </div>
`).join('');

const projects = [
    ['Projet en cours '],
 // ['Portfolio Website', '/assets/images/portfolio.jpg'],
  //['Food Scan App', '/assets/images/food-scan.jpg'],
  //['E-commerce Website', '/assets/images/ecommerce.jpg']
];

document.getElementById('projectsGrid').innerHTML = projects.map(([t, img]) => `
  <article class="card glass">
    <div class="card__img" style="background-image:url(${img});background-size:cover;background-position:center"></div>
    <h3>${t}</h3>
    <div class="card__actions">
      <a class="btn btn--primary" href="#">Live Demo</a>
      <a class="btn btn--ghost" href="#">View Project</a>
    </div>
  </article>
`).join('');

const edu = [
  ['BAC en Sciences ', 'Lycée Bafanta Coulibaly (Bamako)'],
  ['BTS en Télécommunications', 'CSFES (sousse)'],
  ['Bachelor en Réseaux Informatiques', 'Collège de Paris – Université Amilcar (Tunis)']
];

document.getElementById('timeline').innerHTML = edu.map(([a, b]) => `
  <div class="timeline-item">
    <h3>${a}</h3>
    <p>${b}</p>
  </div>
`).join('');

const certs = [
  ['Informatique Bureautique', 'certifinfo.jpeg'],
  ['Base de données', 'certifbase.png'],
  ['Fibres optiques', 'certiffibre.png']
];

document.getElementById('certGrid').innerHTML = certs.map(([t, img]) => `
  <div class="cert-card glass">
    <img src="${img}" alt="${t}" class="certImg">
    <h3>${t}</h3>
  </div>
`).join('');

document.getElementById('servicesGrid').innerHTML = [
  'Fibre Optique',
  ' Base de données',
  'Informatique Bureautique',
  'Réseaux Informatiques',
  'science des données',
].map(s => `
  <div class="skill glass">
    <strong>${s}</strong>
  </div>
`).join('');

const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

const links = document.querySelectorAll('.nav__link');
const sections = [...document.querySelectorAll('section')];

window.addEventListener('scroll', () => {
  let cur = 'home';
  sections.forEach(s => {
    if (scrollY >= s.offsetTop - 140) cur = s.id;
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
});

const loader = document.getElementById('loader');
window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 450));

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');

document.querySelectorAll('.certImg').forEach(img => {
  img.onclick = () => {
    modal.classList.add('open');
    modalImg.src = img.src;
    modalTitle.textContent = img.alt;
  };
});

document.getElementById('modalClose').onclick = () => modal.classList.remove('open');
modal.onclick = e => {
  if (e.target === modal) modal.classList.remove('open');
};

const particles = document.getElementById('particles');
for (let k = 0; k < 24; k++) {
  const s = document.createElement('span');
  s.style.left = Math.random() * 100 + 'vw';
  s.style.animationDelay = Math.random() * 10 + 's';
  s.style.animationDuration = (8 + Math.random() * 10) + 's';
  particles.appendChild(s);
}