// 下位尺度の表示切り替え
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('showSub');
  if (!toggle) return;
  toggle.addEventListener('change', function () {
    document.querySelectorAll('.q-table .sub').forEach(function (el) {
      el.style.display = toggle.checked ? '' : 'none';
    });
  });
});
