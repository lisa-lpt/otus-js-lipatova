// Пользователь вводит текстовую строку. Определить с
// помощью регулярного выражения, является ли
// введённая строка:
// 1.Датой.

const patternDate = /\d{1,2}[\.\/]\d{2}[\.\/]\d{2,4}/;
// 2.Адресом электронной почты.

const patternEmail = /[\da-z\.]+@[\da-z]+\.[a-z]+/;

// 3.*Номером телефона.

const patternPhone = /\+\d[\s\(\-]{0,1}\d{3}[\s\)\-]{0,1}\d{3}[\s\-]{0,1}\d{2}[\s\-]{0,1}\d{2}/;

function DataType(data) {
    if (patternDate.test(input))
        return 'дата'; 
    else if (patternEmail.test(input))
        return 'е-майл';
    else if (patternPhone.test(input))
        return 'телефон';
    else
        return 'не известен';
}

const input = prompt ('Введите дату/емайл/номер телефона');
console.log(DataType(input)); 