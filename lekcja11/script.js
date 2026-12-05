"use strict";

let form = document.getElementById("formularz");
let result= document.getElementById("result")
form.addEventListener("submit", function(event) {
    event.preventDefault();

    result.innerHTML = "Dziękujemy za wysłanie formularza!";

    form.reset();
});
<img src="zdjecie.jpg" alt="Moje zdjęcie" width="300"></img>