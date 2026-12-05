function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")
  const img = document.querySelector("#profile img")
  if (html.classList.contains("light")) {
    img.setAttribute("src", "/assets/Cowboy_Clipes_112x111.png")
  } else {
    img.setAttribute("src", "/assets/CowboyClipes_112x111.png")
  }
}
