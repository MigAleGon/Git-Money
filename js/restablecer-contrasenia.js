// recoge todo lo que hay despues de ? en el enlace, incluyendo el ?
const tokenURL = window.location.search
const tokenParametro = new URLSearchParams(tokenURL)
const boton = document.getElementById("boton-contrasenia")
const token = tokenParametro.get("token")
const aviso = document.getElementById("aviso")

if (token === null || token === "") {
    boton.disabled = true
    aviso.textContent = "El enlace de recuperación está incompleto"
}

boton.addEventListener("submit", function(){
    boton.preventDefault()
})