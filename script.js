document.addEventListener('DOMContentLoaded', () => {
    // 1. Валидация второй формы на чистом JS
    const projectForm = document.getElementById('projectForm');
    const resultBox = document.getElementById('projectResult');

    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('projName');
            const emailInput = document.getElementById('projEmail');
            const budgetInput = document.getElementById('projBudget');
            const dateInput = document.getElementById('projDate');

            const errName = document.getElementById('errProjName');
            const errEmail = document.getElementById('errProjEmail');
            const errBudget = document.getElementById('errProjBudget');
            const errDate = document.getElementById('errProjDate');

            errName.textContent = '';
            errEmail.textContent = '';
            errBudget.textContent = '';
            errDate.textContent = '';

            let isValid = true;

            if (nameInput.value.trim().length < 2) {
                errName.textContent = 'Введите название проекта (минимум 2 символа).';
                isValid = false;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                errEmail.textContent = 'Введите корректный e-mail адрес.';
                isValid = false;
            }

            const budgetValue = Number(budgetInput.value);
            if (!budgetInput.value || isNaN(budgetValue) || budgetValue < 5000) {
                errBudget.textContent = 'Укажите бюджет не менее 5000 рублей.';
                isValid = false;
            }

            if (!dateInput.value) {
                errDate.textContent = 'Выберите желаемую дату запуска проекта.';
                isValid = false;
            }

            if (isValid) {
                const summaryText =
                    `Заявка на расчет принята!\n` +
                    `Проект: ${nameInput.value.trim()}\n` +
                    `E-mail: ${emailInput.value.trim()}\n` +
                    `Бюджет: ${budgetValue} руб.\n` +
                    `Дата запуска: ${dateInput.value}`;

                alert(summaryText);

                resultBox.style.display = 'block';
                resultBox.innerHTML = `
                    <strong>Считанные данные формы:</strong><br>
                    Проект: ${nameInput.value.trim()}<br>
                    E-mail: ${emailInput.value.trim()}<br>
                    Бюджет: ${budgetValue} ₽<br>
                    Желаемая дата: ${dateInput.value}
                `;

                projectForm.reset();
            }
        });
    }

    // 2. Изменение CSS-стилей двух элементов через JavaScript (из ЛР №7)
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        let isHighlighted = false;
        heroTitle.addEventListener('click', () => {
            isHighlighted = !isHighlighted;
            heroTitle.style.color = isHighlighted ? '#ffd429' : '#ffffff';
            heroTitle.style.transform = isHighlighted ? 'scale(1.03)' : 'scale(1)';
        });
    }

    const mainHeader = document.getElementById('mainHeader');
    if (mainHeader) {
        let isDarkTheme = false;
        mainHeader.addEventListener('dblclick', () => {
            isDarkTheme = !isDarkTheme;
            mainHeader.style.background = isDarkTheme
                ? 'linear-gradient(115deg, #1b3b6f 0%, #0d1f3c 100%)'
                : 'linear-gradient(115deg, #4dbbfe 0%, #388fe3 100%)';
        });
    }
});
