/* docs/assets/js/print-raci-abbrev.js */
function abbreviateRoles() {
    if (!window.matchMedia || !window.matchMedia('print').matches) return;
    document.querySelectorAll('th').forEach(th => {
        switch (th.textContent.trim()) {
            case 'Systemeier': th.textContent = 'S';  break;
            case 'Teamlead':   th.textContent = 'Te'; break;
            case 'Techlead':   th.textContent = 'Tc'; break;
            case 'Utvikler':   th.textContent = 'U';  break;
        }
    });
}

document.addEventListener('DOMContentLoaded', abbreviateRoles);
