
// const dropdowns = document.querySelectorAll(".drop select");
// const btn = document.querySelector("#btn");
// const fromCurr = document.querySelector(".from select");
// const toCurr = document.querySelector(".to select");
// const msg = document.querySelector(".msg");

// for (let select of dropdowns) {
//   for (let currCode in countryList) {
//     let newOption = document.createElement("option");
//     newOption.innerText = currCode;
//     newOption.value = currCode;

//     if (select.name === "from" && currCode === "USD") {
//       newOption.selected = true;
//     } else if (select.name === "to" && currCode === "INR") {
//       newOption.selected = true;
//     }

//     select.append(newOption);
//   }

//   select.addEventListener("change", (e) => {
//     updateFlag(e.target);
//   });
// }

// const updateFlag = (element) => {
//   const currCode = element.value;
//   const countryCode = countryList[currCode];
//   const img = element.parentElement.querySelector("img");
//   img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
// };

// const updateExchangeRate = async () => {
//   const amountInput = document.querySelector(".amount input");
//   let amtVal = amountInput.value;

//   if (amtVal === "" || amtVal <= 0) {
//     amtVal = 1;
//     amountInput.value = "1";
//   }

//   const from = fromCurr.value.toLowerCase();
//   const to = toCurr.value.toLowerCase();
//   const URL = `${BASE_URL}/${from}/${to}.json`;

//   try {
//     const res = await fetch(URL);
//     const data = await res.json();

//     const rate = data[to];
//     const finalAmount = (amtVal * rate).toFixed(2);
//     msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
//   } catch (error) {
//     msg.innerText = "API error or network problem.";
//     console.error("Fetch error:", error);
//   }
// };

// btn.addEventListener("click", (e) => {
//   e.preventDefault();
//   updateExchangeRate();
// });

// window.addEventListener("load", () => {
//   updateExchangeRate();
// });
