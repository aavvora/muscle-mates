// BMI & Ideal Weight Calculator
const calcBmiBtn = document.getElementById('calcBmiBtn');
const bmiResult = document.getElementById('bmiResult');

if (calcBmiBtn) {
    calcBmiBtn.addEventListener('click', () => {
        const heightCm = parseFloat(document.getElementById('heightCm').value);
        const weightKg = parseFloat(document.getElementById('weightKg').value);
        const age = parseFloat(document.getElementById('ageYears').value);
        
        if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
            bmiResult.innerHTML = "⚠️ Enter valid height (cm) & weight (kg)";
            return;
        }
        
        const heightM = heightCm / 100;
        const bmi = weightKg / (heightM * heightM);
        
        let category = '';
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Healthy weight';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';
        
        const lowerIdeal = (18.5 * (heightM * heightM)).toFixed(1);
        const upperIdeal = (24.9 * (heightM * heightM)).toFixed(1);
        
        let ageNote = '';
        if (!isNaN(age) && age > 65) {
            ageNote = ` (age ${age}: consult professional)`;
        }
        
        bmiResult.innerHTML = `BMI: ${bmi.toFixed(1)} (${category})${ageNote}<br>✨ Ideal weight: ${lowerIdeal} – ${upperIdeal} kg`;
    });
}