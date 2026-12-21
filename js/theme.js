/* 화면을 그리기 전에 저장된 테마를 적용해요. */
let initialTheme = 'dark';
try {
  if (localStorage.getItem('lapis-theme') === 'light') initialTheme = 'light';
} catch (error) {
  // 저장소를 사용할 수 없어도 기본 다크 모드로 보여 줘요.
}
document.documentElement.setAttribute('data-theme', initialTheme);
