function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  // pegar a tag img
  const img = document.querySelector("#profile img")
  // alternar a imagem
  if (html.classList.contains("light")) {
    img.setAttribute("src", "/assets/CowboyClipes_112x111.png")
  } else {
    img.setAttribute("src", "/assets/cowboy_clipes_112x111.png")
  }
}
