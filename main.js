// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));

// BMI Calculator
const bmiForm = document.getElementById('bmi-form');
const bmiResult = document.getElementById('bmi-result');
const bmiVal = document.getElementById('bmi-val');
const bmiMsg = document.getElementById('bmi-msg');

bmiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const height = parseFloat(document.getElementById('height').value) / 100;
    const weight = parseFloat(document.getElementById('weight').value);
    
    if (height && weight) {
        const bmi = (weight / (height * height)).toFixed(1);
        bmiVal.textContent = bmi;
        
        let message = '';
        if (bmi < 18.5) message = 'Underweight';
        else if (bmi < 25) message = 'Healthy Weight';
        else if (bmi < 30) message = 'Overweight';
        else message = 'Obese';
        
        bmiMsg.textContent = message;
        bmiResult.style.display = 'block';
        
        // Scroll to result
        bmiResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

// Calorie Calculator
const calorieForm = document.getElementById('calorie-form');
const calResult = document.getElementById('cal-result');
const calVal = document.getElementById('cal-val');

calorieForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = parseFloat(document.getElementById('cal-weight').value);
    const activity = parseFloat(document.getElementById('activity').value);
    
    if (weight && activity) {
        // Simple Mifflin-St Jeor approximation for maintenance
        const maintenance = Math.round(weight * 22 * activity);
        calVal.textContent = maintenance.toLocaleString();
        calResult.style.display = 'block';
        
        // Scroll to result
        calResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Navbar height
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = target.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});
