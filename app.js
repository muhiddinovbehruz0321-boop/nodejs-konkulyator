// Kerakli modullarni CommonJS usulida import qilamiz.
const sayHello = require("./greeting");
const calculator = require("./calculator");

// Salomlashish.
sayHello();

// Kalkulyator amallarining natijalarini chiqaramiz.
console.log("Qo'shish:", calculator.add(10, 5));
console.log("Ayirish:", calculator.subtract(10, 5));
console.log("Ko'paytirish:", calculator.multiply(10, 5));
console.log("Bo'lish:", calculator.divide(10, 5));

// Nolga bo'lish holatini tekshiramiz va xabarni chiqaramiz.
try {
  calculator.divide(10, 0);
} catch (error) {
  console.log("Bo'lish xatosi:", error.message);
}
