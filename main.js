// main.js - Part 1: Unified Core Framework
document.addEventListener('DOMContentLoaded', () => {
    initDarkModeEngine();
    initCategoryFilter();
    initNewsletterForm();
    initContactForm();
    initBmiCalculator();
    initCalorieCalculator();
    initHiitTimer();
    initVolumeCalculator();
    initMacroSplitter(); // Practical target splitter integration
    initAffiliateLinks();
});

function initDarkModeEngine() {
    const navUl = document.querySelector('nav ul');
    if (!navUl || document.querySelector('.theme-toggle-btn')) return;
    const toggleLi = document.createElement('li');
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'theme-toggle-btn';
    toggleLi.appendChild(toggleBtn);
    navUl.appendChild(toggleLi);

    const savedTheme = localStorage.getItem('coachnavjot-theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        toggleBtn.innerText = '☀️';
    } else {
        toggleBtn.innerText = '🌙';
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('coachnavjot-theme', isDark ? 'dark' : 'light');
        toggleBtn.innerText = isDark ? '☀️' : '🌙';
        showToast(isDark ? '🌙 Dark mode active.' : '☀️ Light mode active.', 'success');
    });
}
/* Part 2: Interactive Filters & Marketing Forms */
function initCategoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogPosts = document.querySelectorAll('.post-card');
    if (!filterButtons.length || !blogPosts.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const selectedCategory = button.getAttribute('data-filter');

            blogPosts.forEach(post => {
                const postCategory = post.getAttribute('data-category');
                if (selectedCategory === 'all' || postCategory === selectedCategory) {
                    post.style.display = 'block';
                    setTimeout(() => { post.style.opacity = '1'; }, 10);
                } else {
                    post.style.opacity = '0';
                    post.style.display = 'none';
                }
            });
        });
    });
}

function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        if (!emailInput) return;
        
        if (validateEmail(emailInput.value.trim())) {
            showToast('🎉 Thank you for subscribing!', 'success');
            emailInput.value = '';
        } else {
            showToast('❌ Please enter a valid email address.', 'error');
        }
    });
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showToast('⚠️ All fields are required.', 'error');
            return;
        }
        if (!validateEmail(email)) {
            showToast('❌ Invalid email address.', 'error');
            return;
        }

        showToast('✉️ Message sent successfully to Coach Nav!', 'success');
        contactForm.reset();
    });
}
/* Part 3: BMI Metric Engine & TDEE Calorie Tracker */
function initBmiCalculator() {
    const bmiForm = document.getElementById('bmi-form');
    if (!bmiForm) return;

    const unitButtons = document.querySelectorAll('.unit-toggle-btn');
    const inputsWrapper = document.getElementById('bmi-inputs-wrapper');
    let currentSystem = 'metric';

    const templates = {
        metric: `
            <div class="form-group">
                <label for="bmi-weight">Weight (kg)</label>
                <input type="number" id="bmi-weight" placeholder="e.g., 70" required>
            </div>
            <div class="form-group">
                <label for="bmi-height">Height (cm)</label>
                <input type="number" id="bmi-height" placeholder="e.g., 175" required>
            </div>
        `,
        imperial: `
            <div class="form-group">
                <label for="bmi-weight">Weight (lbs)</label>
                <input type="number" id="bmi-weight" placeholder="e.g., 154" required>
            </div>
            <div class="form-group flex-double">
                <div>
                    <label for="bmi-feet">Height (Ft)</label>
                    <input type="number" id="bmi-feet" placeholder="5" required>
                </div>
                <div>
                    <label for="bmi-inches">Inches</label>
                    <input type="number" id="bmi-inches" placeholder="7" required>
                </div>
            </div>
        `
    };

    unitButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            unitButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSystem = btn.getAttribute('data-unit');
            inputsWrapper.innerHTML = templates[currentSystem];
            const resultBox = document.getElementById('bmi-result-box');
            if (resultBox) resultBox.className = "bmi-result-hidden";
        });
    });

    bmiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const resultBox = document.getElementById('bmi-result-box');
        const valueDisplay = document.getElementById('bmi-value');
        const statusDisplay = document.getElementById('bmi-status');
        const adviceDisplay = document.getElementById('bmi-advice');
        if (!resultBox || !valueDisplay || !statusDisplay || !adviceDisplay) return;
        let bmi = 0;

        if (currentSystem === 'metric') {
            const weight = parseFloat(document.getElementById('bmi-weight').value);
            const heightCm = parseFloat(document.getElementById('bmi-height').value);
            if (!weight || !heightCm) return;
            bmi = (weight / ((heightCm / 100) * (heightCm / 100))).toFixed(1);
        } else {
            const weightLbs = parseFloat(document.getElementById('bmi-weight').value);
            const feet = parseFloat(document.getElementById('bmi-feet').value) || 0;
            const inches = parseFloat(document.getElementById('bmi-inches').value) || 0;
            const totalInches = (feet * 12) + inches;
            if (!weightLbs || !totalInches) return;
            bmi = ((weightLbs / (totalInches * totalInches)) * 703).toFixed(1);
        }

        valueDisplay.innerText = bmi;
        resultBox.className = "bmi-result-visible";
        statusDisplay.className = "bmi-status-badge";

        if (bmi < 18.5) {
            statusDisplay.innerText = "Underweight";
            statusDisplay.classList.add('bmi-underweight');
            adviceDisplay.innerText = "Coach Nav recommends focusing on a caloric surplus with nutrient-dense proteins.";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            statusDisplay.innerText = "Optimal Weight";
            statusDisplay.classList.add('bmi-healthy');
            adviceDisplay.innerText = "Excellent baseline parameters! Keep up your current activity levels.";
        } else if (bmi >= 25 && bmi <= 29.9) {
            statusDisplay.innerText = "Overweight";
            statusDisplay.classList.add('bmi-overweight');
            adviceDisplay.innerText = "Coach Nav suggests checking your daily calorie expenditure models.";
        } else {
            statusDisplay.innerText = "Obese Spectrum";
            statusDisplay.classList.add('bmi-obese');
            adviceDisplay.innerText = "Focus on a moderate calorie deficit and structured full-body cardio loops.";
        }
    });
}

