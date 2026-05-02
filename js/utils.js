// Utility functions used across modules

function showError(element, message) {
    if (element) {
        element.innerHTML = `⚠️ ${message}`;
    }
}

function formatNumber(value, decimals = 1) {
    return Number(value).toFixed(decimals);
}

// Shared validation
function isValidNumber(value, min = 0, max = 500) {
    const num = parseFloat(value);
    return !isNaN(num) && num >= min && num <= max;
}