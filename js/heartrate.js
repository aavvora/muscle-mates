// Heart Rate Zone Calculator
const calcHeartBtn = document.getElementById('calcHeartBtn');
const heartResult = document.getElementById('heartResult');

if (calcHeartBtn) {
    calcHeartBtn.addEventListener('click', () => {
        let age = parseFloat(document.getElementById('ageHeart').value);
        
        if (isNaN(age) || age <= 0 || age > 110) {
            heartResult.innerHTML = "Please enter valid age (1-110)";
            return;
        }
        
        const maxHR = 220 - age;
        const fatBurnLow = Math.round(maxHR * 0.64);
        const fatBurnHigh = Math.round(maxHR * 0.76);
        const cardioLow = Math.round(maxHR * 0.77);
        const cardioHigh = Math.round(maxHR * 0.93);
        
        heartResult.innerHTML = `🔥 Fat burn: ${fatBurnLow}–${fatBurnHigh} bpm | 🏃 Cardio: ${cardioLow}–${cardioHigh} bpm`;
    });
}