function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  const img = document.querySelector("#profile img")

  if (html.classList.contains("light")) {
    // MODO CLARO (antiga / cowboy apontando)
    img.setAttribute("src", "./assets/CowboyClipes_112x111.png")
  } else {
    // MODO ESCURO (nova / com o pôr do sol)
    img.setAttribute("src", "./assets/cowboy_clipes_112x111.png")
  }
}
