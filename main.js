// Modern Calculator - Core JavaScript Logic
class ModernCalculator {
    constructor() {
        this.display = '0';
        this.previousValue = null;
        this.currentOperation = null;
        this.waitingForOperand = false;
        this.memory = 0;
        this.history = [];
        this.shouldResetDisplay = false;
        
        this.loadDisplay();
        this.initializeDisplay();
        this.setupKeyboardSupport();
        this.loadMemory();
    }

    // Display Management
    initializeDisplay() {
        this.updateDisplay();
        this.updateMemoryIndicator();
    }

    updateDisplay() {
        const displayElement = document.getElementById('display');
        const operationElement = document.getElementById('operationDisplay');
        
        // Format display value
        let displayValue = this.formatNumber(this.display);
        
        // Add cursor for input mode
        if (!this.waitingForOperand && this.display.length < 15) {
            displayValue += '<span class="display-cursor">|</span>';
        }
        
        displayElement.innerHTML = displayValue;
        
        // Update operation display
        if (this.currentOperation && this.previousValue !== null) {
            operationElement.textContent = `${this.formatNumber(this.previousValue)} ${this.getOperationSymbol()}`;
        } else {
            operationElement.textContent = '';
        }
    }

    loadDisplay() {
        try {
            const saved = localStorage.getItem('calculatorDisplay');
            if (saved) {
                this.display = saved;
                localStorage.removeItem('calculatorDisplay');
            }
        } catch (e) {}
    }

    formatNumber(num) {
        if (num === 'Error' || num === 'Infinity' || num === '-Infinity' || isNaN(num)) {
            return 'Error';
        }
        
        const number = parseFloat(num);
        if (isNaN(number)) return 'Error';
        
        // Handle very large or very small numbers
        if (Math.abs(number) > 999999999999 || (Math.abs(number) < 0.000001 && number !== 0)) {
            return number.toExponential(6);
        }
        
        // Format with appropriate decimal places
        return number.toLocaleString('en-US', {
            maximumFractionDigits: 10,
            useGrouping: true
        });
    }

    getOperationSymbol() {
        const symbols = {
            '+': '+',
            '-': '-',
            '*': '×',
            '/': '÷'
        };
        return symbols[this.currentOperation] || this.currentOperation;
    }

    // Number Input
    appendNumber(number) {
        if (this.shouldResetDisplay) {
            this.display = '0';
            this.shouldResetDisplay = false;
        }
        
        if (this.display === '0' || this.waitingForOperand) {
            this.display = number;
            this.waitingForOperand = false;
        } else if (this.display.length < 15) {
            this.display += number;
        }
        
        this.updateDisplay();
        this.animateButtonPress();
    }

    appendDecimal() {
        if (this.shouldResetDisplay) {
            this.display = '0';
            this.shouldResetDisplay = false;
        }
        
        if (this.waitingForOperand) {
            this.display = '0.';
            this.waitingForOperand = false;
        } else if (!this.display.includes('.')) {
            this.display += '.';
        }
        
        this.updateDisplay();
        this.animateButtonPress();
    }

    // Operations
    appendOperation(operation) {
        const inputValue = parseFloat(this.display.replace(/,/g, ''));
        
        if (this.previousValue === null) {
            this.previousValue = inputValue;
        } else if (this.currentOperation && !this.waitingForOperand) {
            const result = this.performCalculation();
            this.display = String(result);
            this.previousValue = result;
        }
        
        this.currentOperation = operation;
        this.waitingForOperand = true;
        this.shouldResetDisplay = true;
        
        this.updateDisplay();
        this.animateButtonPress();
    }

    performCalculation() {
        const inputValue = parseFloat(this.display.replace(/,/g, ''));
        
        if (this.previousValue === null || this.currentOperation === null) {
            return inputValue;
        }
        
        let result;
        switch (this.currentOperation) {
            case '+':
                result = this.previousValue + inputValue;
                break;
            case '-':
                result = this.previousValue - inputValue;
                break;
            case '*':
                result = this.previousValue * inputValue;
                break;
            case '/':
                if (inputValue === 0) {
                    return 'Error';
                }
                result = this.previousValue / inputValue;
                break;
            default:
                return inputValue;
        }
        
        // Add to history
        this.addToHistory(`${this.formatNumber(this.previousValue)} ${this.getOperationSymbol()} ${this.formatNumber(inputValue)} = ${this.formatNumber(result)}`);
        
        return result;
    }

