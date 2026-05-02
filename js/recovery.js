// Recovery Score Calculator
const recoveryBtn = document.getElementById('calcRecoveryBtn');
const recoveryResult = document.getElementById('recoveryResult');

if (recoveryBtn) {
    recoveryBtn.addEventListener('click', () => {
        let sleep = parseFloat(document.getElementById('sleepHours').value);
        let soreness = parseFloat(document.getElementById('muscleSoreness').value);
        
        if (isNaN(sleep) || sleep < 0) sleep = 0;
        if (isNaN(soreness) || soreness < 1) soreness = 5;
        
        let sleepScore = Math.min(100, (sleep / 8) * 100);
        if (sleep > 10) sleepScore = 100;
        
        let sorenessScore = Math.max(0, 100 - (soreness - 1) * 11);
        if (sorenessScore > 100) sorenessScore = 100;
        
        const recoveryIndex = Math.round((sleepScore * 0.6 + sorenessScore * 0.4));
        
        let advice = '';
        if (recoveryIndex >= 80) advice = '💪 Ready for high intensity!';
        else if (recoveryIndex >= 60) advice = '⚠️ Moderate — take active recovery';
        else advice = '🛌 Prioritize rest';
        
        recoveryResult.innerHTML = `Recovery: ${recoveryIndex}% | ${advice}`;
    });
}