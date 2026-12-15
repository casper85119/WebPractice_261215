const btnPlusOne = document.querySelector('#btn-plus-one');
const counter = document.querySelector('#counter');
let count = 0;

btnPlusOne.addEventListener('click', () => {
    if (btnPlusOne && counter) {
        counter.textContent = count += 1;
    }
});