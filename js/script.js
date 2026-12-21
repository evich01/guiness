window.addEventListener('DOMContentLoaded', () => {
    // Load navbar
    fetch('./includes/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.querySelector('.navbar-placeholder').innerHTML = data;
            setupNavbar();
            setupNavbarTransparency();
        })
        .catch(error => console.error('Error loading navbar:', error));

    // Load footer
    fetch('./includes/footer.html')
        .then(response => response.text())
        .then(data => {
            document.querySelector('.footer-placeholder').innerHTML = data;
        })
        .catch(error => console.error('Error loading footer:', error));

    // Age gate logic
    if (window.location.pathname.endsWith('index.html')) {
        const ageGate = document.querySelector('.age-gate');
        const birthDay = document.getElementById('birth-day');
        const birthMonth = document.getElementById('birth-month');
        const birthYear = document.getElementById('birth-year');
        const errorContainer = document.getElementById('age-gate-error');
        const ageVerified = sessionStorage.getItem('ageVerified');

        if (ageVerified === 'true') {
            ageGate.style.display = 'none';
        } else {
            ageGate.style.display = 'flex';
            birthDay.focus();
        }

        // Function to display error message
        function showError(message) {
            errorContainer.textContent = message;
            errorContainer.style.display = 'block';
        }

        // Function to clear error message
        function clearError() {
            errorContainer.textContent = '';
            errorContainer.style.display = 'none';
        }

        // Verify age function
        function verifyAge() {
            const day = parseInt(birthDay.value);
            const month = parseInt(birthMonth.value);
            const year = parseInt(birthYear.value);
            const currentYear = new Date().getFullYear();
            clearError();

            // Validate empty fields
            if (!day || !month || !year) {
                showError('Please fill in all date fields.');
                return;
            }

            // Validate ranges
            if (day < 1 || day > 31) {
                showError('Enter a valid day (1-31).');
                return;
            }
            if (month < 1 || month > 12) {
                showError('Enter a valid month (1-12).');
                return;
            }
            if (year < 1900 || year > currentYear) {
                showError(`Enter a valid year (1900-${currentYear}).`);
                return;
            }

            // Validate specific month-day combinations
            const daysInMonth = new Date(year, month, 0).getDate();
            if (day > daysInMonth) {
                showError(`Invalid date: ${month}/${day} is not a valid date.`);
                return;
            }

            // Create and validate birthdate
            const birthdate = new Date(year, month - 1, day);
            if (isNaN(birthdate.getTime())) {
                showError('Invalid date combination.');
                return;
            }

            // Calculate age
            const today = new Date();
            let age = today.getFullYear() - birthdate.getFullYear();
            const m = today.getMonth() - birthdate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthdate.getDate())) {
                age--;
            }

            // Check if user is over 18
            if (age >= 18) {
                const rememberMe = document.getElementById('remember-me').checked;
                if (rememberMe) {
                    sessionStorage.setItem('ageVerified', 'true');
                    sessionStorage.setItem('ageVerifiedTimestamp', Date.now().toString());
                } else {
                    sessionStorage.setItem('ageVerified', 'true');
                }
                ageGate.style.display = 'none';
            } else {
                showError('You must be 18 or older to enter.');
            }
        }

        // Add event listener for the age verification button
        document.querySelector('.age-gate button').addEventListener('click', verifyAge);

        // Handle Enter key for field navigation
        const ageInputs = [birthDay, birthMonth, birthYear];
        ageInputs.forEach((input, index) => {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (index < ageInputs.length - 1) {
                        ageInputs[index + 1].focus();
                    } else {
                        verifyAge();
                    }
                }
            });
        });
    }

    // Counter animation
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const counter = entry.target;
            if (entry.isIntersecting) {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 4000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };
                updateCounter();
            } else {
                counter.textContent = '0';
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Carousel
    const slides = document.querySelectorAll('.carousel-slide');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const nextButton = document.querySelector('.next-button');
    const prevButton = document.querySelector('.prev-button');
    const carousel = document.querySelector('.carousel-container');

    let currentIndex = 0;
    let intervalId;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
            if (i === index) {
                slide.setAttribute('aria-live', 'polite');
                slide.setAttribute('aria-label', `Slide ${index + 1} of ${slides.length}`);
                const slideTitle = slide.querySelector('h3')?.textContent || '';
                const liveRegion = document.getElementById('carousel-live-region');
                if (liveRegion) {
                    liveRegion.textContent = `Now showing: ${slideTitle}, Slide ${index + 1} of ${slides.length}`;
                }
            } else {
                slide.removeAttribute('aria-live');
                slide.removeAttribute('aria-label');
            }
        });
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        currentIndex = index;
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    }

    function startCarousel() {
        clearInterval(intervalId);
        intervalId = setInterval(nextSlide, 5000);
    }

    // Initialize carousel
    showSlide(currentIndex);
    startCarousel();

    // Next button click
    nextButton.addEventListener('click', () => {
        nextSlide();
        startCarousel();
    });

    // Prev button click
    prevButton.addEventListener('click', () => {
        prevSlide();
        startCarousel();
    });

    // Thumbnail click
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            const index = parseInt(thumbnail.getAttribute('data-index'));
            showSlide(index);
            startCarousel();
        });
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(intervalId));
    carousel.addEventListener('mouseleave', startCarousel);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextSlide();
            startCarousel();
        }
        if (e.key === 'ArrowLeft') {
            prevSlide();
            startCarousel();
        }
    });
});

function setupNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Add active class to current page link
    const currentPath = window.location.pathname.split('/').pop();
    const navLinksList = navLinks.querySelectorAll('a');
    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
            document.body.classList.toggle('no-scroll');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', false);
                document.body.classList.remove('no-scroll');
            }
        });

        // Keyboard accessibility
        hamburger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                navLinks.classList.toggle('active');
                hamburger.classList.toggle('active');
                hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
                document.body.classList.toggle('no-scroll');
            }
        });
    }
}

function setupNavbarTransparency() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    function handleScroll() {
        if (window.scrollY === 0) {
            navbar.classList.add('transparent');
        } else {
            navbar.classList.remove('transparent');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
}

function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.checkValidity()) {
            input.classList.add('invalid');
            isValid = false;
        } else {
            input.classList.remove('invalid');
        }
    });

    return isValid;
}

// Add event listeners for smooth scroll and form validation
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        smoothScroll(link.getAttribute('href'));
    });
});

const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        if (!validateForm(form)) {
            e.preventDefault();
        }
    });
});