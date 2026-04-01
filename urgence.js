class UrgenceManager {
    constructor() {
        this.currentUrgenceId = null;
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.currentSort = { field: null, direction: 'asc' };
        this.currentFilter = '';
        this.isSidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        this.init();
    }

    init() {
        this.initializeStorage();
        this.setupSidebar();
        this.loadUrgences();
        this.setupEventListeners();
        this.updateStats();
        this.populateSelects();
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

    // 1. Gestion du LocalStorage
    initializeStorage() {
        if (!localStorage.getItem('urgences')) {
            const urgencesExemple = [
                { 
                    id: 1,
                    nom: "EL ALAOUI", 
                    prenom: "Fatima", 
                    age: 58,
                    symptomes: "Douleur thoracique irradiant bras gauche",
                    niveauUrgence: 1,
                    dateArrivee: new Date(Date.now() - 15 * 60000).toISOString(),
                    statut: "en attente",
                    medecinAssign: null
                },
                { 
                    id: 2,
                    nom: "BENNOUNA", 
                    prenom: "Karim", 
                    age: 32,
                    symptomes: "Fièvre 40°C, toux persistante",
                    niveauUrgence: 2,
                    dateArrivee: new Date(Date.now() - 45 * 60000).toISOString(),
                    statut: "triage",
                    medecinAssign: null
                },
                { 
                    id: 3,
                    nom: "CHRAIBI", 
                    prenom: "Laila", 
                    age: 25,
                    symptomes: "Fracture du poignet gauche",
                    niveauUrgence: 3,
                    dateArrivee: new Date(Date.now() - 90 * 60000).toISOString(),
                    statut: "consultation",
                    medecinAssign: 1
                },
                { 
                    id: 4,
                    nom: "KADIRI", 
                    prenom: "Ahmed", 
                    age: 70,
                    symptomes: "Vertiges, difficultés à parler",
                    niveauUrgence: 1,
                    dateArrivee: new Date(Date.now() - 5 * 60000).toISOString(),
                    statut: "en attente",
                    medecinAssign: null
                },
                { 
                    id: 5,
                    nom: "RAHMOUNI", 
                    prenom: "Amina", 
                    age: 45,
                    symptomes: "Douleur abdominale intense",
                    niveauUrgence: 2,
                    dateArrivee: new Date(Date.now() - 30 * 60000).toISOString(),
                    statut: "examens",
                    medecinAssign: 3
                },
                { 
                    id: 6,
                    nom: "ESSADEK", 
                    prenom: "Youssef", 
                    age: 28,
                    symptomes: "Brûlure au 2ème degré main droite",
                    niveauUrgence: 3,
                    dateArrivee: new Date(Date.now() - 60 * 60000).toISOString(),
                    statut: "consultation",
                    medecinAssign: 6
                },
                { 
                    id: 7,
                    nom: "BELARBI", 
                    prenom: "Nadia", 
                    age: 33,
                    symptomes: "Malaise avec perte de connaissance",
                    niveauUrgence: 1,
                    dateArrivee: new Date(Date.now() - 10 * 60000).toISOString(),
                    statut: "triage",
                    medecinAssign: null
                },
                { 
                    id: 8,
                    nom: "AMIROUCHE", 
                    prenom: "Mehdi", 
                    age: 52,
                    symptomes: "Essoufflement au repos",
                    niveauUrgence: 2,
                    dateArrivee: new Date(Date.now() - 25 * 60000).toISOString(),
                    statut: "en attente",
                    medecinAssign: null
                }
            ];
            
            localStorage.setItem('urgences', JSON.stringify(urgencesExemple));
        }
    }

    getUrgences() {
        return JSON.parse(localStorage.getItem('urgences')) || [];
    }

    saveUrgences(urgences) {
        localStorage.setItem('urgences', JSON.stringify(urgences));
    }

    getMedecins() {
        return JSON.parse(localStorage.getItem('medecins')) || [];
    }

    // 2. CRUD Operations
    addUrgence(urgenceData) {
        const urgences = this.getUrgences();
        const newId = urgences.length > 0 ? Math.max(...urgences.map(u => u.id)) + 1 : 1;
        
        const newUrgence = {
            id: newId,
            nom: urgenceData.nom,
            prenom: urgenceData.prenom,
            age: urgenceData.age,
            symptomes: urgenceData.symptomes,
            niveauUrgence: parseInt(urgenceData.niveauUrgence),
            dateArrivee: new Date().toISOString(),
            statut: urgenceData.statut || 'en attente',
            medecinAssign: null
        };

        urgences.push(newUrgence);
        this.saveUrgences(urgences);
        return newUrgence;
    }

    updateUrgence(id, urgenceData) {
        const urgences = this.getUrgences();
        const index = urgences.findIndex(u => u.id === id);
        
        if (index !== -1) {
            urgences[index] = {
                ...urgences[index],
                nom: urgenceData.nom,
                prenom: urgenceData.prenom,
                age: urgenceData.age,
                symptomes: urgenceData.symptomes,
                niveauUrgence: parseInt(urgenceData.niveauUrgence),
                statut: urgenceData.statut
            };
            
            this.saveUrgences(urgences);
            return urgences[index];
        }
        return null;
    }

    deleteUrgence(id) {
        const urgences = this.getUrgences();
        const filteredUrgences = urgences.filter(u => u.id !== id);
        this.saveUrgences(filteredUrgences);
    }

    getUrgenceById(id) {
        const urgences = this.getUrgences();
        return urgences.find(u => u.id === id);
    }

    assignMedecin(urgenceId, medecinId) {
        const urgences = this.getUrgences();
        const index = urgences.findIndex(u => u.id === urgenceId);
        
        if (index !== -1) {
            urgences[index].medecinAssign = medecinId;
            urgences[index].statut = 'consultation';
            this.saveUrgences(urgences);
            return true;
        }
        return false;
    }

    // 3. Calcul du temps d'attente
    calculateAttente(dateArrivee) {
        const arrivee = new Date(dateArrivee);
        const maintenant = new Date();
        const difference = maintenant - arrivee;
        const minutes = Math.floor(difference / 60000);
        
        if (minutes < 60) {
            return `${minutes} min`;
        } else {
            const heures = Math.floor(minutes / 60);
            const minsRestantes = minutes % 60;
            return `${heures}h ${minsRestantes}min`;
        }
    }

    getAttenteClass(minutes) {
        if (minutes > 120) return 'attente-critique';
        if (minutes > 60) return 'attente-longue';
        if (minutes > 30) return 'attente-normale';
        return 'attente-courte';
    }

    // 4. Affichage des urgences
    loadUrgences(filterText = '', forceSort = null) {
        let urgences = this.getUrgences();
        
        // Appliquer le filtre si nécessaire
        if (filterText) {
            const searchTerm = filterText.toLowerCase();
            urgences = urgences.filter(urgence => {
                return urgence.nom.toLowerCase().includes(searchTerm) ||
                       urgence.prenom.toLowerCase().includes(searchTerm) ||
                       urgence.symptomes.toLowerCase().includes(searchTerm) ||
                       urgence.statut.toLowerCase().includes(searchTerm);
            });
        }
        
        // Appliquer le tri si spécifié
        if (forceSort) {
            this.currentSort = forceSort;
        }
        
        if (this.currentSort.field) {
            urgences = this.sortUrgences(urgences, this.currentSort.field, this.currentSort.direction);
        }
            
        // Pagination
        const totalItems = urgences.length;
        const totalPages = Math.ceil(totalItems / this.itemsPerPage);
        if (this.currentPage > totalPages) this.currentPage = totalPages || 1;
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        const urgencesToShow = urgences.slice(start, end);

        const tableBody = document.getElementById('urgencesTableBody');
        
        if (urgencesToShow.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="9" style="text-align: center; padding: 40px;">
                        <i class="fas fa-ambulance" style="font-size: 48px; color: #fca5a5; margin-bottom: 15px; display: block;"></i>
                        <p style="color: #7f1d1d;">
                            ${filterText ? 'Aucun patient trouvé pour "' + filterText + '"' : 'Aucun patient en attente'}
                        </p>
                    </td>
                </tr>
            `;
            this.updatePaginationInfo(0, 0, 0);
            this.renderPagination(0);
            return;
        }
          
        tableBody.innerHTML = urgencesToShow.map(u => {
            const dateArrivee = new Date(u.dateArrivee);
            const minutesAttente = Math.floor((new Date() - dateArrivee) / 60000);
            const attenteFormatted = this.calculateAttente(u.dateArrivee);
            const attenteClass = this.getAttenteClass(minutesAttente);
            const medecin = u.medecinAssign ? this.getMedecins().find(m => m.id === u.medecinAssign) : null;
            
            return `
                <tr>
                    <td>${u.id}</td>
                    <td><strong>${u.prenom} ${u.nom}</strong></td>
                    <td>${u.age} ans</td>
                    <td style="max-width: 200px;">${u.symptomes}</td>
                    <td>
                        <span class="urgence-niveau niveau-${u.niveauUrgence}">
                            Niveau ${u.niveauUrgence}
                        </span>
                    </td>
                    <td>${dateArrivee.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td><span class="attente-temps ${attenteClass}">${attenteFormatted}</span></td>
                    <td>
                        <span class="statut-badge statut-${u.statut.replace(' ', '-')}">
                            ${this.getStatutLabel(u.statut)}
                        </span>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-triage" onclick="urgenceManager.editUrgence(${u.id})">
                                <i class="fas fa-edit"></i> Modifier
                            </button>
                            <button class="btn-edit" onclick="urgenceManager.changeStatut(${u.id})">
                                <i class="fas fa-exchange-alt"></i> Statut
                            </button>
                            <button class="btn-delete" onclick="urgenceManager.deleteUrgenceHandler(${u.id})">
                                <i class="fas fa-trash"></i> Suppr.
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
        
        this.updateSortButtons();
        this.renderPagination(totalPages);
        this.updatePaginationInfo(totalItems, start + 1, end);
    }
    
    getStatutLabel(statut) {
        const labels = {
            'en attente': 'En attente',
            'triage': 'En triage',
            'consultation': 'Consultation',
            'examens': 'Examens',
            'termine': 'Terminé'
        };
        return labels[statut] || statut;
    }

    // 5. Tri des urgences
    sortUrgences(urgences, field, direction = 'asc') {
        return [...urgences].sort((a, b) => {
            let valueA, valueB;
            
            switch(field) {
                case 'niveau':
                    valueA = a.niveauUrgence;
                    valueB = b.niveauUrgence;
                    // Les niveaux 1 (critiques) doivent être en premier
                    return direction === 'asc' ? valueA - valueB : valueB - valueA;
                    
                case 'attente':
                    const timeA = new Date(a.dateArrivee);
                    const timeB = new Date(b.dateArrivee);
                    // Les plus anciens doivent être en premier
                    return direction === 'asc' ? timeA - timeB : timeB - timeA;
                    
                case 'statut':
                    valueA = a.statut;
                    valueB = b.statut;
                    // Priorité: en attente > triage > consultation > examens > terminé
                    const priority = {'en attente': 1, 'triage': 2, 'consultation': 3, 'examens': 4, 'termine': 5};
                    const prioA = priority[valueA] || 6;
                    const prioB = priority[valueB] || 6;
                    return direction === 'asc' ? prioA - prioB : prioB - prioA;
                    
                default:
                    return 0;
            }
        });
    }
// 6. Gestion de la pagination
updatePaginationInfo(totalItems, start, end) {
    const infoDiv = document.getElementById('paginationInfo');
    if (totalItems > 0) {
        infoDiv.textContent = `Affichage ${start}-${Math.min(end, totalItems)} sur ${totalItems} patient${totalItems > 1 ? 's' : ''}`;
    } else {
        infoDiv.textContent = 'Aucun patient à afficher';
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
                this.loadUrgences(this.currentFilter);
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
        // Afficher seulement les premières pages, la page courante et les dernières pages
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

// 7. Mise à jour des boutons de tri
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

// 8. Gestion des événements
setupEventListeners() {
    // Bouton Ajouter
    document.getElementById('addUrgenceBtn').addEventListener('click', () => {
        this.openModal('add');
    });

    // Bouton Annuler
    document.getElementById('cancelBtn').addEventListener('click', () => {
        this.closeModal();
    });

    // Formulaire
    document.getElementById('urgenceForm').addEventListener('submit', (e) => {
        e.preventDefault();
        this.saveUrgence();
    });

    // Fermer modal en cliquant en dehors
    document.getElementById('urgenceModal').addEventListener('click', (e) => {
        if (e.target.id === 'urgenceModal') {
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
            this.searchUrgences(e.target.value);
        });
    }
    
    if (clearSearch) {
        clearSearch.addEventListener('click', () => {
            document.getElementById('searchInput').value = '';
            this.currentFilter = '';
            this.currentPage = 1;
            this.searchUrgences('');
        });
    }
    
    // Boutons de tri
    document.getElementById('triNiveau').addEventListener('click', () => {
        this.toggleSort('niveau');
    });
    
    document.getElementById('triAttente').addEventListener('click', () => {
        this.toggleSort('attente');
    });
    
    document.getElementById('triStatut').addEventListener('click', () => {
        this.toggleSort('statut');
    });
    
    // Bouton de réinitialisation
    document.getElementById('resetTri').addEventListener('click', () => {
        this.resetSortAndFilter();
    });
    
    // Bouton d'assignation de médecin
    const btnAssigner = document.getElementById('btnAssigner');
    if (btnAssigner) {
        btnAssigner.addEventListener('click', () => {
            this.assignerMedecin();
        });
    }
}

// 9. Tri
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
    this.loadUrgences(this.currentFilter);
}

resetSortAndFilter() {
    this.currentSort = { field: null, direction: 'asc' };
    this.currentFilter = '';
    this.currentPage = 1;
    
    document.getElementById('searchInput').value = '';
    this.loadUrgences();
    
    Swal.fire({
        icon: 'success',
        title: 'Filtres réinitialisés',
        text: 'Tous les filtres et tris ont été réinitialisés.',
        timer: 1500,
        showConfirmButton: false
    });
}

// 10. Gestion des modales
openModal(mode, urgenceId = null) {
    const modal = document.getElementById('urgenceModal');
    const title = document.getElementById('modalTitle');
    
    if (mode === 'add') {
        title.textContent = 'Nouveau Patient Urgent';
        this.currentUrgenceId = null;
        this.resetForm();
    } else if (mode === 'edit' && urgenceId) {
        title.textContent = 'Modifier le Patient';
        this.currentUrgenceId = urgenceId;
        this.fillForm(urgenceId);
    }
    
    modal.style.display = 'flex';
}

closeModal() {
    document.getElementById('urgenceModal').style.display = 'none';
    this.resetForm();
}

resetForm() {
    document.getElementById('urgenceForm').reset();
    document.getElementById('urgenceId').value = '';
    this.currentUrgenceId = null;
}

fillForm(urgenceId) {
    const urgence = this.getUrgenceById(urgenceId);
    if (urgence) {
        document.getElementById('urgenceNom').value = urgence.nom;
        document.getElementById('urgencePrenom').value = urgence.prenom;
        document.getElementById('urgenceAge').value = urgence.age;
        document.getElementById('urgenceSymptomes').value = urgence.symptomes;
        document.getElementById('urgenceNiveau').value = urgence.niveauUrgence;
        document.getElementById('urgenceStatut').value = urgence.statut;
    }
}

// 11. Sauvegarde (Add/Update) avec validation
async saveUrgence() {
    const formData = {
        nom: document.getElementById('urgenceNom').value.trim(),
        prenom: document.getElementById('urgencePrenom').value.trim(),
        age: parseInt(document.getElementById('urgenceAge').value),
        symptomes: document.getElementById('urgenceSymptomes').value.trim(),
        niveauUrgence: document.getElementById('urgenceNiveau').value,
        statut: document.getElementById('urgenceStatut').value || 'en attente'
    };

    // Validation
    if (!formData.nom || !formData.prenom || !formData.age || !formData.symptomes || !formData.niveauUrgence) {
        Swal.fire({
            icon: 'error',
            title: 'Champs obligatoires',
            text: 'Veuillez remplir tous les champs obligatoires.',
            confirmButtonColor: '#dc2626'
        });
        return;
    }
    
    if (formData.age < 0 || formData.age > 120) {
        Swal.fire({
            icon: 'error',
            title: 'Âge invalide',
            text: 'Veuillez entrer un âge entre 0 et 120 ans.',
            confirmButtonColor: '#dc2626'
        });
        return;
    }

    if (this.currentUrgenceId) {
        this.updateUrgence(this.currentUrgenceId, formData);
        Swal.fire({
            icon: 'success',
            title: 'Patient modifié',
            text: 'Les informations du patient ont été mises à jour.',
            timer: 1500,
            showConfirmButton: false
        });
    } else {
        this.addUrgence(formData);
        Swal.fire({
            icon: 'success',
            title: 'Patient ajouté',
            text: 'Le nouveau patient a été ajouté aux urgences.',
            timer: 1500,
            showConfirmButton: false
        });
    }

    this.loadUrgences();
    this.updateStats();
    this.populateSelects();
    this.closeModal();
}

// 12. Édition et suppression
editUrgence(id) {
    this.openModal('edit', id);
}

async deleteUrgenceHandler(id) {
    const urgence = this.getUrgenceById(id);
    if (!urgence) return;

    const result = await Swal.fire({
        title: 'Supprimer le patient ?',
        html: `Êtes-vous sûr de vouloir supprimer <strong>${urgence.prenom} ${urgence.nom}</strong> des urgences ?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Oui, supprimer',
        cancelButtonText: 'Annuler'
    });

    if (result.isConfirmed) {
        this.deleteUrgence(id);
        this.loadUrgences();
        this.updateStats();
        this.populateSelects();
        
        Swal.fire({
            icon: 'success',
            title: 'Supprimé !',
            text: 'Le patient a été retiré des urgences.',
            timer: 1500,
            showConfirmButton: false
        });
    }
}

// 13. Recherche
searchUrgences(searchTerm) {
    this.loadUrgences(searchTerm);
}

// 14. Assignation de médecin (nouvelle fonction)
async assignerMedecin() {
    const urgenceId = document.getElementById('selectUrgence').value;
    const medecinId = document.getElementById('selectMedecin').value;
    
    if (!urgenceId || !medecinId) {
        Swal.fire({
            icon: 'error',
            title: 'Sélection requise',
            text: 'Veuillez sélectionner un patient et un médecin.',
            confirmButtonColor: '#dc2626'
        });
        return;
    }
    
    const urgence = this.getUrgenceById(parseInt(urgenceId));
    const medecin = this.getMedecins().find(m => m.id === parseInt(medecinId));
    
    if (!urgence || !medecin) {
        Swal.fire({
            icon: 'error',
            title: 'Données introuvables',
            text: 'Patient ou médecin non trouvé.',
            confirmButtonColor: '#dc2626'
        });
        return;
    }
    
    const result = await Swal.fire({
        title: 'Assigner le médecin ?',
        html: `Assigner <strong>Dr. ${medecin.prenom} ${medecin.nom}</strong> à <strong>${urgence.prenom} ${urgence.nom}</strong> ?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#059669',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Oui, assigner',
        cancelButtonText: 'Annuler'
    });

    if (result.isConfirmed) {
        this.assignMedecin(urgence.id, medecin.id);
        this.loadUrgences();
        this.updateStats();
        this.populateSelects();
        
        Swal.fire({
            icon: 'success',
            title: 'Médecin assigné !',
            html: `Dr. ${medecin.prenom} ${medecin.nom} prend en charge ${urgence.prenom} ${urgence.nom}.`,
            timer: 2000,
            showConfirmButton: false
        });
        
        // Réinitialiser les sélections
        document.getElementById('selectUrgence').value = '';
        document.getElementById('selectMedecin').value = '';
    }
}

    updateStats() {
        const urgences = this.getUrgences();
        const stats = {
            total: urgences.length,
            niveau1: urgences.filter(u => u.niveauUrgence === 1).length,
            niveau2: urgences.filter(u => u.niveauUrgence === 2).length,
            niveau3: urgences.filter(u => u.niveauUrgence === 3).length,
            niveau4: urgences.filter(u => u.niveauUrgence === 4).length,
            enAttente: urgences.filter(u => u.statut === 'en attente').length,
            enConsultation: urgences.filter(u => u.statut === 'consultation').length
        };

        const quickStatsDiv = document.getElementById('quickStats');
        if (quickStatsDiv) {
            quickStatsDiv.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                    <div style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #fca5a5; text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #dc2626;">${stats.total}</div>
                        <div style="color: #7f1d1d; font-size: 13px;">Patients total</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #fca5a5; text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #dc2626;">${stats.enAttente}</div>
                        <div style="color: #7f1d1d; font-size: 13px;">En attente</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #fca5a5; text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #dc2626;">${stats.niveau1}</div>
                        <div style="color: #7f1d1d; font-size: 13px;">Niveau 1</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #fca5a5; text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #dc2626;">${stats.niveau2}</div>
                        <div style="color: #7f1d1d; font-size: 13px;">Niveau 2</div>
                    </div>
                </div>
            `;
        }
    }

    populateSelects() {
        // Remplir le select des urgences
        const selectUrgence = document.getElementById('selectUrgence');
        if (selectUrgence) {
            selectUrgence.innerHTML = '<option value="">Choisir un patient...</option>';
            this.getUrgences().forEach(u => {
                if (u.statut === 'en attente' || u.statut === 'triage') {
                    const option = document.createElement('option');
                    option.value = u.id;
                    option.textContent = `${u.prenom} ${u.nom} - Niv.${u.niveauUrgence}`;
                    selectUrgence.appendChild(option);
                }
            });
        }

        // Remplir le select des médecins
        const selectMedecin = document.getElementById('selectMedecin');
        if (selectMedecin) {
            selectMedecin.innerHTML = '<option value="">Choisir un médecin...</option>';
            this.getMedecins().forEach(m => {
                if (m.disponibilite === 'O') {
                    const option = document.createElement('option');
                    option.value = m.id;
                    option.textContent = `Dr. ${m.prenom} ${m.nom} - ${m.specialite}`;
                    selectMedecin.appendChild(option);
                }
            });
        }
    }

    // Fonction pour changer le statut d'une urgence
    async changeStatut(id) {
        const urgence = this.getUrgenceById(id);
        if (!urgence) return;

        const { value: newStatut } = await Swal.fire({
            title: 'Changer le statut',
            input: 'select',
            inputOptions: {
                'en attente': 'En attente',
                'triage': 'En triage',
                'consultation': 'En consultation',
                'examens': 'Examens',
                'termine': 'Terminé'
            },
            inputValue: urgence.statut,
            showCancelButton: true,
            confirmButtonColor: '#dc2626'
        });

        if (newStatut) {
            const urgences = this.getUrgences();
            const index = urgences.findIndex(u => u.id === id);
            if (index !== -1) {
                urgences[index].statut = newStatut;
                this.saveUrgences(urgences);
                this.loadUrgences();
                this.updateStats();
                
                Swal.fire({
                    icon: 'success',
                    title: 'Statut mis à jour',
                    text: `Le patient est maintenant "${this.getStatutLabel(newStatut)}"`,
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        }
    }
}

// Initialisation
const urgenceManager = new UrgenceManager();