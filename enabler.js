document.addEventListener('DOMContentLoaded', function () {
  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
  });

  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  const bmiButton = document.getElementById('bmiButton');
  const heightInput = document.getElementById('heightInput');
  const weightInput = document.getElementById('weightInput');
  const bmiResult = document.getElementById('bmiResult');

  if (bmiButton && heightInput && weightInput && bmiResult) {
    bmiButton.addEventListener('click', function () {
      const heightCm = parseFloat(heightInput.value);
      const weightKg = parseFloat(weightInput.value);

      if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
        bmiResult.textContent = 'Please enter valid height and weight values.';
        return;
      }

      const heightM = heightCm / 100;
      const bmi = weightKg / (heightM * heightM);
      let category = '';

      if (bmi < 18.5) {
        category = 'Underweight';
      } else if (bmi < 25) {
        category = 'Normal';
      } else if (bmi < 30) {
        category = 'Overweight';
      } else {
        category = 'Obese';
      }

      bmiResult.textContent = 'Your BMI is ' + bmi.toFixed(1) + ' (' + category + ').';
    });
  }
});
