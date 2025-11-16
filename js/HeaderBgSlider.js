class HeaderBgSlider {
  constructor() {
    this.sliderImages = [
      'url("../images/header/bg1.png")',
      'url("../images/header/bg2.png")',
      'url("../images/header/bg3.png")',
      'url("../images/header/bg4.png")'
    ]
    this.headerSlider = document.querySelector('[data-header-js-slider]')
    this.currentIndex = 0
    this.slider()
  }

  slider() {
    if (this.currentIndex > this.sliderImages.length - 1) {
      this.currentIndex = 0
    }

    this.headerSlider.style.backgroundImage = this.sliderImages[this.currentIndex]
    this.currentIndex++

    setTimeout(() => {
      this.slider()
    }, 5000);
  }
}

export default HeaderBgSlider