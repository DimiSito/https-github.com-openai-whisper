// Team Management System - Main Application Logic

class TeamManagementApp {
    constructor() {
        this.data = {
            feedback: [],
            coaching: [],
            todo: [],
            newTasks: []
        };
        this.currentView = 'dashboard';
        this.selectedTeam = 'all';
        
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.renderDashboard();
        this.renderAllViews();
    }

    // Data Management
    loadData() {
        const savedData = localStorage.getItem('teamManagementData');
        if (savedData) {
            this.data = JSON.parse(savedData);
        } else {
            this.loadSampleData();
        }
    }

    saveData() {
        localStorage.setItem('teamManagementData', JSON.stringify(this.data));
        this.renderDashboard();
    }

    loadSampleData() {
        const today = new Date();
        const futureDate1 = new Date(today);
        futureDate1.setDate(today.getDate() + 3);
        const futureDate2 = new Date(today);
        futureDate2.setDate(today.getDate() + 7);
        const futureDate3 = new Date(today);
        futureDate3.setDate(today.getDate() + 14);

        this.data = {
            feedback: [
                {
                    id: this.generateId(),
                    title: 'Excellent customer service skills',
                    description: 'John handled a difficult customer with great professionalism',
                    priority: 'high',
                    rating: 5,
                    team: 'us',
                    assignee: 'John Smith',
                    status: 'completed',
                    dueDate: futureDate1.toISOString().split('T')[0],
                    type: 'positive',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Response time needs improvement',
                    description: 'Average response time is above target SLA',
                    priority: 'critical',
                    rating: 2,
                    team: 'eu',
                    assignee: 'Emma Wilson',
                    status: 'in-progress',
                    dueDate: futureDate2.toISOString().split('T')[0],
                    type: 'improvement',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Great teamwork on project Alpha',
                    description: 'The EU team collaborated exceptionally well',
                    priority: 'medium',
                    rating: 4,
                    team: 'eu',
                    assignee: 'EU Team',
                    status: 'completed',
                    dueDate: futureDate1.toISOString().split('T')[0],
                    type: 'positive',
                    createdAt: new Date().toISOString()
                }
            ],
            coaching: [
                {
                    id: this.generateId(),
                    title: 'Leadership Development Session',
                    description: 'Focus on delegation and team management skills',
                    priority: 'high',
                    rating: 0,
                    team: 'us',
                    assignee: 'Sarah Johnson',
                    status: 'scheduled',
                    dueDate: futureDate3.toISOString().split('T')[0],
                    sessionDate: futureDate3.toISOString(),
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Technical Skills Coaching',
                    description: 'Advanced Excel and data analysis training',
                    priority: 'medium',
                    rating: 0,
                    team: 'asia',
                    assignee: 'Mike Chen',
                    status: 'completed',
                    dueDate: futureDate1.toISOString().split('T')[0],
                    sessionDate: futureDate1.toISOString(),
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Communication Skills Workshop',
                    description: 'Improving cross-team communication',
                    priority: 'high',
                    rating: 0,
                    team: 'latam',
                    assignee: 'Carlos Rodriguez',
                    status: 'scheduled',
                    dueDate: futureDate2.toISOString().split('T')[0],
                    sessionDate: futureDate2.toISOString(),
                    createdAt: new Date().toISOString()
                }
            ],
            todo: [
                {
                    id: this.generateId(),
                    title: 'Review Q4 performance metrics',
                    description: 'Analyze team performance and prepare report',
                    priority: 'critical',
                    rating: 0,
                    team: 'all',
                    assignee: 'Team Leader',
                    status: 'in-progress',
                    dueDate: futureDate1.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Schedule team building event',
                    description: 'Plan virtual team building activity for all regions',
                    priority: 'medium',
                    rating: 0,
                    team: 'all',
                    assignee: 'HR Coordinator',
                    status: 'pending',
                    dueDate: futureDate2.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Update process documentation',
                    description: 'Revise SOPs based on recent changes',
                    priority: 'low',
                    rating: 0,
                    team: 'us',
                    assignee: 'Documentation Team',
                    status: 'pending',
                    dueDate: futureDate3.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Conduct weekly team standup',
                    description: 'Regular sync with all team leads',
                    priority: 'high',
                    rating: 0,
                    team: 'all',
                    assignee: 'Team Leader',
                    status: 'completed',
                    dueDate: today.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                }
            ],
            newTasks: [
                {
                    id: this.generateId(),
                    title: 'Implement new CRM system',
                    description: 'Roll out updated CRM across all teams',
                    priority: 'critical',
                    rating: 0,
                    team: 'us',
                    assignee: 'IT Team',
                    status: 'new',
                    dueDate: futureDate3.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Create training materials',
                    description: 'Develop onboarding docs for new hires',
                    priority: 'high',
                    rating: 0,
                    team: 'eu',
                    assignee: 'Training Team',
                    status: 'assigned',
                    dueDate: futureDate2.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Monthly compliance review',
                    description: 'Ensure all processes meet regulatory requirements',
                    priority: 'critical',
                    rating: 0,
                    team: 'asia',
                    assignee: 'Compliance Officer',
                    status: 'in-progress',
                    dueDate: futureDate1.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Customer satisfaction survey',
                    description: 'Design and distribute quarterly CSAT survey',
                    priority: 'medium',
                    rating: 0,
                    team: 'latam',
                    assignee: 'Quality Team',
                    status: 'new',
                    dueDate: futureDate2.toISOString().split('T')[0],
                    createdAt: new Date().toISOString()
                }
            ]
        };
        this.saveData();
    }

    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view);
            });
        });

        // Team selector
        document.getElementById('teamSelect').addEventListener('change', (e) => {
            this.selectedTeam = e.target.value;
            this.renderAllViews();
        });

        // Add new button
        document.getElementById('addNewBtn').addEventListener('click', () => {
            this.openModal('add');
        });

        // Modal controls
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Form submission
        document.getElementById('itemForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveItem();
        });

        // Filter and search listeners
        this.setupFilterListeners();

        // Close modal on outside click
        document.getElementById('itemModal').addEventListener('click', (e) => {
            if (e.target.id === 'itemModal') {
                this.closeModal();
            }
        });
    }

    setupFilterListeners() {
        const filters = [
            'feedbackPriorityFilter', 'feedbackStatusFilter', 'feedbackSearch',
            'coachingPriorityFilter', 'coachingStatusFilter', 'coachingSearch',
            'todoPriorityFilter', 'todoStatusFilter', 'todoSearch',
            'newTaskPriorityFilter', 'newTaskStatusFilter', 'newTaskSearch'
        ];

        filters.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('input', () => this.renderAllViews());
                element.addEventListener('change', () => this.renderAllViews());
            }
        });
    }

    // View Management
    switchView(viewName) {
        this.currentView = viewName;
        
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.view === viewName) {
                item.classList.add('active');
            }
        });

        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById(viewName + 'View').classList.add('active');

        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            feedback: 'Feedback Tracking',
            coaching: 'Coaching Tracking',
            todo: 'To-Do Lists',
            newtasks: 'New Tasks'
        };
        document.getElementById('pageTitle').textContent = titles[viewName];

        // Update add button context
        const addBtn = document.getElementById('addNewBtn');
        if (viewName !== 'dashboard') {
            addBtn.style.display = 'block';
            addBtn.textContent = `+ Add ${viewName === 'newtasks' ? 'Task' : viewName.charAt(0).toUpperCase() + viewName.slice(1, -1)}`;
        } else {
            addBtn.style.display = 'none';
        }

        this.renderAllViews();
    }

    // Rendering
    renderDashboard() {
        // Update stats
        document.getElementById('totalFeedback').textContent = this.data.feedback.length;
        document.getElementById('totalCoaching').textContent = this.data.coaching.length;
        document.getElementById('totalTodo').textContent = this.data.todo.length;
        document.getElementById('totalNewTasks').textContent = this.data.newTasks.length;

        // High priority items
        const highPriorityItems = [
            ...this.data.feedback.filter(i => i.priority === 'critical' || i.priority === 'high'),
            ...this.data.todo.filter(i => i.priority === 'critical' || i.priority === 'high'),
            ...this.data.newTasks.filter(i => i.priority === 'critical' || i.priority === 'high')
        ].slice(0, 5);

        const highPriorityList = document.getElementById('highPriorityList');
        if (highPriorityItems.length > 0) {
            highPriorityList.innerHTML = highPriorityItems.map(item => `
                <div class="list-item">
                    <span class="list-item-title">${this.escapeHtml(item.title)}</span>
                    <span class="badge badge-${item.priority}">${item.priority}</span>
                </div>
            `).join('');
        } else {
            highPriorityList.innerHTML = '<p style="color: var(--text-secondary);">No high priority items</p>';
        }

        // Upcoming deadlines
        const today = new Date();
        const upcomingItems = [
            ...this.data.todo,
            ...this.data.newTasks,
            ...this.data.feedback
        ].filter(item => {
            if (!item.dueDate || item.status === 'completed') return false;
            const dueDate = new Date(item.dueDate);
            const daysDiff = (dueDate - today) / (1000 * 60 * 60 * 24);
            return daysDiff >= 0 && daysDiff <= 7;
        }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 5);

        const deadlineList = document.getElementById('upcomingDeadlines');
        if (upcomingItems.length > 0) {
            deadlineList.innerHTML = upcomingItems.map(item => {
                const dueDate = new Date(item.dueDate);
                const daysLeft = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
                return `
                    <div class="list-item">
                        <div>
                            <div class="list-item-title">${this.escapeHtml(item.title)}</div>
                            <div class="list-item-meta">Due in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}</div>
                        </div>
                        <span class="badge badge-${item.priority}">${item.priority}</span>
                    </div>
                `;
            }).join('');
        } else {
            deadlineList.innerHTML = '<p style="color: var(--text-secondary);">No upcoming deadlines</p>';
        }

        // Recent activity
        const allItems = [
            ...this.data.feedback.map(i => ({...i, _type: 'feedback'})),
            ...this.data.coaching.map(i => ({...i, _type: 'coaching'})),
            ...this.data.todo.map(i => ({...i, _type: 'todo'})),
            ...this.data.newTasks.map(i => ({...i, _type: 'task'}))
        ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

        const activityList = document.getElementById('recentActivity');
        if (allItems.length > 0) {
            activityList.innerHTML = allItems.map(item => {
                const icons = { feedback: '💬', coaching: '🎓', todo: '✅', task: '📋' };
                const date = new Date(item.createdAt).toLocaleDateString();
                return `
                    <div class="list-item">
                        <div>
                            <div class="list-item-title">${icons[item._type]} ${this.escapeHtml(item.title)}</div>
                            <div class="list-item-meta">${date} • ${item.assignee || 'Unassigned'}</div>
                        </div>
                    </div>
                `;
            }).join('');
        } else {
            activityList.innerHTML = '<p style="color: var(--text-secondary);">No recent activity</p>';
        }
    }

    renderAllViews() {
        this.renderFeedbackList();
        this.renderCoachingList();
        this.renderTodoList();
        this.renderNewTaskList();
    }

    renderFeedbackList() {
        const container = document.getElementById('feedbackList');
        const priorityFilter = document.getElementById('feedbackPriorityFilter').value;
        const statusFilter = document.getElementById('feedbackStatusFilter').value;
        const searchTerm = document.getElementById('feedbackSearch').value.toLowerCase();

        let items = this.data.feedback.filter(item => {
            if (this.selectedTeam !== 'all' && item.team !== this.selectedTeam) return false;
            if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;
            if (statusFilter !== 'all' && item.status !== statusFilter) return false;
            if (searchTerm && !item.title.toLowerCase().includes(searchTerm) && 
                !item.description.toLowerCase().includes(searchTerm) &&
                !item.assignee.toLowerCase().includes(searchTerm)) return false;
            return true;
        });

        items.sort((a, b) => {
            const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

        container.innerHTML = items.length > 0 
            ? items.map(item => this.createItemCard(item, 'feedback')).join('')
            : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">No feedback items found</p>';
    }

    renderCoachingList() {
        const container = document.getElementById('coachingList');
        const priorityFilter = document.getElementById('coachingPriorityFilter').value;
        const statusFilter = document.getElementById('coachingStatusFilter').value;
        const searchTerm = document.getElementById('coachingSearch').value.toLowerCase();

        let items = this.data.coaching.filter(item => {
            if (this.selectedTeam !== 'all' && item.team !== this.selectedTeam) return false;
            if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;
            if (statusFilter !== 'all' && item.status !== statusFilter) return false;
            if (searchTerm && !item.title.toLowerCase().includes(searchTerm) && 
                !item.description.toLowerCase().includes(searchTerm) &&
                !item.assignee.toLowerCase().includes(searchTerm)) return false;
            return true;
        });

        items.sort((a, b) => {
            const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

        container.innerHTML = items.length > 0 
            ? items.map(item => this.createItemCard(item, 'coaching')).join('')
            : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">No coaching sessions found</p>';
    }

    renderTodoList() {
        const container = document.getElementById('todoList');
        const priorityFilter = document.getElementById('todoPriorityFilter').value;
        const statusFilter = document.getElementById('todoStatusFilter').value;
        const searchTerm = document.getElementById('todoSearch').value.toLowerCase();

        let items = this.data.todo.filter(item => {
            if (this.selectedTeam !== 'all' && item.team !== this.selectedTeam) return false;
            if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;
            if (statusFilter !== 'all' && item.status !== statusFilter) return false;
            if (searchTerm && !item.title.toLowerCase().includes(searchTerm) && 
                !item.description.toLowerCase().includes(searchTerm) &&
                !item.assignee.toLowerCase().includes(searchTerm)) return false;
            return true;
        });

        items.sort((a, b) => {
            const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

        container.innerHTML = items.length > 0 
            ? items.map(item => this.createItemCard(item, 'todo')).join('')
            : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">No to-do items found</p>';
    }

    renderNewTaskList() {
        const container = document.getElementById('newTaskList');
        const priorityFilter = document.getElementById('newTaskPriorityFilter').value;
        const statusFilter = document.getElementById('newTaskStatusFilter').value;
        const searchTerm = document.getElementById('newTaskSearch').value.toLowerCase();

        let items = this.data.newTasks.filter(item => {
            if (this.selectedTeam !== 'all' && item.team !== this.selectedTeam) return false;
            if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;
            if (statusFilter !== 'all' && item.status !== statusFilter) return false;
            if (searchTerm && !item.title.toLowerCase().includes(searchTerm) && 
                !item.description.toLowerCase().includes(searchTerm) &&
                !item.assignee.toLowerCase().includes(searchTerm)) return false;
            return true;
        });

        items.sort((a, b) => {
            const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

        container.innerHTML = items.length > 0 
            ? items.map(item => this.createItemCard(item, 'newTasks')).join('')
            : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">No tasks found</p>';
    }

    createItemCard(item, type) {
        const stars = '⭐'.repeat(item.rating);
        const teamNames = { us: '🇺🇸 US', eu: '🇪🇺 EU', asia: '🌏 Asia', latam: '🌎 LATAM', all: '🌍 All' };
        
        let additionalInfo = '';
        if (type === 'feedback' && item.type) {
            additionalInfo = `<span class="badge badge-${item.type}">${item.type}</span>`;
        }
        if (type === 'coaching' && item.sessionDate) {
            const sessionDate = new Date(item.sessionDate).toLocaleString();
            additionalInfo = `<span class="badge badge-scheduled">📅 ${sessionDate}</span>`;
        }

        const statusLabels = {
            pending: 'Pending',
            'in-progress': 'In Progress',
            completed: 'Completed',
            scheduled: 'Scheduled',
            cancelled: 'Cancelled',
            new: 'New',
            assigned: 'Assigned'
        };

        return `
            <div class="item-card priority-${item.priority}">
                <div class="item-header">
                    <h3 class="item-title">${this.escapeHtml(item.title)}</h3>
                    <div class="item-actions">
                        <button onclick="app.editItem('${type}', '${item.id}')" title="Edit">✏️</button>
                        <button onclick="app.deleteItem('${type}', '${item.id}')" title="Delete">🗑️</button>
                    </div>
                </div>
                <p class="item-description">${this.escapeHtml(item.description)}</p>
                <div class="item-meta">
                    <span class="badge badge-${item.priority}">${item.priority.toUpperCase()}</span>
                    <span class="badge badge-${item.status}">${statusLabels[item.status] || item.status}</span>
                    ${additionalInfo}
                    ${item.rating > 0 ? `<span class="rating-stars" title="Rating: ${item.rating}/5">${stars}</span>` : ''}
                </div>
                <div class="item-meta" style="margin-top: 0.5rem;">
                    <span class="item-meta-item">👤 ${this.escapeHtml(item.assignee || 'Unassigned')}</span>
                    <span class="item-meta-item">${teamNames[item.team] || item.team}</span>
                    ${item.dueDate ? `<span class="item-meta-item">📅 ${new Date(item.dueDate).toLocaleDateString()}</span>` : ''}
                </div>
            </div>
        `;
    }

    // Modal Management
    openModal(mode, type = null, itemId = null) {
        const modal = document.getElementById('itemModal');
        const form = document.getElementById('itemForm');
        const modalTitle = document.getElementById('modalTitle');

        form.reset();
        document.getElementById('itemId').value = '';
        document.getElementById('itemType').value = type || '';

        // Hide special fields by default
        document.getElementById('coachingFields').style.display = 'none';
        document.getElementById('feedbackFields').style.display = 'none';

        if (mode === 'add') {
            modalTitle.textContent = `Add New ${this.currentView === 'newtasks' ? 'Task' : this.currentView.charAt(0).toUpperCase() + this.currentView.slice(1, -1)}`;
            document.getElementById('itemType').value = this.currentView;
            
            // Set default status based on type
            const statusSelect = document.getElementById('itemStatus');
            if (this.currentView === 'newtasks') {
                statusSelect.value = 'new';
            } else if (this.currentView === 'coaching') {
                statusSelect.value = 'scheduled';
            } else {
                statusSelect.value = 'pending';
            }

            // Show special fields
            if (this.currentView === 'feedback') {
                document.getElementById('feedbackFields').style.display = 'block';
            } else if (this.currentView === 'coaching') {
                document.getElementById('coachingFields').style.display = 'block';
            }
        } else if (mode === 'edit') {
            modalTitle.textContent = 'Edit Item';
            const item = this.data[type].find(i => i.id === itemId);
            
            if (item) {
                document.getElementById('itemId').value = item.id;
                document.getElementById('itemType').value = type;
                document.getElementById('itemTitle').value = item.title;
                document.getElementById('itemDescription').value = item.description;
                document.getElementById('itemPriority').value = item.priority;
                document.getElementById('itemRating').value = item.rating;
                document.getElementById('itemTeam').value = item.team;
                document.getElementById('itemAssignee').value = item.assignee || '';
                document.getElementById('itemDueDate').value = item.dueDate || '';
                document.getElementById('itemStatus').value = item.status;

                if (type === 'feedback') {
                    document.getElementById('feedbackFields').style.display = 'block';
                    document.getElementById('feedbackType').value = item.type || 'positive';
                } else if (type === 'coaching') {
                    document.getElementById('coachingFields').style.display = 'block';
                    if (item.sessionDate) {
                        document.getElementById('coachingDate').value = item.sessionDate.slice(0, 16);
                    }
                }
            }
        }

        modal.classList.add('active');
    }

    closeModal() {
        document.getElementById('itemModal').classList.remove('active');
    }

    saveItem() {
        const type = document.getElementById('itemType').value;
        const itemId = document.getElementById('itemId').value;
        
        const itemData = {
            title: document.getElementById('itemTitle').value.trim(),
            description: document.getElementById('itemDescription').value.trim(),
            priority: document.getElementById('itemPriority').value,
            rating: parseInt(document.getElementById('itemRating').value),
            team: document.getElementById('itemTeam').value,
            assignee: document.getElementById('itemAssignee').value.trim(),
            dueDate: document.getElementById('itemDueDate').value,
            status: document.getElementById('itemStatus').value
        };

        // Add type-specific fields
        if (type === 'feedback') {
            itemData.type = document.getElementById('feedbackType').value;
        } else if (type === 'coaching') {
            const sessionDate = document.getElementById('coachingDate').value;
            if (sessionDate) {
                itemData.sessionDate = new Date(sessionDate).toISOString();
            }
        }

        if (itemId) {
            // Edit existing item
            const index = this.data[type].findIndex(i => i.id === itemId);
            if (index !== -1) {
                this.data[type][index] = {
                    ...this.data[type][index],
                    ...itemData,
                    updatedAt: new Date().toISOString()
                };
                this.showToast('Item updated successfully!', 'success');
            }
        } else {
            // Add new item
            const newItem = {
                id: this.generateId(),
                ...itemData,
                createdAt: new Date().toISOString()
            };
            this.data[type].push(newItem);
            this.showToast('Item created successfully!', 'success');
        }

        this.saveData();
        this.closeModal();
        this.renderAllViews();
    }

    editItem(type, itemId) {
        this.openModal('edit', type, itemId);
    }

    deleteItem(type, itemId) {
        if (confirm('Are you sure you want to delete this item?')) {
            this.data[type] = this.data[type].filter(i => i.id !== itemId);
            this.saveData();
            this.renderAllViews();
            this.showToast('Item deleted successfully!', 'success');
        }
    }

    // Utility Functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize the app
const app = new TeamManagementApp();
