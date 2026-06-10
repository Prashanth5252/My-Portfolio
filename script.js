document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Typing Animation ---
    const typingElement = document.getElementById('typing-element');
    const roles = [
        'Java Full Stack Developer',
        'Spring Boot Microservices Architect',
        'React Frontend Engineer',
        'Cloud-Native Cloud Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // normal typing
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // pause before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // pause before typing next
        }

        setTimeout(type, typingSpeed);
    }

    if (typingElement) {
        type();
    }


    // --- 2. Sticky Header & Scrollspy ---
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scrollspy
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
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
    });


    // --- 3. Mobile Navigation Menu ---
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navbar = document.querySelector('.navbar');

    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navbar.classList.toggle('mobile-active');
        });

        // Close mobile menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navbar.classList.remove('mobile-active');
            });
        });
    }


    // --- 4. Experience Timeline Scroll Reveal ---
    const revealItems = document.querySelectorAll('.timeline-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once active animation starts
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });


    // --- 5. Project Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked one
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                // Reset card styling
                card.style.transform = 'scale(0.85)';
                card.style.opacity = '0';

                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });


    // --- 6. Contact Form & Toast Notifications ---
    const contactForm = document.getElementById('portfolio-contact-form');
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icon = type === 'success'
            ? '<i class="fa-solid fa-circle-check toast-success-icon"></i>'
            : '<i class="fa-solid fa-circle-xmark toast-error-icon"></i>';

        toast.innerHTML = `
            ${icon}
            <span class="toast-msg">${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Remove toast after 4 seconds
        setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            toast.style.opacity = '0';
            toast.style.transition = 'all 0.4s ease';
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 4000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;

            // Basic validation check
            if (!name || !email || !subject || !message) {
                showToast('Please fill out all fields.', 'error');
                return;
            }

            // Web3Forms integration - Get your free key at https://web3forms.com
            const web3FormsAccessKey = '351f6331-70e8-45f4-8599-e66170aa7fe2';

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnHTML = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin"></i> Sending...';

            if (!document.getElementById('spin-keyframes')) {
                const style = document.createElement('style');
                style.id = 'spin-keyframes';
                style.innerHTML = `@keyframes spin { to { transform: rotate(360deg); } } .animate-spin { animation: spin 1s linear infinite; }`;
                document.head.appendChild(style);
            }

            if (web3FormsAccessKey === 'YOUR_ACCESS_KEY_HERE') {
                // Mock behavior if key is not configured
                setTimeout(() => {
                    showToast(`Message Sent (Mock Mode)! Thank you, ${name}.`, 'success');
                    showToast(`To receive real emails, set your Access Key on line 202 of script.js.`, 'error');
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                }, 1500);
                return;
            }

            // Real submission via Web3Forms API
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: web3FormsAccessKey,
                    name: name,
                    email: email,
                    subject: subject,
                    message: message
                })
            })
                .then(async (response) => {
                    let json = await response.json();
                    if (response.status === 200) {
                        showToast(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
                        contactForm.reset();
                    } else {
                        console.error(json);
                        showToast(json.message || 'Something went wrong. Please try again.', 'error');
                    }
                })
                .catch(error => {
                    console.error(error);
                    showToast('Form submission failed. Please check your network connection.', 'error');
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                });
        });
    }
});
