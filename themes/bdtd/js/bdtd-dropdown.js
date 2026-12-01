(function bdtdDropdown() {
  const TOGGLE = '[data-bs-toggle="dropdown"][role="button"]';

  document.addEventListener('keydown', function onDropdownKey(event) {
    const toggle = event.target.closest(TOGGLE);
    if (toggle && event.key === ' ') {
      event.preventDefault();
      toggle.click();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    const dropdown = event.target.closest('.dropdown');
    const owner = dropdown && dropdown.querySelector(TOGGLE);
    if (!owner) {
      return;
    }
    const items = Array.from(dropdown.querySelectorAll('.dropdown-menu > li > a'));
    if (items.length === 0 || items.some((item) => item.classList.contains('dropdown-item'))) {
      return;
    }
    event.preventDefault();
    if (owner.getAttribute('aria-expanded') !== 'true') {
      owner.click();
    }
    const current = items.indexOf(event.target);
    let next;
    if (event.key === 'ArrowDown') {
      next = (current + 1) % items.length;
    } else {
      next = current <= 0 ? items.length - 1 : current - 1;
    }
    items[next].focus();
  }, true);
})();
