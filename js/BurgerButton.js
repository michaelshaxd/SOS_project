class BurgerButton {
  constructor() {
    this.burgerElement = document.querySelector(".burger");
    this.overlayElement = document.querySelector(".overlay");
    this.onBurgerButtonClick()
  }

  onBurgerButtonClick() {
    this.burgerElement.addEventListener("click", () => {
      this.overlayElement.classList.toggle("overlay-is-active");
      this.burgerElement.classList.toggle("burger-is-active");
    })
  }
}

export default BurgerButton


