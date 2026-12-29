(() => {
  const modal = document.getElementById('key-modal');
  const open = document.getElementById('open-key');
  const close = document.getElementById('close-key');
  const input = document.getElementById('api-key');
  const status = document.getElementById('key-status');
  const show = document.getElementById('toggle-key');

  document.querySelectorAll('.expand-button').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.data-card');
      const detail = card.querySelector('.card-detail');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      detail.hidden = expanded;
      card.classList.toggle('expanded', !expanded);
      button.innerHTML = expanded ? '데이터 탐색 <span>＋</span>' : '접기 <span>＋</span>';
    });
  });

  const showModal = () => { modal.hidden = false; document.body.style.overflow = 'hidden'; input.focus(); };
  const hideModal = () => { modal.hidden = true; document.body.style.overflow = ''; };
  open.addEventListener('click', showModal);
  close.addEventListener('click', hideModal);
  modal.addEventListener('click', event => { if (event.target === modal) hideModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) hideModal(); });

  show.addEventListener('click', () => {
    const masked = input.type === 'password';
    input.type = masked ? 'text' : 'password';
    show.textContent = masked ? '숨기기' : '표시';
  });
  document.getElementById('clear-key').addEventListener('click', () => {
    input.value = '';
    status.textContent = '상태: 연결 전 · DEMO MODE';
  });
  document.getElementById('check-key').addEventListener('click', () => {
    const key = input.value.trim();
    if (!key) {
      status.textContent = '상태: 인증키를 입력해 주세요.';
      input.focus();
      return;
    }
    status.textContent = '상태: 입력 확인 완료 · 실제 연결은 서버 프록시 설정 후 가능합니다.';
  });

  const menu = document.getElementById('mobile-menu');
  menu.addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
  document.querySelectorAll('.nav-item').forEach(link => link.addEventListener('click', () => {
    document.querySelector('.sidebar').classList.remove('open');
  }));
})();