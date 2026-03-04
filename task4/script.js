// Создайте объект user, содержащий поле name со
// значением ‘John’.
// 1.Запросить у пользователя ввод числа. Записать
// введенное значение в поле age объекта user.

// object
let user = {
  name: 'John',
}

//1.
user.age = +prompt('Введите возраст');


// 2.Создать копию объекта user с именем admin.
// Добавить новому объекту поле role со значением
// ‘admin’.

let admin = Object.assign({}, user);
admin.role = 'admin';

console.log(admin, user);
