document.addEventListener("DOMContentLoaded", function() {

  let display = document.getElementById("display");
  let allBtns = document.querySelectorAll("#keys button");
  let ans = "";

  // loop through buttons
  for (let i = 0; i < allBtns.length; i++) {
    allBtns[i].addEventListener("click", function() {
      let value = allBtns[i].textContent.trim();

      if (value == "clear") {
        display.value = "";
      } 
      else if (value == "del") {
        display.value = display.value.slice(0, -1);
      } 
      else if (value == "ENTER") {
        try {
          let result = eval(display.value);
          if (!isNaN(result)) {
            display.value = result;
            ans = result;
          } else {
            display.value = "Error";
          }
        } catch(e) {
          display.value = "Error";
        }
      } 
      else if (value == "ans") {
        if (ans != "") {
          display.value += ans;
        } else {
          display.value = "No Ans";
        }
      } 
      else if (value == "%") {
        let num = parseFloat(display.value);
        if (!isNaN(num)) {
          display.value = num / 100;
        }
      } 
      else if (value == "√") {
        let num = parseFloat(display.value);
        if (num >= 0) {
          display.value = Math.sqrt(num);
        } else {
          display.value = "Error";
        }
      } 
      else if (value == "±" || value.includes("177")) {
        let num = parseFloat(display.value);
        if (!isNaN(num)) {
          display.value = num * -1;
        }
      } 
      else {
        display.value += value;
      }
    });
  }
});


