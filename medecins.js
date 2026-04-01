class MedecinManager {
    constructor() {
        this.currentMedecinId = null;
        this.chartInstance = null;
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.currentSort = { field: null, direction: 'asc' };
        this.currentFilter = '';
        this.isSidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        this.currentLanguage = localStorage.getItem('language') || 'fr'; // 'fr' ou 'ar'
        this.translations = {
            fr: {
                // Interface principale
                pageTitle: "Gestion des Médecins",
                listTitle: "Liste des Médecins",
                statsTitle: "Statistiques des Médecins",
                chartTitle: "Répartition par spécialité",
                kpiTitle: "KPI rapides",
                languageText: "العربية",
                exportCSVText: "Exporter CSV",
                importCSVText: "Importer CSV",
                addMedText: "Nouveau Médecin",
                
                // Tableau
                tableId: "ID",
                tableNom: "Nom",
                tablePrenom: "Prénom",
                tableEmail: "Email",
                tableSpecialite: "Spécialité",
                tableTelephone: "Téléphone",
                tableDisponibilite: "Disponibilité",
                tableActions: "Actions",
                
                // Boutons de tri
                sortNameText: "Nom",
                sortSpecialiteText: "Spécialité",
                sortDispoText: "Disponibilité",
                resetText: "Réinitialiser",
                
                // Modal
                modalAddTitle: "Ajouter un Médecin",
                modalEditTitle: "Modifier le Médecin",
                labelNom: "Nom *",
                labelPrenom: "Prénom *",
                labelEmail: "Email *",
                labelSpecialite: "Spécialité *",
                labelTelephone: "Téléphone *",
                labelDisponibilite: "Disponibilité *",
                phoneFormat: "Format: 0612345678",
                cancelText: "Annuler",
                saveText: "Enregistrer",
                
                // Modal import CSV
                importModalTitle: "Importer des Médecins (CSV)",
                instructionsTitle: "Instructions :",
                instruction1: "Le fichier CSV doit avoir les colonnes suivantes (dans l'ordre) :",
                instruction2: "Nom, Prénom, Email, Spécialité, Téléphone, Disponibilité (O/N)",
                instruction3: "La première ligne doit être l'en-tête des colonnes",
                instruction4: "Le séparateur doit être la virgule (,)",
                instruction5: "L'encodage doit être UTF-8",
                csvFileLabel: "Sélectionner le fichier CSV :",
                csvFileHelp: "Format accepté : .csv uniquement",
                fileInfoTitle: "Informations du fichier :",
                cancelImportText: "Annuler",
                importText: "Importer",
                
                // Navigation
                logoText: "HôpitalCare",
                navDashboard: "Tableau de bord",
                navPatients: "Patients",
                navMedecins: "Médecins",
                navRendezVous: "Rendez-vous",
                navUrgences: "Urgences",
                navRapports: "Rapports",
                
                // Boutons d'action
                editText: "Modifier",
                deleteText: "Supprimer",
                
                // Messages
                noResults: "Aucun médecin trouvé",
                confirmDelete: "Êtes-vous sûr de vouloir supprimer",
                deleteSuccess: "supprimé avec succès",
                importSuccess: "importés avec succès",
                exportSuccess: "exporté avec succès",
                resetSuccess: "réinitialisé avec succès",
                validationError: "Veuillez remplir tous les champs obligatoires"
            },
            ar: {
                // Interface principale
                pageTitle: "إدارة الأطباء",
                listTitle: "قائمة الأطباء",
                statsTitle: "إحصائيات الأطباء",
                chartTitle: "التوزيع حسب التخصص",
                kpiTitle: "مؤشرات الأداء الرئيسية السريعة",
                languageText: "Français",
                exportCSVText: "تصدير CSV",
                importCSVText: "استيراد CSV",
                addMedText: "طبيب جديد",
                
                // Tableau
                tableId: "المعرف",
                tableNom: "اللقب",
                tablePrenom: "الاسم",
                tableEmail: "البريد الإلكتروني",
                tableSpecialite: "التخصص",
                tableTelephone: "الهاتف",
                tableDisponibilite: "التوفر",
                tableActions: "الإجراءات",
                
                // Boutons de tri
                sortNameText: "الاسم",
                sortSpecialiteText: "التخصص",
                sortDispoText: "التوفر",
                resetText: "إعادة تعيين",
                
                // Modal
                modalAddTitle: "إضافة طبيب",
                modalEditTitle: "تعديل الطبيب",
                labelNom: "اللقب *",
                labelPrenom: "الاسم *",
                labelEmail: "البريد الإلكتروني *",
                labelSpecialite: "التخصص *",
                labelTelephone: "الهاتف *",
                labelDisponibilite: "التوفر *",
                phoneFormat: "التنسيق: 0612345678",
                cancelText: "إلغاء",
                saveText: "حفظ",
                
                // Modal import CSV
                importModalTitle: "استيراد الأطباء (CSV)",
                instructionsTitle: "التعليمات:",
                instruction1: "يجب أن يحتوي ملف CSV على الأعمدة التالية (بالترتيب):",
                instruction2: "اللقب، الاسم، البريد الإلكتروني، التخصص، الهاتف، التوفر (نعم/لا)",
                instruction3: "يجب أن يكون السطر الأول هو عناوين الأعمدة",
                instruction4: "يجب أن يكون الفاصل فاصلة (,)",
                instruction5: "يجب أن يكون الترميز UTF-8",
                csvFileLabel: "اختر ملف CSV:",
                csvFileHelp: "التنسيق المقبول: .csv فقط",
                fileInfoTitle: "معلومات الملف:",
                cancelImportText: "إلغاء",
                importText: "استيراد",
                
                // Navigation
                logoText: "مستشفى كير",
                navDashboard: "لوحة القيادة",
                navPatients: "المرضى",
                navMedecins: "الأطباء",
                navRendezVous: "المواعيد",
                navUrgences: "الطوارئ",
                navRapports: "التقارير",
                
                // Boutons d'action
                editText: "تعديل",
                deleteText: "حذف",
                
                // Messages
                noResults: "لم يتم العثور على أي طبيب",
                confirmDelete: "هل أنت متأكد من رغبتك في حذف",
                deleteSuccess: "تم الحذف بنجاح",
                importSuccess: "تم الاستيراد بنجاح",
                exportSuccess: "تم التصدير بنجاح",
                resetSuccess: "تمت إعادة التعيين بنجاح",
                validationError: "يرجى ملء جميع الحقول الإلزامية"
            }
        };
        this.init();
    }

    init() {
        this.initializeStorage();
        this.setupSidebar();
        this.loadMedecins();
        this.setupEventListeners();
        this.updateCharts();
        this.applyLanguage(this.currentLanguage);
    }

    // ===== GESTION DE LA LANGUE =====
    applyLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('language', lang);
        
        const t = this.translations[lang];
        const isRTL = lang === 'ar';
        
        // Appliquer la direction du texte
        document.body.style.direction = isRTL ? 'rtl' : 'ltr';
        document.body.style.textAlign = isRTL ? 'right' : 'left';
        
        // Mettre à jour tous les textes
        Object.keys(t).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                if (key === 'languageText') {
                    element.textContent = lang === 'fr' ? 'العربية' : 'Français';
                } else {
                    element.textContent = t[key];
                }
            }
        });
        
        // Mettre à jour les boutons avec data-text
        document.querySelectorAll('[data-text-fr]').forEach(btn => {
            btn.textContent = lang === 'fr' ? btn.getAttribute('data-text-fr') : btn.getAttribute('data-text-ar');
        });
        
        // Mettre à jour le placeholder de recherche
        document.getElementById('searchInput').placeholder = lang === 'fr' ? 
            'Rechercher un médecin...' : 'بحث عن طبيب...';
        
        // Recharger les médecins pour mettre à jour les textes dynamiques
        this.loadMedecins();
    }

    toggleLanguage() {
        const newLang = this.currentLanguage === 'fr' ? 'ar' : 'fr';
        this.applyLanguage(newLang);
    }

    // ===== EXPORT CSV =====
    exportToCSV() {
        const medecins = this.getMedecins();
        
        // En-têtes CSV
        const headers = ['ID', 'Nom', 'Prénom', 'Email', 'Spécialité', 'Téléphone', 'Disponibilité'];
        
        // Convertir les données en format CSV
        const csvContent = [
            headers.join(','),
            ...medecins.map(medecin => [
                medecin.id,
                `"${medecin.nom}"`,
                `"${medecin.prenom}"`,
                `"${medecin.email}"`,
                `"${medecin.specialite}"`,
                `"${medecin.telephone}"`,
                medecin.disponibilite === 'O' ? 'Oui' : 'Non'
            ].join(','))
        ].join('\n');
        
        // Créer un blob et un lien de téléchargement
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        // Nom du fichier avec date
        const date = new Date().toISOString().slice(0, 10);
        const filename = `medecins_${date}.csv`;
        
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        Swal.fire({
            icon: 'success',
            title: this.currentLanguage === 'fr' ? 'Export réussi' : 'تم التصدير بنجاح',
            text: this.currentLanguage === 'fr' ? 
                `${medecins.length} médecins exportés avec succès` :
                `تم تصدير ${medecins.length} طبيب بنجاح`,
            timer: 1500,
            showConfirmButton: false
        });
    }

    // ===== IMPORT CSV =====
    openImportCSVModal() {
        document.getElementById('importCSVModal').style.display = 'flex';
        document.getElementById('csvFileInfo').style.display = 'none';
        document.getElementById('csvFile').value = '';
    }

    closeImportCSVModal() {
        document.getElementById('importCSVModal').style.display = 'none';
        document.getElementById('csvFileInfo').style.display = 'none';
        document.getElementById('csvFile').value = '';
    }

    handleCSVFileSelect(event) {
        const file = event.target.files[0];
        if (!file) return;

        // Vérifier l'extension
        if (!file.name.toLowerCase().endsWith('.csv')) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Format incorrect' : 'تنسيق غير صحيح',
                text: this.currentLanguage === 'fr' ? 
                    'Veuillez sélectionner un fichier CSV.' :
                    'يرجى اختيار ملف CSV.',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        // Afficher les informations du fichier
        const fileInfo = document.getElementById('csvFileInfo');
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const content = e.target.result;
            const lines = content.split('\n').filter(line => line.trim() !== '');
            
            document.getElementById('fileName').textContent = 
                `${this.currentLanguage === 'fr' ? 'Nom du fichier' : 'اسم الملف'}: ${file.name}`;
            document.getElementById('fileSize').textContent = 
                `${this.currentLanguage === 'fr' ? 'Taille' : 'الحجم'}: ${(file.size / 1024).toFixed(2)} KB`;
            document.getElementById('fileLines').textContent = 
                `${this.currentLanguage === 'fr' ? 'Lignes détectées' : 'عدد الأسطر'}: ${lines.length - 1} ${this.currentLanguage === 'fr' ? 'médecins' : 'طبيب'}`;
            
            fileInfo.style.display = 'block';
            
            // Stocker le contenu du fichier dans l'instance pour l'import
            this.csvContent = content;
        };
        
        reader.readAsText(file, 'UTF-8');
    }

    importFromCSV() {
        if (!this.csvContent) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Aucun fichier' : 'لا يوجد ملف',
                text: this.currentLanguage === 'fr' ? 
                    'Veuillez sélectionner un fichier CSV.' :
                    'يرجى اختيار ملف CSV.',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        const lines = this.csvContent.split('\n').filter(line => line.trim() !== '');
        
        if (lines.length < 2) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Fichier vide' : 'ملف فارغ',
                text: this.currentLanguage === 'fr' ? 
                    'Le fichier CSV est vide ou ne contient pas de données.' :
                    'ملف CSV فارغ أو لا يحتوي على بيانات.',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        // Récupérer les en-têtes
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        
        // Vérifier les en-têtes
        const requiredHeaders = ['Nom', 'Prénom', 'Email', 'Spécialité', 'Téléphone', 'Disponibilité'];
        const hasAllHeaders = requiredHeaders.every(h => 
            headers.some(header => header.toLowerCase().includes(h.toLowerCase()))
        );
        
        if (!hasAllHeaders) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Format incorrect' : 'تنسيق غير صحيح',
                html: this.currentLanguage === 'fr' ? 
                    'Les en-têtes du fichier CSV sont incorrects.<br>Colonnes requises : <strong>Nom, Prénom, Email, Spécialité, Téléphone, Disponibilité</strong>' :
                    'عناوين ملف CSV غير صحيحة.<br>الأعمدة المطلوبة: <strong>اللقب، الاسم، البريد الإلكتروني، التخصص، الهاتف، التوفر</strong>',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        // Parser les données
        const medecins = [];
        const existingMedecins = this.getMedecins();
        let newId = existingMedecins.length > 0 ? Math.max(...existingMedecins.map(m => m.id)) + 1 : 1;
        
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i];
            if (!line.trim()) continue;
            
            // Gérer les virgules dans les champs entre guillemets
            const regex = /,(?=(?:[^"]*"[^"]*")*[^"]*$)/;
            const values = line.split(regex).map(v => v.trim().replace(/"/g, ''));
            
            if (values.length >= 6) {
                const medecin = {
                    id: newId++,
                    nom: values[0] || '',
                    prenom: values[1] || '',
                    email: values[2] || '',
                    specialite: values[3] || '',
                    telephone: values[4] || '',
                    disponibilite: (values[5] || 'N').toUpperCase() === 'OUI' || 
                                   (values[5] || 'N').toUpperCase() === 'O' ? 'O' : 'N'
                };
                
                // Validation basique
                if (medecin.nom && medecin.prenom && medecin.email && medecin.specialite) {
                    medecins.push(medecin);
                }
            }
        }

        if (medecins.length === 0) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Aucune donnée valide' : 'لا توجد بيانات صالحة',
                text: this.currentLanguage === 'fr' ? 
                    'Aucune donnée valide trouvée dans le fichier CSV.' :
                    'لم يتم العثور على بيانات صالحة في ملف CSV.',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        // Confirmer l'import
        Swal.fire({
            title: this.currentLanguage === 'fr' ? 'Confirmer l\'import' : 'تأكيد الاستيراد',
            html: this.currentLanguage === 'fr' ? 
                `Voulez-vous importer <strong>${medecins.length} médecins</strong> ?<br><small>Les médecins existants seront conservés.</small>` :
                `هل تريد استيراد <strong>${medecins.length} طبيب</strong> ؟<br><small>سيتم الاحتفاظ بالأطباء الحاليين.</small>`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#10b981',
            cancelButtonColor: '#64748b',
            confirmButtonText: this.currentLanguage === 'fr' ? 'Oui, importer' : 'نعم، استيراد',
            cancelButtonText: this.currentLanguage === 'fr' ? 'Annuler' : 'إلغاء'
        }).then((result) => {
            if (result.isConfirmed) {
                // Ajouter les nouveaux médecins
                const allMedecins = [...existingMedecins, ...medecins];
                this.saveMedecins(allMedecins);
                
                this.loadMedecins();
                this.updateCharts();
                this.closeImportCSVModal();
                
                Swal.fire({
                    icon: 'success',
                    title: this.currentLanguage === 'fr' ? 'Import réussi' : 'تم الاستيراد بنجاح',
                    text: this.currentLanguage === 'fr' ? 
                        `${medecins.length} médecins importés avec succès. Total : ${allMedecins.length} médecins` :
                        `تم استيراد ${medecins.length} طبيب بنجاح. الإجمالي: ${allMedecins.length} طبيب`,
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    }

    setupSidebar() {
        const btn = document.getElementById('hamburgerBtn');
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('overlay');

        if (!btn || !sidebar) return;

        // Appliquer l'état initial
        if (this.isSidebarCollapsed) {
            sidebar.classList.add('collapsed');
        }

        btn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            this.isSidebarCollapsed = sidebar.classList.contains('collapsed');
            
            // Sauvegarder l'état dans localStorage
            localStorage.setItem('sidebarCollapsed', this.isSidebarCollapsed);
            
            const icon = btn.querySelector('i');
            icon.className = sidebar.classList.contains('collapsed') 
                ? 'fas fa-bars' 
                : 'fas fa-times';
            
            // Afficher l'overlay seulement sur mobile
            if (window.innerWidth <= 1024) {
                if (overlay) overlay.classList.toggle('active');
            }
        });

        if (overlay) {
            overlay.addEventListener('click', () => {
                sidebar.classList.add('collapsed');
                overlay.classList.remove('active');
                btn.querySelector('i').className = 'fas fa-bars';
                this.isSidebarCollapsed = true;
                localStorage.setItem('sidebarCollapsed', 'true');
            });
        }

        // Fermer la sidebar sur mobile en cliquant sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 1024) {
                    sidebar.classList.add('collapsed');
                    if (overlay) overlay.classList.remove('active');
                    btn.querySelector('i').className = 'fas fa-bars';
                    this.isSidebarCollapsed = true;
                    localStorage.setItem('sidebarCollapsed', 'true');
                }
            });
        });
    }

    // 1. Gestion du LocalStorage avec noms marocains
    initializeStorage() {
        if (!localStorage.getItem('medecins')) {
            const medecinsMarocains = [
                { 
                    id: 1,
                    nom: "EL ALAOUI", 
                    prenom: "Fatima", 
                    email: "f.elaalaoui@hopital.fr",
                    specialite: "Cardiologie", 
                    telephone: "0612345678", 
                    disponibilite: "O"
                },
                { 
                    id: 2,
                    nom: "BENNOUNA", 
                    prenom: "Karim", 
                    email: "k.bennouna@hopital.fr",
                    specialite: "Chirurgie", 
                    telephone: "0623456789", 
                    disponibilite: "N"
                },
                { 
                    id: 3,
                    nom: "CHRAIBI", 
                    prenom: "Laila", 
                    email: "l.chraibi@hopital.fr",
                    specialite: "Pédiatrie", 
                    telephone: "0634567890", 
                    disponibilite: "O"
                },
                { 
                    id: 4,
                    nom: "KADIRI", 
                    prenom: "Ahmed", 
                    email: "a.kadiri@hopital.fr",
                    specialite: "Neurologie", 
                    telephone: "0645678901", 
                    disponibilite: "O"
                },
                { 
                    id: 5,
                    nom: "RAHMOUNI", 
                    prenom: "Amina", 
                    email: "a.rahmouni@hopital.fr",
                    specialite: "Maternité", 
                    telephone: "0656789012", 
                    disponibilite: "N"
                },
                { 
                    id: 6,
                    nom: "ESSADEK", 
                    prenom: "Youssef", 
                    email: "y.essadek@hopital.fr",
                    specialite: "Urgences", 
                    telephone: "0667890123", 
                    disponibilite: "O"
                },
                { 
                    id: 7,
                    nom: "BELARBI", 
                    prenom: "Nadia", 
                    email: "n.belarbi@hopital.fr",
                    specialite: "Pédiatrie", 
                    telephone: "0678901234", 
                    disponibilite: "O"
                },
                { 
                    id: 8,
                    nom: "AMIROUCHE", 
                    prenom: "Mehdi", 
                    email: "m.amirouche@hopital.fr",
                    specialite: "Cardiologie", 
                    telephone: "0689012345", 
                    disponibilite: "N"
                },
                { 
                    id: 9,
                    nom: "ZERHOUNI", 
                    prenom: "Sara", 
                    email: "s.zerhouni@hopital.fr",
                    specialite: "Neurologie", 
                    telephone: "0690123456", 
                    disponibilite: "O"
                },
                { 
                    id: 10,
                    nom: "LAMRANI", 
                    prenom: "Omar", 
                    email: "o.lamrani@hopital.fr",
                    specialite: "Chirurgie", 
                    telephone: "0611223344", 
                    disponibilite: "O"
                }
            ];
            
            localStorage.setItem('medecins', JSON.stringify(medecinsMarocains));
        }
    }

    getMedecins() {
        return JSON.parse(localStorage.getItem('medecins')) || [];
    }

    saveMedecins(medecins) {
        localStorage.setItem('medecins', JSON.stringify(medecins));
    }

    // 2. CRUD Operations
    addMedecin(medecinData) {
        const medecins = this.getMedecins();
        const newId = medecins.length > 0 ? Math.max(...medecins.map(m => m.id)) + 1 : 1;
        
        const newMedecin = {
            id: newId,
            nom: medecinData.nom,
            prenom: medecinData.prenom,
            email: medecinData.email,
            specialite: medecinData.specialite,
            telephone: medecinData.telephone,
            disponibilite: medecinData.disponibilite || 'N'
        };

        medecins.push(newMedecin);
        this.saveMedecins(medecins);
        return newMedecin;
    }

    updateMedecin(id, medecinData) {
        const medecins = this.getMedecins();
        const index = medecins.findIndex(m => m.id === id);
        
        if (index !== -1) {
            medecins[index] = {
                ...medecins[index],
                nom: medecinData.nom,
                prenom: medecinData.prenom,
                email: medecinData.email,
                specialite: medecinData.specialite,
                telephone: medecinData.telephone,
                disponibilite: medecinData.disponibilite
            };
            
            this.saveMedecins(medecins);
            return medecins[index];
        }
        return null;
    }

    deleteMedecin(id) {
        const medecins = this.getMedecins();
        const filteredMedecins = medecins.filter(m => m.id !== id);
        this.saveMedecins(filteredMedecins);
    }

    getMedecinById(id) {
        const medecins = this.getMedecins();
        return medecins.find(m => m.id === id);
    }

    // 3. Tri des médecins
    sortMedecins(medecins, field, direction = 'asc') {
        return [...medecins].sort((a, b) => {
            let valueA, valueB;
            
            switch(field) {
                case 'nom':
                    valueA = `${a.nom} ${a.prenom}`.toLowerCase();
                    valueB = `${b.nom} ${b.prenom}`.toLowerCase();
                    break;
                case 'specialite':
                    valueA = a.specialite.toLowerCase();
                    valueB = b.specialite.toLowerCase();
                    break;
                case 'disponibilite':
                    valueA = a.disponibilite;
                    valueB = b.disponibilite;
                    // Trier: "O" (disponible) avant "N" (indisponible)
                    if (valueA === 'O' && valueB === 'N') return direction === 'asc' ? -1 : 1;
                    if (valueA === 'N' && valueB === 'O') return direction === 'asc' ? 1 : -1;
                    return 0;
                default:
                    return 0;
            }
            
            if (valueA < valueB) return direction === 'asc' ? -1 : 1;
            if (valueA > valueB) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    }

    // 4. Affichage des médecins dans le tableau
    loadMedecins(filterText = '', forceSort = null) {
        let medecins = this.getMedecins();
        
        // Appliquer le filtre si nécessaire
        if (filterText) {
            const searchTerm = filterText.toLowerCase();
            medecins = medecins.filter(medecin => {
                return medecin.nom.toLowerCase().includes(searchTerm) ||
                       medecin.prenom.toLowerCase().includes(searchTerm) ||
                       medecin.specialite.toLowerCase().includes(searchTerm) ||
                       medecin.email.toLowerCase().includes(searchTerm) ||
                       (medecin.telephone && medecin.telephone.includes(searchTerm));
            });
        }
        
        // Appliquer le tri si spécifié
        if (forceSort) {
            this.currentSort = forceSort;
        }
        
        if (this.currentSort.field) {
            medecins = this.sortMedecins(medecins, this.currentSort.field, this.currentSort.direction);
        }
            
        // Pagination
        const totalItems = medecins.length;
        const totalPages = Math.ceil(totalItems / this.itemsPerPage);
        if (this.currentPage > totalPages) this.currentPage = totalPages || 1;
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        const medecinsToShow = medecins.slice(start, end); 

        const tableBody = document.getElementById('medecinsTableBody');
        
        if (medecinsToShow.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 40px;">
                        <i class="fas fa-search" style="font-size: 48px; color: #cbd5e1; margin-bottom: 15px; display: block;"></i>
                        <p style="color: #64748b;">
                            ${filterText ? 
                                (this.currentLanguage === 'fr' ? 'Aucun médecin trouvé pour "' : 'لم يتم العثور على أي طبيب لـ "') + 
                                filterText + 
                                (this.currentLanguage === 'fr' ? '"' : '"') : 
                                (this.currentLanguage === 'fr' ? 'Aucun médecin enregistré' : 'لا يوجد أطباء مسجلين')}
                        </p>
                    </td>
                </tr>
            `;
            this.updatePaginationInfo(0, 0, 0);
            this.renderPagination(0);
            return;
        }
          
        tableBody.innerHTML = medecinsToShow.map(m => `
            <tr>
                <td>${m.id}</td>
                <td>${m.nom}</td>
                <td>${m.prenom}</td>
                <td>${m.email}</td>
                <td>
                    <span class="specialite-badge" style="background: ${this.getSpecialiteColor(m.specialite)};">
                        ${m.specialite}
                    </span>
                </td>
                <td><span class="phone-number">${this.formatPhoneNumber(m.telephone)}</span></td>
                <td>
                    ${m.disponibilite === 'O' ? 
                        `<span style="color: #10b981;">
                            <i class="fas fa-check-circle"></i> 
                            ${this.currentLanguage === 'fr' ? 'Disponible' : 'متاح'}
                        </span>` : 
                        `<span style="color: #ef4444;">
                            <i class="fas fa-times-circle"></i> 
                            ${this.currentLanguage === 'fr' ? 'Indisponible' : 'غير متاح'}
                        </span>`}
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="medecinManager.editMedecin(${m.id})">
                            <i class="fas fa-edit"></i> 
                            ${this.currentLanguage === 'fr' ? 'Modifier' : 'تعديل'}
                        </button>
                        <button class="btn-delete" onclick="medecinManager.deleteMedecinHandler(${m.id})">
                            <i class="fas fa-trash"></i> 
                            ${this.currentLanguage === 'fr' ? 'Supprimer' : 'حذف'}
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        this.updateSortButtons();
        this.renderPagination(totalPages);
        this.updatePaginationInfo(totalItems, start + 1, end);
    }
    
    updatePaginationInfo(totalItems, start, end) {
        const infoDiv = document.getElementById('paginationInfo');
        if (totalItems > 0) {
            const text = this.currentLanguage === 'fr' ? 
                `Affichage ${start}-${end} sur ${totalItems} médecin${totalItems > 1 ? 's' : ''}` :
                `عرض ${start}-${end} من أصل ${totalItems} طبيب${totalItems > 1 ? '' : ''}`;
            infoDiv.textContent = text;
        } else {
            infoDiv.textContent = this.currentLanguage === 'fr' ? 
                'Aucun médecin à afficher' : 'لا يوجد أطباء للعرض';
        }
    }
    
    renderPagination(totalPages) {
        const container = document.getElementById('paginationContainer');
        container.innerHTML = '';

        if (totalPages <= 1) return;

        const createBtn = (text, page, disabled = false, active = false, icon = null) => {
            const btn = document.createElement('button');
            btn.classList.add('pagination-btn');
            
            if (icon) {
                btn.innerHTML = `<i class="fas fa-${icon}"></i>`;
            } else {
                btn.textContent = text;
            }
            
            if (disabled) {
                btn.disabled = true;
                btn.classList.add('disabled');
            }
            
            if (active) {
                btn.classList.add('active');
            }
            
            if (!disabled && page !== null) {
                btn.addEventListener('click', () => {
                    this.currentPage = page;
                    this.loadMedecins(this.currentFilter);
                });
            }
            
            return btn;
        };

        // Bouton précédent
        if (this.currentPage > 1) {
            container.appendChild(createBtn('', this.currentPage - 1, false, false, 'chevron-left'));
        }

        // Pages numérotées
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= this.currentPage - 1 && i <= this.currentPage + 1)) {
                container.appendChild(createBtn(i, i, false, i === this.currentPage));
            } else if (i === 2 && this.currentPage > 3) {
                const span = document.createElement('span');
                span.textContent = '...';
                span.style.cssText = 'padding: 8px 12px; color: #64748b;';
                container.appendChild(span);
            } else if (i === totalPages - 1 && this.currentPage < totalPages - 2) {
                const span = document.createElement('span');
                span.textContent = '...';
                span.style.cssText = 'padding: 8px 12px; color: #64748b;';
                container.appendChild(span);
            }
        }

        // Bouton suivant
        if (this.currentPage < totalPages) {
            container.appendChild(createBtn('', this.currentPage + 1, false, false, 'chevron-right'));
        }
    }

    updateSortButtons() {
        // Réinitialiser tous les boutons
        document.querySelectorAll('.btn-tri').forEach(btn => {
            btn.classList.remove('active');
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-sort';
            }
        });
        
        // Activer le bouton de tri courant
        if (this.currentSort.field) {
            const btnId = `tri${this.currentSort.field.charAt(0).toUpperCase() + this.currentSort.field.slice(1)}`;
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.classList.add('active');
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.className = this.currentSort.direction === 'asc' ? 
                        'fas fa-sort-down' : 'fas fa-sort-up';
                }
            }
        }
    }

    formatPhoneNumber(phone) {
        if (!phone) return '';
        return phone.replace(/(\d{2})(?=\d)/g, '$1 ');
    }
    
    getSpecialiteColor(specialite) {
        const colors = {
            'Cardiologie': '#dc2626',
            'Pédiatrie': '#0ea5e9',
            'Chirurgie': '#059669',
            'Urgences': '#f97316',
            'Maternité': '#d946ef',
            'Neurologie': '#7c3aed'
        };
        return colors[specialite] || '#6b7280';
    }

    // 5. Gestion des événements
    setupEventListeners() {
        // Bouton Ajouter
        document.getElementById('addMedBtn').addEventListener('click', () => {
            this.openModal('add');
        });

        // Bouton Annuler
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Formulaire
        document.getElementById('medecinForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveMedecin();
        });

        // Fermer modal en cliquant en dehors
        document.getElementById('medecinModal').addEventListener('click', (e) => {
            if (e.target.id === 'medecinModal') {
                this.closeModal();
            }
        });
        
        // Barre de recherche
        const searchInput = document.getElementById('searchInput');
        const clearSearch = document.getElementById('clearSearch');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.currentFilter = e.target.value;
                this.currentPage = 1;
                this.searchMedecins(e.target.value);
            });
        }
        
        if (clearSearch) {
            clearSearch.addEventListener('click', () => {
                document.getElementById('searchInput').value = '';
                this.currentFilter = '';
                this.currentPage = 1;
                this.searchMedecins('');
            });
        }
        
        // Boutons de tri
        document.getElementById('triNom').addEventListener('click', () => {
            this.toggleSort('nom');
        });
        
        document.getElementById('triSpecialite').addEventListener('click', () => {
            this.toggleSort('specialite');
        });
        
        document.getElementById('triDisponibilite').addEventListener('click', () => {
            this.toggleSort('disponibilite');
        });
        
        // Bouton de réinitialisation
        document.getElementById('resetTri').addEventListener('click', () => {
            this.resetSortAndFilter();
        });
        
        // Bouton export CSV
        document.getElementById('exportCSVBtn').addEventListener('click', () => {
            this.exportToCSV();
        });
        
        // Bouton import CSV
        document.getElementById('importCSVBtn').addEventListener('click', () => {
            this.openImportCSVModal();
        });
        
        // Bouton de langue
        document.getElementById('toggleLanguageBtn').addEventListener('click', () => {
            this.toggleLanguage();
        });
        
        // Gestion du modal d'import CSV
        document.getElementById('csvFile').addEventListener('change', (e) => {
            this.handleCSVFileSelect(e);
        });
        
        document.getElementById('confirmImportBtn').addEventListener('click', () => {
            this.importFromCSV();
        });
        
        document.getElementById('cancelImportBtn').addEventListener('click', () => {
            this.closeImportCSVModal();
        });
        
        // Fermer modal import CSV en cliquant en dehors
        document.getElementById('importCSVModal').addEventListener('click', (e) => {
            if (e.target.id === 'importCSVModal') {
                this.closeImportCSVModal();
            }
        });
    }
    
    toggleSort(field) {
        if (this.currentSort.field === field) {
            // Inverser la direction
            this.currentSort.direction = this.currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            // Nouveau tri
            this.currentSort.field = field;
            this.currentSort.direction = 'asc';
        }
        
        this.currentPage = 1;
        this.loadMedecins(this.currentFilter);
    }
    
    resetSortAndFilter() {
        this.currentSort = { field: null, direction: 'asc' };
        this.currentFilter = '';
        this.currentPage = 1;
        
        document.getElementById('searchInput').value = '';
        this.loadMedecins();
        
        Swal.fire({
            icon: 'success',
            title: this.currentLanguage === 'fr' ? 'Filtres réinitialisés' : 'تمت إعادة تعيين الفلاتر',
            text: this.currentLanguage === 'fr' ? 
                'Tous les filtres et tris ont été réinitialisés.' :
                'تمت إعادة تعيين جميع الفلاتر والترتيبات.',
            timer: 1500,
            showConfirmButton: false
        });
    }

    // 6. Modal Management
    openModal(mode, medecinId = null) {
        const modal = document.getElementById('medecinModal');
        const title = document.getElementById('modalTitle');
        
        if (mode === 'add') {
            title.textContent = this.currentLanguage === 'fr' ? 
                'Ajouter un Médecin' : 'إضافة طبيب';
            this.currentMedecinId = null;
            this.resetForm();
        } else if (mode === 'edit' && medecinId) {
            title.textContent = this.currentLanguage === 'fr' ? 
                'Modifier le Médecin' : 'تعديل الطبيب';
            this.currentMedecinId = medecinId;
            this.fillForm(medecinId);
        }
        
        modal.style.display = 'flex';
    }

    closeModal() {
        document.getElementById('medecinModal').style.display = 'none';
        this.resetForm();
    }

    resetForm() {
        document.getElementById('medecinForm').reset();
        document.getElementById('medecinId').value = '';
    }

    fillForm(medecinId) {
        const medecin = this.getMedecinById(medecinId);
        if (medecin) {
            document.getElementById('medecinNom').value = medecin.nom;
            document.getElementById('medecinPrenom').value = medecin.prenom;
            document.getElementById('medecinEmail').value = medecin.email;
            document.getElementById('medecinSpecialite').value = medecin.specialite;
            document.getElementById('medecinTelephone').value = medecin.telephone;
            document.getElementById('medecinDisponibilite').value = medecin.disponibilite;
        }
    }

    // 7. Sauvegarde (Add/Update) avec SweetAlert
    async saveMedecin() {
        const formData = {
            nom: document.getElementById('medecinNom').value.trim(),
            prenom: document.getElementById('medecinPrenom').value.trim(),
            email: document.getElementById('medecinEmail').value.trim(),
            specialite: document.getElementById('medecinSpecialite').value,
            telephone: document.getElementById('medecinTelephone').value.trim(),
            disponibilite: document.getElementById('medecinDisponibilite').value || 'N'
        };

        // Validation
        if (!formData.nom || !formData.prenom || !formData.email || !formData.specialite || !formData.telephone) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Champs obligatoires' : 'حقول إلزامية',
                text: this.currentLanguage === 'fr' ? 
                    'Veuillez remplir tous les champs obligatoires.' :
                    'يرجى ملء جميع الحقول الإلزامية.',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }
     
        if (!this.validateEmail(formData.email)) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Email invalide' : 'بريد إلكتروني غير صالح',
                text: this.currentLanguage === 'fr' ? 
                    'Veuillez entrer une adresse email valide.' :
                    'يرجى إدخال عنوان بريد إلكتروني صالح.',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }
        
        if (!this.validatePhoneNumber(formData.telephone)) {
            Swal.fire({
                icon: 'error',
                title: this.currentLanguage === 'fr' ? 'Téléphone invalide' : 'رقم هاتف غير صالح',
                text: this.currentLanguage === 'fr' ? 
                    'Format: 0612345678 (10 chiffres)' :
                    'التنسيق: 0612345678 (10 أرقام)',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        if (this.currentMedecinId) {
            this.updateMedecin(this.currentMedecinId, formData);
            Swal.fire({
                icon: 'success',
                title: this.currentLanguage === 'fr' ? 'Médecin modifié' : 'تم تعديل الطبيب',
                text: this.currentLanguage === 'fr' ? 
                    'Les informations du médecin ont été mises à jour.' :
                    'تم تحديث معلومات الطبيب.',
                timer: 1500,
                showConfirmButton: false
            });
        } else {
            this.addMedecin(formData);
            Swal.fire({
                icon: 'success',
                title: this.currentLanguage === 'fr' ? 'Médecin ajouté' : 'تم إضافة الطبيب',
                text: this.currentLanguage === 'fr' ? 
                    'Le nouveau médecin a été ajouté avec succès.' :
                    'تمت إضافة الطبيب الجديد بنجاح.',
                timer: 1500,
                showConfirmButton: false
            });
        }

        this.loadMedecins();
        this.updateCharts();
        this.closeModal();
    }
    
    validatePhoneNumber(telephone) {
        const phoneRegex = /^(0[1-9])(\d{2}){4}$/;
        return phoneRegex.test(telephone);
    }
    
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // 8. Édition et Suppression avec SweetAlert
    editMedecin(id) {
        this.openModal('edit', id);
    }

    async deleteMedecinHandler(id) {
        const medecin = this.getMedecinById(id);
        if (!medecin) return;

        const result = await Swal.fire({
            title: this.currentLanguage === 'fr' ? 'Supprimer le médecin ?' : 'حذف الطبيب؟',
            html: this.currentLanguage === 'fr' ? 
                `Êtes-vous sûr de vouloir supprimer <strong>Dr. ${medecin.prenom} ${medecin.nom}</strong> ?` :
                `هل أنت متأكد من رغبتك في حذف <strong>د. ${medecin.prenom} ${medecin.nom}</strong> ؟`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#64748b',
            confirmButtonText: this.currentLanguage === 'fr' ? 'Oui, supprimer' : 'نعم، احذف',
            cancelButtonText: this.currentLanguage === 'fr' ? 'Annuler' : 'إلغاء'
        });

        if (result.isConfirmed) {
            this.deleteMedecin(id);
            this.loadMedecins();
            this.updateCharts();
            
            Swal.fire({
                icon: 'success',
                title: this.currentLanguage === 'fr' ? 'Supprimé !' : 'تم الحذف!',
                text: this.currentLanguage === 'fr' ? 
                    'Le médecin a été supprimé avec succès.' :
                    'تم حذف الطبيب بنجاح.',
                timer: 1500,
                showConfirmButton: false
            });
        }
    }
    
    // Recherche de médecins
    searchMedecins(searchTerm) {
        this.loadMedecins(searchTerm);
    }

    // 9. Calcul des KPI et graphiques
    getMedecinsStats() {
        const medecins = this.getMedecins();
        
        const specialiteCounts = {};
        let disponibleCount = 0;
        let indisponibleCount = 0;

        medecins.forEach(medecin => {
            specialiteCounts[medecin.specialite] = (specialiteCounts[medecin.specialite] || 0) + 1;
            
            if (medecin.disponibilite === 'O') {
                disponibleCount++;
            } else {
                indisponibleCount++;
            }
        });

        return {
            total: medecins.length,
            specialiteDistribution: specialiteCounts,
            disponibleCount: disponibleCount,
            indisponibleCount: indisponibleCount,
            disponibilitePercentage: medecins.length > 0 ? 
                Math.round((disponibleCount / medecins.length) * 100) : 0
        };
    }

    updateCharts() {
        const stats = this.getMedecinsStats();
        
        this.updateQuickStats(stats);
        this.createHorizontalBarChart(stats.specialiteDistribution);
    }

    updateQuickStats(stats) {
        const quickStatsDiv = document.getElementById('quickStats');
        if (quickStatsDiv) {
            const totalText = this.currentLanguage === 'fr' ? 'Total Médecins' : 'إجمالي الأطباء';
            const availableText = this.currentLanguage === 'fr' ? 'Médecins Disponibles' : 'الأطباء المتاحون';
            const unavailableText = this.currentLanguage === 'fr' ? 'Médecins Indisponibles' : 'الأطباء غير المتاحين';
            const rateText = this.currentLanguage === 'fr' ? 'Taux de Disponibilité' : 'معدل التوفر';
            
            quickStatsDiv.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                    <div style="background: #f8fafc; padding: 20px; border-radius: 10px; border: 1px solid #fbbf24;">
                        <div style="font-size: 32px; font-weight: bold; color: #92400e;">${stats.total}</div>
                        <div style="color: #64748b; font-size: 14px;">${totalText}</div>
                    </div>
                    <div style="background: #f8fafc; padding: 20px; border-radius: 10px; border: 1px solid #fbbf24;">
                        <div style="font-size: 32px; font-weight: bold; color: #92400e;">${stats.disponibleCount}</div>
                        <div style="color: #64748b; font-size: 14px;">${availableText}</div>
                    </div>
                    <div style="background: #f8fafc; padding: 20px; border-radius: 10px; border: 1px solid #fbbf24;">
                        <div style="font-size: 32px; font-weight: bold; color: #92400e;">${stats.indisponibleCount}</div>
                        <div style="color: #64748b; font-size: 14px;">${unavailableText}</div>
                    </div>
                    <div style="background: #f8fafc; padding: 20px; border-radius: 10px; border: 1px solid #fbbf24;">
                        <div style="font-size: 32px; font-weight: bold; color: #92400e;">${stats.disponibilitePercentage}%</div>
                        <div style="color: #64748b; font-size: 14px;">${rateText}</div>
                    </div>
                </div>
            `;
        }
    }

    createHorizontalBarChart(specialiteDistribution) {
        const ctx = document.getElementById('medecinsBySpecialiteChart');
        if (!ctx) return;
        
        if (this.chartInstance) {
            this.chartInstance.destroy();
        }

        const specialites = Object.keys(specialiteDistribution);
        const counts = Object.values(specialiteDistribution);
        
        const combined = specialites.map((spec, i) => ({ spec, count: counts[i] }));
        combined.sort((a, b) => b.count - a.count);
        const sortedSpecialites = combined.map(item => item.spec);
        const sortedCounts = combined.map(item => item.count);
        
        const tooltipLabel = this.currentLanguage === 'fr' ? 'médecin(s)' : 'طبيب(أطباء)';
        
        this.chartInstance = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: sortedSpecialites,
                datasets: [{
                    label: this.currentLanguage === 'fr' ? 'Nombre de médecins' : 'عدد الأطباء',
                    data: sortedCounts,
                    backgroundColor: sortedSpecialites.map(spec => this.getSpecialiteColor(spec)),
                    borderColor: '#ffffff',
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#f59e0b',
                        borderWidth: 1,
                        cornerRadius: 8,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return `${context.raw} ${tooltipLabel}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(245, 158, 11, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#92400e',
                            font: {
                                size: 12
                            }
                        }
                    },
                    y: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: '#92400e',
                            font: {
                                size: 13,
                                weight: '500'
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
}

// Initialisation
const medecinManager = new MedecinManager();