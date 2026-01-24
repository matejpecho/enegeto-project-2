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
  const isMatch = password.value === confirmPassword.value; // Check if passwords match

  // Update visual state for both inputs
  inputValidation(password, isMatch);
  inputValidation(confirmPassword, isMatch);
}

/**
 * Validates the format of an email input value and updates visual state - if valid or not.
 *
 * @param {HTMLInputElement} emailInput Email input element
 */
function validateEmail(emailInput) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex pattern
  const isMatch = regex.test(emailInput.value); // Test email format
  inputValidation(emailInput, isMatch); // Update visual state
}
