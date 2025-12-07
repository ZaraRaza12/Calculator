class Calculator {
    constructor() {
        this.previousOperand = "";
        this.currentOperand = "0";
        this.operation = undefined;
    }

    clear() {
        this.previousOperand = "";
        this.currentOperand = "0";
        this.operation = undefined;
    }

    delete() {
        this.currentOperand =
            this.currentOperand.length === 1 ? "0" : this.currentOperand.slice(0, -1);
    }

    appendNumber(number) {
        if (this.currentOperand.includes(".") && number === ".") return;
        this.currentOperand =
            this.currentOperand === "0" ? number : this.currentOperand + number;
    }

    chooseOperation(operation) {
        if (this.currentOperand === "") return;
        if (this.previousOperand !== "") this.compute();
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = "0";
    }

    compute() {
        let result;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case "+":
                result = prev + current;
                break;
            case "-":
                result = prev - current;
                break;
            case "×":
                result = prev * current;
                break;
            case "÷":
                result = current === 0 ? "Error" : prev / current;
                break;
            case "%":
                result = (prev * current) / 100;
                break;
            default:
                return;
        }

        this.currentOperand = result.toString();
        this.previousOperand = "";
        this.operation = undefined;
    }

    updateDisplay() {
        document.querySelector(".current-operand").textContent = this.currentOperand;
        document.querySelector(".previous-operand").textContent =
            this.operation ? `${this.previousOperand} ${this.operation}` : "";
    }
}

const calculator = new Calculator();

document
    .querySelectorAll(".number")
    .forEach(button =>
        button.addEventListener("click", () => {
            calculator.appendNumber(button.textContent);
            calculator.updateDisplay();
        })
    );

document
    .querySelectorAll(".operation")
    .forEach(button =>
        button.addEventListener("click", () => {
            calculator.chooseOperation(button.textContent);
            calculator.updateDisplay();
        })
    );

document.querySelector(".equals").addEventListener("click", () => {
    calculator.compute();
    calculator.updateDisplay();
});

document.querySelector(".clear").addEventListener("click", () => {
    calculator.clear();
    calculator.updateDisplay();
});

document.querySelector(".delete").addEventListener("click", () => {
    calculator.delete();
    calculator.updateDisplay();
});
