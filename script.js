// -------------------------
// Grade Mapping
// -------------------------
function gradeFromMark(mark) {
    if (mark >= 90) return { grade: "A+", point: 4.0 };
    if (mark >= 80) return { grade: "A", point: 4.0 };
    if (mark >= 70) return { grade: "B", point: 3.0 };
    if (mark >= 60) return { grade: "C", point: 2.0 };
    if (mark >= 50) return { grade: "D", point: 1.0 };
    return { grade: "F", point: 0.0 };
}

// -------------------------
// DOM Elements
// -------------------------
const subjectList = document.getElementById("subjectList");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const resetSubjectsBtn = document.getElementById("resetSubjectsBtn");
const calculateBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");

// Result Elements
const rcName = document.getElementById("rcName");
const rcClass = document.getElementById("rcClass");
const rcBadge = document.getElementById("rcBadge");
const scoreList = document.getElementById("scoreList");
const rcTotal = document.getElementById("rcTotal");
const rcMax = document.getElementById("rcMax");
const rcPercentage = document.getElementById("rcPercentage");
const rcGPA = document.getElementById("rcGPA");
const rcOverallGrade = document.getElementById("rcOverallGrade");

// -------------------------
// Create Subject Row
// -------------------------
function createSubjectRow(name = "", marks = "") {
    const row = document.createElement("div");
    row.className = "subject-row";

    row.innerHTML = `
        <input type="text" placeholder="Subject" value="${name}">
        <input type="number" min="0" max="100" placeholder="Marks" value="${marks}">
        <button type="button" onclick="this.parentElement.remove()">✖</button>
    `;

    return row;
}

// -------------------------
// Initialize Default Subjects
// -------------------------
function initSubjects() {
    subjectList.innerHTML = "";
    ["Maths", "Physics", "Chemistry", "Computer"].forEach(sub =>
        subjectList.appendChild(createSubjectRow(sub, ""))
    );
}

// -------------------------
// Clear Result
// -------------------------
function clearResult() {
    rcName.textContent = "Student Name";
    rcClass.textContent = "Class / Roll";
    rcBadge.textContent = "—";
    scoreList.innerHTML = "";
    rcTotal.textContent = "0";
    rcMax.textContent = "0";
    rcPercentage.textContent = "0%";
    rcGPA.textContent = "0.00";
    rcOverallGrade.textContent = "—";
}

// -------------------------
// Calculate Report
// -------------------------
calculateBtn.onclick = () => {

    const name = document.getElementById("studentName").value.trim();
    const className = document.getElementById("studentClass").value.trim();
    const roll = document.getElementById("studentRoll").value.trim();

    const rows = [...subjectList.children];
    if (rows.length === 0) return alert("Add at least one subject!");

    let totalMarks = 0;
    let totalPoints = 0;

    scoreList.innerHTML = "";

    rows.forEach((row) => {
        const inputs = row.querySelectorAll("input");
        const subject = inputs[0].value.trim();
        const marks = Number(inputs[1].value);

        if (!subject) return alert("Enter all subject names!");
        if (isNaN(marks) || marks < 0 || marks > 100)
            return alert("Marks must be between 0 and 100!");

        const g = gradeFromMark(marks);

        totalMarks += marks;
        totalPoints += g.point;

        const line = document.createElement("div");
        line.className = "score-line";
        line.innerHTML = `
            <span>${subject}</span>
            <span>${marks} (${g.grade})</span>
        `;
        scoreList.appendChild(line);
    });

    const maxMarks = rows.length * 100;
    const percentage = (totalMarks / maxMarks) * 100;
    const gpa = totalPoints / rows.length;

    // Overall Grade
    const grade =
        percentage >= 90 ? "A+" :
        percentage >= 80 ? "A" :
        percentage >= 70 ? "B" :
        percentage >= 60 ? "C" :
        percentage >= 50 ? "D" : "F";

    // Update UI
    rcName.textContent = name || "—";
    rcClass.textContent = `${className} • ${roll}`;
    rcBadge.textContent = grade;
    rcBadge.className = "badge grade-" + grade.toLowerCase();

    rcTotal.textContent = totalMarks;
    rcMax.textContent = maxMarks;
    rcPercentage.textContent = percentage.toFixed(2) + "%";
    rcGPA.textContent = gpa.toFixed(2);
    rcOverallGrade.textContent = grade;
};

// -------------------------
// Button Handlers
// -------------------------
addSubjectBtn.onclick = () => subjectList.appendChild(createSubjectRow());
resetSubjectsBtn.onclick = () => initSubjects();
clearBtn.onclick = () => {
    document.getElementById("studentName").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("studentRoll").value = "";
    initSubjects();
    clearResult();
};

// Print
document.getElementById("printBtn").onclick = () => window.print();

// CSV — Optional
document.getElementById("downloadCsvBtn").onclick = () => alert("Coming Soon!");

// JSON — Optional
document.getElementById("downloadJsonBtn").onclick = () => alert("Coming Soon!");

// Start App
initSubjects();
clearResult();
