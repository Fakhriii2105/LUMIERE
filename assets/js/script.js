const burger = document.getElementById("burger");
  const megaMenu = document.getElementById("megaMenu");
  const menuLinks = document.querySelectorAll(".menu-content a");
  const menuImage = document.getElementById("menuImage");

  burger.addEventListener("click", () => {
    megaMenu.classList.toggle("active");
    burger.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
  });

  const images = {
    story: "assets/img/story.jpg",
    location: "assets/img/location.jpeg",
    experiences: "assets/img/experiences.jpg",
    team: "assets/img/team.jpg"
  };

  menuLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
      const key = link.getAttribute("data-image");
      menuImage.style.opacity = 0;
      setTimeout(() => {
        menuImage.src = images[key];
        menuImage.style.opacity = 1;
      }, 200);
    });
  });

  const heroTitle = document.getElementById("heroTitle");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const maxScroll = 500; // batas grow
    
    let scale = 1 + (scrollY / maxScroll);

    if (scale > 2) scale = 2; // max grow biar ga lebay

    heroTitle.style.transform = `scale(${scale})`;
  });

  const philosophy = document.getElementById("philosophy");
  const container = document.querySelector(".philosophy-container");
  const line1 = document.querySelector(".philo-line-1");
  const line2 = document.querySelector(".philo-line-2");

  window.addEventListener("scroll", () => {

    const rect = philosophy.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const progress = 1 - (rect.top / windowHeight);

    let scale = 2 - progress;
    if (scale < 1) scale = 1;
    if (scale > 2) scale = 2;

    line1.style.transform = `scale(${scale})`;

    const line1Rect = line1.getBoundingClientRect();
    const line1Center = line1Rect.top + (line1Rect.height / 2);

    if (line1Center <= windowHeight * 0.5) {
      line2.classList.add("visible");
      container.classList.add("stop-sticky");
    } else {
      line2.classList.remove("visible");
      container.classList.remove("stop-sticky");
    }

  });

  const gallerySection = document.querySelector(".gallery-section");
  const wrapper = document.querySelector(".gallery-wrapper");
  const track = document.querySelector(".gallery-track");
  const label = document.querySelector(".gallery-label h2");

  window.addEventListener("scroll", () => {

    const rect = gallerySection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top <= 0 && rect.bottom >= windowHeight) {

      const progress = Math.abs(rect.top) / (gallerySection.offsetHeight - windowHeight);

      // 🔥 HITUNG BERDASARKAN WRAPPER
      const visibleWidth = wrapper.offsetWidth - wrapper.querySelector(".gallery-label").offsetWidth;
      const maxMove = track.scrollWidth - visibleWidth;

      track.style.transform = `translateX(-${progress * maxMove}px)`;

      // Fade text
      label.style.opacity = 1 - progress * 2;
      label.style.transform = `translateX(-${progress * 100}px)`;
    }

  });

  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      } else {
        entry.target.classList.remove("active"); 
        // kalau mau sekali saja muncul, hapus baris ini
      }
    });
  }, {
    threshold: 0.2
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });

  const items = document.querySelectorAll(".exp-item");
  const bg = document.querySelector(".exp-bg");

  items.forEach(item => {
    item.addEventListener("mouseenter", () => {
      const img = item.getAttribute("data-img");
      bg.style.backgroundImage = `url(${img})`;
      bg.classList.add("active");
    });

    item.addEventListener("mouseleave", () => {
      bg.classList.remove("active");
    });
  });