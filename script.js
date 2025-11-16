document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.apply-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const themeName = this.closest('.theme-card').querySelector('h3').textContent;
            alert(`Applying ${themeName} theme...`);
        });
    });
});
