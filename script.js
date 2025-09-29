document.getElementById('image-upload').addEventListener('change', function(event) {
  const file = event.target.files[0];
  const imgElement = document.getElementById('analysis-image');
  const outputDiv = document.getElementById('analysis-output');
  const placeholder = document.getElementById('demo-placeholder');

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      imgElement.src = e.target.result;
      imgElement.style.display = 'block';
      placeholder.style.display = 'none';
    };
    reader.readAsDataURL(file);

    outputDiv.style.display = 'none';
    outputDiv.innerHTML = '<p style="text-align: center; color: var(--primary-color);">Processing image... Calculating features...</p>';
    outputDiv.style.display = 'block';

    setTimeout(() => {
      const bodyLength = (Math.random() * (150 - 100) + 100).toFixed(1);
      const withersHeight = (Math.random() * (135 - 110) + 110).toFixed(1);
      const rumpAngle = (Math.random() * (35 - 15) + 15).toFixed(0);
      const finalScore = (Math.random() * (90 - 75) + 75).toFixed(0);

      outputDiv.innerHTML = `
        <p style="color: var(--primary-color); text-align: center; font-size: 1.2rem; font-weight: 700;">AI Analysis Complete!</p>
        <p>Body Length: <strong>${bodyLength} cm</strong></p>
        <p>Height at Withers: <strong>${withersHeight} cm</strong></p>
        <p>Rump Angle: <strong>${rumpAngle} degrees</strong></p>
        <hr style="border-color: var(--mid-bg); margin: 10px 0;">
        <p style="font-size: 1.3rem;"> ATC Score Generated: <strong style="color: var(--secondary-color);">${finalScore}/100</strong> </p>
        <p style="font-size: 0.9rem; margin-top: 10px; color: var(--light-text);">Status: Data Auto-Recorded to BPA (Simulated)</p>
      `;
    }, 2500);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const stepCards = document.querySelectorAll('.step-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 150);
      }
    });
  }, { threshold: 0.3 });

  stepCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
  });

  const modal = document.getElementById('integrationModal');
  window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }
});