function initCalorieCalculator() {
    const calorieForm = document.getElementById('calorie-form');
    if (!calorieForm) return;

    calorieForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const weight = parseFloat(document.getElementById('cal-weight').value);
        const height = parseFloat(document.getElementById('cal-height').value);
        const age = parseFloat(document.getElementById('cal-age').value);
        const gender = document.getElementById('cal-gender').value;
        const activity = parseFloat(document.getElementById('cal-activity').value);

        const resultBox = document.getElementById('calorie-result-box');
        const tdeeDisplay = document.getElementById('tdee-val');
        const deficitDisplay = document.getElementById('deficit-val');
        if (!resultBox || !tdeeDisplay || !deficitDisplay) return;

        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        if (gender === 'male') bmr += 5; else bmr -= 161;

        const tdee = Math.round(bmr * activity);
        const safeDeficit = Math.round(tdee - 500);

        tdeeDisplay.innerText = tdee;
        deficitDisplay.innerText = safeDeficit < 1200 ? 1200 : safeDeficit;
        resultBox.style.display = 'block';
        showToast('🎯 Caloric targets computed!', 'success');
    });
}
/* Part 4: Training Tools, Macro Splitter Engine & Notification Helpers */
function initHiitTimer() {
    const startBtn = document.getElementById('timer-start');
    if (!startBtn) return;
    const pauseBtn = document.getElementById('timer-pause');
    const resetBtn = document.getElementById('timer-reset');
    const clockDisplay = document.getElementById('timer-clock');
    const statusDisplay = document.getElementById('timer-status');

    let timerInterval = null;
    let isWorking = true;
    let timeLeft = 45;

    startBtn.addEventListener('click', () => {
        if (timerInterval) return;
        statusDisplay.innerText = isWorking ? "💪 WORK INTENSITY!" : "🛑 REST & BREATHE";

        timerInterval = setInterval(() => {
            timeLeft--;
            clockDisplay.innerText = timeLeft;
            if (timeLeft <= 0) {
                isWorking = !isWorking;
                timeLeft = isWorking ? 45 : 15;
                statusDisplay.innerText = isWorking ? "💪 WORK INTENSITY!" : "🛑 REST & BREATHE";
                showToast(isWorking ? '🟢 Work interval started!' : '🔵 Rest interval started!', 'success');
            }
        }, 1000);
    });

    pauseBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        statusDisplay.innerText = "Timer Paused";
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        isWorking = true;
        timeLeft = 45;
        clockDisplay.innerText = "45";
        statusDisplay.innerText = "Ready to Train";
    });
}

