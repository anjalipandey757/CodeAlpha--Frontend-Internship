 let display = document.getElementById("display");
 display.addEventListener("input", function() {
    display.value = display.value.replace(/[^0-9+\-*/.%]/g, "");
});

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value === "") {
            return;
        }

        if (!/^[0-9+\-*/.% ]+$/.test(display.value)) {
            display.value = "Error";
            return;
        }
display.value = display.value.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
        display.value = Function(
            '"use strict"; return (' + display.value + ')'
        )();
    } catch {
        display.value = "Error";
    }
}
display.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Escape") {
        clearDisplay();
    }
});
display.addEventListener("keydown", function(event) {
    if (event.key === "Backspace") {
        deleteLast();
    }
});