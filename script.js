// ================================================================
// Лабораторна робота 4. JavaScript: основи та логіка
// ================================================================


// ================================================================
// ЗАВДАННЯ 1. Змінні та типи даних
// ================================================================

console.log("=== ЗАВДАННЯ 1: Змінні та типи даних ===");

// 1.1 Змінні кожного примітивного типу
const str       = "Данило";
const num       = 21;
const bool      = true;
const nothing   = null;
let   undef;                          // undefined
const sym       = Symbol("id");
const big       = 123n;

console.log(`string:    ${str}        typeof → ${typeof str}`);
console.log(`number:    ${num}        typeof → ${typeof num}`);
console.log(`boolean:   ${bool}       typeof → ${typeof bool}`);
console.log(`null:      ${nothing}    typeof → ${typeof nothing}`);  // "object" — відомий баг JS
console.log(`undefined: ${undef}  typeof → ${typeof undef}`);
console.log(`symbol:    ${String(sym)} typeof → ${typeof sym}`);
console.log(`bigint:    ${big}        typeof → ${typeof big}`);

// 1.2 Явне перетворення типів
console.log("\n--- Перетворення у рядок (String) ---");
console.log(String(42));        // "42"
console.log(String(true));      // "true"
console.log(String(false));     // "false"
console.log(String(null));      // "null"

console.log("\n--- Перетворення у число (Number) ---");
console.log(Number("123"));     // 123
console.log(Number(""));        // 0
console.log(Number(true));      // 1
console.log(Number(false));     // 0
console.log(Number(null));      // 0
console.log(Number(undefined)); // NaN

console.log("\n--- Перетворення у boolean (Boolean) ---");
// Falsy значення
console.log("Falsy:");
console.log(Boolean(0));          // false
console.log(Boolean(""));         // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false
// Truthy значення
console.log("Truthy:");
console.log(Boolean("0"));        // true
console.log(Boolean([]));         // true
console.log(Boolean({}));         // true
console.log(Boolean(42));         // true

// 1.3 Шаблонні рядки
const studentName  = "Данило";
const studentAge   = 21;
const studentUni   = "КхАІ";
console.log(`\nСтудент: ${studentName}, вік: ${studentAge}, університет: ${studentUni}`);
console.log(`Подвоєний вік: ${studentAge * 2}, наступного року: ${studentAge + 1}`);

// 1.4 Різниця між == та ===
console.log("\n--- == vs === ---");
console.log(0 == false);    // true  (нестроге — перетворює типи)
console.log(0 === false);   // false (строге — типи різні)

console.log("1" == 1);      // true  (рядок перетворюється на число)
console.log("1" === 1);     // false

console.log(null == undefined);   // true  (особливий випадок JS)
console.log(null === undefined);  // false


// ================================================================
// ЗАВДАННЯ 2. Умови та логіка
// ================================================================

console.log("\n=== ЗАВДАННЯ 2: Умови та логіка ===");

// 2.1 getGrade — if/else if/else
function getGrade(score) {
    if (typeof score !== "number" || isNaN(score)) return "невалідний бал";
    if (score < 0 || score > 100)                  return "невалідний бал";
    if (score >= 90)  return "відмінно";
    if (score >= 75)  return "добре";
    if (score >= 60)  return "задовільно";
    return "незадовільно";
}

console.log(getGrade(95));    // відмінно
console.log(getGrade(80));    // добре
console.log(getGrade(65));    // задовільно
console.log(getGrade(45));    // незадовільно
console.log(getGrade(-5));    // невалідний бал
console.log(getGrade(110));   // невалідний бал
console.log(getGrade("abc")); // невалідний бал

// 2.2 getSeasonUA — switch
function getSeasonUA(month) {
    switch (month) {
        case 12: case 1: case 2:  return "зима";
        case 3:  case 4: case 5:  return "весна";
        case 6:  case 7: case 8:  return "літо";
        case 9:  case 10: case 11: return "осінь";
        default: return "невалідний місяць";
    }
}

console.log(getSeasonUA(1));   // зима
console.log(getSeasonUA(4));   // весна
console.log(getSeasonUA(7));   // літо
console.log(getSeasonUA(10));  // осінь
console.log(getSeasonUA(13));  // невалідний місяць

// 2.3 Тернарний оператор
const age    = 19;
const status = age >= 18 ? "повнолітній" : "неповнолітній";
console.log(`Вік ${age} — ${status}`);

const score = 72;
const passed = score >= 60 ? "склав" : "не склав";
console.log(`Бал ${score} — студент ${passed}`);


// ================================================================
// ЗАВДАННЯ 3. Масиви
// ================================================================

console.log("\n=== ЗАВДАННЯ 3: Масиви ===");

// 3.1 Масив студентів
const students = [
    { name: "Олена Коваленко",  grade: 92, courses: ["JavaScript", "HTML", "CSS"] },
    { name: "Данило Борець",    grade: 85, courses: ["JavaScript", "C#", "PostgreSQL"] },
    { name: "Марія Шевченко",   grade: 55, courses: ["HTML", "CSS"] },
    { name: "Іван Петренко",    grade: 78, courses: ["JavaScript", "Java"] },
    { name: "Анна Мельник",     grade: 40, courses: ["CSS", "SolidWorks"] },
    { name: "Сергій Бондаренко",grade: 96, courses: ["JavaScript", "React", "Node.js"] },
];

