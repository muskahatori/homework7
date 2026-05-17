const n = +prompt('Введите количество кубиков');


function getColor(i) {
  const remainder = (i - 1) % 3;
  if (remainder === 0) {
    return 'red';
  } else if (remainder === 1) {
    return 'black';
  } else {
    return 'green';
  }
}


function createBlock(number, color) {
  console.log(`Кубик №${number} — цвет: ${color}`);
}


for (let i = 1; i <= n; i++) {
  const color = getColor(i);
  createBlock(i, color);
}
