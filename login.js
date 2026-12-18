document.getElementById('loginform').addEventListener('submit', function(e)
{

e.preventDefault();

const username = document.getElementById('username').value.trim();
const password = document.getElementById('password').value.trim();


const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');

usernameError.textContent = '';
passwordError.textContent = '';

let isValid = true;

// -----------------USERNAME VALIDATIONS----------------------
if(username ==='')
{
    usernameError.textContent = 'Username Required';
    isValid=false;
}
else if(username.length < 3 )
{
    usernameError.textContent='Username must be at least 3 characters';
    isValid = false;
}
else if(username.length > 10)
{
    usernameError.textContent='Username cannot exceed 10 characters';
    isValid = false;
}

else if( !/^[a-zA-Z0-9]+$/.test(username))
{
    usernameError.textContent='Username must be alphanumeric only';
    isValid = false;
}


// -----------------PASSWORD VALIDATIONS----------------------
if(password==='')
{
    passwordError.textContent='Password is required';
    isValid=false;
}
else if(password.length < 6)
{
    passwordError.textContent='Passsword must be atLeast 6 characters';
    isValid=false;
}
else if(password.length > 20)
{
    passwordError.textContent='Password cannot exceed 20 characters';
    isValid=false;
}
else if(!/[A-Z]/.test(password))
{
    passwordError.textContent='Password must contain atleast one uppercase character';
    isValid=false;
}
else if(!/[a-z]/.test(password))
{
    passwordError.textContent='Password must contain atleast one lowercase character';
    isValid=false;
}
else if(!/[0-9]/.test(password))
{
    passwordError.textContent='Password must contain atleast one digit';
    isValid=false;
}

else if(/\s/.test(password))
{
    passwordError.textContent='Password cannot contain space';
    isValid=false;
}


if (isValid)
{
    alert('Login Successful !');
}

});