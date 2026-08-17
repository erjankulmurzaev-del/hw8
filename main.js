let num = prompt('Сколько тебе лет?');

if (num === null || num.trim() === '' || isNaN(num)) {
    alert('Напиши число');
} else {
    num = Number(num);

    if (num < 18) {
        alert('Вам доступ запрещён');
    } else if (num <= 60) {
        alert('Добро пожаловать');
    } else {
        alert('Вы слишком взрослый для этого сайта');
    }
}