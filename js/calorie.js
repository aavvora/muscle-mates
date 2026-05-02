// Calorie Counter Module
let totalCalories = 0;

const calDisplay = document.getElementById('calDisplay');
const addBtn = document.getElementById('addCalBtn');
const resetBtn = document.getElementById('resetCalBtn');
const calInput = document.getElementById('calFood');

function updateCalDisplay() {
    calDisplay.innerText = `Total calories: ${totalCalories} kcal`;
}

if (addBtn) {
    addBtn.addEventListener('click', () => {
        let val = parseFloat(calInput.value);
        if (isNaN(val) || val < 0) val = 0;
        totalCalories += val;
        updateCalDisplay();
        calInput.value = '';
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        totalCalories = 0;
        updateCalDisplay();
    });
}

updateCalDisplay();