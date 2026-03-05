// Сверстать страницу и подключить к ней файл со
// скриптом. На странице должны быть три текстовых
// параграфа, поле ввода и кнопка. Напишите скрипт,
// который будет выполнять следующие условия:
// 1.Кнопка скрыта, если в поле ввода нет значения.
// 2.При клике на кнопку добавляется новый параграф,
// содержащий текст из поля ввода.
// 3.*Если параграфов становится больше 5, первый из
// них удаляется.
document.addEventListener('DOMContentLoaded', function(){
  
const input = document.querySelector('.input');
const button = document.querySelector('.button');
const container = document.querySelector('.container');

input.addEventListener('input', function() {
		if (this.value.trim() != "") { 
			button.removeAttribute("hidden");
		} else {
			button.setAttribute("hidden", "hidden");
		}
	});
	
	button.onclick  = function() {
		let inputText = input.value;
		let paragraph = document.createElement('p');
		paragraph.innerHTML = inputText;
		container.prepend(paragraph);

    input.value = "";

		let paragraphsCounter = document.querySelectorAll("p");
		if (paragraphsCounter.length > 5) {
			paragraphsCounter[1].remove();
		}
	};
});