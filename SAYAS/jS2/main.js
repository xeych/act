const btnInsertUpdate = document.getElementById("btnInsertUpdate");
const btnClear = document.getElementById("btnClear");
const btnClearItems = document.getElementById("btnClearItems");
const tblRecords = document.getElementById("tblRecords");
const statusMsg = document.getElementById("status");

const txtFname = document.getElementById("txtFname");
const txtMname = document.getElementById("txtMname");
const txtLname = document.getElementById("txtLname");
const txtAge = document.getElementById("txtAge");

let records = [];

// INSERT / UPDATE
btnInsertUpdate.addEventListener("click", () => {

    if (
        txtFname.value.trim() === "" ||
        txtMname.value.trim() === "" ||
        txtLname.value.trim() === "" ||
        txtAge.value.trim() === ""
    ) {
        alert("Please complete all fields!");
        return;
    }

    const newRecord = {
        fname: txtFname.value.trim(),
        mname: txtMname.value.trim(),
        lname: txtLname.value.trim(),
        age: parseInt(txtAge.value)
    };

    if (btnInsertUpdate.value === "insert") {
        records.push(newRecord);
    } else {
        records[parseInt(btnInsertUpdate.value)] = newRecord;
        btnInsertUpdate.textContent = "Insert";
        btnInsertUpdate.value = "insert";
    }

    clearInputs();
    displayRecords();
});

// CLEAR INPUTS
btnClear.addEventListener("click", () => {
    clearInputs();
    btnInsertUpdate.textContent = "Insert";
    btnInsertUpdate.value = "insert";
});

// CLEAR ALL RECORDS
btnClearItems.addEventListener("click", () => {
    records = [];
    displayRecords();
});

// DISPLAY TABLE
function displayRecords() {
    tblRecords.innerHTML = "";

    if (records.length === 0) {
        statusMsg.textContent = "No Records...";
        return;
    }

    statusMsg.textContent = "";

    // Header
    tblRecords.innerHTML = `
        <tr>
            <th>First Name</th>
            <th>Middle Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th>Action</th>
        </tr>
    `;

    records.forEach((rec, index) => {
        const row = tblRecords.insertRow();

        row.insertCell().textContent = rec.fname;
        row.insertCell().textContent = rec.mname;
        row.insertCell().textContent = rec.lname;
        row.insertCell().textContent = rec.age;

        const actionCell = row.insertCell();

        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Edit";
        btnEdit.onclick = () => editRecord(index);

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Delete";
        btnDelete.style.marginLeft = "5px";
        btnDelete.onclick = () => deleteRecord(index);

        actionCell.appendChild(btnEdit);
        actionCell.appendChild(btnDelete);
    });
}

// EDIT
function editRecord(index) {
    txtFname.value = records[index].fname;
    txtMname.value = records[index].mname;
    txtLname.value = records[index].lname;
    txtAge.value = records[index].age;

    btnInsertUpdate.textContent = "Update";
    btnInsertUpdate.value = index;
}

// DELETE
function deleteRecord(index) {
    records.splice(index, 1);
    displayRecords();
}

// CLEAR INPUTS FUNCTION
function clearInputs() {
    txtFname.value = "";
    txtMname.value = "";
    txtLname.value = "";
    txtAge.value = "";
}