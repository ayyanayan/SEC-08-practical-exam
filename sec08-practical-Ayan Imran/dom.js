let title = document.getElementById("title")
let changeBtn = document.getElementById("changeBtn")
let msg = document.getElementById("msg")
let nameInput = document.getElementById("nameInput")
let greetBtn = document.getElementById("greetBtn")
let greetp = document.getElementById("greetp")

changeBtn.addEventListener("click", function show1h() {
    title.innerText = "Welcome to Web Development."
    title.style.color = "blue"
    msg.innerText = "Button clicked!"
})

greetBtn.addEventListener("click", function Greet() {
    greetp.innerText = "Hello " + nameInput.value
})

let modeBtn = document.getElementById("modeBtn")
let body = document.getElementById("body")

modeBtn.addEventListener("click", function darkMode() {
    body.classList.toggle("lightmode")
})