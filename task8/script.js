// 1.Запросите у пользователя дату в формате
// ДД.ММ.ГГГГ. Напишите программу, выводящую день
// недели по введённой дате.

function showDay () {
	let days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
	let date = prompt("Введите дату в формате ДД.ММ.ГГГГ")
	date = new Date(date);
	console.log (days[date.getDay()]);
}
showDay();

// 2.Написать программу, которая выводит в консоль
// количество минут, прошедшее с начала сегодняшнего
// дня.

function MinutesFromStart() {
	let now = new Date();
	console.log(now.getHours() * 60 + now.getMinutes());
}
MinutesFromStart();