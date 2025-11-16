class Slider {
  selectors = {
    slider: '[data-ja-slider]',
    btnLeft: '[data-js-slider-button-switch-left]',
    btnRight: '[data-js-slider-button-switch-right]',
    sliderContent: '[data-js-slider-content]',
    sliderContentImage: '[data-js-slider-content-image]',
    pagination: '[data-js-slider-pagination]',
    paginationCircle: '[data-js-slider-pagination-circle]',
  }

  constructor() {
    this.slider = document.querySelector(this.selectors.slider)
    this.btnLeft = this.slider.querySelector(this.selectors.btnLeft)
    this.btnRight = this.slider.querySelector(this.selectors.btnRight)
    this.sliderImages = this.slider.querySelectorAll(this.selectors.sliderContentImage)
    this.paginationCircles = this.slider.querySelectorAll(this.selectors.paginationCircle)
    this.paginationCircle = this.slider.querySelector(this.selectors.paginationCircle)
    this.onClick()
  }

  hideSlide(currentSlide) {
    this.sliderImages[currentSlide].classList.remove('is-showed')
    this.paginationCircles[currentSlide].classList.remove('is-painted')
  }

  showSlide(currentSlide) {
    this.sliderImages[currentSlide].classList.add('is-showed')
    this.paginationCircles[currentSlide].classList.add('is-painted')
  }

  onClick() {
    let currentSlide = 0;

    this.slider.addEventListener('click', (event) => {
      if (event.target === this.btnLeft) {
        this.hideSlide(currentSlide)
        currentSlide--;

        if(currentSlide < 0) {
          currentSlide = this.sliderImages.length - 1
        }

        this.showSlide(currentSlide)
      }

      if (event.target === this.btnRight) {
        this.hideSlide(currentSlide)
        currentSlide++;

        if(currentSlide > this.sliderImages.length - 1) {
          currentSlide = 0
        }

        this.showSlide(currentSlide)
      }
    })

    this.paginationCircles.forEach((circle, index) => {
      circle.addEventListener('click', () => {
        this.hideSlide(currentSlide)
        this.showSlide(index)

        currentSlide = index
      })
    })
  }
}

export default Slider