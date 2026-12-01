const greetings = [
    'Hello World!',
    'Bonjour le monde!',
    'Hola Mundo!',
    'Hallo Welt!',
    'Ciao Mondo!',
    'Hey there! 👋',
    'Welcome back!',
    'You\'re doing great! 🚀'
];

let currentIndex = 0;

const greetingElement = document.getElementById('greeting');
const changeBtn = document.getElementById('changeBtn');

changeBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % greetings.length;
    greetingElement.textContent = greetings[currentIndex];
});
