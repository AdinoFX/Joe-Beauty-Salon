// This is the main JavaScript file for the website.
// It handles animations and dynamic content loading for all pages.

document.addEventListener('DOMContentLoaded', () => {

    // --- UNIVERSAL LOGIC (Runs on every page) ---

    // 1. Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Back to Top Button Logic
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopButton.classList.remove('hidden');
            } else {
                backToTopButton.classList.add('hidden');
            }
        });
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 3. Animate on Scroll Logic
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, delay * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    animatedElements.forEach(el => observer.observe(el));
    
    // 4. Update current year in footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }


    // --- PAGE-SPECIFIC LOGIC ---

    // A. HOMEPAGE LOGIC
    const heroSlider = document.getElementById('hero-slider');
    const servicesSummaryContainer = document.getElementById('services-summary-container');
    const testimonialsContainer = document.getElementById('testimonials-container');
    const galleryPreviewContainer = document.getElementById('gallery-preview-container');

    // Hero Slider Logic
    if (heroSlider && typeof heroSlides !== 'undefined' && heroSlides.length > 0) {
        let currentSlide = 0;
        heroSlides.forEach((slide, index) => {
            const slideDiv = document.createElement('div');
            slideDiv.className = 'hero-slide';
            slideDiv.style.backgroundImage = `url(${slide.image})`;
            if (index === 0) slideDiv.classList.add('active');
            heroSlider.prepend(slideDiv);
        });
        const slides = heroSlider.querySelectorAll('.hero-slide');
        if (slides.length > 1) {
            setInterval(() => {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }, 5000);
        }
    }
    
    // **** UPDATED: Services Summary Logic ****
    if (servicesSummaryContainer && typeof services !== 'undefined') {
        servicesSummaryContainer.innerHTML = '';
        const featuredServices = services.slice(0, 3);
        featuredServices.forEach((service, index) => {
            const whatsappMessage = encodeURIComponent(`Hello! I'd like to book an appointment for ${service.name}.`);
            const whatsappLink = `https://wa.me/2348062150609?text=${whatsappMessage}`;
            
            const serviceCard = `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group animate-on-scroll fade-in" data-delay="${index}">
                <div class="overflow-hidden">
                    <img src="${service.image}" alt="${service.name}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300">
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="font-bold text-lg font-playfair">${service.name}</h3>
                    <p class="text-gray-600 text-sm mt-2 flex-grow">${service.description}</p>
                    ${service.price ? `<p class="font-semibold text-brand-purple mt-4 text-lg">${service.price}</p>` : ''}
                    <a href="${whatsappLink}" target="_blank" class="mt-4 bg-purple-100 text-brand-purple font-semibold py-2 px-4 rounded-full text-center text-sm hover:bg-purple-200 transition-colors">
                        Book Service
                    </a>
                </div>
            </div>`;
            servicesSummaryContainer.innerHTML += serviceCard;
        });
        const newAnimatedElements = servicesSummaryContainer.querySelectorAll('.animate-on-scroll');
        newAnimatedElements.forEach(el => observer.observe(el));
    }
    
    // Testimonials Logic
    if (testimonialsContainer && typeof testimonials !== 'undefined') {
        testimonialsContainer.innerHTML = '';
         testimonials.forEach((testimonial, index) => {
            const testimonialCard = `
                <div class="bg-gray-100 p-8 rounded-lg text-center animate-on-scroll fade-in" data-delay="${index}">
                    <img src="${testimonial.image}" alt="${testimonial.name}" class="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-md">
                    <p class="italic text-gray-600 mb-4">"${testimonial.quote}"</p>
                    <p class="font-bold font-playfair text-brand-dark">${testimonial.name}</p>
                    <p class="text-sm text-gray-500">${testimonial.title}</p>
                </div>`;
            testimonialsContainer.innerHTML += testimonialCard;
        });
        const newAnimatedElements = testimonialsContainer.querySelectorAll('.animate-on-scroll');
        newAnimatedElements.forEach(el => observer.observe(el));
    }

    // Gallery Preview Logic
    if (galleryPreviewContainer && typeof galleryImages !== 'undefined') {
        galleryPreviewContainer.innerHTML = '';
        const previewImages = galleryImages.slice(0, 4);
        previewImages.forEach((image, index) => {
            const galleryItem = `
                <div class="overflow-hidden rounded-lg shadow-lg animate-on-scroll fade-in" data-delay="${index}">
                    <img src="${image.src}" alt="${image.alt}" class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300">
                </div>`;
            galleryPreviewContainer.innerHTML += galleryItem;
        });
        const newAnimatedElements = galleryPreviewContainer.querySelectorAll('.animate-on-scroll');
        newAnimatedElements.forEach(el => observer.observe(el));
    }


    // B. SERVICES PAGE LOGIC
    const servicesListContainer = document.getElementById('services-list-container');
    const serviceFiltersContainer = document.getElementById('service-filters-container');
    
    if (servicesListContainer && serviceFiltersContainer && typeof services !== 'undefined') {
        const displayServices = (filter = 'All') => {
            servicesListContainer.innerHTML = '';
            const itemsToDisplay = filter === 'All' ? services : services.filter(s => s.category === filter);

            const categoryWrapper = document.createElement('div');
            categoryWrapper.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-on-scroll slide-in-up';
            
            itemsToDisplay.forEach(item => {
                const whatsappMessage = encodeURIComponent(`Hello! I'd like to book an appointment for ${item.name}.`);
                const whatsappLink = `https://wa.me/2348062150609?text=${whatsappMessage}`;
                
                const serviceCardHTML = `
                <div class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
                    <div class="overflow-hidden">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300">
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h3 class="font-bold text-lg font-playfair">${item.name}</h3>
                        <p class="text-gray-600 text-sm mt-2 flex-grow">${item.description}</p>
                        ${item.price ? `<p class="font-semibold text-brand-purple mt-4 text-lg">${item.price}</p>` : ''}
                        <a href="${whatsappLink}" target="_blank" class="mt-4 bg-purple-100 text-brand-purple font-semibold py-2 px-4 rounded-full text-center text-sm hover:bg-purple-200 transition-colors">Book Service</a>
                    </div>
                </div>`;
                categoryWrapper.innerHTML += serviceCardHTML;
            });
            servicesListContainer.appendChild(categoryWrapper);

            const newAnimatedElements = servicesListContainer.querySelectorAll('.animate-on-scroll');
            newAnimatedElements.forEach(el => observer.observe(el));
        };

        const createFilterButtons = () => {
            serviceFiltersContainer.innerHTML = '';
            const categories = ['All', ...new Set(services.map(s => s.category))];
            categories.forEach(category => {
                const button = document.createElement('button');
                button.textContent = category;
                button.dataset.filter = category;
                button.className = 'px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300';
                button.classList.add(...(category === 'All' ? ['bg-brand-purple', 'text-white'] : ['bg-gray-200', 'text-gray-700', 'hover:bg-gray-300']));
                serviceFiltersContainer.appendChild(button);
            });
            serviceFiltersContainer.addEventListener('click', e => {
                if (e.target.tagName === 'BUTTON') {
                    const filter = e.target.dataset.filter;
                    document.querySelectorAll('#service-filters-container button').forEach(btn => {
                        btn.classList.remove('bg-brand-purple', 'text-white');
                        btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
                    });
                    e.target.classList.add('bg-brand-purple', 'text-white');
                    e.target.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
                    displayServices(filter);
                }
            });
        };
        createFilterButtons();
        displayServices();
    }

    // C. GALLERY PAGE LOGIC
    const galleryGridContainer = document.getElementById('gallery-grid-container');
    if (galleryGridContainer && typeof galleryImages !== 'undefined') {
        galleryGridContainer.innerHTML = ''; 

        let currentImageIndex = 0;
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const lightboxClose = document.getElementById('lightbox-close');
        const lightboxPrev = document.getElementById('lightbox-prev');
        const lightboxNext = document.getElementById('lightbox-next');

        const showImage = (index) => {
            const image = galleryImages[index];
            lightboxImage.src = image.src;
            lightboxCaption.textContent = image.alt;
            currentImageIndex = index;
        };

        const openLightbox = (index) => {
            showImage(index);
            lightbox.classList.remove('hidden');
            setTimeout(() => lightbox.classList.add('visible'), 10);
        };

        const closeLightbox = () => {
            lightbox.classList.remove('visible');
            setTimeout(() => lightbox.classList.add('hidden'), 300);
        };

        galleryImages.forEach((image, index) => {
            const delay = index; 
            const galleryItem = `
                <div class="relative overflow-hidden rounded-lg shadow-lg group animate-on-scroll fade-in cursor-pointer" data-delay="${delay}" data-index="${index}">
                    <img src="${image.src}" alt="${image.alt}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-center justify-center">
                        <i class="fas fa-search-plus text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></i>
                    </div>
                </div>
            `;
            galleryGridContainer.innerHTML += galleryItem;
        });
        
        galleryGridContainer.addEventListener('click', (e) => {
            const galleryItem = e.target.closest('[data-index]');
            if (galleryItem) {
                openLightbox(parseInt(galleryItem.dataset.index, 10));
            }
        });

        if (lightbox) {
            lightboxClose.addEventListener('click', closeLightbox);
            lightboxPrev.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
                showImage(currentImageIndex);
            });
            lightboxNext.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
                showImage(currentImageIndex);
            });
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
                    closeLightbox();
                }
            });
        }
        
        const newAnimatedElements = galleryGridContainer.querySelectorAll('.animate-on-scroll');
        newAnimatedElements.forEach(el => observer.observe(el));
    }

    // D. ABOUT US / TEAM PAGE LOGIC
    const teamListContainer = document.getElementById('team-list-container');
    if (teamListContainer && typeof team !== 'undefined') {
        teamListContainer.innerHTML = '';
        team.forEach((member, index) => {
            const teamMemberCard = `
                <div class="text-center animate-on-scroll fade-in" data-delay="${index}">
                    <div class="relative inline-block group">
                        <img src="${member.image}" alt="${member.name}" class="w-48 h-48 rounded-full object-cover mx-auto shadow-lg bg-gray-200 text-transparent">
                        <div class="absolute inset-0 rounded-full border-4 border-transparent group-hover:border-brand-purple transition-all duration-300"></div>
                    </div>
                    <h3 class="mt-4 text-xl font-bold font-playfair">${member.name}</h3>
                    <p class="text-brand-purple font-semibold">${member.role}</p>
                    <p class="text-gray-600 text-sm mt-2">${member.bio}</p>
                </div>`;
            teamListContainer.innerHTML += teamMemberCard;
        });
        const newAnimatedElements = teamListContainer.querySelectorAll('.animate-on-scroll');
        newAnimatedElements.forEach(el => observer.observe(el));
    }
    
    // E. CONTACT PAGE / FAQ LOGIC
    const faqContainer = document.getElementById('faq-container');
    if (faqContainer && typeof faqs !== 'undefined') {
        faqContainer.innerHTML = '';
        faqs.forEach((faq, index) => {
            const faqItem = document.createElement('div');
            faqItem.className = 'border-b animate-on-scroll fade-in';
            faqItem.dataset.delay = index;
            faqItem.innerHTML = `
                <button class="w-full text-left py-4 pr-12 focus:outline-none flex justify-between items-center">
                    <span class="text-lg font-semibold">${faq.question}</span>
                    <i class="fas fa-chevron-down transform transition-transform duration-300"></i>
                </button>
                <div class="faq-answer overflow-hidden transition-all duration-300" style="max-height: 0px;">
                    <p class="py-4 text-gray-600">${faq.answer}</p>
                </div>`;
            faqContainer.appendChild(faqItem);
        });
        faqContainer.addEventListener('click', e => {
            const button = e.target.closest('button');
            if (!button) return;
            const answerDiv = button.nextElementSibling;
            const icon = button.querySelector('i');
            const currentlyOpen = answerDiv.style.maxHeight !== '0px';
            faqContainer.querySelectorAll('.faq-answer').forEach(el => {
                el.style.maxHeight = '0px';
                el.previousElementSibling.querySelector('i').classList.remove('rotate-180');
            });
            if (!currentlyOpen) {
                answerDiv.style.maxHeight = answerDiv.scrollHeight + 'px';
                icon.classList.add('rotate-180');
            }
        });
        const newAnimatedElements = faqContainer.querySelectorAll('.animate-on-scroll');
        newAnimatedElements.forEach(el => observer.observe(el));
    }
});

