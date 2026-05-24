
let ccontainer = document.querySelector('.ccontainer')
let LoginLink = document.querySelector('.signInLink')
let RegisterLink = document.querySelector('.signUpLink')
RegisterLink.addEventListener('click', () => {
    ccontainer.classList.add('active');
})
LoginLink.addEventListener('click', () => {
    ccontainer.classList.remove('active');
})