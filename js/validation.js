/*
Student Names: Asselya Seidillayeva, Arsen Abdykhamed, Nuraiym Nurgali
Student IDs: 240116077, 240116019, 240116064
Course: PED 379 - Web Programming
Section: 04-p
Assignment: Midterm 2 Project
*/
import { dinosaurs } from "./dinosaurs.js";

export function initValidation() {
    const form = document.getElementById("expedition-form");
    const fullName = document.getElementById("full-name");
    const email = document.getElementById("email");
    const age = document.getElementById("age");
    const era = document.getElementById("favorite-era");
    const favoriteDinosaur = document.getElementById("favorite-dinosaur");
    const agreement = document.getElementById("agreement");
    const successBox = document.getElementById("form-success");
    const successTitle = document.getElementById("success-title");
    const successMessage = document.getElementById("success-message");

    // Load dinosaur options
    dinosaurs.forEach(dino => {
        const option = document.createElement("option");
        option.value = dino.name;
        option.textContent = dino.name;
        favoriteDinosaur.appendChild(option);
    });

    // Show and clear validation errors
    function showError(field, errorId, message) {
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = message;
        field.classList.add("invalid");
        field.setAttribute("aria-invalid", "true");
    }

    function clearError(field, errorId) {
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = "";
        field.classList.remove("invalid");
        field.setAttribute("aria-invalid", "false");
    }

    // Validate full name
    function validateName() {
        const value = fullName.value.trim();
        const namePattern = /^[\p{L}\p{M} .'-]+$/u;

        if (value === "") {
            showError(fullName, "name-error", "Please enter your full name.");
            return false;
        }

        const letters = value.match(/\p{L}/gu) || [];

        if (letters.length < 2) {
            showError(fullName, "name-error", "Name must contain at least 2 letters.");
            return false;
        }

        if (!namePattern.test(value)) {
            showError(fullName, "name-error", "Please enter a valid name without numbers.");
            return false;
        }

        clearError(fullName, "name-error");
        return true;
    }

    // Validate email
    function validateEmail() {
        const value = email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {
            showError(email, "email-error", "Please enter your email address.");
            return false;
        }

        if (!emailPattern.test(value)) {
            showError(email, "email-error", "Please enter a valid email address.");
            return false;
        }

        clearError(email, "email-error");
        return true;
    }

    // Validate age
    function validateAge() {
        const allowedAges = ["under13", "13-17", "18-25", "26-35", "36plus"];

        if (!allowedAges.includes(age.value)) {
            showError(age, "age-error", "Please select your age.");
            return false;
        }

        clearError(age, "age-error");
        return true;
    }

    // Validate favorite era
    function validateEra() {
        const allowedEras = ["Triassic", "Jurassic", "Cretaceous"];

        if (!allowedEras.includes(era.value)) {
            showError(era, "era-error", "Please choose your favorite era.");
            return false;
        }

        clearError(era, "era-error");
        return true;
    }

    // Validate favorite dinosaur
    function validateDinosaur() {
        const isValid = dinosaurs.some(dino => {
            return dino.name === favoriteDinosaur.value;
        });

        if (!isValid) {
            showError(favoriteDinosaur, "dinosaur-error", "Please choose your favorite creature.");
            return false;
        }

        clearError(favoriteDinosaur, "dinosaur-error");
        return true;
    }

    // Validate agreement
    function validateAgreement() {
        if (!agreement.checked) {
            showError(agreement, "agreement-error", "Please accept the agreement to continue.");
            return false;
        }

        clearError(agreement, "agreement-error");
        return true;
    }

    // Real-time validation
    fullName.addEventListener("blur", validateName);
    email.addEventListener("blur", validateEmail);

    fullName.addEventListener("input", () => {
        if (fullName.classList.contains("invalid")) {
            validateName();
        }
    });

    email.addEventListener("input", () => {
        if (email.classList.contains("invalid")) {
            validateEmail();
        }
    });

    age.addEventListener("change", validateAge);
    era.addEventListener("change", validateEra);
    favoriteDinosaur.addEventListener("change", validateDinosaur);
    agreement.addEventListener("change", validateAgreement);

    // Hide success message after editing
    form.addEventListener("input", () => {
        successBox.hidden = true;
    });

    form.addEventListener("change", () => {
        successBox.hidden = true;
    });

    // Form submission
    form.addEventListener("submit", event => {
        event.preventDefault();
        successBox.hidden = true;

        const nameValid = validateName();
        const emailValid = validateEmail();
        const ageValid = validateAge();
        const eraValid = validateEra();
        const dinosaurValid = validateDinosaur();
        const agreementValid = validateAgreement();

        const isFormValid =
            nameValid &&
            emailValid &&
            ageValid &&
            eraValid &&
            dinosaurValid &&
            agreementValid;

        if (!isFormValid) {
            const firstInvalid = form.querySelector(".invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;
        }

        const explorerName = fullName.value.trim();
        const selectedEra = era.value;
        const selectedDinosaur = favoriteDinosaur.value;

        // Display success message
        successTitle.textContent = `Welcome, ${explorerName}!`;

        successMessage.textContent =
            `Your adventure begins in the ${selectedEra} period.
            Get ready to discover more about ${selectedDinosaur}!`;

        successBox.hidden = false;
        form.reset();
    });
}
