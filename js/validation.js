
import { dinosaurs } from "./dinosaurs.js";


export function initValidation() {

    const form =
        document.getElementById("expedition-form");

    const fullName =
        document.getElementById("full-name");

    const email =
        document.getElementById("email");

    const age =
        document.getElementById("age");

    const era =
        document.getElementById("favorite-era");

    const favoriteDinosaur =
        document.getElementById("favorite-dinosaur");

    const agreement =
        document.getElementById("agreement");

    const successBox =
        document.getElementById("form-success");

    const successTitle =
        document.getElementById("success-title");

    const successMessage =
        document.getElementById("success-message");


    // LOAD DINOSAURS INTO SELECT

    dinosaurs.forEach(dino => {

        const option =
            document.createElement("option");

        option.value = dino.name;

        option.textContent = dino.name;

        favoriteDinosaur.appendChild(option);

    });


    // SHOW ERROR MESSAGE

    function showError(field, errorId, message) {

        const errorElement =
            document.getElementById(errorId);

        errorElement.textContent = message;

        field.classList.add("invalid");

        field.setAttribute("aria-invalid", "true");

    }


    // CLEAR ERROR MESSAGE

    function clearError(field, errorId) {

        const errorElement =
            document.getElementById(errorId);

        errorElement.textContent = "";

        field.classList.remove("invalid");

        field.setAttribute("aria-invalid", "false");

    }


    // VALIDATE FULL NAME

    function validateName() {

        const value = fullName.value.trim();

        const namePattern =
            /^[\p{L}\p{M} .'-]+$/u;

        if (value === "") {

            showError(
                fullName,
                "name-error",
                "Please enter your full name."
            );

            return false;

        }

        const letters =
            value.match(/\p{L}/gu) || [];

        if (letters.length < 2) {

            showError(
                fullName,
                "name-error",
                "Name must contain at least 2 letters."
            );

            return false;

        }

        if (!namePattern.test(value)) {

            showError(
                fullName,
                "name-error",
                "Please enter a valid name without numbers."
            );

            return false;

        }

        clearError(fullName, "name-error");

        return true;

    }


    // VALIDATE EMAIL

    function validateEmail() {

        const value = email.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {

            showError(
                email,
                "email-error",
                "Please enter your email address."
            );

            return false;

        }

        if (!emailPattern.test(value)) {

            showError(
                email,
                "email-error",
                "Please enter a valid email address."
            );

            return false;

        }

        clearError(email, "email-error");

        return true;

    }


    // VALIDATE AGE

    function validateAge() {

        const allowedAges = [
            "under13",
            "13-17",
            "18-25",
            "26-35",
            "36plus"
        ];

        if (!allowedAges.includes(age.value)) {

            showError(
                age,
                "age-error",
                "Please select your age."
            );

            return false;

        }

        clearError(age, "age-error");

        return true;

    }


    // VALIDATE FAVORITE ERA

    function validateEra() {

        const allowedEras = [
            "Triassic",
            "Jurassic",
            "Cretaceous"
        ];

        if (!allowedEras.includes(era.value)) {

            showError(
                era,
                "era-error",
                "Please choose your favorite era."
            );

            return false;

        }

        clearError(era, "era-error");

        return true;

    }


    // VALIDATE FAVORITE DINOSAUR

    function validateDinosaur() {

        const isValid = dinosaurs.some(dino => {

            return dino.name === favoriteDinosaur.value;

        });

        if (!isValid) {

            showError(
                favoriteDinosaur,
                "dinosaur-error",
                "Please choose your favorite creature."
            );

            return false;

        }

        clearError(
            favoriteDinosaur,
            "dinosaur-error"
        );

        return true;

    }


    // VALIDATE CHECKBOX

    function validateAgreement() {

        if (!agreement.checked) {

            showError(
                agreement,
                "agreement-error",
                "Please accept the agreement to continue."
            );

            return false;

        }

        clearError(
            agreement,
            "agreement-error"
        );

        return true;

    }


    // REAL-TIME VALIDATION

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

    favoriteDinosaur.addEventListener(
        "change",
        validateDinosaur
    );

    agreement.addEventListener(
        "change",
        validateAgreement
    );


    // HIDE OLD SUCCESS MESSAGE AFTER EDITING

    form.addEventListener("input", () => {

        successBox.hidden = true;

    });

    form.addEventListener("change", () => {

        successBox.hidden = true;

    });


    // FORM SUBMISSION

    form.addEventListener("submit", event => {

        event.preventDefault();

        successBox.hidden = true;


        // VALIDATE ALL FIELDS

        const nameValid = validateName();

        const emailValid = validateEmail();

        const ageValid = validateAge();

        const eraValid = validateEra();

        const dinosaurValid = validateDinosaur();

        const agreementValid = validateAgreement();


        // CHECK ALL RESULTS

        const isFormValid =
            nameValid &&
            emailValid &&
            ageValid &&
            eraValid &&
            dinosaurValid &&
            agreementValid;


        // PREVENT INVALID SUBMISSION

        if (!isFormValid) {

            const firstInvalid =
                form.querySelector(".invalid");

            if (firstInvalid) {

                firstInvalid.focus();

            }

            return;

        }


        // GET VALID FORM DATA

        const explorerName =
            fullName.value.trim();

        const selectedEra =
            era.value;

        const selectedDinosaur =
            favoriteDinosaur.value;


        // DISPLAY SUCCESS MESSAGE

        successTitle.textContent =
            `Welcome, ${explorerName}!`;

        successMessage.textContent =
            `Your adventure begins in the ${selectedEra} period.
             Get ready to discover more about ${selectedDinosaur}!`;

        successBox.hidden = false;


        // RESET THE FORM

        form.reset();

    });

}
