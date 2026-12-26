// Лабораторная работа №3

// 1. Проверка логина и пароля

function validateLogin(login, password) {
    if (login === "" || password === "") {
        return "Заполните оба поля";
    }

    if (login === "ivanov" && password === "student123") {
        return "Добро пожаловать!";
    }

    return "Неверный логин или пароль";
}

// 2. Проверка функции авторизации

console.log("ПРОВЕРКА АВТОРИЗАЦИИ");

console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));

// 3. Массив оценок студента

const grades = [
    {
        subject: "Проектирование и разработка пользовательского интерфейса",
        semester: 3,
        grade: 5
    },
    {
        subject: "Базы данных. Теоретические основы",
        semester: 3,
        grade: 4
    },
    {
        subject: "Стандартизация и управление качеством",
        semester: 3,
        grade: 5
    },
    {
        subject: "Объектно-ориентированное программирование",
        semester: 3,
        grade: 4
    },
    {
        subject: "Управление проектами в области информационных технологий",
        semester: 3,
        grade: 4
    }
];

// 4. Фильтрация оценок по семестру

function getGradesBySemester(grades, semester) {
    return grades.filter(item => item.semester === semester);
}

// 5. Вычисление среднего балла

function getAverageGrade(grades) {
    if (grades.length === 0) {
        return null;
    }

    const sum = grades.reduce(
        (total, item) => total + item.grade, 0
    );

    return sum / grades.length;
}

// 6. Средний балл за семестр (ДЗ)

function getAverageGradeBySemester(grades, semester) {
    const filteredGrades = getGradesBySemester(grades, semester);

    return getAverageGrade(filteredGrades);
}

// 7. Поиск лучшего предмета (ДЗ)

function getBestSubject(grades) {
    if (grades.length === 0) {
        return null;
    }

    return grades.reduce((best, current) => {
        return current.grade > best.grade ? current : best;
    });
}

// Лабораторная работа №4

// 1. Обработка формы авторизации

const form = document.querySelector(".login-form");

const message = document.querySelector("#login-message");

const profileLink = document.querySelector("#profile-link");

if (form) {

    const loginInput = document.querySelector("#login");

    const passwordInput = document.querySelector("#pwd");

    form.noValidate = true;

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const login = loginInput.value.trim();

        const password = passwordInput.value;

        // Проверка пустых полей

        loginInput.classList.toggle(
            "input--error",
            login === ""
        );

        passwordInput.classList.toggle(
            "input--error",
            password === ""
        );

        // Проверка логина и пароля

        const result = validateLogin(login, password);

        message.textContent = result;

        const isSuccess =
            login === "ivanov" &&
            password === "student123";

        // Подсветка результата

        message.classList.toggle(
            "message--success",
            isSuccess
        );

        message.classList.toggle(
            "message--error",
            !isSuccess
        );

        // Переход в личный кабинет

        profileLink.classList.toggle(
            "is-hidden",
            !isSuccess
        );

    });

    // Убираем ошибку при повторном вводе

    loginInput.addEventListener("input", () => {

        loginInput.classList.remove("input--error");
        message.textContent = "";
        profileLink.classList.add("is-hidden");

    });

    passwordInput.addEventListener("input", () => {

        passwordInput.classList.remove("input--error");
        message.textContent = "";
        profileLink.classList.add("is-hidden");

    });

}

// 2. Переключение вкладок

const tabButtons = document.querySelectorAll(".tab-button");

const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        tabButtons.forEach((btn) => {
            btn.classList.remove("is-active");
        });

        tabPanels.forEach((panel) => {
            panel.classList.add("is-hidden");
        });

        button.classList.add("is-active");

        const target = document.querySelector(
            button.dataset.target
        );

        target.classList.remove("is-hidden");

    });

});

// 3. Отображение оценок на странице

const list = document.querySelector("#grades-list");

if (list) {

    grades.forEach((item) => {

        const li = document.createElement("li");

        const subject = document.createElement("span");

        const grade = document.createElement("span");

        subject.textContent = item.subject;

        grade.textContent = item.grade;

        grade.classList.add("grade-value");

        li.appendChild(subject);

        li.appendChild(grade);

        list.appendChild(li);

    });

}

// 4. Отображение среднего балла

const average = document.querySelector("#average-grade");

if (average) {

    const result = getAverageGrade(grades);

    average.textContent = result === null
        ? "Оценок пока нет"
        : "Средний балл: " + result.toFixed(2);

}