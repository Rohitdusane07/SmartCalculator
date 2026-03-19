const exp = document.getElementById("expression");
const result = document.getElementById("result");
const historyList = document.getElementById("history");
const buttonsDiv = document.getElementById("buttons");

/* BUTTON SETS */
const basicButtons = [
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0",".","=","+",
  "C","⌫"
];

const trigButtons = [
  "sin","cos","tan","√",
  "π","e","log","/",
  "7","8","9","*",
  "4","5","6","-",
  "1","2","3","+",
  "0",".","=","C"
];

/* LOAD BUTTONS */
function loadButtons(type) {
  buttonsDiv.innerHTML = "";
  let arr = type === "trig" ? trigButtons : basicButtons;

  arr.forEach(btn => {
    let b = document.createElement("button");
    b.innerText = btn;

    b.onclick = () => handleInput(btn);

    buttonsDiv.appendChild(b);
  });
}

loadButtons("basic");

/* TAB SWITCH */
function switchTab(type) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  event.target.classList.add("active");
  loadButtons(type);
}

/* INPUT HANDLER */
function handleInput(val) {
  if (val === "=") {
    calculate();
  } else if (val === "C") {
    exp.value = "";
    result.innerText = "0";
  } else if (val === "⌫") {
    exp.value = exp.value.slice(0, -1);
  } else if (val === "sin") {
    exp.value += "Math.sin(";
  } else if (val === "cos") {
    exp.value += "Math.cos(";
  } else if (val === "tan") {
    exp.value += "Math.tan(";
  } else if (val === "√") {
    exp.value += "Math.sqrt(";
  } else if (val === "π") {
    exp.value += "Math.PI";
  } else if (val === "e") {
    exp.value += "Math.E";
  } else if (val === "log") {
    exp.value += "Math.log(";
  } else {
    exp.value += val;
  }
}

/* CALCULATE */
function calculate() {
  try {
    let res = eval(exp.value);
    result.innerText = res;

    let li = document.createElement("li");
    li.innerText = exp.value + " = " + res;
    historyList.appendChild(li);

  } catch {
    result.innerText = "Error";
  }
}

/* KEYBOARD */
document.addEventListener("keydown", (e) => {
  if ((e.key >= 0 && e.key <= 9) || "+-*/.".includes(e.key)) {
    exp.value += e.key;
  } else if (e.key === "Enter") {
    calculate();
  }
});