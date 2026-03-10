// ATP Site — Interactions
(function() {
    'use strict';

    // Navbar scroll effect
    var navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    window.toggleMenu = function() {
        document.getElementById('nav-links').classList.toggle('open');
    };

    // Close menu on link click
    var navLinks = document.querySelectorAll('.nav-links a');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function() {
            document.getElementById('nav-links').classList.remove('open');
        });
    }

    // Persona tabs
    window.switchPersona = function(persona, btn) {
        // Hide all persona content
        var contents = document.querySelectorAll('.persona-content');
        for (var i = 0; i < contents.length; i++) {
            contents[i].classList.add('hidden');
        }
        // Show selected
        document.getElementById('persona-' + persona).classList.remove('hidden');

        // Update tabs
        var tabs = document.querySelectorAll('.persona-tab');
        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove('active');
        }
        btn.classList.add('active');
    };

    // Form submission
    window.handleSubmit = function(e) {
        e.preventDefault();
        var form = e.target;
        var btn = form.querySelector('button');
        btn.textContent = 'Enviado! Entraremos em contato ✓';
        btn.style.background = '#4CAF50';
        btn.disabled = true;

        setTimeout(function() {
            btn.textContent = 'Agendar Demo Gratuita';
            btn.style.background = '';
            btn.disabled = false;
            form.reset();
        }, 3000);
    };

    // Scroll animations (intersection observer)
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        var animateElements = document.querySelectorAll('.feature-card, .problem-card, .diff-card, .testimonial');
        for (var k = 0; k < animateElements.length; k++) {
            animateElements[k].style.opacity = '0';
            animateElements[k].style.transform = 'translateY(20px)';
            animateElements[k].style.transition = 'all 0.5s ease ' + (k % 3) * 0.1 + 's';
            observer.observe(animateElements[k]);
        }
    }
})();
