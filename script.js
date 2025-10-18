document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const pickup = document.getElementById("pickup").value;
  const dropoff = document.getElementById("dropoff").value;
  const date = document.getElementById("date").value;

  if (pickup && dropoff && date) {
    alert(`🚗 Booking Confirmed!\nFrom: ${pickup}\nTo: ${dropoff}\nDate: ${date}`);
    document.getElementById("bookingForm").reset();
  } else {
    alert("⚠️ Please fill in all fields!");
  }
});
<script>
  const slides = document.querySelectorAll('.slide');
  const next = document.querySelector('.next');
  const prev = document.querySelector('.prev');
  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, n) => {
      slide.classList.toggle('active', n === i);
    });
  }

  next.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  prev.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });

  // Auto-slide every 4 seconds
  setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 4000);
</script>
// Car Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const totalSlides = slides.length;

  // Next slide function
  function nextSlide() {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + 1) % totalSlides;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  // Previous slide function
  function prevSlide() {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  // Go to specific slide
  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = n;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  // Event listeners
  document.querySelector('.next').addEventListener('click', nextSlide);
  document.querySelector('.prev').addEventListener('click', prevSlide);

  // Dot click events
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
    });
  });

  // Auto slide every 5 seconds
  setInterval(nextSlide, 5000);
});