function initVolumeCalculator() {
    const volForm = document.getElementById('volume-form');
    if (!volForm) return;

    volForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const sets = parseInt(document.getElementById('vol-sets').value, 10);
        const reps = parseInt(document.getElementById('vol-reps').value, 10);
        const weight = parseFloat(document.getElementById('vol-weight').value);

        const resultBox = document.getElementById('volume-result-box');
        const valueDisplay = document.getElementById('volume-val');
        const feedbackDisplay = document.getElementById('volume-feedback');
        if (!resultBox || !valueDisplay || !feedbackDisplay) return;

        if (!sets || !reps || weight === undefined || sets <= 0 || reps <= 0 || weight < 0) {
            showToast('⚠️ Please supply valid numbers.', 'error');
            return;
        }

        const absoluteVolume = Math.round(sets * reps * weight);
        valueDisplay.innerText = absoluteVolume.toLocaleString();
        resultBox.style.display = 'block';

        if (absoluteVolume < 1000) {
            feedbackDisplay.innerText = "Solid movement baseline preparation window.";
        } else if (absoluteVolume >= 1000 && absoluteVolume < 3000) {
            feedbackDisplay.innerText = "Perfect loading parameters for muscle hypertrophy.";
        } else {
            feedbackDisplay.innerText = "Elite force output window! Ensure optimal recovery rest.";
        }
        showToast('📊 Volume metrics computed!', 'success');
    });
}

/**
 * 11. Practical Target Macro Splitter Engine
 * Computes exact daily targets based on scientific nutritional percentages.
 * Protein/Carbs = 4 kcal per gram | Fats = 9 kcal per gram.
 */
function initMacroSplitter() {
    const splitterForm = document.getElementById('macro-splitter-form');
    if (!splitterForm) return;

    splitterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const totalCalories = parseFloat(document.getElementById('split-calories').value);
        const selectedGoal = document.getElementById('split-goal').value;

        const resultBox = document.getElementById('splitter-result-box');
        const dispP = document.getElementById('split-res-p');
        const dispC = document.getElementById('split-res-c');
        const dispF = document.getElementById('split-res-f');

        if (!totalCalories || totalCalories < 1000 || totalCalories > 10000) {
            showToast('⚠️ Please supply a realistic caloric target layout range (1000 - 10000).', 'error');
            return;
        }

        let pPct = 0, cPct = 0, fPct = 0;

        // Apply target percentage parameters based on Coach Nav's split tracks
        if (selectedGoal === 'hypertrophy') {
            pPct = 0.35; cPct = 0.45; fPct = 0.20; // 35% Protein, 45% Carbs, 20% Fats
        } else if (selectedGoal === 'balanced') {
            pPct = 0.40; cPct = 0.30; fPct = 0.30; // 40/30/30 Balanced Split
        } else if (selectedGoal === 'fat-loss') {
            pPct = 0.45; cPct = 0.20; fPct = 0.35; // 45% Protein, 20% Carbs, 35% Fats
        }

        // Compute grams mathematically using energy value parameters
        const gramsP = Math.round((totalCalories * pPct) / 4);
        const gramsC = Math.round((totalCalories * cPct) / 4);
        const gramsF = Math.round((totalCalories * fPct) / 9);

        // Update UI Display Elements
        dispP.innerText = gramsP;
        dispC.innerText = gramsC;
        dispF.innerText = gramsF;

        resultBox.style.display = 'block';
        showToast('🎯 Macro target grams split live!', 'success');
    });
}

function initAffiliateLinks() {
    const AFFILIATE_ID = "coachnavjot-20";
    document.querySelectorAll('a[href*="amazon.com"]').forEach(link => {
        try {
            let currentUrl = new URL(link.href);
            currentUrl.searchParams.set('tag', AFFILIATE_ID);
            link.href = currentUrl.toString();
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        } catch (e) {}
    });
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('show'); }, 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => { toast.remove(); }, 300);
    }, 4000);
}
