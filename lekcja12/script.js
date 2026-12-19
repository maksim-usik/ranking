"use strict";

const btn = document.getElementById("przycisk");
const box = document.getElementById("game-container");
const wynik = document.getElementById("wynik");
const wiadomosc = document.getElementById("msg");

let click = 0;
const wygrana = 67;

function moveButoon(){
    const maxX = box.clientWidth - btn.offsetWidth;
    const maxY = box.clientHeight - btn.offsetHeight;  
    const nowyX = Math.floor(Math.random()*maxX); 
    const nowyY = Math.floor(Math.random()*maxY); 
    btn.style.left = nowyX + "px";
    btn.style.top = nowyY + "px";
}
btn.addEventListener("mouseover", moveButoon);

btn.addEventListener("click", function () {
    click = click + 1;
    wynik.textContent = "Wynik: " + click;
    if (click >= wygrana) {
        wiadomosc.textContent = "Wygrałeś darmowe KFC";
        }});