console.log("Початковий масив студентів:", students.length, "осіб");

// 3.2 Модифікація масиву
// push — додати нового студента в кінець
students.push({ name: "Катерина Лисенко", grade: 70, courses: ["HTML", "JavaScript"] });
console.log(`Після push: ${students.length} студентів`);

// pop — видалити останнього
const removed = students.pop();
console.log(`Після pop видалено: ${removed.name}`);

// splice — видалити студента з середини (індекс 2)
const spliced = students.splice(2, 1);
console.log(`Після splice видалено: ${spliced[0].name}`);

// splice — додати нового студента на позицію 2
students.splice(2, 0, { name: "Олег Гриценко", grade: 88, courses: ["JavaScript", "Vue"] });
console.log(`Після splice вставлено Олег Гриценко на позицію 2`);

// 3.3 find — перший студент з оцінкою > 90
const topStudent = students.find(s => s.grade > 90);
console.log(`Перший студент з оцінкою > 90: ${topStudent?.name} (${topStudent?.grade})`);

// 3.4 filter — студенти що вивчають JavaScript
const jsStudents = students.filter(s => s.courses.includes("JavaScript"));
console.log(`Студенти з курсом JavaScript (${jsStudents.length}):`,
    jsStudents.map(s => s.name).join(", "));

// 3.5 reduce — середня оцінка
const avgGrade = students.reduce((acc, s) => acc + s.grade, 0) / students.length;
console.log(`Середня оцінка: ${avgGrade.toFixed(2)}`);


// ================================================================
// ЗАВДАННЯ 4. Функції
// ================================================================

console.log("\n=== ЗАВДАННЯ 4: Функції ===");

// 4.1 Три способи оголошення — площа прямокутника

// Function Declaration
function areaDeclaration(width, height) {
    return width * height;
}

// Function Expression
const areaExpression = function(width, height) {
    return width * height;
};

// Arrow Function
const areaArrow = (width, height) => width * height;

console.log("Declaration:", areaDeclaration(5, 4));   // 20
console.log("Expression: ", areaExpression(5, 4));    // 20
console.log("Arrow:      ", areaArrow(5, 4));         // 20

// 4.2 Замикання — createCounter
function createCounter() {
    let count = 0;
    return {
        increment() { count++; console.log("increment →", count); },
        decrement() { count--; console.log("decrement →", count); },
        getValue()  { return count; },
    };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1
console.log("getValue:", counter.getValue()); // 1

// 4.3 Параметри за замовчуванням
function createUser(name, role = "student", isActive = true) {
    return { name, role, isActive };
}

console.log(createUser("Данило"));
console.log(createUser("Олена", "teacher", false));

// 4.4 Rest-параметри
const sum = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);

console.log("sum(1,2,3):", sum(1, 2, 3));     // 6
console.log("sum(10,20):", sum(10, 20));       // 30
console.log("sum(1..5): ", sum(1,2,3,4,5));   // 15

// 4.5 Деструктуризація в параметрах
function printStudentInfo({ name, grade, courses }) {
    console.log(`${name} має оцінку ${grade}`);
    console.log(`Курси: ${courses.join(", ")}`);
}

printStudentInfo(students[0]);
printStudentInfo({ name: "Тест", grade: 77, courses: ["HTML", "CSS"] });


// ================================================================
// ЗАВДАННЯ 5. Об'єкти
// ================================================================

console.log("\n=== ЗАВДАННЯ 5: Об'єкти ===");

// 5.1 Об'єкт studentProfile
const studentProfile = {
    firstName:  "Данило",
    lastName:   "Борець",
    age:        21,
    university: "КхАІ",
    grades: {
        math:       85,
        physics:    92,
        javascript: 95,
        databases:  78,
    },
    isActive: true,

    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    },

    getAverageGrade() {
        const vals = Object.values(this.grades);
        return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
    },
};

console.log("Повне ім'я:", studentProfile.getFullName());
console.log("Середня оцінка:", studentProfile.getAverageGrade());

// 5.2 Крапкова та bracket-нотація
console.log("Крапка:", studentProfile.firstName);
console.log("Дужки: ", studentProfile["lastName"]);

// Випадок де bracket notation необхідна — динамічний ключ
const subject = "javascript";
console.log(`Оцінка з ${subject}:`, studentProfile.grades[subject]); // bracket обов'язковий

// 5.3 Ітерація
console.log("\nObject.keys:", Object.keys(studentProfile.grades));
console.log("Object.values:", Object.values(studentProfile.grades));
console.log("Object.entries:");
Object.entries(studentProfile.grades).forEach(([key, val]) => {
    console.log(`  ${key}: ${val}`);
});

