// ATP Site — Interactions
(function() {
    'use strict';
    var navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) { navbar.classList.add('scrolled'); }
        else { navbar.classList.remove('scrolled'); }
    });
    window.toggleMenu = function() {
        document.getElementById('nav-links').classList.toggle('open');
    };
    var navLinks = document.querySelectorAll('.nav-links a');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function() {
            document.getElementById('nav-links').classList.remove('open');
        });
    }
    window.switchPersona = function(persona, btn) {
        var contents = document.querySelectorAll('.persona-content');
        for (var i = 0; i < contents.length; i++) { contents[i].classList.add('hidden'); }
        document.getElementById('persona-' + persona).classList.remove('hidden');
        var tabs = document.querySelectorAll('.persona-tab');
        for (var j = 0; j < tabs.length; j++) { tabs[j].classList.remove('active'); }
        btn.classList.add('active');
    };
    window.handleSubmit = function(e) {
        e.preventDefault();
        var btn = e.target.querySelector('button');
        btn.textContent = 'Enviado! Entraremos em contato ✓';
        btn.style.background = '#4CAF50';
        btn.disabled = true;
        setTimeout(function() {
            btn.textContent = 'Agendar Demo Gratuita';
            btn.style.background = '';
            btn.disabled = false;
            e.target.reset();
        }, 3000);
    };
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
            });
        }, { threshold: 0.1 });
        var els = document.querySelectorAll('.feature-card, .problem-card, .diff-card, .testimonial');
        for (var k = 0; k < els.length; k++) {
            els[k].style.opacity = '0'; els[k].style.transform = 'translateY(20px)';
            els[k].style.transition = 'all 0.5s ease ' + (k % 3) * 0.1 + 's';
            observer.observe(els[k]);
        }
    }
})();