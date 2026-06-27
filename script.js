const buttons = document.querySelectorAll('.button');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    // This script is optional and only for demo behavior.
    console.log(`Button clicked: ${button.textContent.trim()}`);
  });
});
