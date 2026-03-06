// 1.Даны длины трёх сторон треугольника. Определить,
// является ли треугольник прямоугольным.

function CheckRightTriangle(a, b, c){
  [a, b, c] = [a, b, c].sort((a, b) => a - b);
  return (Math.pow(a, 2) + Math.pow(b, 2) + Math.pow(c, 2))
}
CheckRightTriangle(3, 4, 5);

// 2.Пользователь вводит число R. Написать программу,
// которая выведет в консоль длину окружности и
// площадь круга с радиусом R.

function Circumference(r) {
    return 2 * Math.PI * r;
}
function CircleArea(r) {
    return Math.PI * r * r;
}
const R = +prompt('Введите R');
console.log(`Длина окружности ${Circumference(R)}`);
console.log(`Площадь круга ${CircleArea(R)}`);