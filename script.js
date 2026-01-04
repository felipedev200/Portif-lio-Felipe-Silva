// Menu Toggle (Mobile)
const menuToggle = document.querySelector(".menu-toggle")
const menu = document.querySelector(".menu")
const menuLinks = document.querySelectorAll(".menu-link")

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  menu.classList.toggle("active")
})

// Fechar menu ao clicar nos links
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active")
    menu.classList.remove("active")
  })
})

// Intersection Observer para animações de entrada
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observar todos os elementos com animação
document.querySelectorAll(".fade-in, .fade-in-up").forEach((el) => {
  observer.observe(el)
})

// Função para enviar mensagem via WhatsApp
function enviarWhats(event) {
  event.preventDefault()

  const nome = document.getElementById("nome").value
  const mensagem = document.getElementById("mensagem").value
  const telefone = "5588988620275"

  const texto = `Olá! Me chamo ${nome}. ${mensagem}`
  const msg = encodeURIComponent(texto)

  const url = `https://wa.me/${telefone}?text=${msg}`
  window.open(url, "_blank")
}

// Adicionar event listener ao formulário
const formulario = document.getElementById("formulario-contato")
if (formulario) {
  formulario.addEventListener("submit", enviarWhats)
}

// Efeito de scroll na navbar
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navegacao")
  if (window.scrollY > 100) {
    nav.classList.add("scrolled")
  } else {
    nav.classList.remove("scrolled")
  }
})
