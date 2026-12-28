const eye = document.querySelector('.eye');
eye.addEventListener('click', () => {
  const show = eye.getAttribute('aria-pressed') !== 'true';
  eye.setAttribute('aria-pressed', show);
  document.querySelector('#sandi').type = show ? 'text' : 'password';
  eye.querySelector('.slash').style.display = show ? 'none' : '';
});
