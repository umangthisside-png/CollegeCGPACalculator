// Calculator functionality
let courseCount = 1;
let semesterCount = 1;

// Add course row for semester GPA
function addCourse() {
    courseCount++;
    const container = document.getElementById('courses-container');
    const newRow = document.createElement('div');
    newRow.className = 'course-row';
    newRow.innerHTML = `
        <input type="text" class="course-name" placeholder="Course Name" required>
        <input type="number" class="course-credits" placeholder="Credits" min="1" max="10" required>
        <select class="course-grade" required>
            <option value="">Select Grade</option>
            <option value="4.0">A+ (4.0)</option>
            <option value="4.0">A (4.0)</option>
            <option value="3.7">A- (3.7)</option>
            <option value="3.3">B+ (3.3)</option>
            <option value="3.0">B (3.0)</option>
            <option value="2.7">B- (2.7)</option>
            <option value="2.3">C+ (2.3)</option>
            <option value="2.0">C (2.0)</option>
            <option value="1.7">C- (1.7)</option>
            <option value="1.3">D+ (1.3)</option>
            <option value="1.0">D (1.0)</option>
            <option value="0.0">F (0.0)</option>
        </select>
        <button class="remove-course" onclick="removeCourse(this)"><i class="fas fa-times"></i></button>
    `;
    container.appendChild(newRow);
}

// Remove course row
function removeCourse(button) {
    const container = document.getElementById('courses-container');
    if (container.children.length > 1) {
        button.parentElement.remove();
    } else {
        alert('You need at least one course!');
    }
}

