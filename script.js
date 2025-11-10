// constants
const THEME_KEY = 'pref:theme';
const STYLE_KEY = 'pref:list-style';
const $list = document.getElementById('colorList');
const $theme = document.getElementById('themeSelect');
const $style = document.getElementById('styleSelect');

// demo data: for 5 things
const items = ['Red', 'Blue', 'Green', 'Orange', 'Purple'];

const readPref = (key, fallback) => localStorage.getItem(key) ?? fallback;
const savePref = (key, value) => localStorage.setItem(key, String(value));

// theme
const applyTheme = (name) => document.body.setAttribute('data-theme', name);
const applyStyle = (name) => document.body.setAttribute('data-style', name);


const renderList = (values) => {
  $list.innerHTML = ''; 
  values.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    $list.appendChild(li);
  });
};


document.addEventListener('DOMContentLoaded', () => {

  renderList(items);


  const savedTheme = readPref(THEME_KEY, 'light');
  const savedStyle = readPref(STYLE_KEY, 'expanded');
  applyTheme(savedTheme);
  applyStyle(savedStyle);
  $theme.value = savedTheme;
  $style.value = savedStyle;


  $theme.addEventListener('change', (e) => {
    const val = e.target.value;
    applyTheme(val);
    savePref(THEME_KEY, val);
  });

  $style.addEventListener('change', (e) => {
    const val = e.target.value;
    applyStyle(val);
    savePref(STYLE_KEY, val);
  });
});