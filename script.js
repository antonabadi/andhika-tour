document.addEventListener("DOMContentLoaded", function () {

  // BAGIAN 1 — Hamburger menu toggle
  var hamburgerBtn = document.getElementById("hamburger-btn");
  var navbarNav = document.getElementById("navbar-nav");

  if (hamburgerBtn && navbarNav) {
    hamburgerBtn.addEventListener("click", function () {
      navbarNav.classList.toggle("open");
      hamburgerBtn.classList.toggle("active");
    });
  }
  // BAGIAN 2 — Animasi scroll fade-in menggunakan IntersectionObserver
  var cards = document.querySelectorAll(".card");

  if (cards.length > 0) {
    // Tambahkan class awal ke semua card
    for (var i = 0; i < cards.length; i++) {
      cards[i].classList.add("fade-in-hidden");
    }
    var observerOptions = {
      threshold: 0.1
    };

    var observer = new IntersectionObserver(function (entries, observerInstance) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-visible");
          entry.target.classList.remove("fade-in-hidden");
          observerInstance.unobserve(entry.target);
        }
      });
    }, observerOptions);

    for (var j = 0; j < cards.length; j++) {
      observer.observe(cards[j]);
    }
    // BAGIAN 3 — Smooth scroll untuk link anchor
    var anchorLinks = document.querySelectorAll('a[href^="#"]');

    for (var k = 0; k < anchorLinks.length; k++) {
      anchorLinks[k].addEventListener("click", function (event) {
        var href = this.getAttribute("href");
        // Abaikan jika hanya "#" saja
        if (href === "#") return;
        var targetElement = document.querySelector(href);
        if (targetElement) {
          event.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth"
          });
        }
      });
      // BAGIAN 4 — Form validation untuk form dengan id "contact-form"
      var contactForm = document.getElementById("contact-form");

      if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
          event.preventDefault();
          var namaInput = document.getElementById("nama");
          var emailInput = document.getElementById("email");
          var pesanInput = document.getElementById("pesan");

          var nama = namaInput ? namaInput.value.trim() : "";
          var email = emailInput ? emailInput.value.trim() : "";
          var pesan = pesanInput ? pesanInput.value.trim() : "";

          if (nama === "") {
            alert("Nama tidak boleh kosong.");
            return;
          }

          // Validasi sederhana: harus mengandung "@" dan "."
          if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            alert("Format email tidak valid.");
            return;
          }

          if (pesan === "") {
            alert("Pesan tidak boleh kosong.");
            return;
          }

          alert("Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.");
          // Optional: reset form setelah sukses
          // contactForm.reset();
        });
      }

    }
  }
});
