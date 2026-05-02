// Hydration Calculator
const waterBtn = document.getElementById('calcWaterBtn');
const waterResult = document.getElementById('waterResult');

if (waterBtn) {
    waterBtn.addEventListener('click', () => {
        let weight = parseFloat(document.getElementById('waterWeight').value);
        
        if (isNaN(weight) || weight <= 0) {
            waterResult.innerHTML = "Enter valid weight (kg)";
            return;
        }
        
        const baseWater = weight * 0.033;
        const recommended = baseWater.toFixed(1);
        
        waterResult.innerHTML = `💧 Daily water goal: ${recommended} liters (add 0.5L if active)`;
    });
}