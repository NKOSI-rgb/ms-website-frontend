function openService(id) {
  document.querySelectorAll('.service-box').forEach(box => {
    box.style.display = 'none';
  });

  document.querySelectorAll('.services-menu button').forEach(btn => {
    btn.classList.remove('active');
  });

  document.getElementById(id).style.display = 'block';
  event.target.classList.add('active');
}
