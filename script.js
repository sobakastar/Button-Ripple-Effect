const btnEl = document.querySelector(".btn")

btnEl.addEventListener("mouseover", (event) => {
    // определяем точное положение курсора на кнопке
    const x = (event.pageX - btnEl.offsetLeft);
    const y = (event.pageY - btnEl.offsetTop);
    
    btnEl.style.setProperty("--xPos", x + "px")
    btnEl.style.setProperty("--yPos", y + "px")
})