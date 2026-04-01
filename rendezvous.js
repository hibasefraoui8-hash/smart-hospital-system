// rendezvous.js
class RendezVousManager {
    constructor() {
        this.currentRDVId = null;
        this.chartInstance = null;
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.isSidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        this.init();
    }

    init() {
        this.initializeStorage();
        this.setupSidebar();
        this.loadRendezVous();
        this.setupEventListeners();
        this.updateCharts();
        this.updateMiniCalendar();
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

    // 1. Initialisation du LocalStorage
    initializeStorage() {
        // Initialiser les patients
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

        // Initialiser les médecins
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
                },
                { 
                    id: 11,
                    nom: "BOUCHRA", 
                    prenom: "Houda", 
                    email: "h.bouchra@hopital.fr",
                    specialite: "Maternité", 
                    telephone: "0612334455", 
                    disponibilite: "O"
                },
                { 
                    id: 12,
                    nom: "CHAKIR", 
                    prenom: "Hamid", 
                    email: "h.chakir@hopital.fr",
                    specialite: "Cardiologie", 
                    telephone: "0613445566", 
                    disponibilite: "N"
                },
                { 
                    id: 13,
                    nom: "DAOUDI", 
                    prenom: "Salma", 
                    email: "s.daoudi@hopital.fr",
                    specialite: "Pédiatrie", 
                    telephone: "0614556677", 
                    disponibilite: "O"
                },
                { 
                    id: 14,
                    nom: "EL FASSI", 
                    prenom: "Rachid", 
                    email: "r.elfassi@hopital.fr",
                    specialite: "Urgences", 
                    telephone: "0615667788", 
                    disponibilite: "O"
                },
                { 
                    id: 15,
                    nom: "GHAZI", 
                    prenom: "Noura", 
                    email: "n.ghazi@hopital.fr",
                    specialite: "Neurologie", 
                    telephone: "0616778899", 
                    disponibilite: "N"
                }
            ];
            
