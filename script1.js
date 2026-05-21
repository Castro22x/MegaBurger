const container = document.querySelector('.container')
const registerBtn = document.querySelector('.register-btn')
const loginBtn = document.querySelector('.login-btn')
const loginForm = document.querySelector('.form-box.login form')
const loginUser = document.querySelector('#login-user')
const loginPass = document.querySelector('#login-pass')
const errorModal = document.querySelector('#error-modal')
const errorClose = document.querySelector('#error-close')

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const username = loginUser.value.trim();
    const password = loginPass.value;

    if (username === 'Admin' && password === 'Senai134') {
        window.location.href = 'index.html';
    } else {
        errorModal.classList.remove('hidden');
    }
});

errorClose.addEventListener('click', () => {
    errorModal.classList.add('hidden');
});