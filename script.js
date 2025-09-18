// Progress bar update
const form = document.getElementById("regForm");
const progressBar = document.getElementById("progressBar");
form.addEventListener("input", () => {
  let filled = 0;
  const inputs = form.querySelectorAll("input, textarea, select");
  inputs.forEach(i => {
    if ((i.type === "checkbox" && i.checked) ||
        (i.type === "radio" && i.checked) ||
        (i.type !== "checkbox" && i.type !== "radio" && i.value)) {
      filled++;
    }
  });
  progressBar.value = (filled / inputs.length) * 100;
});

// BMI Calculator (Plain JS)
function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  if (weight && height) {
    const bmi = (weight / (height * height)).toFixed(2);
    document.getElementById("bmiResult").textContent = "Your BMI: " + bmi;
  } else {
    alert("Enter valid weight and height");
  }
}

// Currency Converter (jQuery)
$(document).ready(function () {
  $("#convertBtn").click(function () {
    const inr = parseFloat($("#inrAmount").val());
    if (inr) {
      const usd = (inr / 83).toFixed(2); 
      $("#currencyResult").text(`USD: $${usd}`);
    } else {
      alert("Enter amount in INR");
    }
  });

  $("#inrAmount").keyup(function () {
    const inr = parseFloat($(this).val());
    if (inr) {
      const usd = (inr / 83).toFixed(2);
      $("#currencyResult").text(`Live USD: $${usd}`);
    } else {
      $("#currencyResult").text("");
    }
  });
});