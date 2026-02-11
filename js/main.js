// ===================================
// KIRANYA HOMESTAY - MAIN JAVASCRIPT
// ===================================

// ========== Wait for DOM to be fully loaded ==========
document.addEventListener('DOMContentLoaded', function() {
  
  // ========== Get DOM Elements ==========
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // ========== Navigation Toggle ==========
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }
  
  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (navToggle && navMenu) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });
  
  // ========== Scroll Progress Bar ==========
  let scrollProgress = document.createElement('div');
  scrollProgress.className = 'scroll-progress';
  document.body.appendChild(scrollProgress);
  
  // ========== Navbar Scroll Effects ==========
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (!navbar) return;
    
    // Add scrolled class
    if (currentScroll > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Update scroll progress bar
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (currentScroll / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
    
    // Keep navbar always visible - removed auto-hide
    navbar.style.transform = 'translateY(0)';
    navbar.style.opacity = '1';
    
    // Dynamic blur effect
    const blurAmount = Math.min(currentScroll / 10, 20);
    navbar.style.backdropFilter = `blur(${blurAmount}px) saturate(180%)`;
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });
  
  // ========== Hero Slider ==========
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const sliderDots = document.getElementById('sliderDots');
  const currentSlideEl = document.getElementById('currentSlide');
  let currentSlide = 0;
  let slideInterval;
  
  // Create dots
  if (sliderDots && slides.length > 0) {
    slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(index));
      sliderDots.appendChild(dot);
    });
  }
  
  function updateSlideCounter() {
    if (currentSlideEl) {
      currentSlideEl.textContent = String(currentSlide + 1).padStart(2, '0');
    }
  }
  
  function goToSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = n;
    
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
      dots[currentSlide].classList.add('active');
    }
    
    updateSlideCounter();
    resetSlideInterval();
  }
  
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }
  
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }
  
  function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }
  
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  // Auto advance slides
  if (slides.length > 0) {
    slideInterval = setInterval(nextSlide, 5000);
    updateSlideCounter();
  }
  
  // Pause on hover
  const sliderContainer = document.querySelector('.slider-container');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
      resetSlideInterval();
    });
  }
  
  // Touch swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  
  if (sliderContainer) {
    sliderContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });
    
    sliderContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });
  }
  
  function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
      nextSlide();
    }
    if (touchEndX > touchStartX + 50) {
      prevSlide();
    }
  }
  
  // ========== Booking Modal ==========
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const bookButtons = document.querySelectorAll('.btn-book');
  const footerBookBtn = document.getElementById('bookNowBtn');
  const bookingForm = document.getElementById('bookingForm');
  
  // Phone number validation for booking form
  if (bookingForm) {
    const phoneInput = bookingForm.querySelector('input[type="tel"]');
    if (phoneInput) {
      phoneInput.addEventListener('input', function(e) {
        // Remove non-numeric characters
        this.value = this.value.replace(/[^0-9]/g, '');
        // Limit to 10 digits
        if (this.value.length > 10) {
          this.value = this.value.slice(0, 10);
        }
      });
      
      // Set maxlength attribute
      phoneInput.setAttribute('maxlength', '10');
      phoneInput.setAttribute('pattern', '[0-9]{10}');
      phoneInput.setAttribute('placeholder', 'Enter 10-digit number');
    }
  }
  
  bookButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  // Footer Book Now button
  if (footerBookBtn) {
    footerBookBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    });
  }
  
  if (modalClose) {
    modalClose.addEventListener('click', function() {
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
    });
  }
  
  // Close modal when clicking outside
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
      }
    });
  }
  
  // Handle form submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validate phone number length
      const phoneInput = bookingForm.querySelector('input[type="tel"]');
      if (phoneInput && phoneInput.value.length !== 10) {
        alert('Please enter a valid 10-digit phone number');
        return;
      }
      
      alert('Thank you for your enquiry! We will contact you shortly on WhatsApp or call you at +91-99668 81859');
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
      bookingForm.reset();
    });
  }
  
  // ========== Smooth Scroll for Anchor Links ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offsetTop = target.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // ========== Scroll Animations (AOS - Animate On Scroll) ==========
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, observerOptions);
  
  // Observe all elements with data-aos attribute
  document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
  });
  
  // ========== Counter Animation ==========
  const counters = document.querySelectorAll('.stat-number');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = counter.textContent;
        
        const isNumber = /^\d+$/.test(target.replace(/[^\d]/g, ''));
        
        if (isNumber) {
          const targetNumber = parseInt(target.replace(/[^\d]/g, ''));
          const duration = 2000;
          const increment = targetNumber / (duration / 16);
          let current = 0;
          
          const updateCounter = () => {
            current += increment;
            if (current < targetNumber) {
              counter.textContent = Math.floor(current) + (target.includes('km') ? ' km' : target.includes('+') ? '+' : '');
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target;
            }
          };
          
          updateCounter();
        }
        
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => counterObserver.observe(counter));
  
  // ========== Gallery Filter ==========
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item[data-category]');
  
  if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
        
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          
          if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 10);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }
  
  // ========== FAQ Accordion ==========
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    if (question) {
      question.addEventListener('click', function() {
        const isActive = item.classList.contains('active');
        
        faqItems.forEach(faq => {
          faq.classList.remove('active');
        });
        
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
  
  // ========== Contact Form Enhancement ==========
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    // Phone number validation for contact form
    const phoneInput = contactForm.querySelector('input[type="tel"]');
    if (phoneInput) {
      phoneInput.addEventListener('input', function(e) {
        // Remove non-numeric characters
        this.value = this.value.replace(/[^0-9]/g, '');
        // Limit to 10 digits
        if (this.value.length > 10) {
          this.value = this.value.slice(0, 10);
        }
      });
      
      // Set maxlength attribute
      phoneInput.setAttribute('maxlength', '10');
      phoneInput.setAttribute('pattern', '[0-9]{10}');
      phoneInput.setAttribute('placeholder', 'Enter 10-digit number');
    }
    
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validate phone number length
      if (phoneInput && phoneInput.value.length !== 10) {
        alert('Please enter a valid 10-digit phone number');
        return;
      }
      
      alert('Thank you for your message! We will get back to you shortly via WhatsApp or phone call.');
      contactForm.reset();
    });
  }
  
  // ========== Create Floating Action Buttons ==========
  const floatingActions = document.createElement('div');
  floatingActions.className = 'floating-actions';
  floatingActions.innerHTML = `
    <div class="floating-btn whatsapp">
      <span class="floating-text">WhatsApp</span>
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </div>
    
    <div class="floating-btn phone">
      <span class="floating-text">Call Us</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    </div>
    
    <div class="floating-btn scroll-top">
      <span class="floating-text">Top</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    </div>
  `;
  
  document.body.appendChild(floatingActions);
  
  // ========== Floating Buttons Functionality ==========
  const whatsappBtn = floatingActions.querySelector('.whatsapp');
  const phoneBtn = floatingActions.querySelector('.phone');
  const scrollTopBtn = floatingActions.querySelector('.scroll-top');
  
  whatsappBtn.addEventListener('click', function() {
    window.open('https://wa.me/919966881859', '_blank');
  });
  
  phoneBtn.addEventListener('click', function() {
    window.location.href = 'tel:+919966881859';
  });
  
  scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  // Show/hide scroll to top button
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
    
    // ========== Card Fan-Out Animation on Scroll ==========
    const welcomeSection = document.querySelector('.welcome-section-new');
    if (welcomeSection) {
      const sectionTop = welcomeSection.offsetTop;
      const sectionHeight = welcomeSection.offsetHeight;
      const scrollPosition = window.pageYOffset + window.innerHeight;
      
      // Trigger animation when section is 30% visible
      if (scrollPosition > sectionTop + (sectionHeight * 0.3)) {
        welcomeSection.classList.add('cards-visible');
      }
    }
    
    // ========== Perfect For Section Ultra Animation ==========
    const perfectSection = document.querySelector('.perfect-for-section-ultra');
    if (perfectSection) {
      const sectionTop = perfectSection.offsetTop;
      const sectionHeight = perfectSection.offsetHeight;
      const scrollPosition = window.pageYOffset + window.innerHeight;
      
      // Trigger animation when section is 20% visible
      if (scrollPosition > sectionTop + (sectionHeight * 0.2)) {
        perfectSection.classList.add('visible');
      }
    }
  });
  
  console.log('🌿 Kiranya Homestay - Website Loaded Successfully');
});


  // ========== Room Showcase Auto-Slider ==========
  const roomCards = document.querySelectorAll('.room-showcase-card');
  
  roomCards.forEach(card => {
    const slides = card.querySelectorAll('.room-slide');
    const dots = card.querySelectorAll('.room-dots .dot');
    const bookBtn = card.querySelector('.room-book-btn');
    let currentSlide = 0;
    let slideInterval;
    
    // Function to show specific slide
    function showSlide(index) {
      // Remove active class from all slides and dots
      slides.forEach(slide => slide.classList.remove('active', 'prev', 'next'));
      dots.forEach(dot => dot.classList.remove('active'));
      
      // Add active class to current slide and dot
      slides[index].classList.add('active');
      dots[index].classList.add('active');
      
      currentSlide = index;
    }
    
    // Function to go to next slide
    function nextSlide() {
      let next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }
    
    // Auto-advance slides every 1 second (fast)
    function startAutoSlide() {
      slideInterval = setInterval(nextSlide, 1000);
    }
    
    function stopAutoSlide() {
      clearInterval(slideInterval);
    }
    
    // Start auto-sliding
    startAutoSlide();
    
    // Dots click navigation
    dots.forEach((dot, index) => {
      dot.addEventListener('click', function() {
        stopAutoSlide();
        showSlide(index);
        startAutoSlide();
      });
    });
    
    // Book button click
    if (bookBtn) {
      bookBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Open booking modal
        const modal = document.getElementById('bookingModal');
        if (modal) {
          modal.classList.add('show');
          document.body.style.overflow = 'hidden';
        }
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = '';
        }, 200);
      });
    }
  });
  
  // ========== Room Features Hover Animation ==========
  const roomFeatures = document.querySelectorAll('.room-feature');
  
  roomFeatures.forEach((feature, index) => {
    feature.style.opacity = '0';
    feature.style.transform = 'translateX(-20px)';
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.transition = 'all 0.5s ease';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(feature);
  });
  
  // ========== Room Card Entrance Animation ==========
  const roomShowcaseCards = document.querySelectorAll('.room-showcase-card');
  
  const roomObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });
  
  roomShowcaseCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    roomObserver.observe(card);
  });
  
  // ========== Room Pricing Animation ==========
  const priceValues = document.querySelectorAll('.price-value');
  
  priceValues.forEach(price => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'priceGlow 2s ease-in-out infinite';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(price);
  });
  
  // Add price glow animation
  const priceStyle = document.createElement('style');
  priceStyle.textContent = `
    @keyframes priceGlow {
      0%, 100% {
        text-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
      }
      50% {
        text-shadow: 0 0 20px rgba(212, 175, 55, 0.8);
      }
    }
  `;
  document.head.appendChild(priceStyle);
  
  console.log('🏨 Premium rooms showcase loaded successfully!');


// ========== Newsletter Form ==========
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    alert(`Thank you for subscribing! We'll send updates to ${email}`);
    this.reset();
  });
}

console.log('🔥 Innovative footer with fire effects loaded successfully!');
