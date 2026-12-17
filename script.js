gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById('boatAnimation');
const context = canvas.getContext('2d');

canvas.width = 1920;
canvas.height = 1080;

const frameCount = 250;

const currentFrame = (index) =>
  `assets/scroll-XOcruiser-frame/scroll-frame${(index + 1).toString().padStart(3, '0')}.webp`;

let boatAnimation = { frame: 0 };
let images = [];
let imagesLoaded = 0;

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  img.onload = () => {
    imagesLoaded++;
    if (imagesLoaded === 1) render();
  };
  images.push(img);
}

// Cria uma linha do tempo única controlada pelo ScrollTrigger
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.scroll-animation',
    start: 'top top',
    end: '+=4500', // Aumentei um pouco para dar tempo confortável de leitura nos 3 cards
    scrub: 1.5,
    pin: true,
    invalidateOnRefresh: true,
  },
});

// 1. Animação principal dos 250 frames (dura toda a timeline: do 0 ao 10)
tl.to(
  boatAnimation,
  {
    frame: frameCount - 1,
    snap: 'frame',
    ease: 'none',
    duration: 10,
    onUpdate: render,
  },
  0,
);

// 2. CARD 1: Aparece no início (1.0) e some antes do meio (3.5)
tl.fromTo(
  '.card-1',
  { opacity: 0, y: 40 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
  1.0, // Momento de entrada (10% do scroll)
).to(
  '.card-1',
  { opacity: 0, y: -40, duration: 0.8, ease: 'power2.in' },
  3.2, // Momento de saída (32% do scroll)
);

// 3. CARD 2: Aparece no meio (4.2) e some em (6.8)
tl.fromTo(
  '.card-2',
  { opacity: 0, y: 40 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
  4.2, // Momento de entrada (42% do scroll)
).to(
  '.card-2',
  { opacity: 0, y: -40, duration: 0.8, ease: 'power2.in' },
  6.5, // Momento de saída (65% do scroll)
);

// 4. CARD 3: Aparece na reta final (7.5) e fica até quase o fim (9.5)
tl.fromTo(
  '.card-3',
  { opacity: 0, y: 40 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
  7.5, // Momento de entrada (75% do scroll)
).to(
  '.card-3',
  { opacity: 0, y: -40, duration: 0.8, ease: 'power2.in' },
  9.2, // Momento de saída (92% do scroll)
);

function render() {
  if (images[boatAnimation.frame]) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      images[boatAnimation.frame],
      0,
      0,
      canvas.width,
      canvas.height,
    );
  }
}

(async () => {
  await loadSlim(tsParticles);

  await tsParticles.load({
    id: 'servicesParticles',
    options: {
      fullScreen: {
        enable: false,
      },
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 60,
      particles: {
        number: {
          value: 48,
          density: {
            enable: true,
          },
        },
        color: {
          value: ['#e7e8e9', '#7b97b0', '#425464'],
        },
        opacity: {
          value: { min: 0.2, max: 0.55 },
        },
        size: {
          value: { min: 1.5, max: 2.8 },
        },
        move: {
          enable: true,
          speed: 0.9,
          direction: 'none',
          outModes: {
            default: 'bounce',
          },
        },
        links: {
          enable: true,
          distance: 190,
          color: '#425464',
          opacity: 0.35,
          width: 1,
        },
      },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: {
            enable: true,
            mode: 'grab',
          },
        },
        modes: {
          grab: {
            distance: 180,
            links: {
              opacity: 0.65,
            },
          },
        },
      },
      detectRetina: true,
    },
  });
})();

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

if (!prefersReducedMotion) {
  gsap.utils.toArray('.section-header').forEach((header) => {
    gsap.from(header.children, {
      opacity: 0,
      y: 24,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: header.closest('section') || header,
        start: 'top 78%',
        once: true,
      },
    });
  });

  gsap.from('.service', {
    opacity: 0,
    y: 32,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power2.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: '.cards-services',
      start: 'top 80%',
      once: true,
    },
  });

  gsap.from('.services-banner', {
    opacity: 0,
    y: 24,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.services-banner',
      start: 'top 88%',
      once: true,
    },
  });
}

document.querySelectorAll('.service').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  });
});

const serviceModal = document.getElementById('serviceModal');
const serviceSelect = document.getElementById('modalServiceSelect');
const serviceForm = document.getElementById('serviceRequestForm');
const serviceSuccess = document.getElementById('serviceModalSuccess');
const serviceSuccessMessage = document.getElementById('serviceSuccessMessage');
const closeServiceModalBtn = document.getElementById('closeServiceModal');
const cancelServiceModalBtn = document.getElementById('cancelServiceModal');
const doneServiceModalBtn = document.getElementById('doneServiceModal');

function openServiceModal(serviceName) {
  if (!serviceModal) return;
  serviceForm.reset();
  serviceForm.hidden = false;
  serviceSuccess.hidden = true;

  if (serviceName && serviceSelect) {
    const matchingOption = Array.from(serviceSelect.options).find(
      (option) => option.value === serviceName,
    );
    if (matchingOption) {
      serviceSelect.value = serviceName;
    }
  }

  serviceModal.showModal();
}

function closeServiceModal() {
  if (serviceModal?.open) {
    serviceModal.close();
  }
}

document
  .querySelectorAll('.service-cta, .service-banner:not(.contact)')
  .forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.service');
      const selectedService = btn.dataset.service || card?.dataset.service;
      openServiceModal(selectedService);
    });
  });

closeServiceModalBtn?.addEventListener('click', closeServiceModal);
cancelServiceModalBtn?.addEventListener('click', closeServiceModal);
doneServiceModalBtn?.addEventListener('click', closeServiceModal);

serviceModal?.addEventListener('click', (event) => {
  if (event.target === serviceModal) {
    closeServiceModal();
  }
});

serviceForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(serviceForm);
  const clientName = data.get('name');
  const vessel = data.get('vessel');
  const chosenService = data.get('service');

  serviceSuccessMessage.textContent = `${clientName}, recebemos seu pedido para "${chosenService}" (${vessel}). Nossa equipe técnica entrará em contato em breve.`;
  serviceForm.hidden = true;
  serviceSuccess.hidden = false;
});
