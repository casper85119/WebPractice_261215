const btnPlusOne = document.querySelector('#btn-plus-one');
const counter = document.querySelector('#counter');
let count = 0;

if(btnPlusOne && counter) {
    btnPlusOne.addEventListener('click', () => {
        counter.textContent = count += 1;
    });
}