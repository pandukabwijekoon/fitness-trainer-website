/* =========================================================================
   DILSHAN TENNAKOON - MAIN SCRIPT
   Theme: High-End Black & Dark Blue
========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Update Copyright Year automatically
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Navigation Blur/Solid on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.backgroundColor = 'rgba(5, 5, 5, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Scroll Reveal Animations utilizing Intersection Observer API
    const hiddenElements = document.querySelectorAll('.hidden');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing once revealed to keep it showing
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    hiddenElements.forEach((el) => {
        observer.observe(el);
    });

    // 4. Mobile Hamburger Menu Toggle — class-based
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        // Close menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });

        // Close menu on resize back to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navLinks.classList.remove('open');
            }
        });
    }

    // 5. Contact Form Submission (AJAX)
    const form = document.getElementById('contactForm');
    const result = document.getElementById('result');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);
            result.innerHTML = "Please wait...";
            result.style.color = "#94a3b8";

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
                .then(async (response) => {
                    let json = await response.json();
                    if (response.status == 200) {
                        result.innerHTML = "Message Sent Successfully!";
                        result.style.color = "#0ea5e9";
                    } else {
                        console.log(response);
                        result.innerHTML = json.message;
                        result.style.color = "#ef4444";
                    }
                })
                .catch(error => {
                    console.log(error);
                    result.innerHTML = "Something went wrong!";
                    result.style.color = "#ef4444";
                })
                .then(function () {
                    form.reset();
                    setTimeout(() => {
                        result.style.display = "none";
                    }, 5000);
                });
        });
    }

});

/* =========================================================================
   LIGHTBOX FUNCTIONS (global scope so onclick="" works)
========================================================================= */
function openLightbox(src, caption) {
    const lightbox = document.getElementById('lightbox');
    const img      = document.getElementById('lightbox-img');
    const cap      = document.getElementById('lightbox-caption');

    img.src        = src;
    img.alt        = caption;
    cap.textContent = caption;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent background scroll
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});
