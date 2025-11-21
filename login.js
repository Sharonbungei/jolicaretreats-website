// Toggle forms
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const message = document.getElementById('message');

loginBtn.addEventListener('click', () => {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginBtn.classList.add('active');
    signupBtn.classList.remove('active');
    message.textContent = '';
});

signupBtn.addEventListener('click', () => {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    signupBtn.classList.add('active');
    loginBtn.classList.remove('active');
    message.textContent = '';
});

// Sign Up
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
        message.textContent = 'Passwords do not match!';
        return;
    }

    // Save user to localStorage (simple demo)
    const user = { name, email, password };
    localStorage.setItem('user', JSON.stringify(user));

    message.style.color = 'green';
    message.textContent = 'Sign Up successful! You can now log in.';
    signupForm.reset();
});

// Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
        message.style.color = 'red';
        message.textContent = 'No account found. Please sign up.';
        return;
    }

    if (email === user.email && password === user.password) {
        message.style.color = 'green';
        message.textContent = 'Login successful! Redirecting...';
        setTimeout(() => {
            window.location.href = 'index.html'; // redirect to main store
        }, 1000);
    } else {
        message.style.color = 'red';
        message.textContent = 'Incorrect email or password!';
    }
});
