// Sunny Liao 廖珮綸 個人品牌網站
// 輕量 scroll 淡入效果，尊重使用者的減少動態偏好設定

(function () {
  setupBookingForm();
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, index) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = (index % 4) * 70;
          setTimeout(function () {
            el.classList.add('is-visible');
          }, delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(function (el) { observer.observe(el); });
})();

// 預約表單：用 fetch 送到 Netlify，送出後在原地顯示結果
function setupBookingForm() {
  var form = document.querySelector('.booking');
  if (!form) return;
  var status = form.querySelector('.booking__status');
  var button = form.querySelector('.booking__submit');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    status.classList.remove('is-error');
    status.textContent = '送出中…';

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = '已收到你的預約，我會再以 Email 回覆你。';
      })
      .catch(function () {
        status.classList.add('is-error');
        status.textContent = '沒有送出成功，請稍後再試，或直接寫信到 e5200810@gmail.com。';
      })
      .finally(function () { button.disabled = false; });
  });
}