    calculate() {
        if (this.currentOperation && this.previousValue !== null) {
            const result = this.performCalculation();
            this.display = String(result);
            this.previousValue = null;
            this.currentOperation = null;
            this.waitingForOperand = false;
            this.shouldResetDisplay = true;
            
            this.updateDisplay();
            this.animateButtonPress();
        }
    }

    // Clear Functions
    clearEntry() {
        this.display = '0';
        this.updateDisplay();
        this.animateButtonPress();
    }

    allClear() {
        this.display = '0';
        this.previousValue = null;
        this.currentOperation = null;
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
        this.updateDisplay();
        this.animateButtonPress();
    }

    backspace() {
        if (this.display.length > 1) {
            this.display = this.display.slice(0, -1);
        } else {
            this.display = '0';
        }
        this.updateDisplay();
        this.animateButtonPress();
    }

    // Special Functions
    toggleSign() {
        if (this.display !== '0') {
            this.display = this.display.startsWith('-') ? this.display.slice(1) : '-' + this.display;
            this.updateDisplay();
        }
        this.animateButtonPress();
    }

    percentage() {
        const value = parseFloat(this.display.replace(/,/g, ''));
        this.display = String(value / 100);
        this.updateDisplay();
        this.animateButtonPress();
    }

    squareRoot() {
        const value = parseFloat(this.display.replace(/,/g, ''));
        if (value < 0) {
            this.display = 'Error';
        } else {
            this.display = String(Math.sqrt(value));
        }
        this.updateDisplay();
        this.animateButtonPress();
    }

    square() {
        const value = parseFloat(this.display.replace(/,/g, ''));
        this.display = String(value * value);
        this.updateDisplay();
        this.animateButtonPress();
    }

    reciprocal() {
        const value = parseFloat(this.display.replace(/,/g, ''));
        if (value === 0) {
            this.display = 'Error';
        } else {
            this.display = String(1 / value);
        }
        this.updateDisplay();
        this.animateButtonPress();
    }

    // Memory Functions
    memoryClear() {
        this.memory = 0;
        this.updateMemoryIndicator();
        this.saveMemory();
        this.animateButtonPress();
        this.showMemoryFeedback('Memory Cleared');
    }

    memoryPlus() {
        const value = parseFloat(this.display.replace(/,/g, ''));
        if (!isNaN(value)) {
            this.memory += value;
            this.updateMemoryIndicator();
            this.saveMemory();
            this.animateButtonPress();
            this.showMemoryFeedback(`Added ${this.formatNumber(value)} to memory`);
        }
    }

    memoryMinus() {
        const value = parseFloat(this.display.replace(/,/g, ''));
        if (!isNaN(value)) {
            this.memory -= value;
            this.updateMemoryIndicator();
            this.saveMemory();
            this.animateButtonPress();
            this.showMemoryFeedback(`Subtracted ${this.formatNumber(value)} from memory`);
        }
    }

    memoryRecall() {
        this.display = String(this.memory);
        this.updateDisplay();
        this.waitingForOperand = false;
        this.shouldResetDisplay = true;
        this.animateButtonPress();
        this.showMemoryFeedback(`Recalled ${this.formatNumber(this.memory)} from memory`);
    }

    updateMemoryIndicator() {
        const indicator = document.getElementById('memoryIndicator');
        const valueElement = document.getElementById('memoryValue');
        
        valueElement.textContent = this.formatNumber(this.memory);
        
        if (this.memory !== 0) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    }

