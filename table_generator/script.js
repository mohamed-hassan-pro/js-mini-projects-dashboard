/**
 * Table Management System
 * Dynamic CRUD operations using Vanilla JavaScript and Template Literals.
 */

let data = [
    { id: 1, name: "Mohamed Hassan", age: 20, job: "Mobile Engineer" },
    { id: 2, name: "Mohamed Gamal", age: 19, job: "Data Analyst" },
];

const container = document.getElementById("table-container");

/**
 * Main render function that rebuilds the table from the data array
 */
function renderTable() {
    if (data.length === 0) {
        container.innerHTML = "<p style='text-align:center; padding:20px;'>No data available.</p>";
        return;
    }

    // Extract dynamic headers from the first data object
    const headers = Object.keys(data[0]);
    
    // Use Template Literals for clean HTML generation
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    ${headers.map(key => `<th>${key.toUpperCase()}</th>`).join('')}
                    <th>ACTIONS</th>
                </tr>
            </thead>
            <tbody>
                ${data.map((item, index) => `
                    <tr>
                        ${headers.map(key => {
                            // Display logical serial ID instead of raw ID if desired
                            const displayValue = key === 'id' ? index + 1 : item[key];
                            return `<td>${displayValue}</td>`;
                        }).join('')}
                        <td>
                            <button class="action-btn edit-btn" onclick="editRow(${index})">Edit</button>
                            <button class="action-btn delete-btn" onclick="deleteRow(${index})">Delete</button>
                            <button class="action-btn copy-btn" onclick="copyRow(${index})">Copy</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

/**
 * Removes a row from the dataset
 * @param {number} index - Position in the array
 */
const deleteRow = (index) => {
    if (confirm("Are you sure you want to delete this row?")) {
        data.splice(index, 1);
        renderTable();
    }
};

/**
 * Copies row data to clipboard in JSON format
 * @param {number} index - Position in the array
 */
const copyRow = (index) => {
    const jsonContent = JSON.stringify(data[index], null, 2);
    navigator.clipboard.writeText(jsonContent).then(() => {
        alert("Row data copied as JSON to clipboard!");
    });
};

/**
 * Prompts user to edit row fields
 * @param {number} index - Position in the array
 */
const editRow = (index) => {
    Object.keys(data[index]).forEach(key => {
        if (key === 'id') return; // ID is usually protected
        const val = prompt(`Update ${key}:`, data[index][key]);
        if (val !== null && val.trim() !== "") data[index][key] = val;
    });
    renderTable();
};

/**
 * Adds a new row with interactive prompts for each field
 */
document.getElementById("addRowBtn").onclick = () => {
    if (data.length === 0) return alert("Table structure unknown. Cannot add row.");
    
    const newItem = { id: data.length + 1 };
    Object.keys(data[0]).forEach(key => {
        if (key === 'id') return;
        newItem[key] = prompt(`Enter ${key}:`) || "N/A";
    });
    
    data.push(newItem);
    renderTable();
};

// Initial Render
renderTable();