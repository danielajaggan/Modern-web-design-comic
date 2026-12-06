const coverCard = document.getElementById('cover-card');

coverCard.addEventListener('click', function() {
    coverCard.classList.add('hidden');

    setTimeout(function() {
        coverCard.classList.remove('hidden');
    }, 4000);
});

// 2. New code for the "Upgrade to Modern Web Design" button
const ruinBtn = document.getElementById('ruin-btn');
const artStage = document.getElementById('art-stage');
const artCaption = document.getElementById('art-caption');

let isModern = false;

ruinBtn.addEventListener('click', function() {
    isModern = !isModern;

    if (isModern) {
        artStage.classList.add('boring-mode');
        artCaption.textContent = 'Generic Template #402 (Loading JS...)';
        ruinBtn.textContent = 'Undo "Modern" Upgrade';
    } else {
        artStage.classList.remove('boring-mode');
        artCaption.textContent = 'Pure CSS Art (Alive & Unique)';
        ruinBtn.textContent = 'Upgrade to "Modern" Web Design';
    }
});