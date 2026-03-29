function toggleBio(button) {
  const bio = button.nextElementSibling;
  const isOpen = bio.classList.contains('open');

  // Close any other open bios first
  document.querySelectorAll('.bio-content.open').forEach(openBio => {
    if (openBio !== bio) {
      openBio.classList.remove('open');
      const openButton = openBio.previousElementSibling;
      openButton.classList.remove('open');
      openButton.textContent = 'Read bio ';
    }
  });

  bio.classList.toggle('open');
  button.classList.toggle('open');
  button.textContent = isOpen ? 'Read bio ' : 'Close bio ';
}

document.querySelectorAll('.bio-toggle').forEach(button => {
  button.addEventListener('click', function () { toggleBio(this); });
});
