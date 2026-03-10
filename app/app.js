// ATP — Amanha Tem Prova — App Logic
(function() {
    'use strict';

    let currentProfile = null;
    let currentTab = 'home';

    // Set dates
    function setDates() {
        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        const dateStr = new Date().toLocaleDateString('pt-BR', options);
        var els = document.querySelectorAll('.date-label');
        for (var i = 0; i < els.length; i++) {
            els[i].textContent = dateStr;
        }
    }

    // Profile Selection
    window.selectProfile = function(profile) {
        currentProfile = profile;
        // Hide login
        document.getElementById('screen-login').classList.remove('active');

        // Show appropriate dashboard
        var screenId = 'screen-' + profile;
        document.getElementById(screenId).classList.add('active');

        // Show bottom nav
        document.getElementById('bottom-nav').classList.remove('hidden');

        // Update center nav label based on profile
        var centerLabel = document.getElementById('nav-center-label');
        if (profile === 'student') {
            centerLabel.textContent = 'Revisar';
        } else if (profile === 'teacher') {
            centerLabel.textContent = 'Turmas';
        } else if (profile === 'parent') {
            centerLabel.textContent = 'Notas';
        }

        // Animate entrance
        var screen = document.getElementById(screenId);
        screen.style.opacity = '0';
        screen.style.transform = 'translateY(20px)';
        requestAnimationFrame(function() {
            screen.style.transition = 'all 0.3s ease';
            screen.style.opacity = '1';
            screen.style.transform = 'translateY(0)';
        });

        setDates();
    };

    // Review Modal
    window.showReview = function() {
        document.getElementById('review-modal').classList.add('show');
    };

    window.closeReview = function() {
        document.getElementById('review-modal').classList.remove('show');
    };

    // Tab switching (bottom nav)
    window.switchTab = function(tab) {
        currentTab = tab;
        var btns = document.querySelectorAll('.nav-btn');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.remove('active');
            if (btns[i].getAttribute('data-tab') === tab) {
                btns[i].classList.add('active');
            }
        }

        // Visual feedback
        if (tab === 'home') {
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Teacher quick actions
    window.showTab = function(tab) {
        // Highlight the clicked button
        var btns = document.querySelectorAll('.qa-btn');
        for (var i = 0; i < btns.length; i++) {
            btns[i].style.background = '';
        }
        event.currentTarget.style.background = '#e8e6ff';
    };

    // Notifications placeholder
    window.showNotifications = function() {
        alert('3 novas notificacoes:\n\n1. Pedro Henrique — media caiu para 5.2\n2. Julia Santos — 3 faltas consecutivas\n3. Reuniao pedagogica amanha as 14h');
    };

    // Close modal on backdrop click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });

    // Initialize
    setDates();
})();
