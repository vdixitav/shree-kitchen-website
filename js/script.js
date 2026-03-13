// simple smooth scroll for navigation links

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');

    if(targetId === "#") return;

    const targetSection = document.querySelector(targetId);

    if(targetSection){
      targetSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});