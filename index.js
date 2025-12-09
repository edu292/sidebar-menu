const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const portraitModeQuery = window.matchMedia('(orientation: portrait)');

function closeDetails() {
    const openDetail = document.querySelector('details[open]');
    if (openDetail) {
        openDetail.removeAttribute('open');
    }
}

function removeActiveNavigationIcon() {
    const activeItem = document.querySelector('.sidebar__item.active');
    if (activeItem) {
        activeItem.classList.remove('active');
    }
}

function handleClickOutsideDetail(event) {
    if (!event.target.closest('details')) {
        closeDetails();
    }
}


function applyPortraitModeBehaviour(event) {
    if (event.matches) {
        sidebar.classList.remove('collapsed');
        window.addEventListener('click', handleClickOutsideDetail)
    } else {
        window.removeEventListener('click', handleClickOutsideDetail)
    }
}

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    closeDetails();
});

sidebar.addEventListener('click', (event) => {
    const clickedNavigationIcon = event.target.closest('.sidebar__item');

    if (!clickedNavigationIcon) {
        return
    }

    if (clickedNavigationIcon.tagName === 'A') {
        removeActiveNavigationIcon();
        clickedNavigationIcon.classList.add('active');

    } else if (clickedNavigationIcon.tagName === 'SUMMARY') {
        sidebar.classList.remove('collapsed');
    }
});

portraitModeQuery.addEventListener('change', applyPortraitModeBehaviour);
applyPortraitModeBehaviour(portraitModeQuery);