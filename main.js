// JavaScript for blinking effect
    setInterval(() => {
      const news = document.getElementById('blinker');
      news.style.visibility = (news.style.visibility === 'hidden') ? 'visible' : 'hidden';
    }, 500);





// Scroll animation using Intersection Observer
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});















 


// function showThanks() {
//   const name = document.getElementById("info").value;
//   alert("Thank you, " + name + "! Your message has been submitted.");
//   return false; // Prevent form from actually submitting (for demo)
// }


  window.onload = function() {
    const achievements = [
      "House Building",
      "Evening Tuition",
      "Water Sanitation",
      "Environment",
      "Widow Support",
      "Youth Development"
    ];

    const list = document.getElementById("achievements-list");

    achievements.forEach((item) => {
      let li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
  };












<script>
  // Simple counter animation
  function animateCounter(id, target) {
    let count = 0;
    let speed = Math.ceil(target / 100); // adjust speed
    let interval = setInterval(() => {
      count += speed;
      if (count >= target) {
        count = target;
        clearInterval(interval);
      }
      document.getElementById(id).textContent = count + "+";
    }, 30);
  }

  animateCounter("count1", 200);
  animateCounter("count2", 150);
  animateCounter("count3", 300);
</script>










let slideIndex = 1;
showSlides(slideIndex);

// Manual control
function currentSlide(n) {
  showSlides(slideIndex = n);
}

/








