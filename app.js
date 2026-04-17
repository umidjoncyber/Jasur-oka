// Portfolio Data
const portfolioData = [
  {
    id: 1,
    title: 'Photo Maker bot',
    category: 'bot-apps',
    image: 'images/photomaker.jpg',
    desc: "Bot orqali turli xil rasmlar, logolar yasashingiz va boshqa foydali bo'limlar topishingiz mumkin. Hozirroq botni sinab ko'ring!",
    fullDesc: `Bot orqali turli xil rasmlar, logolar yasashingiz va boshqa foydali bo'limlar topishingiz mumkin.
      Hoziroq botni sinab ko'ring!`,
    tech: ['React.js', 'Node.js', 'MongoDB', 'Stripe API', 'Redux'],
    demoLink: 'https://t.me/Pic_Creator_Bot',
  },
  {
    id: 2,
    title: 'Nik tayyorlovchi bot',
    category: 'bot-apps',
    image: 'images/nic-tayy.jpg',
    desc: 'Bir necha soniyada chiroyli va kreativ niklar yarating! Bot orqali o‘z uslubingizni toping va ajralib turing 🚀',
    fullDesc:
      'Bir necha soniyada chiroyli va kreativ niklar yarating! Bot orqali o‘z uslubingizni toping va ajralib turing ',
    tech: ['Flutter', 'Firebase', 'GetX', 'SQLite'],
    demoLink: 'https://t.me/Nik_tayyorlashbot',
    githubLink: '#',
  },
  {
    id: 3,
    title: 'Kino bot',
    category: 'bot-apps',
    image: 'images/kinon.jpg',
    desc: 'Kino ixlosmandlari uchun maxsus bot 🎥 Eng yangi va sifatli filmlar, qulay interfeys va tezkor xizmat — barchasi siz uchun!',
    fullDesc: 'Kino Bot, Kino kodi orqali kino va seriallarni yuklab beruvchi bot',
    tech: ['Vue.js', 'D3.js', 'Express', 'PostgreSQL'],
    demoLink: 'https://t.me/kinobot_uz',
    githubLink: '#',
  },
  {
    id: 4,
    title: 'Sovg‘a tanlovchi bot',
    category: 'bot-apps',
    image: 'images/sovga.jpg',
    desc: 'Yangi odamlarni hayratda qoldiring! Bu bot orqali tasodifiy foydalanuvchiga sovg‘a yuboring va yaxshi kayfiyat ulashing 🚀',
    fullDesc: `“Chipta O‘yini” — bu Telegram Mini App orqali ishlaydigan sovg‘ali lotereya platformasi.
Ushbu bot orqali siz turli xil o‘yinlarda ishtirok etib, sovg‘alar yutib olish imkoniga ega bo‘lasiz.

Qulay interfeys, oson foydalanish va qiziqarli tajriba — barchasi bir joyda!
Hoziroq sinab ko‘ring va omadni sinab ko‘ring!`,
    tech: ['Figma', 'Adobe XD', 'Illustrator'],
    demoLink: 'https://t.me/Tasodifiy_sovgabot',
    githubLink: '#',
  },
  {
    id: 5,
    title: 'Trading signal bot',
    category: 'bot-apps',
    image: 'images/algort.jpg',
    desc: 'Trading signal bot sizga bozorni tahlil qilishda yordam beradi va aniq kirish/chiqish nuqtalarini taqdim etadi.',
    fullDesc:
      'Forex Signals Bot tizimi foydalanuvchilarga Forex savdo signallarini yetkazib berishga ixtisoslashgan.',
    tech: ['Python', 'OpenAI API', 'FastAPI', 'React'],
    demoLink: 'https://t.me/ALGORITHMIC_ZONE_Bot',
    githubLink: '#',
  },
  {
    id: 6,
    title: 'Weather App Design',
    category: 'design',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500',
    desc: 'Ob-havo ilovasi uchun modern UI design. Animations va glass card.',
    fullDesc:
      'Ob-havo ilovasi uchun zamonaviy va minimalist UI design. Glassmorphism kartalar, smooth animatsiyalar va interaktiv elementlar.',
    tech: ['Figma', 'After Effects', 'Prototyping'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 7,
    title: 'Fitness Tracker',
    category: 'mobile',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
    desc: 'Jismoniy faoliyatni kuzatish mobil ilovasi. HealthKit integration.',
    fullDesc:
      "Fitness Tracker - foydalanuvchilarning jismoniy faoliyatini kuzatuvchi ilova. Qadamlar, kaloriyalar, yurak urishi va boshqa ko'rsatkichlarni track qiladi.",
    tech: ['Swift', 'HealthKit', 'CoreData'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 8,
    title: 'Portfolio Website',
    category: 'web',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500',
    desc: 'Shaxsiy portfolio website. Glassmorphism va 3D effects.',
    fullDesc:
      'Shaxsiy portfolio website - zamonaviy glassmorphism dizayn, 3D effektlar, smooth scroll va interaktiv elementlar bilan.',
    tech: ['Three.js', 'GSAP', 'HTML5/CSS3'],
    demoLink: '#',
    githubLink: '#',
  },
]

let currentCategory = 'all'

// Helper functions
function getCategoryName(category) {
  const names = {
    web: '🌐 Web App',
    mobile: '📱 Mobile App',
    design: '🎨 UI/UX Design',
  }
  return names[category] || category
}

// Render portfolio items
function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid')
  const filtered =
    currentCategory === 'all'
      ? portfolioData
      : portfolioData.filter((item) => item.category === currentCategory)

  grid.innerHTML = filtered
    .map(
      (item) => `
        <div class="portfolio-item" onclick="openModal(${item.id})">
          <img class="portfolio-img" src="${item.image}" alt="${item.title}">
          <div class="portfolio-info">
            <h3 class="portfolio-title">${item.title}</h3>
            <span class="portfolio-category">${getCategoryName(item.category)}</span>
            <p class="portfolio-desc">${item.desc}</p>
            <div class="tech-stack">
              ${item.tech
                .slice(0, 3)
                .map((tech) => `<span class="tech-tag">${tech}</span>`)
                .join('')}
              ${item.tech.length > 3 ? `<span class="tech-tag">+${item.tech.length - 3}</span>` : ''}
            </div>
          </div>
        </div>
      `
    )
    .join('')
}

// Open modal with project details
window.openModal = function (id) {
  const item = portfolioData.find((p) => p.id === id)
  if (!item) return

  const modal = document.getElementById('modal')
  const modalContent = document.getElementById('modalContent')

  modalContent.innerHTML = `
    <img class="modal-img" src="${item.image}" alt="${item.title}">
    <div class="modal-info">
      <h2 class="modal-title">${item.title}</h2>
      <span class="portfolio-category" style="margin-bottom: 10px; display: inline-block;">${getCategoryName(item.category)}</span>
      <p class="modal-desc">${item.fullDesc || item.desc}</p>
      <div class="modal-tech">
        <h4 style="color: white; margin-bottom: 10px;">🛠 Texnologiyalar:</h4>
        <div class="tech-stack">
          ${item.tech.map((tech) => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
      </div>
      <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 20px;">
        <a href="${item.demoLink}" class="modal-link" target="_blank">
          <i class="fas fa-external-link-alt"></i> Demo Ko'rish
        </a>
        <a href="${item.githubLink}" class="modal-link" target="_blank">
          <i class="fab fa-github"></i> GitHub
        </a>
      </div>
    </div>
  `

  modal.classList.add('active')
  document.body.style.overflow = 'hidden'
}

// Close modal
function closeModalFunc() {
  const modal = document.getElementById('modal')
  modal.classList.remove('active')
  document.body.style.overflow = 'auto'
}

// Category filter
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    currentCategory = btn.dataset.category
    renderPortfolio()
  })
})

// Modal close events
document.getElementById('closeModal').addEventListener('click', closeModalFunc)
window.addEventListener('click', (e) => {
  if (e.target === document.getElementById('modal')) {
    closeModalFunc()
  }
})

// Profile image click change (interactive)
const profileImage = document.getElementById('profileImage')
const imageUrls = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/men/45.jpg',
  'https://randomuser.me/api/portraits/men/52.jpg',
]
let imgIndex = 0

profileImage.addEventListener('click', () => {
  imgIndex = (imgIndex + 1) % imageUrls.length
  profileImage.style.opacity = '0.5'
  setTimeout(() => {
    profileImage.src = imageUrls[imgIndex]
    profileImage.style.opacity = '1'
  }, 200)
})

// Initial render
renderPortfolio()

// Console message
console.log(
  "%c✨ Portfolio Galereya Qo'shildi! ✨",
  'color: #764ba2; font-size: 16px; font-weight: bold;'
)
console.log(
  "%c8 ta loyiha, kategoriya filter, modal oyna qo'shildi!",
  'color: #667eea; font-size: 12px;'
)
