// ===========================
// MENU RESPONSIVE
// ===========================
const menuToggle = document.getElementById("menuToggle")
const navbar = document.getElementById("navbar")
const navLinks = document.querySelectorAll(".nav-link")

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active")
    menuToggle.classList.toggle("active")
  })

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active")
      menuToggle.classList.remove("active")
    })
  })
}

// ===========================
// ACTIVE NAV LINK
// ===========================
function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  navLinks.forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}

setActiveNavLink()

// ===========================
// COMPTEUR ANIMÉ
// ===========================
function animateCounter() {
  const stats = document.querySelectorAll(".stat-number")

  stats.forEach((stat) => {
    const target = Number.parseInt(stat.getAttribute("data-target"))
    let current = 0
    const increment = target / 100

    const updateCounter = () => {
      current += increment
      if (current < target) {
        stat.textContent = Math.floor(current).toLocaleString("fr-FR")
        requestAnimationFrame(updateCounter)
      } else {
        stat.textContent = target.toLocaleString("fr-FR")
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          updateCounter()
          observer.unobserve(stat)
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(stat)
  })
}

animateCounter()

// ===========================
// GALERIE - FILTRAGE
// ===========================
const filterBtns = document.querySelectorAll(".filter-btn")
const galleryItems = document.querySelectorAll(".gallery-item")

if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      const filterValue = btn.getAttribute("data-filter")

      galleryItems.forEach((item) => {
        if (filterValue === "tous" || item.getAttribute("data-category") === filterValue) {
          item.style.display = "block"
          setTimeout(() => {
            item.style.opacity = "1"
          }, 10)
        } else {
          item.style.opacity = "0"
          setTimeout(() => {
            item.style.display = "none"
          }, 300)
        }
      })
    })
  })

  const firstBtn = filterBtns[0]
  if (firstBtn) {
    firstBtn.click()
  }
}

// ===========================
// LIGHTBOX
// ===========================
let lightboxImages = []
let currentLightboxIndex = 0

function initLightbox() {
  const lightbox = document.getElementById("lightbox")
  const lightboxImage = document.getElementById("lightboxImage")
  const lightboxClose = document.getElementById("lightboxClose")
  const lightboxPrev = document.getElementById("lightboxPrev")
  const lightboxNext = document.getElementById("lightboxNext")

  if (!lightbox) return

  const items = document.querySelectorAll("[data-lightbox]")

  items.forEach((item, index) => {
    item.addEventListener("click", () => {
      lightboxImages = Array.from(items).map((i) => ({
        src: i.getAttribute("data-lightbox"),
        title: i.getAttribute("data-title") || "Œuvre",
      }))
      currentLightboxIndex = index
      showLightbox(index)
    })
  })

  function showLightbox(index) {
    lightboxImage.src = lightboxImages[index].src
    lightbox.classList.add("active")
    document.body.style.overflow = "hidden"
  }

  lightboxClose.addEventListener("click", closeLightbox)
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox()
  })

  lightboxPrev.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length
    showLightbox(currentLightboxIndex)
  })

  lightboxNext.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length
    showLightbox(currentLightboxIndex)
  })

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return
    if (e.key === "ArrowLeft") lightboxPrev.click()
    if (e.key === "ArrowRight") lightboxNext.click()
    if (e.key === "Escape") closeLightbox()
  })

  function closeLightbox() {
    lightbox.classList.remove("active")
    document.body.style.overflow = "auto"
  }
}

initLightbox()

// ===========================
// FORMULAIRE DE CONTACT
// ===========================
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  const nameInput = document.getElementById("name")
  const emailInput = document.getElementById("email")
  const messageInput = document.getElementById("message")
  const formMessage = document.getElementById("formMessage")

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  function showError(field, message) {
    const errorElement = field.nextElementSibling
    if (errorElement && errorElement.classList.contains("form-error")) {
      errorElement.textContent = message
      errorElement.classList.add("show")
    }
  }

  function clearError(field) {
    const errorElement = field.nextElementSibling
    if (errorElement && errorElement.classList.contains("form-error")) {
      errorElement.classList.remove("show")
    }
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    clearError(nameInput)
    clearError(emailInput)
    clearError(messageInput)
    formMessage.classList.remove("success", "error")

    let isValid = true

    if (!nameInput.value.trim()) {
      showError(nameInput, "Le nom est requis")
      isValid = false
    }

    if (!emailInput.value.trim()) {
      showError(emailInput, "L'email est requis")
      isValid = false
    } else if (!validateEmail(emailInput.value)) {
      showError(emailInput, "Email invalide")
      isValid = false
    }

    if (!messageInput.value.trim()) {
      showError(messageInput, "Le message est requis")
      isValid = false
    }

    if (isValid) {
      formMessage.textContent = "Merci ! Votre message a été envoyé avec succès."
      formMessage.classList.add("success")
      contactForm.reset()

      setTimeout(() => {
        formMessage.classList.remove("success")
      }, 5000)
    }
  })
  ;[nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("focus", () => clearError(input))
  })
}

// ===========================
// ANIMATIONS AU SCROLL
// ===========================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".featured-item, .artist-card, .mission-card").forEach((element) => {
  element.style.opacity = "0"
  observer.observe(element)
})
