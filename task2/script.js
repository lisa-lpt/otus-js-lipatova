// 1.В переменных a и b хранятся числа. Вывести в
// консоль наибольшее из них.

const a = 10;
const b = 45;
console.log(a > b ? a : b);


// 2.Запросить у пользователя ввод числа от 1 до 12.
// Вывести в консоль название месяца, соответствующее
// этому числу (1 — январь, 2 — февраль и т.д.)

let month = +prompt('Введите номер месяца: ');
switch (month) {
  case 1: 
   month = 'Январь';
   break;
  case 2:
   month = 'Февраль';
   break;
  case 3:
   month = 'Март';
   break;
  case 4:
   month = 'Апрель';
   break;
  case 5:
   month = 'Май';
   break;
  case 6: 
   month = 'Июнь';
   break;
  case 7: 
   month = 'Июль';
   break;
  case 8: 
   month = 'Август';
   break;
  case 9: 
   month = 'Сентябрь';
   break;
  case 10: 
   month = 'Октябрь';
   break;
  case 11: 
   month = 'Ноябрь';
   break;
  case 12: 
   month = 'Декабрь';
   break;
}
console.log(month);


// *В переменных circle и square хранятся площади круга
// и квадрата соответственно. Написать программу,
// которая определяет, поместится ли круг в квадрат

const circle = 28;
const square = 25;
//диаметр круга
let d = 2 * Math.sqrt(circle / Math.PI);
// сторона квадрата
let c = Math.sqrt(square);
// круг поместиться в квадрате, если его диаметр меньше или равен стороне квадрата 
console.log(d <= c ? 'круг поместится' : 'круг не поместится');