// Workout Intensity & Calorie Burn
const intensityBtn = document.getElementById('calcIntensityBtn');
const intensityResult = document.getElementById('intensityResult');

if (intensityBtn) {
    intensityBtn.addEventListener('click', () => {
        const rpeVal = parseInt(document.getElementById('rpeSelect').value);
        let duration = parseFloat(document.getElementById('durationMins').value);
        
        if (isNaN(duration) || duration <= 0) {
            intensityResult.innerHTML = "Enter duration to see calorie burn";
            return;
        }
        
        let met = 3;
        if (rpeVal >= 9) met = 12;
        else if (rpeVal >= 7) met = 8;
        else if (rpeVal >= 5) met = 5.5;
        
        const caloriesPerMin = (met * 3.5 * 70) / 200;
        const totalBurn = Math.round(caloriesPerMin * duration);
        
        intensityResult.innerHTML = `🔥 Estimated calories burned: ${totalBurn} kcal (RPE ${rpeVal})`;
    });
}