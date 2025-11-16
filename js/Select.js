class Select {
  constructor() {
    this.select = document.querySelector('[data-js-select]')
    this.selectHeader = this.select.querySelector('[data-js-select-header]')
    this.selectBody = this.select.querySelectorAll('[data-js-select-item]')
    this.selectCurrent = this.select.querySelector('[data-js-select-current]')
    this.onSelectHeaderClick()
    this.onSelectBodyClick()
  }

  onSelectHeaderClick() {
    this.selectHeader.addEventListener('click', () => {
      this.select.classList.toggle('is-active');
    })
  }

  onSelectBodyClick() {
    this.selectBody.forEach((element) => {
      element.addEventListener('click', () => {
        this.select.classList.toggle('is-active')
        this.selectCurrent.innerHTML = element.innerHTML
      })
    })
  }
}

export default Select