// 5.4 Spread — копія об'єкта
const profileCopy = { ...studentProfile, firstName: "Олена" };
console.log("Оригінал:", studentProfile.firstName); // Данило (не змінився)
console.log("Копія:   ", profileCopy.firstName);    // Олена

// 5.5 Optional chaining
const labScore    = studentProfile.grades?.lab;
const mentorName  = studentProfile.mentor?.name ?? "Не призначено";
console.log("labScore:   ", labScore);    // undefined (немає такого)
console.log("mentorName: ", mentorName);  // "Не призначено"


// ================================================================
// ЗАВДАННЯ 6. Ланцюжки методів масивів
// ================================================================

console.log("\n=== ЗАВДАННЯ 6: Ланцюжки методів ===");

// 6.1 Масив товарів
const products = [
    { name: "Ноутбук",       price: 35000, category: "electronics", inStock: true,  quantity: 3 },
    { name: "Смартфон",      price: 18000, category: "electronics", inStock: true,  quantity: 8 },
    { name: "Навушники",     price:  3500, category: "electronics", inStock: false, quantity: 0 },
    { name: "Клавіатура",    price:  2200, category: "electronics", inStock: true,  quantity: 12 },
    { name: "Письмовий стіл",price:  8500, category: "furniture",   inStock: true,  quantity: 2 },
    { name: "Крісло",        price:  6000, category: "furniture",   inStock: false, quantity: 0 },
    { name: "Рюкзак",        price:  1800, category: "accessories", inStock: true,  quantity: 20 },
    { name: "Монітор",       price: 12000, category: "electronics", inStock: true,  quantity: 5 },
];

// 6.2 filter → map → reduce — загальна вартість товарів в наявності
const totalInStock = products
    .filter(p => p.inStock)
    .map(p => p.price * p.quantity)
    .reduce((acc, val) => acc + val, 0);

console.log("Загальна вартість товарів в наявності:", totalInStock, "грн");

// 6.3 filter → sort → map — назви електроніки за ціною
const electronicsByPrice = products
    .filter(p => p.category === "electronics")
    .sort((a, b) => a.price - b.price)
    .map(p => `${p.name} (${p.price} грн)`);

console.log("Електроніка за зростанням ціни:", electronicsByPrice);

// 6.4 reduce — кількість товарів по категоріях
const countByCategory = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
}, {});

console.log("Кількість товарів по категоріях:", countByCategory);

// 6.5 Сортування студентів
// За оцінкою (від найвищої)
const byGradeDesc = [...students].sort((a, b) => b.grade - a.grade);
console.log("Студенти за оцінкою (↓):", byGradeDesc.map(s => `${s.name}: ${s.grade}`));

// За ім'ям (алфавітний порядок)
const byNameAsc = [...students].sort((a, b) => a.name.localeCompare(b.name, "uk"));
console.log("Студенти за ім'ям (А→Я):", byNameAsc.map(s => s.name));


// ================================================================
// ЗАВДАННЯ 7. Рядки
// ================================================================

console.log("\n=== ЗАВДАННЯ 7: Рядки ===");

// 7.1 capitalize
function capitalize(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

console.log(capitalize("javaScript"));   // "Javascript"
console.log(capitalize("hello world"));  // "Hello world"
console.log(capitalize(""));            // ""
console.log(capitalize("A"));           // "A"

// 7.2 countWords
function countWords(str) {
    if (!str.trim()) return 0;
    return str.trim().split(/\s+/).length;
}

console.log(countWords("JavaScript це круто"));        // 3
console.log(countWords("  пробіли між  словами  "));  // 3
console.log(countWords(""));                           // 0
console.log(countWords("одне"));                       // 1

// 7.3 truncate
function truncate(str, maxLength) {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + "...";
}

console.log(truncate("Це довгий текст для прикладу", 15)); 
console.log(truncate("Короткий", 20));                      
console.log(truncate("Рівно", 5));                          
console.log(truncate("Обрізати", 3));                       

// 7.4 isValidEmail (без регулярних виразів)
function isValidEmail(email) {
    const atIndex = email.indexOf("@");

    // Рівно один символ @
    if (atIndex === -1 || email.indexOf("@", atIndex + 1) !== -1) return false;

    // Перед @ є хоча б один символ
    if (atIndex === 0) return false;

    const afterAt = email.slice(atIndex + 1);

    // Після @ є хоча б один символ до крапки
    const dotIndex = afterAt.indexOf(".");
    if (dotIndex <= 0) return false;

    // Після останньої крапки є хоча б два символи
    const lastDotIndex = afterAt.lastIndexOf(".");
    const domainExt    = afterAt.slice(lastDotIndex + 1);
    if (domainExt.length < 2) return false;

    return true;
}

console.log(isValidEmail("user@example.com"));  // true
console.log(isValidEmail("invalid-email"));     // false
console.log(isValidEmail("@example.com"));      // false
console.log(isValidEmail("user@.com"));         // false
console.log(isValidEmail("user@com"));          // false
console.log(isValidEmail("a@b.co"));            // true
console.log(isValidEmail("two@@test.com"));     // false
