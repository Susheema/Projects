const month_sel = document.querySelector("#monthSelect");
const year_sel = document.querySelector("#yearSelect");
const list   = document.querySelector("#dayList");
const h1     = document.querySelector("h1")

let curr_month = 1;
let curr_year = (new Date()).getFullYear();
let end_year = 1970;

for( let x = curr_year; x >= end_year; x-- ) {
    let option_year_option = document.createElement("option");
    option_year_option.value = x;
    option_year_option.text = x;
    year_sel.add(option_year_option);
}

console.log(curr_year,curr_month)

year_sel.addEventListener("change", () => {
  curr_year = year_sel.value;
  createCalendar(curr_month, curr_year);
});

month_sel.addEventListener("change", () => {
  curr_month = month_sel.value;
  createCalendar(curr_month, curr_year);
});

function createCalendar(month, year){
  let days;
   /* trying the switch statement */

  days = new Date(year, month, 0).getDate()

  // change month from string to int
  // change days to a formular - using year and month
  // dynamically populate years from 1970 - currentyear.
  // replace 2025 with currentyear


  list.textContent = "";
  h1.textContent = new Date(year, month).toLocaleString('en-US', { month: 'long' });

  const firstDay = new Date(year, month).getDay();

  for(let i = 0; i < firstDay; i++){
    const noItem = document.createElement("li");
    noItem.classList.add("empty");
    list.appendChild(noItem);
  }
  for (let i = 1; i <= days; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = i;
    list.appendChild(listItem)
  }
}

createCalendar(curr_month, curr_year);
