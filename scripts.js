document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide")
    const dots = document.querySelectorAll(".dot")
    let currentIndex = 0
    let slideInterval
    let isPlaying = true
    const pauseIndicator = document.getElementById("pauseIndicator")

    function startAutoPlay() {
        if (!slideInterval) {
            slideInterval = setInterval(nextSlide, 4000)
            isPlaying = true
            hidePauseIndicator()
        }
    }

    function stopAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval)
            slideInterval = null
            isPlaying = false
            showPauseIndicator()
        }
    }

    function showPauseIndicator() {
        pauseIndicator.classList.add("show")
        setTimeout(() => {
            pauseIndicator.classList.remove("show")
        }, 2000)
    }

    function hidePauseIndicator() {
        pauseIndicator.classList.remove("show")
    }

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active")
            dots[i].classList.remove("active")
            if (i === index) {
                slide.classList.add("active")
                dots[i].classList.add("active")
            }
        })
        currentIndex = index
    }

    function nextSlide() {
        const newIndex = (currentIndex + 1) % slides.length
        showSlide(newIndex)
    }

    function prevSlide() {
        stopAutoPlay()
        const newIndex = (currentIndex - 1 + slides.length) % slides.length
        showSlide(newIndex)
        // Restart auto-play after 3 seconds
        setTimeout(startAutoPlay, 3000)
    }

    function currentSlide(index) {
        stopAutoPlay()
        showSlide(index)
        // Restart auto-play after 3 seconds
        setTimeout(startAutoPlay, 3000)
    }

    window.nextSlide = nextSlide
    window.prevSlide = prevSlide
    window.currentSlide = currentSlide

    // Handle keyboard navigation
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            prevSlide()
        } else if (e.key === "ArrowRight") {
            nextSlide()
        } else if (e.key === " ") {
            e.preventDefault()
            if (isPlaying) {
                stopAutoPlay()
            } else {
                startAutoPlay()
            }
        }
    })

    // Handle focus for keyboard navigation
    document.querySelectorAll(".arrow, .dot").forEach((element) => {
        element.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                element.click()
            }
        })
    })

    // Pause on hover
    document.querySelector(".slider").addEventListener("mouseenter", () => {
        if (isPlaying) {
            stopAutoPlay()
        }
    })

    document.querySelector(".slider").addEventListener("mouseleave", () => {
        if (!isPlaying) {
            startAutoPlay()
        }
    })

    // Start the slider
    startAutoPlay()
})
