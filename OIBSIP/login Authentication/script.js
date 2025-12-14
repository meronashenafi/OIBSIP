const form = document.getElementById('form')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('password-input')
const error_message = document.getElementById('error-message')

form.addEventListener('submit', (e) => {
  let errors = []

  if(email_input.value === '' || email_input.value == null){
    errors.push('Email is required')
    email_input.parentElement.classList.add('incorrect')
  }
  if(password_input.value === '' || password_input.value == null){
    errors.push('Password is required')
    password_input.parentElement.classList.add('incorrect')
  }

  if(errors.length > 0){
    e.preventDefault()
    error_message.innerText = errors.join(". ")
  }
})

const allInputs = [email_input, password_input]

allInputs.forEach(input => {
  input.addEventListener('input', () => {
    if(input.parentElement.classList.contains('incorrect')){
      input.parentElement.classList.remove('incorrect')
      error_message.innerText = ''
    }
  })
})
