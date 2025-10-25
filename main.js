// 1- loyiha


// function convertToFahrenheit() {
//   let celsius = document.getElementById("celsius").value;
  
//   if (celsius === "") {
//     alert("Iltimos, haroratni kiriting!");
//     return;
//   }

//   let fahrenheit = (celsius * 9 / 5) + 32;
//   document.getElementById("fahrenheit").textContent = fahrenheit.toFixed(2);
// }


// 2-loyiha
// function checkRun() {
//   let temp = Number(document.getElementById("temp").value);
//   let rain = document.getElementById("rain").checked;
//   let gym = document.getElementById("gym").checked;
//   let natija = document.getElementById("natija");

//   if (isNaN(temp)) {
//     alert("Havo haroratini kiriting!");
//     return;
//   }

//   let chiqamiz = false;

//   if (temp >= 5 && temp <= 30 && !rain) {
//     chiqamiz = true;
//   }

//   if (rain && gym) {
//     chiqamiz = true;
//   }

//   if (temp < 5 && gym) {
//     chiqamiz = false;
//   }

//   if (chiqamiz) {
//     natija.textContent = "HA";
//     natija.className = "ha";
//   } else {
//     natija.textContent = "YO‘Q";
//     natija.className = "yoq";
//   }
// }
~