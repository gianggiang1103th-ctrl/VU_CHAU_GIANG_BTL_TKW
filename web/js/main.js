// main.js - Xử lý giao diện chung cho HealthTrack

document.addEventListener("DOMContentLoaded", () => {
  console.log("HealthTrack Loaded");

  // Toggle menu mobile
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  // Smooth scroll
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

// chart.js - Vẽ biểu đồ theo dõi sức khỏe

function createLineChart(canvasId, label, dataPoints) {
  const ctx = document.getElementById(canvasId).getContext('2d');
  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: dataPoints.map((_, i) => `Ngày ${i + 1}`),
      datasets: [{
        label: label,
        data: dataPoints,
        borderWidth: 2,
      }]
    },
    options: {
      responsive: true,
    }
  });
}

// validate.js - Kiểm tra dữ liệu nhập liệu

function validateInput(id) {
  const input = document.getElementById(id);
  if (!input.value.trim()) {
    input.style.border = "2px solid red";
    return false;
  }
  input.style.border = "2px solid green";
  return true;
}

// ==========================
// AUTO FEATURES - HealthTrack
// ==========================

// Auto BMI Calculation
function autoCalculateBMI(heightId, weightId, resultId) {
  const h = parseFloat(document.getElementById(heightId).value) / 100;
  const w = parseFloat(document.getElementById(weightId).value);

  if (!h || !w) return;

  const bmi = (w / (h * h)).toFixed(2);
  document.getElementById(resultId).innerText = `BMI của bạn: ${bmi}`;

  localStorage.setItem("bmi", bmi);
}

// Auto Save Inputs to LocalStorage
function autoSave(id) {
  const input = document.getElementById(id);
  input.addEventListener("input", () => {
    localStorage.setItem(id, input.value);
  });

  const saved = localStorage.getItem(id);
  if (saved) input.value = saved;
}

// Auto Load Health Data into Chart
function autoChart(canvasId, storageKey, label) {
  let dataPoints = JSON.parse(localStorage.getItem(storageKey)) || [];
  if (dataPoints.length === 0) return;

  return createLineChart(canvasId, label, dataPoints);
}

// Save new health day value automatically
function saveDailyValue(storageKey, newValue) {
  let data = JSON.parse(localStorage.getItem(storageKey)) || [];
  data.push(newValue);
  localStorage.setItem(storageKey, JSON.stringify(data));
}

// Auto Dark/Light Mode Switch
function enableThemeSwitch(buttonId) {
  const btn = document.getElementById(buttonId);
  const body = document.body;

  // Load saved mode
  const mode = localStorage.getItem("theme");
  if (mode === "dark") body.classList.add("dark-mode");

  btn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}

