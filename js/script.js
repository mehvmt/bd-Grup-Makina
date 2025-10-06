// ===================================
// Gallery State Variables (MUST be at top)
// ===================================
let currentGalleryImages = []
let currentGalleryIndex = 0
let slideDirection = "right"

// ===================================
// Interactive Service Cards - Toggle Expand/Collapse
// ===================================
function toggleService(serviceId) {
  const card = document.getElementById(serviceId)
  if (!card) return

  // Close all other cards
  document.querySelectorAll(".service-card-interactive").forEach((otherCard) => {
    if (otherCard.id !== serviceId) {
      otherCard.classList.remove("expanded")
    }
  })

  // Toggle current card
  card.classList.toggle("expanded")
}

// ===================================
// Open Service Gallery Lightbox
// ===================================
function openServiceGallery(serviceId, imageIndex) {
  const card = document.getElementById(serviceId)
  if (!card) return

  const thumbnails = card.querySelectorAll(".service-thumbnails img")
  if (thumbnails.length === 0) return

  // Build images array from thumbnails
  currentGalleryImages = []
  thumbnails.forEach((img) => {
    currentGalleryImages.push({
      src: img.src,
      alt: img.alt || "",
    })
  })

  currentGalleryIndex = imageIndex

  // Open the lightbox
  const lightbox = document.getElementById("gallery-lightbox")
  if (!lightbox) return

  lightbox.classList.add("active")
  updateGalleryLightboxImage()
  document.body.style.overflow = "hidden"
}

// ===================================
// Close Gallery Lightbox
// ===================================
function closeGalleryLightbox() {
  const lightbox = document.getElementById("gallery-lightbox")
  if (!lightbox) return

  lightbox.classList.remove("active")
  document.body.style.overflow = ""
}

// ===================================
// Navigate to Previous Image
// ===================================
function prevGalleryImage() {
  if (currentGalleryImages.length === 0) return

  slideDirection = "left"
  currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length
  updateGalleryLightboxImage()
}

// ===================================
// Navigate to Next Image
// ===================================
function nextGalleryImage() {
  if (currentGalleryImages.length === 0) return

  slideDirection = "right"
  currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length
  updateGalleryLightboxImage()
}

// ===================================
// Update Lightbox Image Display
// ===================================
function updateGalleryLightboxImage() {
  if (!currentGalleryImages || currentGalleryImages.length === 0) return

  const lightboxImage = document.querySelector(".gallery-lightbox-image")
  const lightboxCounter = document.querySelector(".gallery-lightbox-counter")

  if (!lightboxImage) return

  const currentImage = currentGalleryImages[currentGalleryIndex]

  // Remove and re-add animation class
  lightboxImage.classList.remove("slide-left")
  if (slideDirection === "left") {
    lightboxImage.classList.add("slide-left")
  }

  // Update image
  lightboxImage.src = currentImage.src
  lightboxImage.alt = currentImage.alt

  // Update counter
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryImages.length}`
  }

  // Trigger reflow for animation
  void lightboxImage.offsetWidth
}

// ===================================
// ===================================
document.addEventListener("DOMContentLoaded", () => {
  // ===================================
  // Mobile Menu Toggle
  // ===================================
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const nav = document.querySelector(".nav")

  if (mobileMenuToggle && nav) {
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
        if (nav && nav.classList.contains("active")) {
          nav.classList.remove("active")
          mobileMenuToggle.classList.remove("active")
        }
      }
    })
  })

  // ===================================
  // Keyboard Navigation for Lightbox
  // ===================================
  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("gallery-lightbox")
    if (!lightbox || !lightbox.classList.contains("active")) return

    if (e.key === "Escape") {
      closeGalleryLightbox()
    } else if (e.key === "ArrowLeft") {
      prevGalleryImage()
    } else if (e.key === "ArrowRight") {
      nextGalleryImage()
    }
  })

  // ===================================
  // Touch/Swipe Support for Mobile
  // ===================================
  let touchStartX = 0
  let touchEndX = 0

  document.addEventListener("touchstart", (e) => {
    const lightbox = document.getElementById("gallery-lightbox")
    if (!lightbox || !lightbox.classList.contains("active")) return
    touchStartX = e.changedTouches[0].screenX
  })

  document.addEventListener("touchend", (e) => {
    const lightbox = document.getElementById("gallery-lightbox")
    if (!lightbox || !lightbox.classList.contains("active")) return

    touchEndX = e.changedTouches[0].screenX
    const swipeThreshold = 50
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextGalleryImage()
      } else {
        prevGalleryImage()
      }
    }
  })

  // ===================================
  // Contact Form Handling
  // ===================================
  const contactForm = document.querySelector(".contact-form")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const formData = new FormData(contactForm)
      const data = Object.fromEntries(formData)

      console.log("Form submitted:", data)
      alert("Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.")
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

  document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "0"
    section.style.transform = "translateY(20px)"
    section.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
    observer.observe(section)
  })
})