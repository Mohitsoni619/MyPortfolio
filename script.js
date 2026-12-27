(function () {
    emailjs.init({
        publicKey: "KVldWUaYcEFzPz9Zn"
    });
})();

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Form submitted!");

    emailjs.sendForm(
        "service_sqzbh8u",
        "template_cw53sep",
        this
    )
    .then(function(response) {
        alert("Email sent successfully!");
        console.log("SUCCESS:", response);
        form.reset();
    })
    .catch(function(error) {
        alert("Email failed: " + error.text);
        console.log("ERROR:", error);
    });
});