
"use strict";
import { initExplorer } from "./js/filters.js";
import { initTimeMachine } from "./js/time-machine.js";
import { initMuseum } from "./js/museum.js";
import { initQuiz } from "./js/quiz.js";
import { initValidation } from "./js/validation.js";

document.addEventListener("DOMContentLoaded", () => {

    initExplorer();
    initTimeMachine();
    initMuseum();
    initQuiz();
    initValidation();
    console.log(
        "Dino Time Machine initialized successfully."
    );
});
