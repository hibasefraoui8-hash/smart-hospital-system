// Traductions
const translations = {
    fr: {
        title: "Hôpital Manager",
        subtitle: "Connectez-vous pour accéder au système",
        emailLabel: "Email",
        emailPlaceholder: "admin@app.com",
        passwordLabel: "Mot de passe",
        passwordPlaceholder: "admin123",
        loginButton: "Se connecter",
        testAccountsTitle: "Comptes de test :",
        adminAccount: "Admin : admin@app.com / admin123",
        userAccount: "Utilisateur : user@app.com / user123",
        swalAlreadyConnected: "Déjà connecté!",
        swalRedirecting: "Redirection vers le dashboard...",
        swalMissingFields: "Champs manquants",
        swalFillAllFields: "Veuillez remplir tous les champs",
        swalSuccess: "Connexion réussie!",
        swalFailure: "Échec de connexion",
        swalWrongCredentials: "Email ou mot de passe incorrect. Essayez avec admin@app.com / admin123",
        swalTryAgain: "Réessayer",
        swalForgotPassword: "Mot de passe oublié?"
    },
    // fr et ar sont des proprietes  qui ont comme valeur un objet avec des proprietes
    ar: {
        title: "مدير المستشفى",
        subtitle: "سجل الدخول للوصول إلى النظام",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "admin@app.com",
        passwordLabel: "كلمة المرور",
        passwordPlaceholder: "admin123",
        loginButton: "تسجيل الدخول",
        testAccountsTitle: "حسابات الاختبار:",
        adminAccount: "المسؤول : admin@app.com / admin123",
        userAccount: "المستخدم : user@app.com / user123",
        swalAlreadyConnected: "متصل بالفعل!",
        swalRedirecting: "التوجيه إلى لوحة التحكم...",
        swalMissingFields: "حقول مفقودة",
        swalFillAllFields: "يرجى ملء جميع الحقول",
        swalSuccess: "تم تسجيل الدخول بنجاح!",
        swalFailure: "فشل تسجيل الدخول",
        swalWrongCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة. جرب مع admin@app.com / admin123",
        swalTryAgain: "حاول مرة أخرى",
        swalForgotPassword: "نسيت كلمة المرور؟"
    }
};

// Langue  fr par défaut Récupère la langue sauvegardée dans le navigateur
let currentLang = localStorage.getItem('preferredLang') || 'fr';

// Fonction pour appliquer les traductions
function applyTranslations(lang) {
    const t = translations[lang];
    document.getElementById('pageTitle').textContent = t.title;
    document.getElementById('subtitle').textContent = t.subtitle;
    document.getElementById('emailLabel').innerHTML = `${t.emailLabel} <input type="email" id="email" name="email" placeholder="${t.emailPlaceholder}" required>`;
    document.getElementById('passwordLabel').innerHTML = `${t.passwordLabel} <input type="password" id="password" name="password" placeholder="${t.passwordPlaceholder}" required>`;
    document.getElementById('loginButton').textContent = t.loginButton;
    document.getElementById('testAccountsTitle').innerHTML = `<strong>${t.testAccountsTitle}</strong>`;
    document.getElementById('adminAccount').textContent = t.adminAccount;
    document.getElementById('userAccount').textContent = t.userAccount;
    document.getElementById('languageSelect').value = lang;
    
    // Changer la direction du texte pour l'arabe
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';//documentelement== document.queryselector('html').dir=right to left 
        document.documentElement.lang = 'ar';
        document.querySelector('.login-container').style.textAlign = 'right';
    } else {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'fr';
        document.querySelector('.login-container').style.textAlign = 'left';
    }
}

// Initialiser la langue
applyTranslations(currentLang);

// Écouter les changements de langue
document.getElementById('languageSelect').addEventListener('change', function(e) {
    currentLang = e.target.value;
    localStorage.setItem('preferredLang', currentLang);//apres reinitialisation de la page la langue selectionner reste la meme 
    applyTranslations(currentLang);
});

// Vérifier si l'utilisateur est déjà connecté
if(localStorage.getItem('user')) {
    const user = JSON.parse(localStorage.getItem('user'));//il faut le retransformer en objet pour acceder aux cles sinon avec stringify on peut pas car c'est une chaine de caracteres
    const t = translations[currentLang];
    
    Swal.fire({
        title: t.swalAlreadyConnected,
        text: t.swalRedirecting,
        icon: 'info',
        timer: 1500,
        showConfirmButton: false
    })
    .then(() => {
        // Redirection en fonction du rôle
        if (user.role === 'admin') {
            window.location.href = 'dashboard.html';
        } else {
            window.location.href = 'dashboard_user.html';
        }
    });
}

// Gestion de la soumission du formulaire
document.getElementById('loginform').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const t = translations[currentLang];
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if(!email || !password) {
        Swal.fire({
            title: t.swalMissingFields,
            text: t.swalFillAllFields,
            icon: 'warning',
            confirmButtonText: 'OK'
        });
        return;
    }
    
    // Comptes pré-définis
    const users = {
        'admin@app.com': {password: 'admin123', name: 'Admin', role: 'admin'},
        'user@app.com': {password: 'user123', name: 'Utilisateur', role: 'user'}
    };
    
    if(users[email] && users[email].password === password) {
        // Stocker la session
        const userData = {
            email: email,
            name: users[email].name,
            role: users[email].role,
            loggedIn: true,
            loginTime: new Date().toISOString(),
            lang: currentLang
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        
        Swal.fire({
            title: t.swalSuccess,
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
            timerProgressBar: true,
            didOpen: () => {
                Swal.showLoading();
            }
        }).then(() => {
            // Redirection en fonction du rôle
            if (userData.role === 'admin') {
                window.location.href = 'dashboard.html';
            } else {
                window.location.href = 'dashboard_user.html';
            }
        });
    } else {
        Swal.fire({
            title: t.swalFailure,
            text: t.swalWrongCredentials,
            icon: 'error',
            confirmButtonText: t.swalTryAgain,
            confirmButtonColor: '#3085d6',
            footer: `<a href="#">${t.swalForgotPassword}</a>`
        });
    }
});