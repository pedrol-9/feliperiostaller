/**
 * Taller de Arte y Carpintería - Felipe Ríos
 * Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Sticky Header & Active Nav Links on Scroll
    // ==========================================
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky header class toggle
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // adjust for sticky header height
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // run once on load

    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navBar = document.getElementById('navigation-bar');

    if (mobileToggle && navBar) {
        mobileToggle.addEventListener('click', () => {
            navBar.classList.toggle('show');
            mobileToggle.classList.toggle('active');
            
            // Hamburger to X animation toggling
            const bars = mobileToggle.querySelectorAll('.bar');
            if (mobileToggle.classList.contains('active')) {
                bars[0].style.transform = 'translateY(8px) rotate(45deg)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when clicking nav link on mobile
        const links = navBar.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navBar.classList.remove('show');
                mobileToggle.classList.remove('active');
                const bars = mobileToggle.querySelectorAll('.bar');
                bars.forEach(bar => bar.removeAttribute('style'));
            });
        });
    }

    // ==========================================
    // 3. Carpentry Portfolio Filtering
    // ==========================================
    const filterButtons = document.querySelectorAll('#carpentry-filters .filter-btn');
    const gridItems = document.querySelectorAll('#carpentry-grid .grid-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            gridItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Reset scale and opacity first for smoother transitions
                item.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hidden');
                    // Slight timeout to let browser register layout changes
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    // Delay class hidden to let fade animation finish
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 400);
                }
            });
        });
    });

    // ==========================================
    // 4. Interactive Lightbox Modal
    // ==========================================
    const lightbox = document.getElementById('custom-lightbox');
    const lightboxImg = document.getElementById('lightbox-active-img');
    const lightboxTitle = document.getElementById('lightbox-title-text');
    const lightboxDesc = document.getElementById('lightbox-desc-text');
    const lightboxArtist = document.getElementById('lightbox-artist-text');
    const lightboxClose = document.getElementById('lightbox-close-btn');
    const lightboxCta = document.getElementById('lightbox-inquiry-btn');
    const selectInterest = document.getElementById('form-interest');

    const openLightbox = (e) => {
        e.preventDefault();
        const trigger = e.currentTarget;
        const imgSrc = trigger.getAttribute('href');
        const title = trigger.getAttribute('data-title');
        const desc = trigger.getAttribute('data-desc');
        const artist = trigger.getAttribute('data-artist');

        // Populate Lightbox Fields
        lightboxImg.src = imgSrc;
        lightboxImg.alt = title;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;

        if (artist) {
            lightboxArtist.textContent = artist;
            lightboxArtist.style.display = 'block';
            // Set inquiry subject to Art
            lightboxCta.setAttribute('data-target-interest', 'art-purchase');
        } else {
            lightboxArtist.style.display = 'none';
            // Set inquiry subject to Custom furniture
            lightboxCta.setAttribute('data-target-interest', 'furniture-custom');
        }

        // Show Modal
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden'; // stop page scrolling
    };

    // Attach to triggers
    const triggers = document.querySelectorAll('.lightbox-trigger');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', openLightbox);
    });

    // Close Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('show');
        document.body.style.overflow = ''; // restore scrolling
        // Clear image src so it doesn't flash old image next time
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    };

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close on clicking outside lightbox content panel
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Handle Escape key close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('show')) {
            closeLightbox();
        }
    });

    // Lightbox CTA action (scrolls to form and presets dropdown interest)
    if (lightboxCta && selectInterest) {
        lightboxCta.addEventListener('click', (e) => {
            closeLightbox();
            const targetInterest = lightboxCta.getAttribute('data-target-interest');
            selectInterest.value = targetInterest;
            
            // Smooth scroll to contact section
            setTimeout(() => {
                const contactSec = document.getElementById('contact');
                if (contactSec) {
                    contactSec.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        });
    }

    // ==========================================
    // 5. Contact Form Submission (Mock Action)
    // ==========================================
    const contactForm = document.getElementById('project-contact-form');
    const successOverlay = document.getElementById('success-overlay');
    const closeSuccessBtn = document.getElementById('close-success-btn');

    if (contactForm && successOverlay) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Perform basic validation checks (HTML5 validation does the rest)
            const submitBtn = document.getElementById('form-submit-btn');
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            // Simulate server response delay
            setTimeout(() => {
                successOverlay.classList.add('show');
                contactForm.reset();
                submitBtn.textContent = 'Enviar Mensaje';
                submitBtn.disabled = false;
            }, 1200);
        });

        // Close success modal
        const closeSuccess = () => {
            successOverlay.classList.remove('show');
        };

        if (closeSuccessBtn) {
            closeSuccessBtn.addEventListener('click', closeSuccess);
        }

        successOverlay.addEventListener('click', (e) => {
            if (e.target === successOverlay) {
                closeSuccess();
            }
        });
    }

    // ==========================================
    // 6. Micro-interactions / Scroll Reveal Intro
    // ==========================================
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(revealOnScroll, observerOptions);

    // Apply reveal transitions to main structural cards and headers
    const revealElements = document.querySelectorAll('.grid-item, .art-card, .about-text-side, .about-image-side, .contact-container');
    
    // Set initial opacity and transition in CSS-inline for dynamic reveal if needed
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        scrollObserver.observe(el);
    });

    // Style class implementation via inline script observer triggers
    document.addEventListener('scroll', () => {
        revealElements.forEach(el => {
            if (el.classList.contains('revealed') || el.getBoundingClientRect().top < window.innerHeight - 80) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    });
});
