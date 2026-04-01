document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const sidebar = document.getElementById('sidebar');

    if (!hamburgerBtn || !sidebar) return;

    hamburgerBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');

        const icon = hamburgerBtn.querySelector('i');
        icon.className = sidebar.classList.contains('collapsed')
            ? 'fas fa-bars'
            : 'fas fa-times';
    });
});