    showMemoryFeedback(message) {
        // Create temporary feedback element
        const feedback = document.createElement('div');
        feedback.className = 'fixed top-32 right-6 bg-green-600 text-white px-4 py-2 rounded-lg text-sm z-50 opacity-0';
        feedback.textContent = message;
        document.body.appendChild(feedback);
        
        // Animate in and out
        anime({
            targets: feedback,
            opacity: [0, 1],
            translateY: [-20, 0],
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => {
                setTimeout(() => {
                    anime({
                        targets: feedback,
                        opacity: 0,
                        translateY: -20,
                        duration: 300,
                        easing: 'easeInQuad',
                        complete: () => feedback.remove()
                    });
                }, 2000);
            }
        });
    }

    // Animation
    animateButtonPress(button) {
        if (!button) return;
        
        anime({
            targets: button,
            scale: [1, 0.95, 1],
            duration: 150,
            easing: 'easeOutQuad'
        });
    }

    // Keyboard Support
    setupKeyboardSupport() {
        document.addEventListener('keydown', (event) => {
            if (event.key >= '0' && event.key <= '9') {
                this.appendNumber(event.key);
            } else if (event.key === '.') {
                this.appendDecimal();
            } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
                this.appendOperation(event.key);
            } else if (event.key === 'Enter' || event.key === '=') {
                this.calculate();
            } else if (event.key === 'Escape' || event.key === 'c' || event.key === 'C') {
                this.allClear();
            } else if (event.key === 'Backspace') {
                this.backspace();
            } else if (event.key === '%') {
                this.percentage();
            }
        });
    }

    // History Management
    addToHistory(entry) {
        this.history.unshift(entry);
        if (this.history.length > 50) {
            this.history.pop();
        }
        this.saveHistory();
    }

    // Local Storage
    saveMemory() {
        try {
            localStorage.setItem('calculatorMemory', this.memory.toString());
        } catch (e) {}
    }

    loadMemory() {
        try {
            const saved = localStorage.getItem('calculatorMemory');
            if (saved) {
                this.memory = parseFloat(saved) || 0;
                this.updateMemoryIndicator();
            }
        } catch (e) {}
    }

    saveHistory() {
        try {
            localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
        } catch (e) {}
    }

    loadHistory() {
        try {
            const saved = localStorage.getItem('calculatorHistory');
            if (saved) {
                try {
                    this.history = JSON.parse(saved);
                } catch (e) {
                    this.history = [];
                }
            }
        } catch (e) {}
    }
}

// Global calculator instance
const calculator = new ModernCalculator();

// Global function wrappers for HTML onclick events
function appendNumber(num) {
    calculator.appendNumber(num);
}

function appendDecimal() {
    calculator.appendDecimal();
}

function appendOperation(op) {
    calculator.appendOperation(op);
}

function calculate() {
    calculator.calculate();
}

function clearEntry() {
    calculator.clearEntry();
}

function allClear() {
    calculator.allClear();
}

function backspace() {
    calculator.backspace();
}

function toggleSign() {
    calculator.toggleSign();
}

function percentage() {
    calculator.percentage();
}

function squareRoot() {
    calculator.squareRoot();
}

function square() {
    calculator.square();
}

function reciprocal() {
    calculator.reciprocal();
}

// Memory functions
function memoryClear() {
    calculator.memoryClear();
}

function memoryPlus() {
    calculator.memoryPlus();
}

function memoryMinus() {
    calculator.memoryMinus();
}

function memoryRecall() {
    calculator.memoryRecall();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    calculator.loadHistory();
    
    // Add smooth scrolling for navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Add focus management for accessibility
    document.querySelectorAll('.calculator-button').forEach(button => {
        button.addEventListener('focus', () => {
            button.style.outline = '2px solid #4a7c7e';
            button.style.outlineOffset = '2px';
        });
        
        button.addEventListener('blur', () => {
            button.style.outline = 'none';
        });
    });

    document.querySelectorAll('.calculator-button').forEach(button => {
        button.addEventListener('click', () => {
            anime({ targets: button, scale: [1, 0.95, 1], duration: 150, easing: 'easeOutQuad' });
        });
    });
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        try {
            if (!window.isSecureContext) return;
            navigator.serviceWorker.register('sw.js').catch(() => {});
        } catch (e) {}
    });
}

// Export for use in other pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ModernCalculator;
}
