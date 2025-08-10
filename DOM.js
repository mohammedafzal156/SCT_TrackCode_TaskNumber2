let input = document.getElementById("inputwork");
let buttons = document.querySelectorAll("button");
let string = "";

function handleInput(value) {
    if (value === '=') {
        string = eval(string); 
        input.value = string;
    }
    else if (value === 'AC') {
        string = "";
        input.value = string;
    }
    else if (value === 'C') {
        string = string.substring(0, string.length - 1);
        input.value = string;
    }
    else if (value === '%') {
        string += "";
        input.value = input.value / 100;
    }
    else {
        string += value;
        input.value = string;
    }
}

Array.from(buttons).forEach((button) => {
    button.addEventListener("click", (e) => {
        handleInput(e.target.innerHTML);
    });
});


document.addEventListener("keydown", function (e) {
  const key = e.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    handleInput(key);
  } else if (key === "Enter") {
    handleInput("=");
  } else if (key === "Backspace") {
    handleInput("C");
  } else if (key === "Escape") {
    handleInput("AC");
  } else if (key === "%") {
    handleInput("%");
  }
});
