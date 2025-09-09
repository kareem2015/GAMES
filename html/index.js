  const listTage = document.querySelector("nav#mobileScren .list")
  console.log(listTage)
  listTage.addEventListener("click", () => {
    console.log(this)
    listTage.classList.toggle("open")
  })
