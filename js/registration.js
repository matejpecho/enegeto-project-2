/**
 * Resets the visuals of a form element by removing validation classes
 *
 * @param {HTMLElement} element Input element to reset
 */
function resetFormElement(element) {
  element.classList.remove("match");
  element.classList.remove("match-error");
}

/**
 * Updates visual state of an element by toggling CSS classes - matching or not
 *
 * @param {HTMLElement} element Input element to validate
 * @param {boolean} isValid Indicates whether the input value is valid
 */

function inputValidation(element, isValid) {
  element.classList.toggle("match", isValid);
  element.classList.toggle("match-error", !isValid);
}

/**
 * Validates if two password inputs are matching and updates visual state - if valid or not
 *
 * @param {HTMLInputElement} password Password input element
 * @param {HTMLInputElement} confirmPassword Confirm password input element
 */
function validatePassword(password, confirmPassword) {
  if (password.value === "" && confirmPassword.value === "") {
    // Both inputs are empty - reset visual state
    resetFormElement(password);
    resetFormElement(confirmPassword);
    return false;
  }
  const isMatch = password.value === confirmPassword.value; // Check if passwords match

  // Update visual state for both inputs
  inputValidation(password, isMatch);
  inputValidation(confirmPassword, isMatch);

  return isMatch; // Return whether passwords match
}

/**
 * Validates the format of an email input value and updates visual state - if valid or not.
 *
 * @param {HTMLInputElement} emailInput Email input element
 */
function validateEmail(emailInput) {
  if (emailInput.value === "") {
    // Input is empty - reset visual state
    resetFormElement(emailInput);
    return false;
  }
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex pattern
  const isMatch = regex.test(emailInput.value); // Test email format
  inputValidation(emailInput, isMatch); // Update visual state

  return isMatch; // Return whether email format is valid
}
