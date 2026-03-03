let numbers = [];

const txtNum = document.getElementById("txtNum");
const btnInsert = document.getElementById("btn1");
const btnClearInput = document.getElementById("btn2");
const btnClearItems = document.getElementById("btn3");
const btnTotal = document.getElementById("btn4");
const btnHighLow = document.getElementById("btn5");
const tblNumbers = document.getElementById("tblNumbers");

// Insert Number
btnInsert.addEventListener("click", function () {
    const value = parseFloat(txtNum.value);

    if (isNaN(value) || value <= 0) {
        alert("Please enter a valid positive number.");
        return;
    }

    numbers.push(value);
    displayNumbers();
    txtNum.value = "";
    txtNum.focus();

    btnTotal.style.display = "inline-block";
    btnHighLow.style.display = "inline-block";
});

// Clear Input
btnClearInput.addEventListener("click", function () {
    txtNum.value = "";
    txtNum.focus();
});

// Clear All Items
btnClearItems.addEventListener("click", function () {
    numbers = [];
    tblNumbers.innerHTML = "";
    btnTotal.style.display = "none";
    btnHighLow.style.display = "none";
});

// Display Numbers in Table
function displayNumbers() {
    tblNumbers.innerHTML = "";

    numbers.forEach((num, index) => {
        let row = tblNumbers.insertRow();
        let cell1 = row.insertCell(0);
        let cell2 = row.insertCell(1);

        cell1.textContent = index + 1;
        cell2.textContent = num;
    });
}

// Get Total
btnTotal.addEventListener("click", function () {
    let total = numbers.reduce((sum, num) => sum + num, 0);
    alert("Total: " + total);
});

// Get Highest & Lowest
btnHighLow.addEventListener("click", function () {
    let highest = Math.max(...numbers);
    let lowest = Math.min(...numbers);

    alert("Highest: " + highest + "\nLowest: " + lowest);
});