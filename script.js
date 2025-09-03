document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('admissionForm');
    const submitButton = document.getElementById('submitButton');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (validateForm()) {
            alert('Thank you! Your application has been submitted successfully.');
        } else {
            alert('Please fill out all required fields correctly.');
        }
    });

    function validateForm() {
        let isValid = true;

        const fullName = document.getElementById('fullName');
        if (fullName.value.trim() === '') {
            markAsInvalid(fullName);
            isValid = false;
        } else {
            markAsValid(fullName);
        }

        const dob = document.getElementById('dob');
        if (!dob.value) {
            markAsInvalid(dob);
            isValid = false;
        } else {
            markAsValid(dob);
        }

        const email = document.getElementById('email');
        const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
        if (!emailPattern.test(email.value)) {
            markAsInvalid(email);
            isValid = false;
        } else {
            markAsValid(email);
        }

        return isValid;
    }

    function markAsInvalid(field) {
        field.style.border = '2px solid #e74c3c';
    }

    function markAsValid(field) {
        field.style.border = '1px solid #ccc';
    }
});