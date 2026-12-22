/* 저장된 선택이 없으면 시스템 테마를 적용합니다. */
let initialTheme = 'dark';
try {
  const savedTheme = localStorage.getItem('lapis-theme');
  initialTheme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch (error) {
  initialTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
document.documentElement.setAttribute('data-theme', initialTheme);
document.documentElement.classList.toggle('theme-dark', initialTheme === 'dark');
