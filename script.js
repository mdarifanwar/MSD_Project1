console.log('Script loaded - ready for interactivity.');

document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.form-container button');

  forms.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const form = button.closest('.form-container');
      if (!form) return;

      const inputs = form.querySelectorAll('input[required]');
      let valid = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = 'red';
        } else {
          input.style.borderColor = '#ccc';
        }
      });

      if (valid) {
        alert(`${button.textContent} successful (stub). Implement real logic here.`);
      } else {
        alert('Please fill all required fields.');
      }
    });
  });
});
