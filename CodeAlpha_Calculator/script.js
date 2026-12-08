let display = document.getElementById("display");
let liveResult = document.getElementById("live-result");

function appendValue(value) {
    display.value += value;
    showLiveResult();
}

function clearDisplay() {
    display.value = "";
    liveResult.textContent = "Result: 0";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    showLiveResult();
}

function showLiveResult() {
    try {
        if (display.value && /^[0-9+\-*/%. ]+$/.test(display.value)) {
            let result = eval(display.value);

            if (Number.isFinite(result)) {
                liveResult.textContent = "Result: " + result;
            }
        } else {
            liveResult.textContent = "Result: 0";
        }
    } catch {
        liveResult.textContent = "Result: ...";
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
        showLiveResult();
    } catch {
        display.value = "Error";
        liveResult.textContent = "Result: Error";
    }
}

document.addEventListener("keydown", function(event) {
    if ("0123456789+-*/.%".includes(event.key)) {
        appendValue(event.key);
    } else if (event.key === "Enter") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearDisplay();
    }
}); 

       