            localStorage.setItem('medecins', JSON.stringify(medecinsMarocains));
        }

        // Initialiser les rendez-vous
        if (!localStorage.getItem('rendezvous')) {
            const aujourdhui = new Date();
            const demain = new Date(aujourdhui);
            demain.setDate(demain.getDate() + 1);
            
            const sampleRDV = [
                {
                    id: 1,
                    patientId: 1,
                    medecinId: 1,
                    patientNom: "Dupont",
                    patientPrenom: "Jean",
                    patientTel: "0612345678",
                    medecinNom: "EL ALAOUI",
                    medecinPrenom: "Fatima",
                    medecinSpecialite: "Cardiologie",
                    date: aujourdhui.toISOString().split('T')[0],
                    heure: "09:30",
                    type: "consultation",
                    prix: 50,
                    statut: "confirme",
                    duree: 30,
                    notes: "Contrôle tension artérielle",
                    motif: "Suivi cardiaque",
                    dateCreation: new Date().toISOString()
                },
                {
                    id: 2,
                    patientId: 2,
                    medecinId: 3,
                    patientNom: "Martin",
                    patientPrenom: "Sophie",
                    patientTel: "0623456789",
                    medecinNom: "CHRAIBI",
                    medecinPrenom: "Laila",
                    medecinSpecialite: "Pédiatrie",
                    date: demain.toISOString().split('T')[0],
                    heure: "10:15",
                    type: "consultation",
                    prix: 45,
                    statut: "attente",
                    duree: 15,
                    notes: "Vaccin rappel",
                    motif: "Vaccination",
                    dateCreation: new Date().toISOString()
                },
                {
                    id: 3,
                    patientId: 3,
                    medecinId: 4,
                    patientNom: "Bernard",
                    patientPrenom: "Pierre",
                    patientTel: "0634567890",
                    medecinNom: "KADIRI",
                    medecinPrenom: "Ahmed",
                    medecinSpecialite: "Neurologie",
                    date: aujourdhui.toISOString().split('T')[0],
                    heure: "14:00",
                    type: "examen",
                    prix: 80,
                    statut: "termine",
                    duree: 45,
                    notes: "Examen neurologique",
                    motif: "Maux de tête persistants",
                    dateCreation: new Date(Date.now() - 86400000).toISOString()
                }
            ];
            localStorage.setItem('rendezvous', JSON.stringify(sampleRDV));
        }
    }

    // 2. Getters
    getPatients() {
        return JSON.parse(localStorage.getItem('patients')) || [];
    }

    getMedecins() {
        return JSON.parse(localStorage.getItem('medecins')) || [];
    }

    getRendezVous() {
        return JSON.parse(localStorage.getItem('rendezvous')) || [];
    }

    saveRendezVous(rdv) {
        localStorage.setItem('rendezvous', JSON.stringify(rdv));
    }

    // 3. CRUD Operations
    addRendezVous(rdvData) {
        const rdvList = this.getRendezVous();
        const newId = rdvList.length > 0 ? Math.max(...rdvList.map(r => r.id)) + 1 : 1;
        
        // Vérifier les conflits d'horaire
        const conflits = this.checkConflits(rdvData);
        if (conflits.length > 0) {
            this.showAlert('Conflit d\'horaire', 
                `Conflit détecté avec ${conflits.length} autre(s) rendez-vous du Dr. ${rdvData.medecinNom}`, 
                'warning');
            return null;
        }

        const nouveauRDV = {
            id: newId,
            ...rdvData,
            dateCreation: new Date().toISOString()
        };

        rdvList.push(nouveauRDV);
        this.saveRendezVous(rdvList);
        this.showAlert('Succès', 'Rendez-vous ajouté avec succès', 'success');
        
        return nouveauRDV;
    }

    updateRendezVous(id, rdvData) {
        const rdvList = this.getRendezVous();
        const index = rdvList.findIndex(r => r.id === id);
        
        if (index !== -1) {
            // Vérifier les conflits (sauf avec lui-même)
            const conflits = this.checkConflits(rdvData, id);
            if (conflits.length > 0) {
                this.showAlert('Conflit d\'horaire', 
                    `Conflit détecté avec ${conflits.length} autre(s) rendez-vous`, 
                    'warning');
                return null;
            }

            rdvList[index] = {
                ...rdvList[index],
                ...rdvData,
                dateModification: new Date().toISOString()
            };
            
            this.saveRendezVous(rdvList);
            this.showAlert('Succès', 'Rendez-vous modifié avec succès', 'success');
            
            return rdvList[index];
        }
        return null;
    }

    deleteRendezVous(id) {
        const rdvList = this.getRendezVous();
        const filteredRDV = rdvList.filter(r => r.id !== id);
        this.saveRendezVous(filteredRDV);
    }

    getRendezVousById(id) {
        const rdvList = this.getRendezVous();
        return rdvList.find(r => r.id === id);
    }

    // 4. Vérification des conflits d'horaire
    checkConflits(rdvData, excludeId = null) {
        const rdvList = this.getRendezVous();
        const conflits = [];
        
        const newDate = new Date(`${rdvData.date}T${rdvData.heure}`);
        const newEndDate = new Date(newDate.getTime() + (parseInt(rdvData.duree || 30) * 60000));

        rdvList.forEach(rdv => {
            if (excludeId && rdv.id === excludeId) return;
            if (rdv.medecinId === rdvData.medecinId && rdv.date === rdvData.date && rdv.statut !== 'annule') {
                const rdvDate = new Date(`${rdv.date}T${rdv.heure}`);
                const rdvEndDate = new Date(rdvDate.getTime() + (parseInt(rdv.duree || 30) * 60000));
                
                if ((newDate >= rdvDate && newDate < rdvEndDate) ||
                    (newEndDate > rdvDate && newEndDate <= rdvEndDate) ||
                    (newDate <= rdvDate && newEndDate >= rdvEndDate)) {
                    conflits.push({
                        id: rdv.id,
                        patient: `${rdv.patientNom} ${rdv.patientPrenom}`,
                        heure: rdv.heure,
                        duree: rdv.duree
                    });
                }
            }
        });
        
        return conflits;
    }

    // 5. Affichage des rendez-vous avec pagination
    loadRendezVous(filterMedecin = '', filterPatient = '', filterStatut = '', filterDate = '', searchTerm = '') {
        let rdvList = this.getRendezVous();
        
        // Appliquer les filtres
        if (filterMedecin) {
            rdvList = rdvList.filter(rdv => rdv.medecinId == filterMedecin);
        }
        
        if (filterPatient) {
            rdvList = rdvList.filter(rdv => rdv.patientId == filterPatient);
        }
        
        if (filterStatut) {
            rdvList = rdvList.filter(rdv => rdv.statut === filterStatut);
        }
        
        if (filterDate) {
            rdvList = rdvList.filter(rdv => rdv.date === filterDate);
        }
        
        // Appliquer la recherche
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            rdvList = rdvList.filter(rdv => 
                rdv.patientNom.toLowerCase().includes(term) ||
                rdv.patientPrenom.toLowerCase().includes(term) ||
                rdv.medecinNom.toLowerCase().includes(term) ||
                rdv.medecinSpecialite.toLowerCase().includes(term) ||
                rdv.type.toLowerCase().includes(term)
            );
        }
        
        // Trier par date et heure (plus récent en premier)
        rdvList.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.heure}`);
            const dateB = new Date(`${b.date}T${b.heure}`);
            return dateB - dateA;
        });

        // Pagination
        const totalItems = rdvList.length;
        const totalPages = Math.ceil(totalItems / this.itemsPerPage);
        if (this.currentPage > totalPages) this.currentPage = totalPages || 1;
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        const rdvToShow = rdvList.slice(start, end);

        const tableBody = document.getElementById('rdvTableBody');
        
        if (rdvToShow.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 40px;">
                        <i class="fas fa-calendar-times" style="font-size: 48px; color: #cbd5e1; margin-bottom: 15px; display: block;"></i>
                        <p style="color: #64748b;">
                            ${searchTerm ? 'Aucun rendez-vous trouvé pour "' + searchTerm + '"' : 'Aucun rendez-vous enregistré'}
                        </p>
                    </td>
                </tr>
            `;
            this.renderPagination(0);
            return;
        }
        
        tableBody.innerHTML = rdvToShow.map(rdv => `
            <tr>
                <td>${rdv.id}</td>
                <td>
                    <strong>${rdv.patientNom} ${rdv.patientPrenom}</strong><br>
                    <small style="color: #64748b;">${this.formatPhoneNumber(rdv.patientTel)}</small>
                </td>
                <td>
                    <strong>Dr. ${rdv.medecinNom}</strong><br>
                    <small style="color: #64748b;">${rdv.medecinSpecialite}</small>
                </td>
                <td>
                    <div class="mini-calendar">
                        <i class="fas fa-calendar-alt"></i>
                        ${this.formatDate(rdv.date)}<br>
                        <i class="fas fa-clock"></i>
                        ${rdv.heure} (${rdv.duree || 30}min)
                    </div>
                </td>
                <td>${this.getTypeLabel(rdv.type)}</td>
                <td><span class="status-badge status-${rdv.statut}">${this.getStatutLabel(rdv.statut)}</span></td>
                <td class="prix">${rdv.prix} €</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-modifier" onclick="rdvManager.editRendezVous(${rdv.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        ${rdv.statut === 'attente' ? `
                            <button class="btn-small btn-confirmer" onclick="rdvManager.confirmerRDV(${rdv.id})">
                                <i class="fas fa-check"></i>
                            </button>
                        ` : ''}
                        ${rdv.statut !== 'annule' && rdv.statut !== 'termine' ? `
                            <button class="btn-small btn-annuler" onclick="rdvManager.annulerRDV(${rdv.id})">
                                <i class="fas fa-times"></i>
                            </button>
                        ` : ''}
                        ${rdv.statut === 'termine' ? `
                            <button class="btn-small btn-facturer" onclick="rdvManager.genererFacture(${rdv.id})">
                                <i class="fas fa-file-invoice"></i>
                            </button>
                        ` : ''}
                    </div>
                </td>
            </tr>
        `).join('');
        
        this.renderPagination(totalPages);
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
                    const searchTerm = document.getElementById('searchInput').value;
                    const medecin = document.getElementById('filterMedecin').value;
                    const patient = document.getElementById('filterPatient').value;
                    const statut = document.getElementById('filterStatut').value;
                    const date = document.getElementById('filterDate').value;
                    
                    this.loadRendezVous(medecin, patient, statut, date, searchTerm);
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

    // 6. Gestion des événements
    setupEventListeners() {
        // Bouton Ajouter
        document.getElementById('addRDVBtn').addEventListener('click', () => {
            this.openModal('add');
        });

        // Bouton Annuler
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Formulaire
        document.getElementById('rdvForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveRendezVousForm();
        });

        // Fermer modal en cliquant en dehors
        document.getElementById('rdvModal').addEventListener('click', (e) => {
            if (e.target.id === 'rdvModal') {
                this.closeModal();
            }
        });

        // Filtres
        document.getElementById('filterMedecin').addEventListener('change', () => this.applyFilters());
        document.getElementById('filterPatient').addEventListener('change', () => this.applyFilters());
        document.getElementById('filterStatut').addEventListener('change', () => this.applyFilters());
        document.getElementById('filterDate').addEventListener('change', () => this.applyFilters());
        document.getElementById('resetFilters').addEventListener('click', () => this.resetFilters());

        // Recherche
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.currentPage = 1;
            this.searchRendezVous(e.target.value);
        });

        // Clear search
        document.getElementById('clearSearch').addEventListener('click', () => {
            document.getElementById('searchInput').value = '';
            this.currentPage = 1;
            this.searchRendezVous('');
        });

        // Initialiser les dropdowns
        this.populateDropdowns();
    }

    applyFilters() {
        this.currentPage = 1;
        const medecin = document.getElementById('filterMedecin').value;
        const patient = document.getElementById('filterPatient').value;
        const statut = document.getElementById('filterStatut').value;
        const date = document.getElementById('filterDate').value;
        const searchTerm = document.getElementById('searchInput').value;
        
        this.loadRendezVous(medecin, patient, statut, date, searchTerm);
    }

    resetFilters() {
        document.getElementById('filterMedecin').value = '';
        document.getElementById('filterPatient').value = '';
        document.getElementById('filterStatut').value = '';
        document.getElementById('filterDate').value = '';
        document.getElementById('searchInput').value = '';
        this.currentPage = 1;
        this.loadRendezVous();
    }

    populateDropdowns() {
        // Remplir dropdown médecins
        const selectMedecin = document.getElementById('filterMedecin');
        const selectRDVMedecin = document.getElementById('rdvMedecin');
        const medecins = this.getMedecins();
        
        // Reset options
        selectMedecin.innerHTML = '<option value="">Tous les médecins</option>';
        selectRDVMedecin.innerHTML = '<option value="">Sélectionner un médecin</option>';
        
        medecins.forEach(med => {
            const option1 = `<option value="${med.id}">Dr. ${med.nom} ${med.prenom} (${med.specialite})</option>`;
            const option2 = `<option value="${med.id}">Dr. ${med.nom} ${med.prenom} (${med.specialite})</option>`;
            selectMedecin.innerHTML += option1;
            selectRDVMedecin.innerHTML += option2;
        });

        // Remplir dropdown patients
        const selectPatient = document.getElementById('filterPatient');
        const selectRDVPatient = document.getElementById('rdvPatient');
        const patients = this.getPatients();
        
        // Reset options
        selectPatient.innerHTML = '<option value="">Tous les patients</option>';
        selectRDVPatient.innerHTML = '<option value="">Sélectionner un patient</option>';
        
        patients.forEach(pat => {
            const option1 = `<option value="${pat.id}">${pat.nom} ${pat.prenom} (${pat.telephone})</option>`;
            const option2 = `<option value="${pat.id}">${pat.nom} ${pat.prenom} (${pat.telephone})</option>`;
            selectPatient.innerHTML += option1;
            selectRDVPatient.innerHTML += option2;
        });
    }

    searchRendezVous(searchTerm) {
        const medecin = document.getElementById('filterMedecin').value;
        const patient = document.getElementById('filterPatient').value;
        const statut = document.getElementById('filterStatut').value;
        const date = document.getElementById('filterDate').value;
        
        this.loadRendezVous(medecin, patient, statut, date, searchTerm);
    }

    // 7. Modal Management
    openModal(mode, rdvId = null) {
        const modal = document.getElementById('rdvModal');
        const title = document.getElementById('modalTitle');
        
        if (mode === 'add') {
            title.textContent = 'Nouveau Rendez-vous';
            this.currentRDVId = null;
            this.resetForm();
            this.setDefaultDateTime();
        } else if (mode === 'edit' && rdvId) {
            title.textContent = 'Modifier le Rendez-vous';
            this.currentRDVId = rdvId;
            this.fillForm(rdvId);
        }
        
        modal.style.display = 'flex';
    }

    closeModal() {
        document.getElementById('rdvModal').style.display = 'none';
        this.resetForm();
    }

    resetForm() {
        document.getElementById('rdvForm').reset();
        document.getElementById('rdvId').value = '';
    }

    setDefaultDateTime() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('rdvDate').value = today;
        
        // Heure par défaut: prochain créneau disponible (toutes les 30 minutes)
        const now = new Date();
        const minutes = now.getMinutes();
        const nextSlot = new Date(now);
        
        if (minutes < 30) {
            nextSlot.setMinutes(30);
        } else {
            nextSlot.setHours(now.getHours() + 1);
            nextSlot.setMinutes(0);
        }
        
        document.getElementById('rdvHeure').value = nextSlot.toTimeString().slice(0, 5);
    }

    fillForm(rdvId) {
        const rdv = this.getRendezVousById(rdvId);
        if (rdv) {
            document.getElementById('rdvId').value = rdv.id;
            document.getElementById('rdvPatient').value = rdv.patientId;
            document.getElementById('rdvMedecin').value = rdv.medecinId;
            document.getElementById('rdvDate').value = rdv.date;
            document.getElementById('rdvHeure').value = rdv.heure;
            document.getElementById('rdvType').value = rdv.type;
            document.getElementById('rdvDuree').value = rdv.duree || 30;
            document.getElementById('rdvPrix').value = rdv.prix;
            document.getElementById('rdvStatut').value = rdv.statut;
            document.getElementById('rdvNotes').value = rdv.notes || '';
        }
    }

    saveRendezVousForm() {
        const patientId = document.getElementById('rdvPatient').value;
        const patient = this.getPatients().find(p => p.id == patientId);
        const medecinId = document.getElementById('rdvMedecin').value;
        const medecin = this.getMedecins().find(m => m.id == medecinId);
        
        if (!patient || !medecin) {
            this.showAlert('Erreur', 'Veuillez sélectionner un patient et un médecin valides', 'error');
            return;
        }

        // Validation de la date
        const selectedDate = new Date(document.getElementById('rdvDate').value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            this.showAlert('Erreur', 'La date du rendez-vous ne peut pas être dans le passé', 'error');
            return;
        }

        const formData = {
            patientId: parseInt(patientId),
            medecinId: parseInt(medecinId),
            patientNom: patient.nom,
            patientPrenom: patient.prenom,
            patientTel: patient.telephone,
            medecinNom: medecin.nom,
            medecinPrenom: medecin.prenom,
            medecinSpecialite: medecin.specialite,
            date: document.getElementById('rdvDate').value,
            heure: document.getElementById('rdvHeure').value,
            type: document.getElementById('rdvType').value,
            duree: document.getElementById('rdvDuree').value,
            prix: parseFloat(document.getElementById('rdvPrix').value) || 0,
            statut: document.getElementById('rdvStatut').value,
            notes: document.getElementById('rdvNotes').value,
            motif: document.getElementById('rdvType').options[document.getElementById('rdvType').selectedIndex].text
        };

        let success;
        if (this.currentRDVId) {
            success = this.updateRendezVous(this.currentRDVId, formData);
        } else {
            success = this.addRendezVous(formData);
        }

        if (success) {
            this.loadRendezVous();
            this.updateCharts();
            this.updateMiniCalendar();
            this.closeModal();
        }
    }

    // 8. Actions sur les rendez-vous
    editRendezVous(id) {
        this.openModal('edit', id);
    }

    confirmerRDV(id) {
        const rdv = this.getRendezVousById(id);
        if (!rdv) return;
        
        Swal.fire({
            title: 'Confirmer le rendez-vous',
            html: `Confirmer le rendez-vous de <b>${rdv.patientNom} ${rdv.patientPrenom}</b> avec le Dr. ${rdv.medecinNom} ?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Oui, confirmer',
            cancelButtonText: 'Annuler',
            confirmButtonColor: '#10b981',
            cancelButtonColor: '#64748b'
        }).then((result) => {       
            if (result.isConfirmed) {
                this.updateRendezVous(id, { statut: 'confirme' });
                this.loadRendezVous();
                this.updateCharts();
                this.updateMiniCalendar();
            }
        });
    }

    annulerRDV(id) {
        const rdv = this.getRendezVousById(id);
        if (!rdv) return;
        
        Swal.fire({
            title: 'Annuler le rendez-vous',
            html: `Annuler le rendez-vous de <b>${rdv.patientNom} ${rdv.prenom}</b> ?`,
            icon: 'warning',
            input: 'text',
            inputLabel: 'Raison de l\'annulation',
            inputPlaceholder: 'Ex: Patient indisponible',
            showCancelButton: true,
            confirmButtonText: 'Oui, annuler',
            cancelButtonText: 'Annuler',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#64748b',
            inputValidator: (value) => {
                if (!value) {
                    return 'Veuillez indiquer une raison !';
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                this.updateRendezVous(id, { 
                    statut: 'annule',
                    notes: (rdv.notes || '') + `\n[ANNULÉ - ${new Date().toLocaleDateString()}] ${result.value}`
                });
                this.loadRendezVous();
                this.updateCharts();
                this.updateMiniCalendar();
            }
        });
    }

    genererFacture(id) {
        const rdv = this.getRendezVousById(id);
        if (!rdv) return;
        
        // Créer une facture simple
        const facture = {
            numero: `FACT-${new Date().getFullYear()}-${id.toString().padStart(6, '0')}`,
            date: new Date().toISOString().split('T')[0],
            patient: `${rdv.patientNom} ${rdv.patientPrenom}`,
            medecin: `Dr. ${rdv.medecinNom} ${rdv.medecinPrenom}`,
            service: `${this.getTypeLabel(rdv.type)} - ${rdv.motif || 'Consultation médicale'}`,
            dateRDV: rdv.date,
            heureRDV: rdv.heure,
            montant: rdv.prix,
            tva: (rdv.prix * 0.20).toFixed(2),
            total: (rdv.prix * 1.20).toFixed(2),
            statut: 'payé'
        };
        
        // Sauvegarder la facture
        let factures = JSON.parse(localStorage.getItem('factures')) || [];
        factures.push(facture);
        localStorage.setItem('factures', JSON.stringify(factures));
        
        // Mettre à jour le statut du RDV
        this.updateRendezVous(id, { paiementStatut: 'payé' });
        
        // Générer le PDF (simulation)
        this.imprimerFacture(facture);
        
        return facture;
    }

    imprimerFacture(facture) {
        // Créer une fenêtre pour l'impression
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Facture ${facture.numero}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .info { margin-bottom: 20px; }
                    .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    .table th, .table td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                    .table th { background: #f5f5f5; }
                    .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
                    .footer { margin-top: 40px; text-align: center; color: #666; }
                    @media print {
                        .no-print { display: none; }
                        button { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>HôpitalCare</h1>
                    <h2>Facture ${facture.numero}</h2>
                </div>
                
                <div class="info">
                    <p><strong>Date:</strong> ${facture.date}</p>
                    <p><strong>Patient:</strong> ${facture.patient}</p>
                    <p><strong>Médecin:</strong> ${facture.medecin}</p>
                    <p><strong>Date RDV:</strong> ${facture.dateRDV} à ${facture.heureRDV}</p>
                </div>
                
                <table class="table">
                    <tr>
                        <th>Description</th>
                        <th>Montant (€)</th>
                    </tr>
                    <tr>
                        <td>${facture.service}</td>
                        <td>${facture.montant}</td>
                    </tr>
                    <tr>
                        <td>TVA (20%)</td>
                        <td>${facture.tva}</td>
                    </tr>
                </table>
                
                <div class="total">
                    <p>Total: ${facture.total} €</p>
                </div>
                
                <div class="footer">
                    <p>Merci de votre confiance</p>
                    <p>HôpitalCare - Tél: 05 22 00 00 00</p>
                </div>
                
                <div class="no-print" style="margin-top: 30px;">
                    <button onclick="window.print()">Imprimer</button>
                    <button onclick="window.close()">Fermer</button>
                </div>
                
                <script>
                    // Auto-print
                    setTimeout(() => {
                        window.print();
                    }, 500);
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    }

    // 9. Statistiques et Charts améliorés
    getRDVStats() {
        const rdvList = this.getRendezVous();
        const aujourdhui = new Date().toISOString().split('T')[0];
        
        const stats = {
            total: rdvList.length,
            aujourdhui: rdvList.filter(r => r.date === aujourdhui).length,
            cetteSemaine: rdvList.filter(r => this.estCetteSemaine(r.date)).length,
            ceMois: rdvList.filter(r => this.estCeMois(r.date)).length,
            
            parStatut: {
                attente: rdvList.filter(r => r.statut === 'attente').length,
                confirme: rdvList.filter(r => r.statut === 'confirme').length,
                termine: rdvList.filter(r => r.statut === 'termine').length,
                annule: rdvList.filter(r => r.statut === 'annule').length
            },
            
            parType: {},
            revenusMois: this.calculerRevenusMois(),
            revenusTotal: rdvList.reduce((sum, r) => sum + (r.prix || 0), 0),
            tauxRemplissage: this.calculerTauxRemplissage()
        };
        
        // Compter par type
        rdvList.forEach(rdv => {
            stats.parType[rdv.type] = (stats.parType[rdv.type] || 0) + 1;
        });
        
        return stats;
    }

    calculerRevenusMois() {
        const rdvList = this.getRendezVous();
        const maintenant = new Date();
        const mois = maintenant.getMonth();
        const annee = maintenant.getFullYear();
        
        return rdvList
            .filter(rdv => {
                const dateRDV = new Date(rdv.date);
                return dateRDV.getMonth() === mois && 
                       dateRDV.getFullYear() === annee &&
                       (rdv.statut === 'termine' || rdv.statut === 'confirme');
            })
            .reduce((sum, rdv) => sum + (rdv.prix || 0), 0);
    }

    calculerTauxRemplissage() {
        const rdvList = this.getRendezVous();
        const aujourdhui = new Date().toISOString().split('T')[0];
        const rdvAujourdhui = rdvList.filter(r => r.date === aujourdhui && r.statut !== 'annule');
        
        // Capacité de 20 rendez-vous par jour (8h-18h, 30 min par RDV)
        return Math.min(100, (rdvAujourdhui.length / 20) * 100);
    }

    updateCharts() {
        const stats = this.getRDVStats();
        this.updateTodayStats(stats);
        this.createStatutChart(stats.parStatut);
    }

    updateTodayStats(stats) {
        const todayStatsDiv = document.getElementById('todayStats');
        if (todayStatsDiv) {
            todayStatsDiv.innerHTML = `
                <div style="display: grid; gap: 15px;">
                    <div style="background: #f0fdf4; padding: 15px; border-radius: 10px; border: 1px solid #86efac;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 24px; font-weight: bold; color: #064e3b;">${stats.aujourdhui}</div>
                                <div style="color: #64748b; font-size: 12px;">RDV aujourd'hui</div>
                            </div>
                            <i class="fas fa-calendar-day" style="font-size: 24px; color: #10b981;"></i>
                        </div>
                    </div>
                    
                    <div style="background: #f0fdf4; padding: 15px; border-radius: 10px; border: 1px solid #86efac;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 24px; font-weight: bold; color: #064e3b;">${stats.parStatut.attente}</div>
                                <div style="color: #64748b; font-size: 12px;">En attente</div>
                            </div>
                            <i class="fas fa-clock" style="font-size: 24px; color: #f59e0b;"></i>
                        </div>
                    </div>
                    
                    <div style="background: #f0fdf4; padding: 15px; border-radius: 10px; border: 1px solid #86efac;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 24px; font-weight: bold; color: #064e3b;">${stats.revenusMois}€</div>
                                <div style="color: #64748b; font-size: 12px;">Revenus ce mois</div>
                            </div>
                            <i class="fas fa-euro-sign" style="font-size: 24px; color: #059669;"></i>
                        </div>
                    </div>
                    
                    <div style="background: #f0fdf4; padding: 15px; border-radius: 10px; border: 1px solid #86efac;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 24px; font-weight: bold; color: #064e3b;">${Math.round(stats.tauxRemplissage)}%</div>
                                <div style="color: #64748b; font-size: 12px;">Taux remplissage</div>
                            </div>
                            <i class="fas fa-chart-pie" style="font-size: 24px; color: #3b82f6;"></i>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    createStatutChart(statutData) {
        const ctx = document.getElementById('rdvStatutChart');
        if (!ctx) return;
        
        if (this.chartInstance) {
            this.chartInstance.destroy();
        }
        
        // Style moderne pour le chart
        this.chartInstance = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['En attente', 'Confirmés', 'Terminés', 'Annulés'],
                datasets: [{
                    data: [statutData.attente, statutData.confirme, statutData.termine, statutData.annule],
                    backgroundColor: [
                        'rgba(245, 158, 11, 0.8)',  // Orange - Attente
                        'rgba(16, 185, 129, 0.8)',  // Vert - Confirmé
                        'rgba(59, 130, 246, 0.8)',  // Bleu - Terminé
                        'rgba(239, 68, 68, 0.8)'    // Rouge - Annulé
                    ],
                    borderColor: [
                        'rgb(245, 158, 11)',
                        'rgb(16, 185, 129)',
                        'rgb(59, 130, 246)',
                        'rgb(239, 68, 68)'
                    ],
                    borderWidth: 2,
                    borderAlign: 'inner'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: '#064e3b',
                            font: {
                                size: 12,
                                family: "'Segoe UI', sans-serif"
                            },
                            padding: 15,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        titleFont: {
                            size: 14
                        },
                        bodyFont: {
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true
                }
            }
        });
    }

    // 10. Mini Calendrier compact
    updateMiniCalendar() {
        const calendarDiv = document.getElementById('miniCalendar');
        if (!calendarDiv) return;
        
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const today = now.getDate();
        
        // Obtenir le premier jour du mois
        const firstDay = new Date(year, month, 1);
        // Obtenir le dernier jour du mois
        const lastDay = new Date(year, month + 1, 0);
        // Nombre de jours dans le mois
        const daysInMonth = lastDay.getDate();
        // Premier jour de la semaine (0 = dimanche, 1 = lundi, etc.)
        const firstDayIndex = firstDay.getDay();
        // Ajuster pour commencer par lundi
        const startDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
        
        // Obtenir les rendez-vous du mois
        const rdvList = this.getRendezVous();
        const rdvParJour = {};
        
        rdvList.forEach(rdv => {
            const rdvDate = new Date(rdv.date);
            if (rdvDate.getFullYear() === year && rdvDate.getMonth() === month) {
                const day = rdvDate.getDate();
                if (!rdvParJour[day]) {
                    rdvParJour[day] = [];
                }
                rdvParJour[day].push(rdv);
            }
        });
        
        // Noms des jours
        const jours = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
        
        let calendarHTML = '';
        
        // En-têtes des jours
        jours.forEach(jour => {
            calendarHTML += `<div class="mini-calendar-day-header">${jour}</div>`;
        });
        
        // Cases vides avant le premier jour
        for (let i = 0; i < startDay; i++) {
            calendarHTML += `<div class="mini-calendar-day" style="background: #f8fafc;"></div>`;
        }
        
        // Jours du mois
        for (let day = 1; day <= daysInMonth; day++) {
            const hasRDV = rdvParJour[day] && rdvParJour[day].length > 0;
            const isToday = day === today;
            const rdvCount = hasRDV ? rdvParJour[day].length : 0;
            
            let dayClass = 'mini-calendar-day';
            if (isToday) dayClass += ' active';
            
            let rdvDots = '';
            if (hasRDV) {
                // Afficher jusqu'à 3 points pour les RDV
                const maxDots = Math.min(rdvCount, 3);
                for (let i = 0; i < maxDots; i++) {
                    const rdv = rdvParJour[day][i];
                    const color = this.getStatutColor(rdv.statut);
                    rdvDots += `<div class="mini-calendar-rdv-dot" style="background: ${color};"></div>`;
                }
                if (rdvCount > 3) {
                    rdvDots += `<div style="font-size: 9px; color: #64748b;">+${rdvCount - 3}</div>`;
                }
            }
            
            calendarHTML += `
                <div class="${dayClass}" onclick="rdvManager.showDayRDV(${day})" 
                     title="${hasRDV ? `${rdvCount} rendez-vous` : 'Aucun rendez-vous'}">
                    <div style="font-weight: ${isToday ? 'bold' : 'normal'}; margin-bottom: 3px;">
                        ${day}
                    </div>
                    ${rdvDots}
                </div>
            `;
        }
        
        calendarDiv.innerHTML = calendarHTML;
    }

    showDayRDV(day) {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
        
        // Filtrer par cette date
        document.getElementById('filterDate').value = dateStr;
        this.applyFilters();
        
        // Scroller vers la section des rendez-vous
        document.querySelector('.crud-section').scrollIntoView({ behavior: 'smooth' });
    }

    // 11. Utilitaires
    showAlert(title, text, icon) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                title: title,
                text: text,
                icon: icon,
                confirmButtonText: 'OK',
                confirmButtonColor: '#10b981'
            });
        } else {
            alert(`${title}: ${text}`);
        }
    }

    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('fr-FR', {
            weekday: 'short',
            day: 'numeric',
            month: 'short'
        });
    }

    formatPhoneNumber(phone) {
        if (!phone) return '';
        return phone.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
    }

    getTypeLabel(type) {
        const types = {
            'consultation': 'Consultation',
            'suivi': 'Suivi',
            'urgence': 'Urgence',
            'operation': 'Opération',
            'controle': 'Contrôle',
            'examen': 'Examen'
        };
        return types[type] || type;
    }

    getStatutLabel(statut) {
        const statuts = {
            'attente': 'En attente',
            'confirme': 'Confirmé',
            'termine': 'Terminé',
            'annule': 'Annulé'
        };
        return statuts[statut] || statut;
    }

    getStatutColor(statut) {
        const colors = {
            'attente': '#f59e0b',
            'confirme': '#10b981',
            'termine': '#3b82f6',
            'annule': '#ef4444'
        };
        return colors[statut] || '#64748b';
    }

    estCetteSemaine(dateStr) {
        const date = new Date(dateStr);
        const maintenant = new Date();
        const debutSemaine = new Date(maintenant);
        debutSemaine.setDate(maintenant.getDate() - maintenant.getDay() + 1);
        debutSemaine.setHours(0, 0, 0, 0);
        const finSemaine = new Date(debutSemaine);
        finSemaine.setDate(debutSemaine.getDate() + 6);
        finSemaine.setHours(23, 59, 59, 999);
        
        return date >= debutSemaine && date <= finSemaine;
    }

    estCeMois(dateStr) {
        const date = new Date(dateStr);
        const maintenant = new Date();
        return date.getMonth() === maintenant.getMonth() && 
               date.getFullYear() === maintenant.getFullYear();
    }
}

// Initialisation
const rdvManager = new RendezVousManager();