let string = "";
let buttons = document.querySelectorAll(".b1");

let expression = document.querySelector(".expression");
let display = document.querySelector(".inp");

Array.from(buttons).forEach((button) => {
    button.addEventListener("click", (e) => {

        let value = e.target.closest("button").innerText;
        if (value == "=") {

            try {
                string = eval(string).toString();
                expression.innerHTML = "";
                display.value = string;
            }
            catch {
                display.value = "Error";
                string = "";
            }

        }
        else if (value == "AC") {

            string = "";
            expression.innerHTML = "";
            display.value = "";

        }
        else if (e.target.closest("button").querySelector("i")) {

            string = string.slice(0, -1);

            expression.innerHTML = string;

            try {
                display.value = string ? eval(string) : "";
            }
            catch {
                display.value = "";
            }
        }
        // +/- (abhi skip)
        else if (value == "+/-") {
            if (string != "") {
                if (string[0] == "-") {
                    string = string.slice(1);
                } else {
                    string = "-" + string;
                }
                expression.innerHTML = string;
                try {
                    display.value = eval(string);
                }
                catch {
                    display.value = "";
                }
            }
        }
        else {
            string += value;
            expression.innerHTML = string;
            try {
                display.value = eval(string);
            }
            catch {
                display.value = "";
            }
        }
    });
});

document.addEventListener("keydown", (e) => {

    if ((e.key >= "0" && e.key <= "9") ||
        ["+", "-", "*", "/", ".", "%"].includes(e.key)) {

        string += e.key;
        expression.innerHTML = string;

        try {
            display.value = eval(string);
        }
        catch {
            display.value = "";
        }

    }

    else if (e.key == "Backspace") {

        string = string.slice(0, -1);
        expression.innerHTML = string;

        try {
            display.value = string ? eval(string) : "";
        }
        catch {
            display.value = "";
        }

    }

    else if (e.key == "Escape") {

        string = "";
        expression.innerHTML = "";
        display.value = "";

    }

    else if (e.key == "Enter") {

        try {
            string = eval(string).toString();
            expression.innerHTML = "";
            display.value = string;
        }
        catch {
            display.value = "Error";
            string = "";
        }

    }

});