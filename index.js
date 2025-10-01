  // Animate skills bars on scroll
    const bars = document.querySelectorAll('.bar div');
    window.addEventListener('scroll', () => {
      bars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
          bar.style.width = bar.getAttribute('data-width');
          bar.style.transition = 'width 1s ease';
        }
      });
    });

    // Fake form submit
    function sendMessage(event) {
      event.preventDefault();
      alert("Message sent! I'll get back to you soon.");
    }