
const htmlBtn = document.querySelector('.html');
const cssBtn = document.querySelector('.css');
const jsBtn = document.querySelector('.js');

const htmlSection = document.getElementById('html');
const cssSection = document.getElementById('css');
const jsSection = document.getElementById('js');

htmlBtn.onclick = () => {
  htmlSection.style.display = 'block';
  cssSection.style.display = 'none';
  jsSection.style.display = 'none';
};

cssBtn.onclick = () => {
  htmlSection.style.display = 'none';
  cssSection.style.display = 'block';
  jsSection.style.display = 'none';
};

jsBtn.onclick = () => {
  htmlSection.style.display = 'none';
  cssSection.style.display = 'none';
  jsSection.style.display = 'block';
};
