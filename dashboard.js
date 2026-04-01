
        // Toggle sidebar
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const sidebar = document.getElementById('sidebar');
        
        hamburgerBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            
            // Changer l'icône du bouton hamburger
            const icon = hamburgerBtn.querySelector('i');
            if (sidebar.classList.contains('collapsed')) {
                icon.className = 'fas fa-bars';
            } else {
                icon.className = 'fas fa-times';
            }
        });
        
        // Changer la langue
        const languageSwitcher = document.getElementById('languageSwitcher');
        let isFrench = true;
        
        languageSwitcher.addEventListener('click', () => {
            const languageText = languageSwitcher.querySelector('span');
            if (isFrench) {
                languageText.textContent = 'العربية';
                // Ici vous pourriez changer tout le contenu en arabe
                alert('Langue changée en arabe');
            } else {
                languageText.textContent = 'Français';
                // Ici vous pourriez changer tout le contenu en français
                alert('Langue changée en français');
            }
            isFrench = !isFrench;
        });
        
        // Animation des barres de progression
        document.addEventListener('DOMContentLoaded', function() {
            const progressBars = document.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 300);
            });
        });
