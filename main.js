const n = +prompt('Введите количество кубиков');
let colors = ['red', 'black', 'green'];

for (let i = 1; i <= n; i++) {
  let block = document.createElement('div');
  block.className = 'block';
  block.style.backgroundColor = colors[(i - 1) % 3];
  block.innerText = i;
  document.body.appendChild(block);
}