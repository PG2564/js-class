
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

  
    describe() {
        return `${this.name} can be contacted at ${this.email}`;
    }
}


const users = [];
const form = document.getElementById('userForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const userList = document.getElementById('userList');


function renderUsers() {
    userList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user.describe();
        userList.appendChild(li);
    });
}


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name && email) {
        const newUser = new User(name, email);
        users.push(newUser);

        nameInput.value = '';
        emailInput.value = '';

        renderUsers();
    }
});
