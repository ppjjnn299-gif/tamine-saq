document.addEventListener('DOMContentLoaded', function () {
  const navButtons = document.querySelectorAll('.nav__item, .sidebar__settings');
  const pages = document.querySelectorAll('.page');
  const sidebar = document.querySelector('.sidebar');
  const toggleSidebarBtn = document.getElementById('toggleSidebar');

  // تبديل الصفحات داخل الداشبورد
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      if (!targetId) return;

      pages.forEach((page) => {
        page.classList.toggle('page--active', page.id === targetId);
      });

      // تفعيل الزر الحالي
      navButtons.forEach((b) => b.classList.remove('nav__item--active'));
      if (btn.classList.contains('nav__item')) {
        btn.classList.add('nav__item--active');
      }

      // إخفاء الشريط الجانبي على الموبايل بعد الاختيار
      if (window.innerWidth <= 768 && sidebar) {
        sidebar.classList.add('sidebar--hidden');
      }
    });
  });

  // زر إظهار/إخفاء الشريط الجانبي على الموبايل
  if (toggleSidebarBtn && sidebar) {
    toggleSidebarBtn.addEventListener('click', () => {
      sidebar.classList.toggle('sidebar--hidden');
    });
  }

  // ملاحظة للمطور: يمكنك هنا ربط الأزرار بصفحات موقعك
  // مثال بسيط (عدّل الرابط بما يناسبك):
  // document.querySelector('[data-target="page-page1"]').addEventListener('click', () => {
  //   window.location.href = 'page1.html';
  // });
});
