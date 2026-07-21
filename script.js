// Set current year
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('year').textContent = new Date().getFullYear();
    startTypewriter(['Academic Leader', 'Researcher', 'Mentor', 'Public Speaker'], 'typed', 80, 1500);
    initReveal();
});

function startTypewriter(words, elementId, speed = 80, pause = 1200) {
    const el = document.getElementById(elementId);
    let w = 0, char = 0, del = 0, forward = true;
    function step() {
        const word = words[w];
        if (forward) {
            char++;
            el.textContent = word.slice(0, char);
            if (char === word.length) { forward = false; del = setTimeout(step, pause); return }
        } else {
            char--;
            el.textContent = word.slice(0, char);
            if (char === 0) { forward = true; w = (w + 1) % words.length }
        }
        del = setTimeout(step, speed);
    }
    step();
}

function initReveal() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(ent => {
            if (ent.isIntersecting) { ent.target.classList.add('visible'); obs.unobserve(ent.target); }
        })
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function sendContact() {
    const form = document.querySelector('.contact-form');
    const data = new FormData(form);
    // Fake send — in production wire up to server or email service
    console.log('Contact sent', Object.fromEntries(data.entries()));
    const msg = document.createElement('div');
    msg.textContent = 'Thanks — your message was sent.';
    msg.style.cssText = 'color:var(--bg);background:var(--gold);padding:0.8rem;border-radius:8px;margin-top:1rem;display:inline-block';
    form.parentElement.appendChild(msg);
    form.reset();
    setTimeout(() => msg.remove(), 4000);
}

// Smooth scroll for nav anchors
document.addEventListener('click', function (e) {
    if (e.target.matches('a[href^="#"]')) {
        const href = e.target.getAttribute('href');
        if (href.length > 1) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
});
