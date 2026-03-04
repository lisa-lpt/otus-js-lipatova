// 1.В переменных a и b хранятся числа. Написать
// программу, которая выводит в консоль произведение
// и сумму этих чисел.
 

const a = 5;
const b = 7;
console.log(a * b);
console.log(a + b);

// 2.В двух переменных хранятся строки символов.
// Написать программу, которая выведет в консоль
// суммарное количество символов в обоих строках.


const first = 'John';
const second = 'Smith';
const totalLength = first.length + second.length;
console.log(totalLength);

// 3.*Написать программу, которая запрашивает у
// пользователя ввод трёхзначного числа, а потом
// выводит в консоль сумму цифр введённого числа.

// digits 321
const num = prompt('Enter the number: ');
const digit3 = num % 10;
const digit1 = (num - num % 100)/100;
const digit2 = (num - digit1 * 100 - digit3)/10;
console.log(digit1 + digit2 + digit3);