// Calculate Semester GPA
function calculateSemesterGPA() {
    const courseRows = document.querySelectorAll('.course-row');
    let totalCredits = 0;
    let totalGradePoints = 0;

    let isValid = true;
    courseRows.forEach(row => {
        const credits = parseFloat(row.querySelector('.course-credits').value);
        const grade = parseFloat(row.querySelector('.course-grade').value);

        if (!credits || isNaN(credits) || credits <= 0) {
            isValid = false;
            row.querySelector('.course-credits').style.borderColor = 'red';
        } else {
            row.querySelector('.course-credits').style.borderColor = '';
        }

        if (grade === '' || isNaN(grade)) {
            isValid = false;
            row.querySelector('.course-grade').style.borderColor = 'red';
        } else {
            row.querySelector('.course-grade').style.borderColor = '';
        }

        if (isValid && credits && grade !== '') {
            totalCredits += credits;
            totalGradePoints += (credits * grade);
        }
    });

    if (!isValid) {
        alert('Please fill in all fields correctly!');
        return;
    }

    if (totalCredits === 0) {
        alert('Please add at least one course with valid data!');
        return;
    }

    const gpa = (totalGradePoints / totalCredits).toFixed(2);

    // Display results
    document.getElementById('total-credits').textContent = totalCredits;
    document.getElementById('total-points').textContent = totalGradePoints.toFixed(2);
    document.getElementById('semester-gpa').textContent = gpa;
    document.getElementById('semester-result').style.display = 'block';

    // Scroll to result
    document.getElementById('semester-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Clear semester GPA calculator
function clearSemester() {
    const container = document.getElementById('courses-container');
    container.innerHTML = `
        <div class="course-row">
            <input type="text" class="course-name" placeholder="Course Name" required>
            <input type="number" class="course-credits" placeholder="Credits" min="1" max="10" required>
            <select class="course-grade" required>
                <option value="">Select Grade</option>
                <option value="4.0">A+ (4.0)</option>
                <option value="4.0">A (4.0)</option>
                <option value="3.7">A- (3.7)</option>
                <option value="3.3">B+ (3.3)</option>
                <option value="3.0">B (3.0)</option>
                <option value="2.7">B- (2.7)</option>
                <option value="2.3">C+ (2.3)</option>
                <option value="2.0">C (2.0)</option>
                <option value="1.7">C- (1.7)</option>
                <option value="1.3">D+ (1.3)</option>
                <option value="1.0">D (1.0)</option>
                <option value="0.0">F (0.0)</option>
            </select>
            <button class="remove-course" onclick="removeCourse(this)"><i class="fas fa-times"></i></button>
        </div>
    `;
    document.getElementById('semester-result').style.display = 'none';
    courseCount = 1;
}

// Add semester row for CGPA
function addSemester() {
    semesterCount++;
    const container = document.getElementById('semesters-container');
    const newRow = document.createElement('div');
    newRow.className = 'semester-row';
    newRow.innerHTML = `
        <h4>Semester ${semesterCount}</h4>
        <div class="semester-inputs">
            <input type="number" class="semester-gpa" placeholder="GPA" min="0" max="4" step="0.01" required>
            <input type="number" class="semester-credits" placeholder="Credits" min="1" required>
            <button class="remove-semester" onclick="removeSemester(this)"><i class="fas fa-times"></i></button>
        </div>
    `;
    container.appendChild(newRow);
}

// Remove semester row
function removeSemester(button) {
    const container = document.getElementById('semesters-container');
    if (container.children.length > 1) {
        button.closest('.semester-row').remove();
        // Renumber semesters
        const semesters = container.querySelectorAll('.semester-row');
        semesters.forEach((semester, index) => {
            semester.querySelector('h4').textContent = `Semester ${index + 1}`;
        });
        semesterCount = semesters.length;
    } else {
        alert('You need at least one semester!');
    }
}

// Calculate CGPA
function calculateCGPA() {
    const semesterRows = document.querySelectorAll('.semester-row');
    let totalCredits = 0;
    let totalGradePoints = 0;

    let isValid = true;
    semesterRows.forEach(row => {
        const gpa = parseFloat(row.querySelector('.semester-gpa').value);
        const credits = parseFloat(row.querySelector('.semester-credits').value);

        if (!gpa || isNaN(gpa) || gpa < 0 || gpa > 4) {
            isValid = false;
            row.querySelector('.semester-gpa').style.borderColor = 'red';
        } else {
            row.querySelector('.semester-gpa').style.borderColor = '';
        }

        if (!credits || isNaN(credits) || credits <= 0) {
            isValid = false;
            row.querySelector('.semester-credits').style.borderColor = 'red';
        } else {
            row.querySelector('.semester-credits').style.borderColor = '';
        }

        if (isValid && gpa && credits) {
            totalCredits += credits;
            totalGradePoints += (credits * gpa);
        }
    });

    if (!isValid) {
        alert('Please fill in all fields correctly! GPA should be between 0 and 4.');
        return;
    }

    if (totalCredits === 0) {
        alert('Please add at least one semester with valid data!');
        return;
    }

    const cgpa = (totalGradePoints / totalCredits).toFixed(2);

    // Display results
    document.getElementById('cgpa-total-credits').textContent = totalCredits;
    document.getElementById('cgpa-total-points').textContent = totalGradePoints.toFixed(2);
    document.getElementById('cgpa-value').textContent = cgpa;
    document.getElementById('cgpa-result').style.display = 'block';

    // Scroll to result
    document.getElementById('cgpa-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Clear CGPA calculator
function clearCGPA() {
    const container = document.getElementById('semesters-container');
    container.innerHTML = `
        <div class="semester-row">
            <h4>Semester 1</h4>
            <div class="semester-inputs">
                <input type="number" class="semester-gpa" placeholder="GPA" min="0" max="4" step="0.01" required>
                <input type="number" class="semester-credits" placeholder="Credits" min="1" required>
                <button class="remove-semester" onclick="removeSemester(this)"><i class="fas fa-times"></i></button>
            </div>
        </div>
    `;
    document.getElementById('cgpa-result').style.display = 'none';
    semesterCount = 1;
}

// Tab switching functionality
document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.calculator-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
});

