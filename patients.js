
        // Gestion de la traduction
        const translations = {
            fr: {
                // Barre de langue
                welcome: "Bienvenue à l'Hôpital",
                hospitalName: "HôpitalCare",
                
                // Titres
                pageTitle: "Gestion des Patients",
                patientList: "Liste des Patients",
                patientStats: "Statistiques des Patients",
                
                // Boutons
                newPatient: "Nouveau Patient",
                importCSV: "Importer CSV",
                exportCSV: "Exporter CSV",
                save: "Enregistrer",
                cancel: "Annuler",
                edit: "Modifier",
                delete: "Supprimer",
                
                // En-têtes tableau
                id: "ID",
                lastName: "Nom",
                firstName: "Prénom",
                age: "Âge",
                gender: "Genre",
                phone: "Téléphone",
                service: "Service",
                admissionDate: "Date Admission",
                actions: "Actions",
                
                // Placeholders
                searchPatient: "Rechercher un patient...",
                sortBy: "Trier par...",
                name: "Nom",
                
                // Formulaires
                select: "Sélectionner",
                male: "Masculin",
                female: "Féminin",
                cardiology: "Cardiologie",
                pediatrics: "Pédiatrie",
                surgery: "Chirurgie",
                emergency: "Urgences",
                maternity: "Maternité",
                neurology: "Neurologie",
                
                // KPI
                serviceDistribution: "Répartition par Service",
                quickKPIs: "KPI Rapides",
                totalPatients: "Total Patients",
                averageAge: "Âge Moyen",
                malePatients: "Patients Hommes",
                femalePatients: "Patients Femmes",
                
                // Menu sidebar
                dashboard: "Tableau de bord",
                patients: "Patients",
                doctors: "Médecins",
                appointments: "Rendez-vous",
                emergencies: "Urgences",
                reports: "Rapports",
                
                // Messages
                noPatients: "Aucun patient trouvé",
                confirmDelete: "Êtes-vous sûr de vouloir supprimer ce patient?"
            },
            ar: {
                // Barre de langue
                welcome: "مرحبا بكم في المستشفى",
                hospitalName: "مستشفى الرعاية",
                
                // Titres
                pageTitle: "إدارة المرضى",
                patientList: "قائمة المرضى",
                patientStats: "إحصائيات المرضى",
                
                // Boutons
                newPatient: "مريض جديد",
                importCSV: "استيراد CSV",
                exportCSV: "تصدير CSV",
                save: "حفظ",
                cancel: "إلغاء",
                edit: "تعديل",
                delete: "حذف",
                
                // En-têtes tableau
                id: "الرقم",
                lastName: "الاسم العائلي",
                firstName: "الاسم الشخصي",
                age: "العمر",
                gender: "الجنس",
                phone: "الهاتف",
                service: "القسم",
                admissionDate: "تاريخ الدخول",
                actions: "الإجراءات",
                
                // Placeholders
                searchPatient: "بحث عن مريض...",
                sortBy: "ترتيب حسب...",
                name: "الاسم",
                
                // Formulaires
                select: "اختر",
                male: "ذكر",
                female: "أنثى",
                cardiology: "أمراض القلب",
                pediatrics: "طب الأطفال",
                surgery: "الجراحة",
                emergency: "الطوارئ",
                maternity: "الأمومة",
                neurology: "الأعصاب",
                
                // KPI
                serviceDistribution: "التوزيع حسب القسم",
                quickKPIs: "المؤشرات السريعة",
                totalPatients: "إجمالي المرضى",
                averageAge: "متوسط العمر",
                malePatients: "المرضى الذكور",
                femalePatients: "المرضى الإناث",
                
                // Menu sidebar
                dashboard: "لوحة القيادة",
                patients: "المرضى",
                doctors: "الأطباء",
                appointments: "المواعيد",
                emergencies: "الطوارئ",
                reports: "التقارير",
                
                // Messages
                noPatients: "لم يتم العثور على مرضى",
                confirmDelete: "هل أنت متأكد من حذف هذا المريض؟"
            }
        };

        let currentLang = 'fr';

        // Fonction de traduction
        function translatePage(lang) {
            currentLang = lang;
            
            // Mettre à jour la direction du texte
            if (lang === 'ar') {
                document.body.style.direction = 'rtl';
                document.body.style.textAlign = 'right';
            } else {
                document.body.style.direction = 'ltr';
                document.body.style.textAlign = 'left';
            }
            
            // Traduire les éléments avec data-i18n
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[lang][key]) {
                    el.textContent = translations[lang][key];
                }
            });
            
            // Traduire les placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (translations[lang][key]) {
                    el.placeholder = translations[lang][key];
                }
            });
            
            // Mettre à jour le texte de bienvenue
            document.getElementById('welcomeText').textContent = translations[lang].welcome;
            document.getElementById('hospitalName').textContent = translations[lang].hospitalName;
            
            // Mettre à jour les boutons de langue
            document.querySelectorAll('.lang-btn').forEach(btn => {
                if (btn.getAttribute('data-lang') === lang) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
            
            // Sauvegarder la langue dans localStorage
            localStorage.setItem('preferredLanguage', lang);
            
            // Recharger les données pour mettre à jour les messages
            if (typeof patientManager !== 'undefined') {
                patientManager.loadPatients();
            }
        }

        // Gestion des boutons de langue
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                translatePage(lang);
            });
        });

        // Charger la langue sauvegardée ou utiliser le français par défaut
        document.addEventListener('DOMContentLoaded', () => {
            const savedLang = localStorage.getItem('preferredLanguage') || 'fr';
            translatePage(savedLang);
        });

        class PatientManager {
            constructor() {
                this.currentPatientId = null;
                this.chartInstance = null;
                this.currentPage = 1;
                this.itemsPerPage = 10;
                this.sortDirection = null;
                this.sortField = null;
                this.isSidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
                this.init();
            }

            init() {
                this.initializeStorage();
                this.setupSidebar();
                this.loadPatients();
                this.setupEventListeners();
                this.updateCharts();
                this.setupCSVHandlers();
            }

            setupCSVHandlers() {
                // Import CSV
                document.getElementById('importCSV').addEventListener('click', () => {
                    document.getElementById('csvFileInput').click();
                });

                document.getElementById('csvFileInput').addEventListener('change', (e) => {
                    this.importCSV(e.target.files[0]);
                });

                // Export CSV
                document.getElementById('exportCSV').addEventListener('click', () => {
                    this.exportCSV();
                });
            }

            // Import CSV
            importCSV(file) {
                if (!file) return;

                const reader = new FileReader();
                reader.onload = (e) => {
                    const csvData = e.target.result;
                    const patients = this.parseCSV(csvData);
                    
                    if (patients.length > 0) {
                        // Fusionner avec les patients existants
                        const existingPatients = this.getPatients();
                        const mergedPatients = [...existingPatients, ...patients];
                        
                        // S'assurer que les IDs sont uniques
                        let maxId = existingPatients.length > 0 
                            ? Math.max(...existingPatients.map(p => p.id)) 
                            : 0;
                        
                        patients.forEach(p => {
                            if (existingPatients.find(ep => 
                                ep.nom === p.nom && 
                                ep.prenom === p.prenom && 
                                ep.telephone === p.telephone)) {
                                return; // Patient déjà existant
                            }
                            p.id = ++maxId;
                            p.dateAdmission = p.dateAdmission || new Date().toISOString().split('T')[0];
                            existingPatients.push(p);
                        });

                        this.savePatients(existingPatients);
                        this.loadPatients();
                        this.updateCharts();
                        
                        Swal.fire({
                            title: 'Succès',
                            text: `${patients.length} patients importés avec succès`,
                            icon: 'success',
                            confirmButtonText: 'OK'
                        });
                    }
                };
                reader.readAsText(file);
            }

            parseCSV(csvText) {
                const lines = csvText.split('\n');
                const patients = [];
                
                // Sauter l'en-tête
                for (let i = 1; i < lines.length; i++) {
                    const line = lines[i].trim();
                    if (!line) continue;
                    
                    const values = line.split(',').map(v => v.trim());
                    if (values.length >= 6) {
                        const patient = {
                            nom: values[0] || '',
                            prenom: values[1] || '',
                            age: parseInt(values[2]) || 0,
                            genre: values[3] || 'M',
                            telephone: values[4] || '',
                            service: values[5] || 'Cardiologie',
                            dateAdmission: values[6] || new Date().toISOString().split('T')[0]
                        };
                        
                        if (patient.nom && patient.prenom) {
                            patients.push(patient);
                        }
                    }
                }
                
                return patients;
            }

            // Export CSV
            exportCSV() {
                const patients = this.getPatients();
                if (patients.length === 0) {
                    Swal.fire({
                        title: 'Information',
                        text: 'Aucun patient à exporter',
                        icon: 'info',
                        confirmButtonText: 'OK'
                    });
                    return;
                }

                // Créer l'en-tête CSV
                let csvContent = "Nom,Prénom,Âge,Genre,Téléphone,Service,Date Admission\n";
                
                // Ajouter les données
                patients.forEach(patient => {
                    const row = [
                        patient.nom,
                        patient.prenom,
                        patient.age,
                        patient.genre,
                        patient.telephone,
                        patient.service,
                        patient.dateAdmission
                    ].join(',');
                    csvContent += row + '\n';
                });

                // Créer un blob et télécharger
                const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                const link = document.createElement('a');
                const url = URL.createObjectURL(blob);
                
                link.setAttribute('href', url);
                link.setAttribute('download', `patients_${new Date().toISOString().split('T')[0]}.csv`);
                link.style.visibility = 'hidden';
                
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                Swal.fire({
                    title: 'Succès',
                    text: `${patients.length} patients exportés avec succès`,
                    icon: 'success',
                    confirmButtonText: 'OK'
                });
            }

            // ... Le reste de votre code PatientManager reste inchangé ...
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
                    sidebar.classList.toggle('collapsed');//si cest pas collpased il devient collapsed sil est o retire le collapsed cest ce que toggle fait elle remplace le if else
                    this.isSidebarCollapsed = sidebar.classList.contains('collapsed');
                    
                    // Sauvegarder l'état dans localStorage
                    localStorage.setItem('sidebarCollapsed', this.isSidebarCollapsed);
                    
                    const icon = btn.querySelector('i');
                    icon.className = sidebar.classList.contains('collapsed') 
                        ? 'fas fa-bars' 
                        : 'fas fa-times';
                    
                    // Afficher l'overlay seulement sur mobile
                    if (window.innerWidth <= 1024) {
                        overlay.classList.toggle('active');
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

            // 1. Gestion du LocalStorage
            initializeStorage() {
                if (!localStorage.getItem('patients')) {
                    const samplePatients = [
                        { id: 1, nom: "Dupont", prenom: "Jean", age: 45, genre: "M", telephone: "0612345678", service: "Cardiologie", dateAdmission: "2024-01-02" },
                        { id: 2, nom: "Martin", prenom: "Sophie", age: 32, genre: "F", telephone: "0623456789", service: "Pédiatrie", dateAdmission: "2024-01-05" },
                        { id: 3, nom: "Bernard", prenom: "Pierre", age: 67, genre: "M", telephone: "0634567890", service: "Chirurgie", dateAdmission: "2024-01-10" },
                        { id: 4, nom: "Dubois", prenom: "Marie", age: 28, genre: "F", telephone: "0645678901", service: "Maternité", dateAdmission: "2024-01-12" },
                        { id: 5, nom: "Leroy", prenom: "Thomas", age: 55, genre: "M", telephone: "0656789012", service: "Neurologie", dateAdmission: "2024-01-15" },
                        { id: 6, nom: "Moreau", prenom: "Luc", age: 40, genre: "M", telephone: "0667890123", service: "Urgences", dateAdmission: "2024-01-18" },
                        { id: 7, nom: "Roux", prenom: "Emma", age: 22, genre: "F", telephone: "0678901234", service: "Pédiatrie", dateAdmission: "2024-01-20" },
                        { id: 8, nom: "Fournier", prenom: "Nicolas", age: 60, genre: "M", telephone: "0689012345", service: "Cardiologie", dateAdmission: "2024-01-23" },
                        { id: 9, nom: "Girard", prenom: "Laura", age: 35, genre: "F", telephone: "0690123456", service: "Neurologie", dateAdmission: "2024-01-25" },
                        { id: 10, nom: "Lambert", prenom: "Paul", age: 50, genre: "M", telephone: "0611223344", service: "Chirurgie", dateAdmission: "2024-01-28" },
                        { id: 11, nom: "Bonnet", prenom: "Sarah", age: 29, genre: "F", telephone: "0622334455", service: "Maternité", dateAdmission: "2024-02-01" },
                        { id: 12, nom: "Francois", prenom: "Hugo", age: 44, genre: "M", telephone: "0633445566", service: "Urgences", dateAdmission: "2024-02-05" },
                        { id: 13, nom: "Gauthier", prenom: "Ines", age: 31, genre: "F", telephone: "0644556677", service: "Cardiologie", dateAdmission: "2024-02-08" },
                        { id: 14, nom: "Henry", prenom: "Mehdi", age: 38, genre: "M", telephone: "0655667788", service: "Neurologie", dateAdmission: "2024-02-10" },
                        { id: 15, nom: "Perrot", prenom: "Amina", age: 26, genre: "F", telephone: "0666778899", service: "Pédiatrie", dateAdmission: "2024-02-12" }
                    ];
                    localStorage.setItem('patients', JSON.stringify(samplePatients));
                }
            }

            getPatients() {
                return JSON.parse(localStorage.getItem('patients')) || [];
            }

            savePatients(patients) {
                localStorage.setItem('patients', JSON.stringify(patients));
            }

            // 2. CRUD Operations
            addPatient(patientData) {
                const patients = this.getPatients();
                const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
                
                const newPatient = {
                    id: newId,
                    nom: patientData.nom,
                    prenom: patientData.prenom, 
                    age: parseInt(patientData.age),
                    genre: patientData.genre,
                    telephone: patientData.telephone,
                    service: patientData.service,
                    dateAdmission: new Date().toISOString().split('T')[0]
                };

                patients.push(newPatient);
                this.savePatients(patients);
                return newPatient;
            }

            updatePatient(id, patientData) {
                const patients = this.getPatients();
                const index = patients.findIndex(p => p.id === id);
                
                if (index !== -1) {
                    patients[index] = {
                        ...patients[index],
                        nom: patientData.nom,
                        prenom: patientData.prenom,
                        age: parseInt(patientData.age),
                        genre: patientData.genre,
                        telephone: patientData.telephone,
                        service: patientData.service
                    };
                    
                    this.savePatients(patients);
                    return patients[index];
                }
                return null;
            }

            deletePatient(id) {
                const patients = this.getPatients();
                const filteredPatients = patients.filter(p => p.id !== id);
                this.savePatients(filteredPatients);
            }

            getPatientById(id) {
                const patients = this.getPatients();
                return patients.find(p => p.id === id);
            }

            // 3. Affichage des patients dans le tableau
            loadPatients(filterText = '', sortBy = '') {
                let patients = this.getPatients();
                
                // Appliquer le filtre si nécessaire
                if (filterText) {
                    const searchTerm = filterText.toLowerCase();
                    patients = patients.filter(patient => {
                        return patient.nom.toLowerCase().includes(searchTerm) ||
                               patient.prenom.toLowerCase().includes(searchTerm) ||
                               patient.service.toLowerCase().includes(searchTerm) ||
                               (patient.telephone && patient.telephone.includes(searchTerm));
                    });
                }
                
                // Appliquer le tri si nécessaire
                if (this.sortField && this.sortDirection) {
                    patients.sort((a, b) => {
                        let aValue = a[this.sortField];
                        let bValue = b[this.sortField];
                        
                        if (this.sortField === 'dateAdmission') {
                            aValue = new Date(aValue);
                            bValue = new Date(bValue);
                        }
                        
                        if (aValue < bValue) return this.sortDirection === 'asc' ? -1 : 1;
                        if (aValue > bValue) return this.sortDirection === 'asc' ? 1 : -1;
                        return 0;
                    });
                }
                    
                // Pagination
                const totalItems = patients.length;
                const totalPages = Math.ceil(totalItems / this.itemsPerPage);
                if (this.currentPage > totalPages) this.currentPage = totalPages || 1;
                const start = (this.currentPage - 1) * this.itemsPerPage;
                const end = start + this.itemsPerPage;
                const patientsToShow = patients.slice(start, end); 

                const tableBody = document.getElementById('patientsTableBody');
                
                if(patientsToShow.length === 0)  {
                    const noPatientsText = currentLang === 'fr' ? 'Aucun patient trouvé' : 'لم يتم العثور على مرضى';
                    tableBody.innerHTML = `
                        <tr>
                            <td colspan="9" style="text-align: center; padding: 40px;">
                                <i class="fas fa-search" style="font-size: 48px; color: #cbd5e1; margin-bottom: 15px; display: block;"></i>
                                <p style="color: #64748b;">
                                    ${filterText ? `${noPatientsText} pour "${filterText}"` : noPatientsText}
                                </p>
                            </td>
                        </tr>
                    `;
                    this.renderPagination(0);
                    return;
                }
                
                // Traduire les genres
                const genderMap = {
                    'M': currentLang === 'fr' ? 'Masculin' : 'ذكر',
                    'F': currentLang === 'fr' ? 'Féminin' : 'أنثى'
                };
                
                // Traduire les boutons
                const editText = currentLang === 'fr' ? 'Modifier' : 'تعديل';
                const deleteText = currentLang === 'fr' ? 'Supprimer' : 'حذف';
                  
                tableBody.innerHTML = patientsToShow.map(p => `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.nom}</td>
                        <td>${p.prenom}</td>
                        <td>${p.age}</td>
                        <td>${genderMap[p.genre] || p.genre}</td>
                        <td><span class="phone-number">${this.formatPhoneNumber(p.telephone)}</span></td>
                        <td>
                            <span class="service-badge" style="background: ${this.getServiceColor(p.service)}; color: white; padding: 5px 10px; border-radius: 20px; font-size: 14px;">
                                ${p.service}
                            </span>
                        </td>
                        <td>${p.dateAdmission}</td>
                        <td>
                            <div class="action-buttons">
                                <button class="btn-edit" onclick="patientManager.editPatient(${p.id})">
                                    <i class="fas fa-edit"></i> ${editText}
                                </button>
                                <button class="btn-delete" onclick="patientManager.deletePatientHandler(${p.id})">
                                    <i class="fas fa-trash"></i> ${deleteText}
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('');
                
                this.renderPagination(totalPages);
                this.updateSortButtons();
            }
            
            renderPagination(totalPages) {
                const container = document.getElementById('paginationContainer');
                container.innerHTML = '';

                if (totalPages <= 1) return;

                const createBtn = (text, page, disabled=false, active=false) => {
                    const btn = document.createElement('button');
                    btn.textContent = text;
                    btn.classList.add('pagination-btn');
                    if (disabled) btn.classList.add('disabled');
                    if (active) btn.classList.add('active');
                    if (!disabled) {
                        btn.addEventListener('click', () => {
                            this.currentPage = page;
                            this.loadPatients(document.getElementById('searchInput').value);
                        });
                    }
                    return btn;
                };

                // Bouton précédent
                if (this.currentPage > 1) {
                    container.appendChild(createBtn('«', this.currentPage - 1));
                }

                // Pages
                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= this.currentPage - 1 && i <= this.currentPage + 1)) {
                        container.appendChild(createBtn(i, i, false, i === this.currentPage));
                    } else if (i === 2 && this.currentPage > 3) {
                        container.appendChild(createBtn('...', 0, true));
                    } else if (i === totalPages - 1 && this.currentPage < totalPages - 2) {
                        container.appendChild(createBtn('...', 0, true));
                    }
                }

                // Bouton suivant
                if (this.currentPage < totalPages) {
                    container.appendChild(createBtn('»', this.currentPage + 1));
                }
            }
            
            updateSortButtons() {
                const sortBtn = document.querySelector('[data-sort="nom"] i');
                if (sortBtn) {
                    if (this.sortField === 'nom') {
                        if (this.sortDirection === 'asc') {
                            sortBtn.className = 'fas fa-sort-up';
                        } else {
                            sortBtn.className = 'fas fa-sort-down';
                        }
                    } else {
                        sortBtn.className = 'fas fa-sort';
                    }
                }
            }
            
            toggleSort(field) {
                if (this.sortField === field) {
                    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
                } else {
                    this.sortField = field;
                    this.sortDirection = 'asc';
                }
                this.currentPage = 1;
                this.loadPatients(document.getElementById('searchInput').value);
            }
            
            formatPhoneNumber(phone) {
                if (!phone) return '';
                return phone.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
            }
            
            getServiceColor(service) {
                const colors = {
                    'Cardiologie': '#ef4444',
                    'Pédiatrie': '#10b981',
                    'Chirurgie': '#f59e0b',
                    'Urgences': '#3b82f6',
                    'Maternité': '#8b5cf6',
                    'Neurologie': '#6366f1'
                };
                return colors[service] || '#64748b';
            }

            // 4. Gestion des événements
            setupEventListeners() {
                // Bouton Ajouter
                document.getElementById('addPatientBtn').addEventListener('click', () => {
                    this.openModal('add');
                });

                // Bouton Annuler
                document.getElementById('cancelBtn').addEventListener('click', () => {
                    this.closeModal();
                });

                // Formulaire
                document.getElementById('patientForm').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.savePatient();
                });

                // Fermer modal en cliquant en dehors
                document.getElementById('patientModal').addEventListener('click', (e) => {
                    if (e.target.id === 'patientModal') {
                        this.closeModal();
                    }
                });
                
                // Barre de recherche
                const searchInput = document.getElementById('searchInput');
                const clearSearch = document.getElementById('clearSearch');
                
                if (searchInput) {
                    searchInput.addEventListener('input', (e) => {
                        this.currentPage = 1;
                        this.searchPatients(e.target.value);
                    });
                }
                
                if (clearSearch) {
                    clearSearch.addEventListener('click', () => {
                        document.getElementById('searchInput').value = '';
                        this.currentPage = 1;
                        this.searchPatients('');
                    });
                }
                
                // Tri par nom avec le bouton
                const sortBtn = document.querySelector('[data-sort="nom"]');
                if (sortBtn) {
                    sortBtn.addEventListener('click', () => {
                        this.toggleSort('nom');
                    });
                }
                
                // Select de tri
                const sortSelect = document.getElementById('sortSelect');
                if (sortSelect) {
                    sortSelect.addEventListener('change', (e) => {
                        if (e.target.value === 'nom' || e.target.value === 'dateAdmission') {
                            this.sortField = e.target.value;
                            this.sortDirection = 'asc';
                            this.currentPage = 1;
                            this.loadPatients(document.getElementById('searchInput').value);
                        } else {
                            this.sortField = null;
                            this.sortDirection = null;
                            this.loadPatients(document.getElementById('searchInput').value);
                        }
                        sortSelect.value = '';
                    });
                }
            }

            // 5. Modal Management
            openModal(mode, patientId = null) {
                const modal = document.getElementById('patientModal');
                const title = document.getElementById('modalTitle');
                
                // Traduire le titre du modal
                if (mode === 'add') {
                    title.textContent = currentLang === 'fr' ? 'Ajouter un Patient' : 'إضافة مريض جديد';
                    this.currentPatientId = null;
                    this.resetForm();
                } else if (mode === 'edit' && patientId) {
                    title.textContent = currentLang === 'fr' ? 'Modifier le Patient' : 'تعديل المريض';
                    this.currentPatientId = patientId;
                    this.fillForm(patientId);
                }
                
                modal.style.display = 'flex';
            }

            closeModal() {
                document.getElementById('patientModal').style.display = 'none';
                this.resetForm();
            }

            resetForm() {
                document.getElementById('patientForm').reset();
                document.getElementById('patientId').value = '';
                document.getElementById('patientTelephone').value = '';
            }

            fillForm(patientId) {
                const patient = this.getPatientById(patientId);
                if (patient) {
                    document.getElementById('patientId').value = patient.id;
                    document.getElementById('patientNom').value = patient.nom;
                    document.getElementById('patientPrenom').value = patient.prenom;
                    document.getElementById('patientAge').value = patient.age;
                    document.getElementById('patientGenre').value = patient.genre;
                    document.getElementById('patientTelephone').value = patient.telephone;
                    document.getElementById('patientService').value = patient.service;
                }
            }

            // 6. Sauvegarde (Add/Update)
            savePatient() {
                const formData = {
                    nom: document.getElementById('patientNom').value.trim(),
                    prenom: document.getElementById('patientPrenom').value.trim(),
                    age: document.getElementById('patientAge').value,
                    genre: document.getElementById('patientGenre').value,
                    telephone: document.getElementById('patientTelephone').value.trim(),
                    service: document.getElementById('patientService').value
                };

                // Validation
                if (!formData.nom || !formData.prenom || !formData.age || !formData.genre || !formData.service || !formData.telephone) {
                    const errorTitle = currentLang === 'fr' ? 'Erreur' : 'خطأ';
                    const errorText = currentLang === 'fr' 
                        ? 'Veuillez remplir tous les champs obligatoires' 
                        : 'يرجى ملء جميع الحقول الإلزامية';
                    this.showAlert(errorTitle, errorText, 'error');
                    return;
                }
             
                if (!this.validatePhoneNumber(formData.telephone)) {
                    const errorTitle = currentLang === 'fr' ? 'Erreur' : 'خطأ';
                    const errorText = currentLang === 'fr' 
                        ? 'Numéro de téléphone invalide. Format: 0612345678 (10 chiffres)' 
                        : 'رقم الهاتف غير صالح. التنسيق: 0612345678 (10 أرقام)';
                    this.showAlert(errorTitle, errorText, 'error');
                    return;
                }

                const successTitle = currentLang === 'fr' ? 'Succès' : 'نجاح';
                
                if (this.currentPatientId) {
                    this.updatePatient(this.currentPatientId, formData);
                    const successText = currentLang === 'fr' 
                        ? 'Patient modifié avec succès' 
                        : 'تم تعديل المريض بنجاح';
                    this.showAlert(successTitle, successText, 'success');
                } else {
                    this.addPatient(formData);
                    const successText = currentLang === 'fr' 
                        ? 'Patient ajouté avec succès' 
                        : 'تم إضافة المريض بنجاح';
                    this.showAlert(successTitle, successText, 'success');
                }

                this.loadPatients();
                this.updateCharts();
                this.closeModal();
            }
            
            validatePhoneNumber(telephone) {
                const phoneRegex = /^(0[1-9])(\d{2}){4}$/;
                return phoneRegex.test(telephone);
            }
            
            showAlert(title, text, icon) {
                if (typeof Swal !== 'undefined') {
                    const confirmText = currentLang === 'fr' ? 'OK' : 'موافق';
                    Swal.fire({
                        title: title,
                        text: text,
                        icon: icon,
                        confirmButtonText: confirmText,
                        confirmButtonColor: '#2563eb'
                    });
                } else {
                    alert(`${title}: ${text}`);
                }
            }

            // 7. Édition et Suppression
            editPatient(id) {
                this.openModal('edit', id);
            }

            deletePatientHandler(id) {
                const patient = this.getPatientById(id);
                if (!patient) return;
                
                const title = currentLang === 'fr' ? 'Êtes-vous sûr?' : 'هل أنت متأكد؟';
                const confirmText = currentLang === 'fr' ? 'Oui, supprimer' : 'نعم، احذف';
                const cancelText = currentLang === 'fr' ? 'Annuler' : 'إلغاء';
                const successTitle = currentLang === 'fr' ? 'Succès' : 'نجاح';
                const successText = currentLang === 'fr' ? 'Patient supprimé avec succès' : 'تم حذف المريض بنجاح';
                
                if (typeof Swal !== 'undefined') {
                    Swal.fire({
                        title: title,
                        html: currentLang === 'fr' 
                            ? `Voulez-vous vraiment supprimer le patient <b>${patient.nom} ${patient.prenom}</b> ?`
                            : `هل تريد حقاً حذف المريض <b>${patient.nom} ${patient.prenom}</b> ?`,
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonText: confirmText,
                        cancelButtonText: cancelText,
                        confirmButtonColor: '#ef4444',
                        cancelButtonColor: '#64748b'
                    }).then((result) => {
                        if (result.isConfirmed) {
                            this.deletePatient(id);
                            this.loadPatients();
                            this.updateCharts();
                            this.showAlert(successTitle, successText, 'success');
                        }
                    });
                } else {
                    const message = currentLang === 'fr' 
                        ? `Êtes-vous sûr de vouloir supprimer le patient ${patient.nom} ${patient.prenom} ?`
                        : `هل أنت متأكد من رغبتك في حذف المريض ${patient.nom} ${patient.prenom} ?`;
                    
                    if (confirm(message)) {
                        this.deletePatient(id);
                        this.loadPatients();
                        this.updateCharts();
                    }
                }
            }
            
            // Recherche de patients
            searchPatients(searchTerm) {
                this.loadPatients(searchTerm);
            }

            // 8. Calcul des KPI et graphiques
            getPatientsStats() {
                const patients = this.getPatients();
                
                const serviceCounts = {};
                let totalAge = 0;
                let maleCount = 0;
                let femaleCount = 0;

                patients.forEach(patient => {
                    serviceCounts[patient.service] = (serviceCounts[patient.service] || 0) + 1;
                    totalAge += patient.age;
                    
                    if (patient.genre === 'M') maleCount++;
                    else femaleCount++;
                });

                return {
                    total: patients.length,
                    serviceDistribution: serviceCounts,
                    averageAge: patients.length > 0 ? Math.round(totalAge / patients.length) : 0,
                    genderDistribution: {
                        male: maleCount,
                        female: femaleCount
                    }
                };
            }

            updateCharts() {
                const stats = this.getPatientsStats();
                this.updateQuickStats(stats);
                this.createDonutChart(stats.serviceDistribution);
            }

            updateQuickStats(stats) {
                const quickStatsDiv = document.getElementById('quickStats');
                if (quickStatsDiv) {
                    // Traduire les labels
                    const totalText = currentLang === 'fr' ? 'Total Patients' : 'إجمالي المرضى';
                    const avgAgeText = currentLang === 'fr' ? 'Âge Moyen' : 'متوسط العمر';
                    const maleText = currentLang === 'fr' ? 'Patients Hommes' : 'المرضى الذكور';
                    const femaleText = currentLang === 'fr' ? 'Patients Femmes' : 'المرضى الإناث';
                    
                    quickStatsDiv.innerHTML = `
                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                            <div style="background: #f8fafc; padding: 20px; border-radius: 10px;">
                                <div style="font-size: 32px; font-weight: bold; color: #2563eb;">${stats.total}</div>
                                <div style="color: #64748b; font-size: 14px;">${totalText}</div>
                            </div>
                            <div style="background: #f8fafc; padding: 20px; border-radius: 10px;">
                                <div style="font-size: 32px; font-weight: bold; color: #10b981;">${stats.averageAge}</div>
                                <div style="color: #64748b; font-size: 14px;">${avgAgeText}</div>
                            </div>
                            <div style="background: #f8fafc; padding: 20px; border-radius: 10px;">
                                <div style="font-size: 32px; font-weight: bold; color: #8b5cf6;">${stats.genderDistribution.male}</div>
                                <div style="color: #64748b; font-size: 14px;">${maleText}</div>
                            </div>
                            <div style="background: #f8fafc; padding: 20px; border-radius: 10px;">
                                <div style="font-size: 32px; font-weight: bold; color: #ec4899;">${stats.genderDistribution.female}</div>
                                <div style="color: #64748b; font-size: 14px;">${femaleText}</div>
                            </div>
                        </div>
                    `;
                }
            }
            
            createDonutChart(serviceDistribution) {
                const ctx = document.getElementById('patientsByServiceChart');
                if (!ctx) return;
                
                if (this.chartInstance) {
                    this.chartInstance.destroy();
                }

                const services = Object.keys(serviceDistribution);
                const counts = Object.values(serviceDistribution);
                
                this.chartInstance = new Chart(ctx.getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: services,
                        datasets: [{
                            data: counts,
                            backgroundColor: services.map(service => this.getServiceColor(service)),
                            borderWidth: 2,
                            borderColor: '#ffffff'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'right',
                                labels: {
                                    padding: 20,
                                    usePointStyle: true,
                                    pointStyle: 'circle'
                                }
                            },
                            tooltip: {
                                callbacks: {
                                    label: function(context) {
                                        const label = context.label || '';
                                        const value = context.raw || 0;
                                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                        const percentage = Math.round((value / total) * 100);
                                        const patientsText = currentLang === 'fr' ? 'patients' : 'مريض';
                                        return `${label}: ${value} ${patientsText} (${percentage}%)`;
                                    }
                                }
                            }
                        }
                    }
                });
            }
        }

        // Initialisation
        const patientManager = new PatientManager();
   