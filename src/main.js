import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const paper = document.getElementById('paper');
  const paperContainer = document.getElementById('paper-container');
  const background = document.getElementById('background');
  const mainContent = document.getElementById('main-content');
  const contentItems = document.querySelectorAll('.content-item');

  if (paper) {
    paper.addEventListener('click', () => {
      // 1. Fade out the paper
      paperContainer.classList.add('opacity-0', 'scale-95', 'pointer-events-none');

      // 2. Unblur the background
      background.classList.remove('blur-md', 'scale-105');

      // 3. Show main content
      mainContent.classList.remove('hidden');
      // Small delay to allow display:flex to apply before opacity transition
      setTimeout(() => {
        mainContent.classList.remove('opacity-0');

        // Animate items in
        contentItems.forEach(item => {
          item.classList.remove('opacity-0', 'translate-y-4');
        });
      }, 300);
    });
  }
});
