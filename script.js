// Initialize AOS Animation adalah
AOS.init({ duration: 800, once: true, offset: 100 });

// Typing Effect
const typingText = document.getElementById('typing-text');
const texts = ['Web Developer', 'Laravel Specialist', 'ML Enthusiast'];
let textIndex = 0, charIndex = 0, isDeleting = false;
function typeEffect() {
    const currentText = texts[textIndex];
    if (isDeleting) { typingText.textContent = currentText.substring(0, charIndex - 1); charIndex--; }
    else { typingText.textContent = currentText.substring(0, charIndex + 1); charIndex++; }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentText.length) { typeSpeed = 2000; isDeleting = true; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; textIndex = (textIndex + 1) % texts.length; typeSpeed = 500; }
    setTimeout(typeEffect, typeSpeed);
}
typeEffect();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) { navbar.classList.add('glass'); navbar.classList.add('shadow-lg'); }
    else { navbar.classList.remove('glass'); navbar.classList.remove('shadow-lg'); }
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu');
const menuOverlay = document.getElementById('menu-overlay');
const mobileLinks = document.querySelectorAll('.mobile-link');
function openMenu() { mobileMenu.classList.add('active'); menuOverlay.classList.remove('hidden'); setTimeout(() => menuOverlay.classList.add('opacity-100'), 10); document.body.style.overflow = 'hidden'; }
function closeMenu() { mobileMenu.classList.remove('active'); menuOverlay.classList.remove('opacity-100'); setTimeout(() => { menuOverlay.classList.add('hidden'); document.body.style.overflow = ''; }, 300); }
mobileMenuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => { if (window.pageYOffset >= section.offsetTop - 100) current = section.getAttribute('id'); });
    navLinks.forEach(link => { link.classList.remove('active'); if (link.getAttribute('href') === '#' + current) link.classList.add('active'); });
});

// Progress Bar Animation
const progressBars = document.querySelectorAll('.progress-bar');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { const bar = entry.target; setTimeout(() => { bar.style.width = bar.getAttribute('data-width'); }, 200); progressObserver.unobserve(bar); } });
}, { threshold: 0.5 });
progressBars.forEach(bar => progressObserver.observe(bar));

// Portfolio Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        portfolioCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) { card.style.display = 'block'; setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10); }
            else { card.style.opacity = '0'; card.style.transform = 'scale(0.9)'; setTimeout(() => card.style.display = 'none', 300); }
        });
    });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
portfolioCards.forEach(card => {
    card.addEventListener('click', () => { lightboxImg.src = card.querySelector('img').src; lightboxCaption.textContent = card.querySelector('h3').textContent; lightbox.classList.add('active'); document.body.style.overflow = 'hidden'; });
});
lightboxClose.addEventListener('click', () => { lightbox.classList.remove('active'); document.body.style.overflow = ''; });
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) { lightbox.classList.remove('active'); document.body.style.overflow = ''; } });

// Testimonial Carousel
const track = document.getElementById('testimonial-track');
const dots = document.querySelectorAll('.testimonial-dot');
const prevBtn = document.getElementById('prev-testimonial');
const nextBtn = document.getElementById('next-testimonial');
let currentSlide = 0; const totalSlides = 3; let autoPlayInterval;
function goToSlide(index) {
    currentSlide = index; track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    dots.forEach((dot, i) => { if (i === currentSlide) { dot.classList.remove('bg-slate-700'); dot.classList.add('bg-indigo-500'); } else { dot.classList.remove('bg-indigo-500'); dot.classList.add('bg-slate-700'); } });
}
function nextSlide() { goToSlide((currentSlide + 1) % totalSlides); }
function prevSlide() { goToSlide((currentSlide - 1 + totalSlides) % totalSlides); }
function startAutoPlay() { autoPlayInterval = setInterval(nextSlide, 5000); }
function stopAutoPlay() { clearInterval(autoPlayInterval); }
dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); stopAutoPlay(); startAutoPlay(); }));
prevBtn.addEventListener('click', () => { prevSlide(); stopAutoPlay(); startAutoPlay(); });
nextBtn.addEventListener('click', () => { nextSlide(); stopAutoPlay(); startAutoPlay(); });
startAutoPlay();

// Contact Form Validation
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const submitBtn = document.getElementById('submit-btn');
const successMsg = document.getElementById('success-msg');

function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function showError(input, show) { const errorMsg = input.parentElement.querySelector('.error-msg'); if (show) { errorMsg.classList.remove('hidden'); input.classList.add('border-red-500'); } else { errorMsg.classList.add('hidden'); input.classList.remove('border-red-500'); } }

nameInput.addEventListener('blur', () => showError(nameInput, nameInput.value.trim() === ''));
emailInput.addEventListener('blur', () => showError(emailInput, !validateEmail(emailInput.value)));
subjectInput.addEventListener('blur', () => showError(subjectInput, subjectInput.value.trim() === ''));
messageInput.addEventListener('blur', () => showError(messageInput, messageInput.value.trim() === ''));

nameInput.addEventListener('input', () => { if (nameInput.value.trim() !== '') showError(nameInput, false); });
emailInput.addEventListener('input', () => { if (validateEmail(emailInput.value)) showError(emailInput, false); });
subjectInput.addEventListener('input', () => { if (subjectInput.value.trim() !== '') showError(subjectInput, false); });
messageInput.addEventListener('input', () => { if (messageInput.value.trim() !== '') showError(messageInput, false); });

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    if (nameInput.value.trim() === '') { showError(nameInput, true); isValid = false; }
    if (!validateEmail(emailInput.value)) { showError(emailInput, true); isValid = false; }
    if (subjectInput.value.trim() === '') { showError(subjectInput, true); isValid = false; }
    if (messageInput.value.trim() === '') { showError(messageInput, true); isValid = false; }
    if (isValid) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        setTimeout(() => {
            submitBtn.innerHTML = '<span>Kirim Pesan</span><i class="fas fa-paper-plane"></i>';
            submitBtn.disabled = false;
            successMsg.classList.remove('hidden');
            contactForm.reset();
            setTimeout(() => successMsg.classList.add('hidden'), 5000);
        }, 1500);
    }
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) { backToTopBtn.classList.remove('opacity-0', 'invisible'); backToTopBtn.classList.add('opacity-100', 'visible'); }
    else { backToTopBtn.classList.add('opacity-0', 'invisible'); backToTopBtn.classList.remove('opacity-100', 'visible'); }
});
backToTopBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});
