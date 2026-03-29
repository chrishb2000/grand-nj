/**
 * Grand NJ Construction - Professional Website JavaScript
 * Developer: Christian Herencia
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Language Switcher
    // ========================================
    const langButtons = document.querySelectorAll('.lang-btn');
    let currentLang = 'en';
    
    // Translations object
    const translations = {
        en: {
            navHome: 'Home',
            navAbout: 'About Us',
            navServices: 'Services',
            navPortfolio: 'Portfolio',
            navContact: 'Contact',
            heroTitle: 'Building Your Dreams with Quality & Trust',
            heroSubtitle: 'Expert roofing, masonry, and home renovations in Cliffside Park, NJ',
            heroQuote: 'Get Free Quote',
            heroViewWork: 'View Our Work',
            aboutTitle: 'About Us',
            aboutSubtitle: 'Your Trusted Construction Partner in North Jersey',
            aboutText1: 'Grand NJ Construction is a reputable construction firm known for its high-quality work in roofing, masonry, and home renovations. Led by Tony and his professional crew, we have established ourselves as a trusted choice among homeowners in North Jersey.',
            aboutText2: 'Our commitment to excellence, reliability, and customer satisfaction has earned us outstanding reviews from clients who appreciate our professionalism, competitive pricing, and attention to detail.',
            feature1: 'Licensed & Insured',
            feature2: 'Free Estimates',
            feature3: 'Quality Guarantee',
            feature4: 'On-Time Completion',
            servicesTitle: 'Our Services',
            servicesSubtitle: 'Professional construction services tailored to your needs',
            service1Title: 'Roofing',
            service1Desc: 'Complete roof installation, replacement, and repair services. We work with all types of roofing materials to protect your home.',
            service2Title: 'Masonry',
            service2Desc: 'Expert brickwork, stone work, steps, walkways, and decorative masonry. Quality craftsmanship that lasts for generations.',
            service3Title: 'Home Renovations',
            service3Desc: 'Transform your living space with our comprehensive renovation services. From kitchens to bathrooms and everything in between.',
            service4Title: 'Chimney Repair',
            service4Desc: 'Professional chimney inspection, repair, and maintenance services. Keep your fireplace safe and functional year-round.',
            service5Title: 'Brickwork',
            service5Desc: 'Custom brick installations, repairs, and restoration. Enhance your property\'s curb appeal with beautiful brickwork.',
            service6Title: 'General Construction',
            service6Desc: 'From small repairs to large projects, we handle all your construction needs with professionalism and expertise.',
            portfolioTitle: 'Our Portfolio',
            portfolioSubtitle: 'Explore our latest projects and see the quality of our work',
            viewProject: 'View Project',
            testimonialsTitle: 'Client Testimonials',
            contactTitle: 'Contact Us',
            contactSubtitle: 'Get in touch for a free estimate on your next project',
            addressLabel: 'Address',
            phoneLabel: 'Phone',
            hoursLabel: 'Business Hours',
            hoursWeekdays: 'Monday - Friday: 8:00 AM - 6:00 PM',
            hoursSaturday: 'Saturday: By Appointment',
            footerRights: 'All Rights Reserved.',
            footerHome: 'Home',
            footerAbout: 'About',
            footerServices: 'Services',
            footerPortfolio: 'Portfolio',
            footerContact: 'Contact'
        },
        es: {
            navHome: 'Inicio',
            navAbout: 'Quiénes Somos',
            navServices: 'Servicios',
            navPortfolio: 'Portafolio',
            navContact: 'Contacto',
            heroTitle: 'Construyendo Tus Sueños con Calidad y Confianza',
            heroSubtitle: 'Expertos en techos, albañilería y renovaciones en Cliffside Park, NJ',
            heroQuote: 'Cotización Gratis',
            heroViewWork: 'Ver Nuestro Trabajo',
            aboutTitle: 'Quiénes Somos',
            aboutSubtitle: 'Su Socio de Confianza en Construcción en North Jersey',
            aboutText1: 'Grand NJ Construction es una empresa de construcción reconocida por su trabajo de alta calidad en techos, albañilería y renovaciones de hogares. Dirigidos por Tony y su equipo profesional, nos hemos establecido como la opción de confianza para los propietarios en North Jersey.',
            aboutText2: 'Nuestro compromiso con la excelencia, la confiabilidad y la satisfacción del cliente nos ha ganado excelentes reseñas de clientes que valoran nuestro profesionalismo, precios competitivos y atención al detalle.',
            feature1: 'Licenciado y Asegurado',
            feature2: 'Presupuestos Gratis',
            feature3: 'Garantía de Calidad',
            feature4: 'Entrega a Tiempo',
            servicesTitle: 'Nuestros Servicios',
            servicesSubtitle: 'Servicios de construcción profesionales adaptados a sus necesidades',
            service1Title: 'Techos',
            service1Desc: 'Servicios completos de instalación, reemplazo y reparación de techos. Trabajamos con todo tipo de materiales para proteger su hogar.',
            service2Title: 'Albañilería',
            service2Desc: 'Trabajo experto en ladrillo, piedra, escalones, senderos y albañilería decorativa. Artesanía de calidad que dura generaciones.',
            service3Title: 'Renovaciones',
            service3Desc: 'Transforme su espacio vital con nuestros servicios integrales de renovación. Desde cocinas hasta baños y todo lo demás.',
            service4Title: 'Reparación de Chimeneas',
            service4Desc: 'Servicios profesionales de inspección, reparación y mantenimiento de chimeneas. Mantenga su chimenea segura y funcional.',
            service5Title: 'Trabajo en Ladrillo',
            service5Desc: 'Instalaciones personalizadas de ladrillo, reparaciones y restauración. Mejore el atractivo de su propiedad con hermoso trabajo en ladrillo.',
            service6Title: 'Construcción General',
            service6Desc: 'Desde pequeñas reparaciones hasta grandes proyectos, manejamos todas sus necesidades de construcción con profesionalismo.',
            portfolioTitle: 'Nuestro Portafolio',
            portfolioSubtitle: 'Explore nuestros últimos proyectos y vea la calidad de nuestro trabajo',
            viewProject: 'Ver Proyecto',
            testimonialsTitle: 'Testimonios de Clientes',
            contactTitle: 'Contáctenos',
            contactSubtitle: 'Contáctenos para un presupuesto gratis en su próximo proyecto',
            addressLabel: 'Dirección',
            phoneLabel: 'Teléfono',
            hoursLabel: 'Horario de Atención',
            hoursWeekdays: 'Lunes - Viernes: 8:00 AM - 6:00 PM',
            hoursSaturday: 'Sábado: Con Cita Previa',
            footerRights: 'Todos los Derechos Reservados.',
            footerHome: 'Inicio',
            footerAbout: 'Nosotros',
            footerServices: 'Servicios',
            footerPortfolio: 'Portafolio',
            footerContact: 'Contacto'
        }
    };
    
    // Function to update language
    function updateLanguage(lang) {
        currentLang = lang;
        const t = translations[lang];
        
        // Update navigation
        document.querySelector('.nav-link[href="#home"]').textContent = t.navHome;
        document.querySelector('.nav-link[href="#about"]').textContent = t.navAbout;
        document.querySelector('.nav-link[href="#services"]').textContent = t.navServices;
        document.querySelector('.nav-link[href="#portfolio"]').textContent = t.navPortfolio;
        document.querySelector('.nav-link[href="#contact"]').textContent = t.navContact;
        
        // Update hero section
        document.querySelector('.hero-content h1').textContent = t.heroTitle;
        document.querySelector('.hero-content p').textContent = t.heroSubtitle;
        document.querySelector('.hero-buttons .btn-primary').textContent = t.heroQuote;
        document.querySelector('.hero-buttons .btn-secondary').textContent = t.heroViewWork;
        
        // Update about section
        document.querySelector('#about .section-header h2').textContent = t.aboutTitle;
        document.querySelector('.about-text h3').textContent = t.aboutSubtitle;
        document.querySelector('.about-text p:nth-of-type(1)').textContent = t.aboutText1;
        document.querySelector('.about-text p:nth-of-type(2)').textContent = t.aboutText2;
        document.querySelectorAll('.feature span')[0].textContent = t.feature1;
        document.querySelectorAll('.feature span')[1].textContent = t.feature2;
        document.querySelectorAll('.feature span')[2].textContent = t.feature3;
        document.querySelectorAll('.feature span')[3].textContent = t.feature4;
        
        // Update services section
        document.querySelector('#services .section-header h2').textContent = t.servicesTitle;
        document.querySelector('#services .section-header p').textContent = t.servicesSubtitle;
        
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards[0].querySelector('h3').textContent = t.service1Title;
        serviceCards[0].querySelector('p').textContent = t.service1Desc;
        serviceCards[1].querySelector('h3').textContent = t.service2Title;
        serviceCards[1].querySelector('p').textContent = t.service2Desc;
        serviceCards[2].querySelector('h3').textContent = t.service3Title;
        serviceCards[2].querySelector('p').textContent = t.service3Desc;
        serviceCards[3].querySelector('h3').textContent = t.service4Title;
        serviceCards[3].querySelector('p').textContent = t.service4Desc;
        serviceCards[4].querySelector('h3').textContent = t.service5Title;
        serviceCards[4].querySelector('p').textContent = t.service5Desc;
        serviceCards[5].querySelector('h3').textContent = t.service6Title;
        serviceCards[5].querySelector('p').textContent = t.service6Desc;
        
        // Update portfolio section
        document.querySelector('#portfolio .section-header h2').textContent = t.portfolioTitle;
        document.querySelector('#portfolio .section-header p').textContent = t.portfolioSubtitle;
        document.querySelectorAll('.portfolio-overlay span').forEach(span => {
            span.textContent = t.viewProject;
        });
        
        // Update testimonials section
        document.querySelector('.testimonials .section-header h2').textContent = t.testimonialsTitle;
        
        // Update contact section
        document.querySelector('#contact .section-header h2').textContent = t.contactTitle;
        document.querySelector('#contact .section-header p').textContent = t.contactSubtitle;
        document.querySelectorAll('.contact-item h4')[0].textContent = t.addressLabel;
        document.querySelectorAll('.contact-item h4')[1].textContent = t.phoneLabel;
        document.querySelectorAll('.contact-item h4')[2].textContent = t.hoursLabel;
        document.querySelectorAll('.contact-item p')[2].textContent = t.hoursWeekdays;
        document.querySelectorAll('.contact-item p')[3].textContent = t.hoursSaturday;
        
        // Update footer
        document.querySelector('.footer-links a:nth-child(1)').textContent = t.footerHome;
        document.querySelector('.footer-links a:nth-child(2)').textContent = t.footerAbout;
        document.querySelector('.footer-links a:nth-child(3)').textContent = t.footerServices;
        document.querySelector('.footer-links a:nth-child(4)').textContent = t.footerPortfolio;
        document.querySelector('.footer-links a:nth-child(5)').textContent = t.footerContact;
        document.querySelector('.footer-bottom p span + span').textContent = t.footerRights;
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Update meta tags
        updateMetaTags(lang);
        
        // Save preference
        localStorage.setItem('grandNJLang', lang);
    }
    
    // Update meta tags for SEO
    function updateMetaTags(lang) {
        const title = document.querySelector('title');
        const description = document.querySelector('meta[name="description"]');
        const keywords = document.querySelector('meta[name="keywords"]');
        
        if (lang === 'en') {
            title.textContent = title.getAttribute('data-en');
            description.content = description.getAttribute('data-en');
            keywords.content = keywords.getAttribute('data-en');
        } else {
            title.textContent = title.getAttribute('data-es');
            description.content = description.getAttribute('data-es');
            keywords.content = keywords.getAttribute('data-es');
        }
    }
    
    // Language button event listeners
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            
            // Update active state
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update language
            updateLanguage(lang);
        });
    });
    
    // Load saved language preference
    const savedLang = localStorage.getItem('grandNJLang') || 'en';
    if (savedLang === 'es') {
        langButtons.forEach(b => b.classList.remove('active'));
        document.querySelector('.lang-btn[data-lang="es"]').classList.add('active');
        updateLanguage('es');
    }
    
    // ========================================
    // Mobile Navigation Toggle
    // ========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // ========================================
    // Navbar Scroll Effect
    // ========================================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ========================================
    // Active Navigation Link on Scroll
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // ========================================
    // Carousel / Slideshow
    // ========================================
    const carouselSlides = document.querySelectorAll('.carousel-slide');
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    const carouselIndicators = document.querySelectorAll('.indicator');
    
    let currentSlide = 0;
    let slideInterval;
    
    function showSlide(index) {
        // Remove active class from all slides
        carouselSlides.forEach(slide => slide.classList.remove('active'));
        carouselIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Handle index bounds
        if (index >= carouselSlides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = carouselSlides.length - 1;
        } else {
            currentSlide = index;
        }
        
        // Add active class to current slide
        carouselSlides[currentSlide].classList.add('active');
        carouselIndicators[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Auto-play carousel
    function startCarousel() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopCarousel() {
        clearInterval(slideInterval);
    }
    
    // Event listeners for carousel controls
    carouselNext.addEventListener('click', function() {
        nextSlide();
        stopCarousel();
        startCarousel();
    });
    
    carouselPrev.addEventListener('click', function() {
        prevSlide();
        stopCarousel();
        startCarousel();
    });
    
    // Event listeners for indicators
    carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            showSlide(index);
            stopCarousel();
            startCarousel();
        });
    });
    
    // Start carousel
    startCarousel();
    
    // Pause on hover
    const hero = document.querySelector('.hero');
    hero.addEventListener('mouseenter', stopCarousel);
    hero.addEventListener('mouseleave', startCarousel);
    
    // ========================================
    // Scroll to Top Button
    // ========================================
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ========================================
    // Portfolio Modal
    // ========================================
    const portfolioModal = document.getElementById('portfolioModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.getElementById('modalClose');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const caption = img.getAttribute('data-caption');
            
            modalImage.src = img.src;
            modalImage.alt = img.alt;
            modalCaption.textContent = caption;
            
            portfolioModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    modalClose.addEventListener('click', function() {
        portfolioModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close modal on background click
    portfolioModal.addEventListener('click', function(e) {
        if (e.target === portfolioModal) {
            portfolioModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && portfolioModal.classList.contains('active')) {
            portfolioModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const offsetTop = target.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // Update Copyright Year
    // ========================================
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    
    // ========================================
    // Animation on Scroll (Simple)
    // ========================================
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .testimonial-card, .portfolio-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialize animation styles
    document.querySelectorAll('.service-card, .testimonial-card, .portfolio-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run on load
    
    // ========================================
    // Preload Images
    // ========================================
    function preloadImages() {
        const images = document.querySelectorAll('.carousel-slide img, .portfolio-item img');
        images.forEach(img => {
            const src = img.getAttribute('src');
            if (src) {
                const preloadImg = new Image();
                preloadImg.src = src;
            }
        });
    }
    
    preloadImages();
    
    console.log('Grand NJ Construction Website Loaded Successfully!');
    console.log('Developer: Christian Herencia - https://christian-freelance.us/');
});
