document.getElementById('convertBtn').addEventListener('click', function() {
    const kilograms = document.getElementById('kilograms').value;
    const units = document.getElementById('units').value;
    const resultElement = document.getElementById('result');
    let convertedWeight;

    if (kilograms === '' || isNaN(kilograms)) {
        resultElement.textContent = 'Please enter a valid number.';
        return;
    }

    const kgValue = parseFloat(kilograms);

    switch (units) {
        case 'pounds':
            // 1 kg = 2.20462 lbs
            convertedWeight = kgValue * 2.20462;
            resultElement.textContent = `${convertedWeight.toFixed(2)} lbs`;
            break;
        case 'grams':
            // 1 kg = 1000 g
            convertedWeight = kgValue * 1000;
            resultElement.textContent = `${convertedWeight.toFixed(2)} g`;
            break;
        case 'ounces':
            // 1 kg = 35.274 oz
            convertedWeight = kgValue * 35.274;
            resultElement.textContent = `${convertedWeight.toFixed(2)} oz`;
            break;
        default:
            resultElement.textContent = 'Please select a unit.';
            break;
    }
});