document.addEventListener('DOMContentLoaded', function() {
  // Loader
  const loader = document.querySelector('.loader');
  
  // Hide loader after page loads
  setTimeout(() => {
    loader.classList.add('fade-out');
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }, 1000);

  // Set current year in footer
  document.getElementById('current-year').textContent = new Date().getFullYear();

  // Custom Cursor
  const cursor = document.querySelector('.cursor');
  const cursorFollower = document.querySelector('.cursor-follower');
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top = e.clientY + 'px';
    }, 100);
  });

  // Cursor effects on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .herb-item, .product-card, .swiper-slide, input[type="email"]');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursor.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(0.5)';
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.backgroundColor = 'var(--primary-color)';
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') ? 
      '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });

  // Header scroll effect
  const header = document.querySelector('.sticky-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Language Switcher
  const languageBtns = document.querySelectorAll('.language-btn');
  
  languageBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.getAttribute('data-lang');
      changeLanguage(lang);
      
      languageBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Simple language translation (for demo)
  function changeLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      
      // In a real app, you would fetch translations from a JSON file
      const translations = {
        'en': {
          'title': 'Naftalme Spicy & Grains - Premium Spices & Organic Grains',
          'brandName': 'Naftalme Spicy & Grains',
          'nav.products': 'Products',
          'nav.about': 'About',
          'nav.recipes': 'Recipes',
          'nav.contact': 'Contact',
          'nav.shopNow': 'Shop Now',
          'hero.title': 'Premium Spices & Organic Grains',
          'hero.subtitle': 'Experience the authentic flavors of nature with our handpicked selection of spices and grains',
          'hero.shopBtn': 'Shop Collection',
          'hero.storyBtn': 'Our Story',
          'hero.scroll': 'Scroll to explore',
          'products.title': 'Our Signature Spices',
          'products.subtitle': 'Carefully sourced from the finest farms around the world',
          'grains.title': 'Premium Organic Grains',
          'grains.subtitle': 'Discover our selection of nutrient-rich grains sourced directly from sustainable farms',
          'grains.btn': 'Explore Grains',
          'shop.title': 'Featured Products',
          'shop.subtitle': 'Our customers\' favorites',
          'recipes.title': 'Spice-Inspired Recipes',
          'recipes.subtitle': 'Discover delicious dishes you can make with our products',
          'about.title': 'Our Story',
          'about.text1': 'Founded in 2011, Naftalme Spicy & Grains began as a small family farm dedicated to growing the highest quality spices and grains. Today, we partner with sustainable farms across the globe to bring you authentic flavors while supporting ethical farming practices.',
          'about.text2': 'Every product in our collection is carefully selected for its quality, taste, and nutritional value. We personally visit our partner farms to ensure our standards are met at every step of production.',
          'about.btn': 'Learn More',
          'testimonials.title': 'What Our Customers Say',
          'newsletter.title': 'Join Our Spice Club',
          'newsletter.subtitle': 'Subscribe to receive exclusive offers, recipes, and updates on new products',
          'newsletter.placeholder': 'Your email address',
          'newsletter.btn': 'Subscribe',
          'footer.brand': 'Naftalme Spicy & Grains',
          'footer.tagline': 'Bringing authentic flavors to your kitchen since 2010.',
          'footer.links': 'Quick Links',
          'footer.blog': 'Blog',
          'footer.service': 'Customer Service',
          'footer.shipping': 'Shipping Policy',
          'footer.returns': 'Returns & Refunds',
          'footer.faq': 'FAQ',
          'footer.privacy': 'Privacy Policy',
          'footer.terms': 'Terms of Service',
          'footer.contact': 'Contact Us',
          'footer.address': 'Netanya, Israel',
          'footer.copyright': 'Naftalme Spicy & Grains. All rights reserved.'
        },
        'he': {
          'title': 'נפתלמה תבלינים ודגנים - תבלינים פרמיים ודגנים אורגניים',
          'brandName': 'נפתלמה תבלינים ודגנים',
          'nav.products': 'מוצרים',
          'nav.about': 'אודות',
          'nav.recipes': 'מתכונים',
          'nav.contact': 'יצירת קשר',
          'nav.shopNow': 'קנו עכשיו',
          'hero.title': 'תבלינים פרמיים ודגנים אורגניים',
          'hero.subtitle': 'חוו את הטעמים האותנטיים של הטבע עם מבחר התבלינים והדגנים הנבחרים שלנו',
          'hero.shopBtn': 'קנו את האוסף',
          'hero.storyBtn': 'הסיפור שלנו',
          'hero.scroll': 'גללו כדי לגלות',
          'products.title': 'תבליני החתימה שלנו',
          'products.subtitle': 'נבחרו בקפידה מהחוות הטובות בעולם',
          'grains.title': 'דגנים אורגניים פרמיים',
          'grains.subtitle': 'גלו את מבחר הדגנים העשירים בחומרים מזינים שלנו שמקורם בחוות ברות קיימא',
          'grains.btn': 'גלו דגנים',
          'shop.title': 'מוצרים מומלצים',
          'shop.subtitle': 'המוצרים האהובים על הלקוחות שלנו',
          'recipes.title': 'מתכונים עם תבלינים',
          'recipes.subtitle': 'גלו מנות טעימות שאפשר להכין עם המוצרים שלנו',
          'about.title': 'הסיפור שלנו',
          'about.text1': 'נוסדה בשנת 2011, נפתלמה תבלינים ודגנים החלה כחווה משפחתית קטנה המוקדשת לגידול התבלינים והדגנים האיכותיים ביותר. היום, אנו משתפים פעולה עם חוות ברות קיימא ברחבי העולם כדי להביא לכם טעמים אותנטיים תוך תמיכה בפרקטיקות חקלאיות אתיות.',
          'about.text2': 'כל מוצר באוסף שלנו נבחר בקפידה לאיכותו, טעמו וערכו התזונתי. אנו מבקרים אישית בחוות השותפות שלנו כדי לוודא שהסטנדרטים שלנו נשמרים בכל שלב של הייצור.',
          'about.btn': 'למידע נוסף',
          'testimonials.title': 'מה הלקוחות שלנו אומרים',
          'newsletter.title': 'הצטרפו למועדון התבלינים שלנו',
          'newsletter.subtitle': 'הירשמו כדי לקבל הצעות בלעדיות, מתכונים ועדכונים על מוצרים חדשים',
          'newsletter.placeholder': 'כתובת האימייל שלך',
          'newsletter.btn': 'הירשמו',
          'footer.brand': 'נפתלמה תבלינים ודגנים',
          'footer.tagline': 'מביאים טעמים אותנטיים למטבח שלכם מאז 2010.',
          'footer.links': 'קישורים מהירים',
          'footer.blog': 'בלוג',
          'footer.service': 'שירות לקוחות',
          'footer.shipping': 'מדיניות משלוחים',
          'footer.returns': 'החזרות והחזרי כסף',
          'footer.faq': 'שאלות נפוצות',
          'footer.privacy': 'מדיניות פרטיות',
          'footer.terms': 'תנאי שימוש',
          'footer.contact': 'יצירת קשר',
          'footer.address': 'נתניה, ישראל',
          'footer.copyright': 'נפתלמה תבלינים ודגנים. כל הזכויות שמורות.'
        }
      };
      
      if (translations[lang] && translations[lang][key]) {
        if (el.tagName === 'INPUT' && el.hasAttribute('data-i18n-placeholder')) {
          el.placeholder = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });
    
    // Update RTL for Hebrew
    if (lang === 'he') {
      document.body.classList.add('rtl');
      document.body.setAttribute('dir', 'rtl');
    } else {
      document.body.classList.remove('rtl');
      document.body.setAttribute('dir', 'ltr');
    }
  }

  // Initialize Swiper for recipes slider
  const recipeSwiper = new Swiper('.recipe-slider', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      }
    }
  });

  // Add some sample recipes dynamically (in a real app, you'd fetch from an API)
  const recipes = [
    {
      title: 'Moroccan Spiced Couscous',
      description: 'Fluffy couscous with our signature spice blend',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Turmeric Golden Milk',
      description: 'Healing drink with organic turmeric',
      image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Cumin Spiced Lentils',
      description: 'Protein-packed lentils with golden cumin',
      image: 'https://images.unsplash.com/photo-1543357480-c60d400e2ef9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Ginger Garlic Stir Fry',
      description: 'Vegetable stir fry with fresh ginger and garlic',
      image: 'https://images.unsplash.com/photo-1546069901-6586bc3b7b44?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const swiperWrapper = document.querySelector('.swiper-wrapper');
  
  recipes.forEach(recipe => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
      <div class="slide-content">
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
        <a href="#" class="btn btn-small">View Recipe</a>
      </div>
    `;
    swiperWrapper.appendChild(slide);
  });

  // Reinitialize swiper after adding slides
  recipeSwiper.update();

  // Particle animation for hero section
  const canvas = document.getElementById('spice-particles');
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = window.innerWidth < 768 ? 30 : 60;
    
    // Particle constructor
    function Particle() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * 1 - 0.5;
      this.color = `hsl(${Math.random() * 30 + 20}, 80%, 60%)`;
    }
    
    // Update particle position
    Particle.prototype.update = function() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x > canvas.width || this.x < 0) {
        this.speedX = -this.speedX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.speedY = -this.speedY;
      }
    };
    
    // Draw particle
    Particle.prototype.draw = function() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    };
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      
      requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // Newsletter form submission
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      
      if (emailInput.value) {
        // In a real app, you would send this to your backend
        alert('Thank you for subscribing! You will receive our updates soon.');
        emailInput.value = '';
      }
    });
  }

  // Add to cart functionality
  document.querySelectorAll('.btn-small').forEach(btn => {
    if (btn.textContent.includes('Add to Cart')) {
      btn.addEventListener('click', function() {
        const productCard = this.closest('.product-card, .herb-item');
        const productName = productCard.querySelector('h3').textContent;
        
        // Animation
        this.textContent = 'Added!';
        this.style.backgroundColor = '#2ecc71';
        
        setTimeout(() => {
          this.textContent = 'Add to Cart';
          this.style.backgroundColor = '';
        }, 2000);
        
        // In a real app, you would add to cart here
        console.log(`Added ${productName} to cart`);
      });
    }
  });

  // GSAP Animations
  gsap.registerPlugin(ScrollTrigger);
  
  // Animate sections on scroll
  gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });
  
  // Parallax effect for grain showcase
  gsap.to('.parallax-bg', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.grain-showcase',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
  
  // Animate herb items sequentially
  gsap.utils.toArray('.herb-item').forEach((item, i) => {
    gsap.from(item, {
      opacity: 0,
      y: 50,
      duration: 0.5,
      delay: i * 0.1,
      scrollTrigger: {
        trigger: '.herbs-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });
});