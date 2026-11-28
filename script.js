"use strict";

let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let opis = document.getElementById("description");
let toggleBtn = document.getElementById("toggle-btn");

toggleBtn.addEventListener("click", function () {

    if (document.body.classList.contains("Admin")) {

        name.textContent = "Twurca";
        opis.textContent = "Twurca gry";
        avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaXGJaovOFPduTp7DZR36LkhyuVSbL2c0462rKXR8W4VzPdRN9zyoT7P0Q&s=10";

        document.body.classList.replace("Admin", "Twurca");

    } 
    
    else if (document.body.classList.contains("Twurca")) {

        name.textContent = "Gracz";
        opis.textContent = "Zwykly gracz";
        avatar.src = "https://kompulsator.pl/media/og/anarchia-gg-minecraft-jak-uzywac-komend-do-teleportu.jpg"
        document.body.classList.replace("Twurca", "Gracz");

    } 
    
    else if (document.body.classList.contains("Gracz")) {

        name.textContent = "Admin";
        opis.textContent = "tryb: Zaufana osoba ktorej wydano adm";
        avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu8-YungQ5JT-hqfl3G2gZ-LUBXpwXd3eqFtX9j7kM4P75cFvtWKdwaz4&s=10";

        document.body.classList.replace("Gracz", "Admin");

    }

});