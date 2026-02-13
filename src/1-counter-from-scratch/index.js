const button = document.querySelector('#increase');
let count = 0;
button.addEventListener('click', () => {
    counter.textContent = count;
    count++;
}) 

const buttonReset = document.querySelector('#reset');
buttonReset.addEventListener('click', () => {
    count = 0
    counter.textContent = count
})