// Task 6: Comprehensive structural comments added across elements

// DOM Element References
const registrationForm = document.getElementById('registrationForm');
const fieldsToValidate = document.querySelectorAll('.validate-field');
const studentCardsContainer = document.getElementById('studentCardsContainer');
const noDataMessage = document.getElementById('noDataMessage');
const themeToggleBtn = document.getElementById('themeToggleBtn');

// --- Function 1: Form Empty Fields Validator (Task 4 & Task 5 Requirement) ---
function validateForm() {
    let isValid = true;

    // 1 Loop Requirement: Checks structural validity dynamically per input element
    for (const field of fieldsToValidate) {
        const errorSpan = document.getElementById(`${field.id}Error`);
        
        if (field.value.trim() === "") {
            errorSpan.textContent = `Please complete the ${field.id} field.`;
            field.style.borderColor = "#e74c3c";
            isValid = false;
        } else {
            errorSpan.textContent = "";
            field.style.borderColor = "";
        }
    }
    return isValid;
}

// --- Function 2: UI Sync & Template Constructor (Task 3 & Task 5 Requirement) ---
function displayStudentData(name, email, course, city) {
    // Hide default text when data arrives
    noDataMessage.style.display = 'none';

    // Establish default badge configuration elements
    let badgeColor = "#7f8c8d"; 

    // 1 Switch Statement Requirement: Sets custom badge color based on chosen Course tracking
    switch (course) {
        case "Full Stack Web Dev":
            badgeColor = "#2980b9"; // Blue
            break;
        case "Data Science":
            badgeColor = "#8e44ad"; // Purple
            break;
        case "Computer Architecture":
            badgeColor = "#d35400"; // Orange
            break;
        default:
            badgeColor = "#7f8c8d";
    }

    // Generate new individual card template components dynamically
    const card = document.createElement('div');
    card.className = 'student-card';
    card.innerHTML = `
        <h4>${name}</h4>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><span class="tag" style="background-color: ${badgeColor}">${course}</span></p>
    `;

    // Append output into parent UI view panel container
    studentCardsContainer.appendChild(card);
}

// --- Event 1: Form Submission Process Handling (Task 5 Requirement) ---
registrationForm.addEventListener('submit', function(event) {
    // Blocks page from triggering structural browser refreshes
    event.preventDefault();

    // Verify empty conditions match structural parameters
    if (validateForm()) {
        const nameVal = document.getElementById('fullName').value;
        const emailVal = document.getElementById('email').value;
        const courseVal = document.getElementById('course').value;
        const cityVal = document.getElementById('city').value;

        // Populate content structure inside display component panel
        displayStudentData(nameVal, emailVal, courseVal, cityVal);

        // Reset inputs smoothly after data injection
        registrationForm.reset();
    }
});

// --- Event 2: Dark Mode Theme Toggle Management (Task 5 & Task 7 Bonus Requirement) ---
themeToggleBtn.addEventListener('click', function() {
    // Toggle active conditional properties directly against document body mapping
    document.body.classList.toggle('dark-theme');

    // Alternate text labels matching state parameters
    if (document.body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = "Toggle Light Mode";
    } else {
        themeToggleBtn.textContent = "Toggle Dark Mode";
    }
});

// Optional cleaner for inline styles if manual reset runs
registrationForm.addEventListener('reset', () => {
    for (const field of fieldsToValidate) {
        const errorSpan = document.getElementById(`${field.id}Error`);
        errorSpan.textContent = "";
        field.style.borderColor = "";
    }
});