// ===================================
// Mobile Menu Toggle
// ===================================
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
const nav = document.querySelector(".nav")

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    nav.classList.toggle("active")
    mobileMenuToggle.classList.toggle("active")
  })
}

// ===================================
// Smooth Scrolling for Navigation Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      // Close mobile menu if open
      if (nav.classList.contains("active")) {
        nav.classList.remove("active")
        mobileMenuToggle.classList.remove("active")
      }
    }
  })
})

// ===================================
// Gallery Lightbox Functionality
// ===================================
const lightbox = document.getElementById("lightbox")
const lightboxImage = document.querySelector(".lightbox-image")
const lightboxCaption = document.querySelector(".lightbox-caption")
const lightboxClose = document.querySelector(".lightbox-close")
const lightboxPrev = document.querySelector(".lightbox-prev")
const lightboxNext = document.querySelector(".lightbox-next")
const galleryItems = document.querySelectorAll(".gallery-item")

let currentImageIndex = 0
const images = Array.from(galleryItems).map((item) => ({
  src: item.querySelector("img").src,
  alt: item.querySelector("img").alt,
  title: item.getAttribute("data-title"),
}))

// Open lightbox
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentImageIndex = index
    openLightbox()
  })
})

function openLightbox() {
  lightbox.classList.add("active")
  updateLightboxImage()
  document.body.style.overflow = "hidden"
}

function closeLightbox() {
  lightbox.classList.remove("active")
  document.body.style.overflow = ""
}

function updateLightboxImage() {
  const currentImage = images[currentImageIndex]
  lightboxImage.src = currentImage.src
  lightboxImage.alt = currentImage.alt
  lightboxCaption.textContent = currentImage.title
}

// Close lightbox
lightboxClose.addEventListener("click", closeLightbox)
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox()
  }
})

// Navigate lightbox
lightboxPrev.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length
  updateLightboxImage()
})

lightboxNext.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex + 1) % images.length
  updateLightboxImage()
})

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return

  if (e.key === "Escape") {
    closeLightbox()
  } else if (e.key === "ArrowLeft") {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length
    updateLightboxImage()
  } else if (e.key === "ArrowRight") {
    currentImageIndex = (currentImageIndex + 1) % images.length
    updateLightboxImage()
  }
})

// ===================================
// Interactive Service Cards
// ===================================
const serviceCards = document.querySelectorAll(".service-card-interactive")

serviceCards.forEach((card) => {
  const expandBtn = card.querySelector(".service-expand-btn")

  if (expandBtn) {
    expandBtn.addEventListener("click", (e) => {
      e.stopPropagation()

      // Close other cards
      serviceCards.forEach((otherCard) => {
        if (otherCard !== card) {
          otherCard.classList.remove("expanded")
        }
      })

      // Toggle current card
      card.classList.toggle("expanded")
    })
  }
})

// ===================================
// Sliding Gallery Lightbox
// ===================================
const galleryLightbox = document.getElementById("gallery-lightbox")
const galleryLightboxImage = document.querySelector(".gallery-lightbox-image")
const galleryLightboxClose = document.querySelector(".gallery-lightbox-close")
const galleryLightboxPrev = document.querySelector(".gallery-lightbox-prev")
const galleryLightboxNext = document.querySelector(".gallery-lightbox-next")
const galleryLightboxCounter = document.querySelector(".gallery-lightbox-counter")

let currentGalleryImages = []
let currentGalleryIndex = 0
let slideDirection = "right"

// Add click handlers to all thumbnail images
serviceCards.forEach((card) => {
  const thumbnails = card.querySelectorAll(".service-thumbnails img")

  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      // Get all images from this service
      currentGalleryImages = Array.from(thumbnails).map((img) => ({
        src: img.src,
        alt: img.alt,
      }))

      // Get the clicked image index
      currentGalleryIndex = Number.parseInt(thumbnail.getAttribute("data-index"))

      // Open lightbox
      openGalleryLightbox()
    })
  })
})

function openGalleryLightbox() {
  galleryLightbox.classList.add("active")
  updateGalleryLightboxImage()
  document.body.style.overflow = "hidden"
}

function closeGalleryLightbox() {
  galleryLightbox.classList.remove("active")
  document.body.style.overflow = ""
}

function updateGalleryLightboxImage() {
  const currentImage = currentGalleryImages[currentGalleryIndex]

  // Add slide animation class
  galleryLightboxImage.classList.remove("slide-left")
  if (slideDirection === "left") {
    galleryLightboxImage.classList.add("slide-left")
  }

  // Update image
  galleryLightboxImage.src = currentImage.src
  galleryLightboxImage.alt = currentImage.alt

  // Update counter
  galleryLightboxCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryImages.length}`

  // Trigger reflow to restart animation
  void galleryLightboxImage.offsetWidth
}

// Close lightbox
galleryLightboxClose.addEventListener("click", closeGalleryLightbox)
galleryLightbox.addEventListener("click", (e) => {
  if (e.target === galleryLightbox) {
    closeGalleryLightbox()
  }
})

// Navigate gallery
galleryLightboxPrev.addEventListener("click", () => {
  slideDirection = "left"
  currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length
  updateGalleryLightboxImage()
})

galleryLightboxNext.addEventListener("click", () => {
  slideDirection = "right"
  currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length
  updateGalleryLightboxImage()
})

// Keyboard navigation for gallery
document.addEventListener("keydown", (e) => {
  if (!galleryLightbox.classList.contains("active")) return

  if (e.key === "Escape") {
    closeGalleryLightbox()
  } else if (e.key === "ArrowLeft") {
    slideDirection = "left"
    currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length
    updateGalleryLightboxImage()
  } else if (e.key === "ArrowRight") {
    slideDirection = "right"
    currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length
    updateGalleryLightboxImage()
  }
})

// Touch/swipe support for mobile
let touchStartX = 0
let touchEndX = 0

galleryLightbox.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX
})

galleryLightbox.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX
  handleSwipe()
})

function handleSwipe() {
  const swipeThreshold = 50
  const diff = touchStartX - touchEndX

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe left - next image
      slideDirection = "right"
      currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length
      updateGalleryLightboxImage()
    } else {
      // Swipe right - previous image
      slideDirection = "left"
      currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length
      updateGalleryLightboxImage()
    }
  }
}

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.querySelector(".contact-form")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = Object.fromEntries(formData)

    // Here you would typically send the data to a server
    console.log("Form submitted:", data)

    // Show success message (you can customize this)
    alert("Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.")

    // Reset form
    contactForm.reset()
  })
}

// ===================================
// Scroll Animation Observer
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe sections for scroll animations
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(20px)"
  section.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
  observer.observe(section)
})
