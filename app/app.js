// ATP App Logic
(function() {
    'use strict';
    var currentProfile = null;
    function setDates() {
        var options = { weekday: 'long', day: 'numeric', month: 'long' };
        var dateStr = new Date().toLocaleDateString('pt-BR', options);
        var els = document.querySelectorAll('.date-label');
        for (var i = 0; i < els.length; i++) { els[i].textContent = dateStr; }
    }
    window.selectProfile = function(profile) {
        currentProfile = profile;
        document.getElementById('screen-login').classList.remove('active');
        var screenId = 'screen-' + profile;
        document.getElementById(screenId).classList.add('active');
        document.getElementById('bottom-nav').classList.remove('hidden');
        var centerLabel = document.getElementById('nav-center-label');
        if (profile === 'student') centerLabel.textContent = 'Revisar';
        else if (profile === 'teacher') centerLabel.textContent = 'Turmas';
        else if (profile === 'parent') centerLabel.textContent = 'Notas';
        var screen = document.getElementById(screenId);
        screen.style.opacity = '0'; screen.style.transform = 'translateY(20px)';
        requestAnimationFrame(function() {
            screen.style.transition = 'all 0.3s ease';
            screen.style.opacity = '1'; screen.style.transform = 'translateY(0)';
        });
        setDates();
    };
    window.showReview = function() { document.getElementById('review-modal').classList.add('show'); };
    window.closeReview = function() { document.getElementById('review-modal').classList.remove('show'); };
    window.switchTab = function(tab) {
        var btns = document.querySelectorAll('.nav-btn');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.remove('active');
            if (btns[i].getAttribute('data-tab') === tab) btns[i].classList.add('active');
        }
        if (tab === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.showTab = function(tab) {
        var btns = document.querySelectorAll('.qa-btn');
        for (var i = 0; i < btns.length; i++) { btns[i].style.background = ''; }
        event.currentTarget.style.background = '#e8e6ff';
    };
    window.showNotifications = function() {
        alert('3 novas notificacoes:\n\n1. Pedro Henrique — media caiu para 5.2\n2. Julia Santos — 3 faltas consecutivas\n3. Reuniao pedagogica amanha as 14h');
    };
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) e.target.classList.remove('show');
    });
    setDates();
})();