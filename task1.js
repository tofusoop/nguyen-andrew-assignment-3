/*    JavaScript 7th Edition
      Chapter 6
      Project 06-01

      Project to validate a form used for setting up a new account
      Author: Andrew Nguyen
      Date:   7/27/2026

      Filename: task1.js
*/

const submitButton = document.getElementById("submitButton");
const pwd = document.getElementById("pwd");
const pwd2 = document.getElementById("pwd2");

submitButton.addEventListener("click", function(event) {

    pwd.setCustomValidity("");
    pwd2.setCustomValidity("");

    if (!pwd.checkValidity()) {
        pwd.setCustomValidity("Your password must be at least 8 characters with at least one letter and one number");
    } else if (pwd.value !== pwd2.value) {
        pwd2.setCustomValidity("Your passwords must match");
    }

    if (!pwd.checkValidity()) {
        event.preventDefault();
        pwd.reportValidity();
    } else if (!pwd2.checkValidity()) {
        event.preventDefault();
        pwd2.reportValidity();
    }
});