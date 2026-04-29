
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';   
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';  
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  

(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }
})();

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.textContent = '☰';
    });
});

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));


const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.skill-fill');
            if (fill) fill.style.width = fill.dataset.width;
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-track').forEach(track => skillObserver.observe(track));

const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navAnchors.forEach(a => a.classList.remove('active'));
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));


const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.from_name.value.trim();
    const email = form.reply_to.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
        showStatus('error', '✕ Please fill in your name, email, and message.');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('error', '✕ Please enter a valid email address.');
        return;
    }


    if (
        EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' ||
        EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' ||
        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID'
    ) {
        showStatus('error', '⚠ Contact form not yet configured. Please email me directly at kenneydeonpenafiel02@gmail.com');
        return;
    }

    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    const templateParams = {
        from_name: name,
        reply_to: email,
        subject: form.subject.value || 'Portfolio Contact',
        message: message,
    };

    try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        showStatus('success', '✓ Message sent! I\'ll get back to you soon.');
        form.reset();
    } catch (err) {
        console.error('EmailJS error:', err);
        showStatus('error', '✕ Failed to send. Please email me at kenneydeonpenafiel02@gmail.com');
    } finally {
        submitBtn.textContent = 'Send Message ✦';
        submitBtn.disabled = false;
    }
});

function showStatus(type, msg) {
    statusEl.textContent = msg;
    statusEl.className = `form-status ${type}`;
    setTimeout(() => { statusEl.className = 'form-status'; }, 7000);
}

const phrases = [
    'IT Student @ CPU',
    'Web Developer in Training',
    'Tech Enthusiast',
    'Future Software Engineer',
];

let pi = 0, ci = 0, deleting = false;
const typedTarget = document.getElementById('typedText');

function type() {
    const phrase = phrases[pi];
    if (!deleting) {
        typedTarget.textContent = phrase.slice(0, ++ci);
        if (ci === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
        typedTarget.textContent = phrase.slice(0, --ci);
        if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 55 : 90);
}

type();