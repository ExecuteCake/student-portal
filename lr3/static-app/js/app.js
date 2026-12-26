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

// 8. Вывод результатов в консоль

console.log("ВСЕ ОЦЕНКИ СТУДЕНТА");

console.table(grades);

console.log("ОЦЕНКИ ЗА 3 СЕМЕСТР");

console.table(getGradesBySemester(grades, 3));

console.log(
    "Средний балл:",
    getAverageGrade(grades)?.toFixed(2)
);

console.log(
    "Средний балл за 3 семестр:",
    getAverageGradeBySemester(grades, 3)?.toFixed(2)
);

console.log("Лучший предмет:");

console.log(getBestSubject(grades));