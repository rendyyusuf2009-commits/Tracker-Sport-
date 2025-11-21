// 1. DATA USER & BADGES
const userProfile = {
    weight: 70, // kg
    height: 175, // cm
    gender: 'Pria'
};

const badges = [
    { id: 1, name: 'Starter', icon: 'fa-flag', condition: (stats) => stats.activities >= 1, unlocked: false },
    { id: 2, name: 'Burner', icon: 'fa-fire', condition: (stats) => stats.calories >= 500, unlocked: false },
    { id: 3, name: 'Runner', icon: 'fa-person-running', condition: (stats) => stats.duration >= 60, unlocked: false },
    { id: 4, name: 'Pro', icon: 'fa-medal', condition: (stats) => stats.activities >= 10, unlocked: false }
];

let activities = [
    { id: 1, type: 'Lari', duration: 30, calories: 300, intensity: 'High', date: '21 Nov' },
    { id: 2, type: 'Gym', duration: 45, calories: 220, intensity: 'Medium', date: '20 Nov' }
];

let challenges = [
    { id: 1, title: 'Bakar 1000 Kalori', target: 1000, current: 520, unit: 'kcal', type: 'calories' },
    { id: 2, title: 'Lari 60 Menit Total', target: 60, current: 30, unit: 'menit', type: 'duration_Lari' }
];

let myChart;

// --- 2. RENDER FUNCTION ---

// Render Profil User
function renderProfile() {
    document.getElementById('weightDisplay').innerText = userProfile.weight + ' kg';
    document.getElementById('heightDisplay').innerText = userProfile.height + ' cm';
    document.getElementById('genderDisplay').innerText = userProfile.gender;
    renderBadges();
}

// Render Badges (Otomatis Cek Kondisi)
function renderBadges() {
    const totalCal = activities.reduce((a, b) => a + b.calories, 0);
    const totalDur = activities.reduce((a, b) => a + b.duration, 0);
    const totalAct = activities.length;

    const stats = { calories: totalCal, duration: totalDur, activities: totalAct };
    const badgeContainer = document.getElementById('badgeList');
    badgeContainer.innerHTML = '';

    badges.forEach(badge => {
        // Cek apakah syarat badge terpenuhi
        if (badge.condition(stats)) {
            badge.unlocked = true;
        }

        const statusClass = badge.unlocked ? 'unlocked' : '';
        
        const html = `
            <div class="badge-item ${statusClass}">
                <i class="fa-solid ${badge.icon} badge-icon"></i>
                <span class="badge-name">${badge.name}</span>
            </div>
        `;
        badgeContainer.innerHTML += html;
    });
}

function renderStats() {
    const totalCal = activities.reduce((acc, curr) => acc + curr.calories, 0);
    const totalDur = activities.reduce((acc, curr) => acc + curr.duration, 0);
    
    document.getElementById('totalCalories').innerText = totalCal + ' kcal';
    document.getElementById('totalDuration').innerText = totalDur + ' min';
    document.getElementById('totalActivities').innerText = activities.length;

    // Update Badge setiap kali stats berubah
    renderBadges();
}

function renderChallenges() {
    const list = document.getElementById('challengeList');
    list.innerHTML = ''; 

    challenges.forEach(ch => {
        let percent = Math.min((ch.current / ch.target) * 100, 100);
        let statusColor = percent >= 100 ? 'var(--neon-green)' : 'var(--neon-cyan)';
        let statusText = percent >= 100 ? 'Selesai! 🎉' : `${ch.current} / ${ch.target} ${ch.unit}`;

        const html = `
            <div class="challenge-item" style="border-left-color: ${statusColor}">
                <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:bold;">
                    <span>${ch.title}</span>
                    <span style="color:${statusColor}">${statusText}</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width: ${percent}%; background: ${statusColor}"></div>
                </div>
            </div>
        `;
        list.innerHTML += html;
    });
}

function renderHistory() {
    const list = document.getElementById('historyList');
    list.innerHTML = '';
    
    [...activities].reverse().slice(0, 5).forEach(act => {
        let icon = 'fa-person-running';
        if(act.type === 'Sepeda') icon = 'fa-bicycle';
        if(act.type === 'Gym') icon = 'fa-dumbbell';
        if(act.type === 'Renang') icon = 'fa-person-swimming';
        if(act.type === 'Yoga') icon = 'fa-spa';

        const html = `
            <div class="history-item">
                <div style="display:flex; align-items:center; gap:15px;">
                    <div style="width:40px; height:40px; background:rgba(255,255,255,0.1); border-radius:50%; display:flex; justify-content:center; align-items:center;">
                        <i class="fa-solid ${icon}" style="color:white;"></i>
                    </div>
                    <div>
                        <h4 style="font-size:0.9rem;">${act.type}</h4>
                        <span style="font-size:0.75rem; color:var(--text-muted);">${act.date} • ${act.intensity}</span>
                    </div>
                </div>
                <div style="text-align:right;">
                    <div style="font-weight:bold; color:var(--neon-orange);">+${act.calories}</div>
                    <div style="font-size:0.8rem; color:var(--text-muted);">${act.duration}m</div>
                </div>
            </div>
        `;
        list.innerHTML += html;
    });
}

function renderChart() {
    const ctx = document.getElementById('activityChart').getContext('2d');
    const dataSlice = activities.slice(-5);
    const labels = dataSlice.map(a => a.type);
    const dataValues = dataSlice.map(a => a.calories);

    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Kalori',
                data: dataValues,
                backgroundColor: '#f97316',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            },
            plugins: { legend: { display: false } }
        }
    });
}

// --- 3. LOGIC INTERACTION ---
function setIntensity(level, el) {
    document.getElementById('intensityInput').value = level;
    document.querySelectorAll('.btn-option').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
}

document.getElementById('activityForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const type = document.getElementById('typeInput').value;
    const duration = parseInt(document.getElementById('durationInput').value);
    const intensity = document.getElementById('intensityInput').value;

    // Rumus Kalori Sederhana (disesuaikan dengan BB user)
    // MET (Metabolic Equivalent) sederhana
    let met = 4;
    if(type === 'Lari') met = 8;
    if(type === 'Gym') met = 6;
    if(type === 'Sepeda') met = 7.5;
    
    // Intensitas Multiplier
    if (intensity === 'Low') met -= 1;
    if (intensity === 'High') met += 2;

    // Rumus: (MET * 3.5 * BeratBadan) / 200 * Durasi
    const calories = Math.round(((met * 3.5 * userProfile.weight) / 200) * duration);

    const newActivity = {
        id: Date.now(),
        type: type,
        duration: duration,
        calories: calories,
        intensity: intensity,
        date: 'Hari ini'
    };

    activities.push(newActivity);

    challenges.forEach(ch => {
        if (ch.type === 'calories') ch.current += calories;
        if (ch.type === `duration_${type}`) ch.current += duration;
    });

    renderStats();
    renderChallenges();
    renderHistory();
    renderChart();

    this.reset();
    setIntensity('Medium', document.querySelectorAll('.btn-option')[1]);
    alert(`Luar biasa! Kamu membakar ${calories} kalori 🔥`);
});

// INITIALIZE
renderProfile(); // Tampilkan profil pertama kali
renderStats();
renderChallenges();
renderHistory();
setTimeout(renderChart, 500);
