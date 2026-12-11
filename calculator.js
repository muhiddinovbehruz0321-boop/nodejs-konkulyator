// Ikki sonni qo'shadi.
function add(a, b) {
  return a + b;
}

// Ikkinchi sondan birinchi sonni ayiradi.
function subtract(a, b) {
  return a - b;
}

// Ikki sonni ko'paytiradi.
function multiply(a, b) {
  return a * b;
}

// Birinchi sonni ikkinchi songa bo'ladi.
function divide(a, b) {
  if (b === 0) {
    throw new Error("0 ga bo'lish mumkin emas.");
  }

  return a / b;
}

// Barcha kalkulyator funksiyalarini bitta obyekt orqali eksport qilamiz.
module.exports = { add, subtract, multiply, divide };
