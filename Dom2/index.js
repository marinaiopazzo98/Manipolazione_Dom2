const person = document.querySelector('.person');

setTimeout(() => {
const name = document.createElement('name');
    name.textContent = 'Mario';
    person.appendChild(name);
    
    const surname = document.createElement('surname');
    surname.textContent = 'Rossi';
    person.appendChild(surname);

    const age = document.createElement('age');
    age.textContent = '30';
    person.appendChild(age);
}, 2000);

const form = document.querySelector('form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const nameInput = document.querySelector('#name');
  const surnameInput = document.querySelector('#surname');
  const ageInput = document.querySelector('#age');
})