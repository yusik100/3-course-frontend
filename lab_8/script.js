const burgerBtn = document.getElementById('burger-btn');
const mainNav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('.nav-list a');

burgerBtn.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
  });
});

const testimonials = [
  {
    avatar: 'img/testimonial-1.jpg',
    author: 'Mike Muller',
    text: '"Etiam eu tristique nisl. Sed ultricies elit eget mi mattis ornare. In luctus, nulla quis luctus facilisis, nisi purus tempus metus, nec consectetur diam erat at urna. Phasellus et accumsan massa, quis vestibulum magna."',
  },
  {
    avatar: 'img/testimonial-2.jpg',
    author: 'Elena Koval',
    text: '"Praesent molestie urna hendrerit erat tincidunt tempus. Aliquam a leo risus. Fusce a metus non augue dapibus porttitor at in mauris. Pellentesque commodo libero vel justo tincidunt, ac pulvinar nisi feugiat."',
  },
  {
    avatar: 'img/testimonial-3.jpg',
    author: 'Daniel Brooks',
    text: '"Morbi consequat interdum dolor quis convallis. Quisque quis risus quis erat sagittis volutpat in fringilla justo. Nunc condimentum massa ac dolor aliquam, a condimentum erat hendrerit."',
  },
  {
    avatar: 'img/testimonial-4.jpg',
    author: 'Sofia Lind',
    text: '"Curabitur sit amet iaculis turpis, vitae eleifend nunc. Aenean ut erat non sapien dictum ullamcorper. Sed euismod neque quam, non dignissim eros interdum in."',
  },
];

const avatarEl = document.getElementById('testimonial-avatar');
const quoteEl = document.getElementById('testimonial-text');
const authorEl = document.getElementById('testimonial-author');
const dotButtons = document.querySelectorAll('.dot-btn');

dotButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const index = Number(btn.dataset.index);
    const current = testimonials[index];

    avatarEl.src = current.avatar;
    avatarEl.alt = current.author;
    quoteEl.textContent = current.text;
    authorEl.textContent = current.author;

    dotButtons.forEach((dot) => dot.classList.remove('active'));
    btn.classList.add('active');
  });
});

const articles = [
  {
    title: 'Nulla ut hendrerit ex',
    image: 'img/news-1.jpg',
    text: 'Nulla odio nisi, suscipit non tempor sit amet, ultricies ut dui. Etiam sit amet fermentum tortor, et bibendum mi. Integer ac velit ut sapien luctus bibendum. Sed dignissim, nulla sit amet finibus laoreet, elit leo tincidunt magna, nec egestas arcu ex nec libero.',
  },
  {
    title: 'Fusce sit amet elit sit amet justo porttitor',
    image: 'img/news-2.jpg',
    text: 'Phasellus hendrerit convallis metus quis maximus. Morbi vehicula nibh non ante fermentum gravida ac sit amet ante. Fusce quis neque eget ipsum placerat volutpat. Curabitur non dui at lorem varius cursus in vel felis.',
  },
  {
    title: 'Vivamus lacinia',
    image: 'img/news-3.jpg',
    text: 'In dignissim viverra tellus. Nulla et auctor nisl. Nam congue eleifend urna vitae luctus. Mauris tincidunt eu nunc id aliquet. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.',
  },
];

const modal = document.getElementById('news-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const readMoreLinks = document.querySelectorAll('.read-more');
const seeBlogBtn = document.getElementById('see-blog-btn');

function openModal(index) {
  const article = articles[index];
  modalImage.src = article.image;
  modalImage.alt = article.title;
  modalTitle.textContent = article.title;
  modalText.textContent = article.text;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

readMoreLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(Number(link.dataset.news));
  });
});

seeBlogBtn.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('.news-grid').scrollIntoView({ behavior: 'smooth' });
});

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const userName = document.getElementById('name').value.trim();
  formStatus.textContent = `Thank you, ${userName}! Your message has been sent.`;
  contactForm.reset();
});