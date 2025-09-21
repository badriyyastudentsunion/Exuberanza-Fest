/* Admin App Variables */
let currentAdminSection = 'dashboard';
let adminAllTeams = [];
let adminAllCategories = [];
let adminAllCompetitions = [];
let adminAllParticipants = [];
let adminAllUsers = [];
let adminAllStages = [];
let adminAllJudges = [];
let adminAllAnnouncers = [];
let adminAllJudgeAssignments = [];
let adminAllAnnouncerAssignments = [];
let adminAllResults = [];
let adminAllGroupResults = [];
let adminAllCompetitionSessions = [];
let adminAllAnnouncements = [];
let resultSectionUnlocked = false;

// Fixed SVG Icons for Admin
const adminIcons = {
    dashboard: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2zm0 0V9a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"></path></svg>`,
    teams: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 515.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>`,
    categories: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>`,
    competitions: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>`,
    participants: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m3 5.197v1a6 6 0 01-3-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
    users: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>`,
    stages: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h3a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1h3z"></path></svg>`,
    judges: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`,
    announcers: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>`,
    results: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`,
    trophy: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>`,
    plus: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>`,
    edit: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>`,
    delete: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>`,
    upload: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>`,
    assign: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`,
    search: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>`,
    lock: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>`,
    close: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`
};


// Common Points Based on Marks (Grade Points)
function calculateCommonPoints(marks) {
    if (marks >= 90) return 6; // A+ grade
    if (marks >= 70) return 5; // A grade
    if (marks >= 60) return 3; // B grade
    if (marks >= 50) return 1; // C grade
    return 0; // Below C grade
}

// Individual Competition Position Points
function calculateIndividualPositionPoints(position) {
    switch (position) {
        case 1: return 5; // 1st Place
        case 2: return 3; // 2nd Place  
        case 3: return 1; // 3rd Place
        default: return 0; // 4th place and below
    }
}

/// Group Competition Position Points (based on group size)
function calculateGroupPositionPoints(position, groupSize) {
    // Determine group category based on max_participants_per_team
    let category;
    if (groupSize <= 2) {
        category = '2members';
    } else if (groupSize === 3) {
        category = '3members';
    } else if (groupSize >= 4) {
        category = '4-5members';
    }

    // Return points based on position and category
    switch (category) {
        case '2members':
            switch (position) {
                case 1: return 7;  // 1st Place
                case 2: return 5;  // 2nd Place  
                case 3: return 3;  // 3rd Place
                default: return 0;
            }
        case '3members':
            switch (position) {
                case 1: return 10; // 1st Place
                case 2: return 7;  // 2nd Place
                case 3: return 4;  // 3rd Place
                default: return 0;
            }
        case '4-5members':
            switch (position) {
                case 1: return 15; // 1st Place
                case 2: return 10; // 2nd Place
                case 3: return 5;  // 3rd Place
                default: return 0;
            }
        default:
            return 0;
    }
}


// Calculate Total Points (Common + Position)
function calculateTotalPoints(marks, position, isGroup = false, groupSize = 1) {
    const commonPoints = calculateCommonPoints(marks);
    let positionPoints = 0;

    if (isGroup) {
        positionPoints = calculateGroupPositionPoints(position, groupSize);
    } else {
        positionPoints = calculateIndividualPositionPoints(position);
    }

    return {
        commonPoints,
        positionPoints,
        totalPoints: commonPoints + positionPoints
    };
}



// Format templates for bulk import
const adminFormatTemplates = {
    teams: {
        format: 'name,password',
        example: `Team Alpha,password123
Team Beta,beta456
Team Gamma,gamma789`
    },
    participants: {
        format: 'name,team,category',
        example: `John Smith,Team Alpha,A ZONE
Sarah Jones,Team Alpha,B ZONE
Mike Wilson,Team Beta,A ZONE`
    },
    competitions: {
        format: 'name,category,max,is_stage,is_group,stage',
        example: `Elocution,A ZONE,3,true,false,Stage 1
Essay Writing,A ZONE,2,false,false,
Debate,B ZONE,4,true,false,Stage 1`
    },
    judges: {
        format: 'username,password',
        example: `judge1,judge123
judge2,judge456`
    },
    announcers: {
        format: 'username,password',
        example: `announcer1,ann123
announcer2,ann456`
    },
    stages: {
        format: 'name,password',
        example: `Stage 1,stage123
Stage 2,stage456`
    }
};

// Keyboard Shortcuts Setup
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(event) {
        // ESC key - Close any open modal
        if (event.key === 'Escape') {
            closeAllModals();
            event.preventDefault();
        }
        
        // ENTER key - Confirm action or close modal
        if (event.key === 'Enter') {
            const activeModal = getActiveModal();
            if (activeModal) {
                closeAllModals();
                event.preventDefault();
            }
        }
        
        // F1 key - Open help or shortcuts info
        if (event.key === 'F1') {
            showKeyboardShortcuts();
            event.preventDefault();
        }
        
        // CTRL + R - Refresh data
        if (event.ctrlKey && event.key === 'r') {
            refreshAdminData();
            event.preventDefault();
        }
    });
}

function getActiveModal() {
    const modals = ['adminResultsModal', 'adminFullScreenModal', 'adminModal', 'adminBulkImportModal', 'adminAssignModal'];
    for (let modalId of modals) {
        const modal = document.getElementById(modalId);
        if (modal && !modal.classList.contains('hidden')) {
            return modal;
        }
    }
    return null;
}

function closeAllModals() {
    const modals = ['adminResultsModal', 'adminFullScreenModal', 'adminModal', 'adminBulkImportModal', 'adminAssignModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    });
}

function showKeyboardShortcuts() {
    showAlert('Keyboard Shortcuts: ESC (Close), ENTER (Confirm), F1 (Help), CTRL+R (Refresh)', 'info');
}

async function refreshAdminData() {
    showAlert('Refreshing data...', 'info');
    await loadAdminData();
    renderAdminApp();
    showAlert('Data refreshed successfully!', 'success');
}

async function loadAdminData() {
    try {
        console.log('Loading admin data...');
        
        const [
            teamsRes, categoriesRes, competitionsRes, participantsRes, 
            usersRes, stagesRes, judgeAssignRes, announcerAssignRes,
            resultsRes, groupResultsRes, sessionsRes, announcementsRes
        ] = await Promise.all([
            window.db.from('teams').select('*').order('name'),
            window.db.from('categories').select('*').order('name'),
            window.db.from('competitions').select(`
                *,
                categories(name),
                stages(name)
            `).order('name'),
            window.db.from('participants').select('*, teams(name), categories(name)').order('teams(name), name'),
            window.db.from('users').select('*, teams(name)').order('role, username'),
            window.db.from('stages').select('*').order('name'),
            window.db.from('judge_assignments').select(`
                *,
                users!inner(username),
                competitions!inner(name, categories(name))
            `),
            window.db.from('announcer_assignments').select(`
                *,
                users!inner(username),
                competitions!inner(name, categories(name))
            `),
            window.db.from('competition_results').select(`
                *,
                participants(name, teams(name)),
                competitions(name, is_stage, is_group, categories(name)),
                users(username)
            `).order('marks', { ascending: false }),
            window.db.from('group_results').select(`
                *,
                teams(name),
                competitions(name, is_stage, is_group, categories(name)),
                users(username)
            `).order('marks', { ascending: false }),
            window.db.from('competition_sessions').select('*'),
            window.db.from('announcements').select('*')
        ]);

        adminAllTeams = teamsRes.data || [];
        adminAllCategories = categoriesRes.data || [];
        adminAllCompetitions = competitionsRes.data || [];
        adminAllParticipants = participantsRes.data || [];
        adminAllUsers = usersRes.data || [];
        adminAllStages = stagesRes.data || [];
        adminAllJudges = adminAllUsers.filter(u => u.role === 'judge');
        adminAllAnnouncers = adminAllUsers.filter(u => u.role === 'announcer');
        adminAllJudgeAssignments = judgeAssignRes.data || [];
        adminAllAnnouncerAssignments = announcerAssignRes.data || [];
        adminAllResults = resultsRes.data || [];
        adminAllGroupResults = groupResultsRes.data || [];
        adminAllCompetitionSessions = sessionsRes.data || [];
        adminAllAnnouncements = announcementsRes.data || [];

        console.log('Admin data loaded successfully');

    } catch (error) {
        console.error('Error loading admin data:', error);
        showAlert('Failed to load data: ' + error.message, 'error');
    }
}

async function renderAdminApp() {
    await loadAdminData();

    const root = document.getElementById('admin-app');
    root.innerHTML = `
        <div class="max-w-7xl mx-auto p-6">
            <!-- Left Navigation -->
            <div class="flex gap-6">
                <nav class="w-64 bg-white rounded-lg shadow-sm p-4 h-fit">
                    <h3 class="font-medium text-gray-900 mb-4">Admin Panel</h3>
                    <div class="space-y-2">
                        ${renderAdminNavItem('dashboard', 'Dashboard', adminIcons.dashboard)}
                        ${renderAdminNavItem('teams', 'Teams', adminIcons.teams)}
                        ${renderAdminNavItem('categories', 'Categories', adminIcons.categories)}
                        ${renderAdminNavItem('competitions', 'Competitions', adminIcons.competitions)}
                        ${renderAdminNavItem('participants', 'Participants', adminIcons.participants)}
                        ${renderAdminNavItem('users', 'Users', adminIcons.users)}
                        ${renderAdminNavItem('judges', 'Judges', adminIcons.judges)}
                        ${renderAdminNavItem('announcers', 'Announcers', adminIcons.announcers)}
                        ${renderAdminNavItem('stages', 'Stages', adminIcons.stages)}
                        ${renderAdminNavItem('results', 'Results', adminIcons.results)}
                    </div>
                    
                    <!-- Keyboard Shortcuts Help -->
                    <div class="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 class="text-xs font-medium text-blue-800 mb-2">Keyboard Shortcuts</h4>
                        <div class="text-xs text-blue-600 space-y-1">
                            <div><kbd class="px-1 bg-blue-100 rounded">ESC</kbd> Close Modal</div>
                            <div><kbd class="px-1 bg-blue-100 rounded">Enter</kbd> Confirm</div>
                            <div><kbd class="px-1 bg-blue-100 rounded">F1</kbd> Help</div>
                            <div><kbd class="px-1 bg-blue-100 rounded">Ctrl+R</kbd> Refresh</div>
                        </div>
                    </div>
                </nav>

                <!-- Main Content -->
                <div class="flex-1">
                    ${renderAdminMainContent()}
                </div>
            </div>
        </div>

        <!-- Popup Results Modal -->
        <div id="adminResultsModal" class="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center p-4 hidden">
            <div class="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                <div id="adminResultsContent"></div>
            </div>
        </div>

        <!-- Full Screen Modal -->
        <div id="adminFullScreenModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
            <div class="bg-white w-full h-full overflow-y-auto">
                <div id="adminFullScreenContent"></div>
            </div>
        </div>

        <!-- Regular Modal -->
        <div id="adminModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden">
            <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div id="adminModalContent"></div>
            </div>
        </div>

        <!-- Bulk Import Modal -->
        <div id="adminBulkImportModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden">
            <div class="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div id="adminBulkImportContent"></div>
            </div>
        </div>

        <!-- Assignment Modal -->
        <div id="adminAssignModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden">
            <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div id="adminAssignContent"></div>
            </div>
        </div>
    `;
    
    // Setup keyboard shortcuts and dashboard clickable items
    setupKeyboardShortcuts();
    setupDashboardClicks();
    console.log('Admin app rendered successfully');
}

function renderAdminNavItem(section, label, icon) {
    const isActive = currentAdminSection === section;
    return `
        <button 
            onclick="switchAdminSection('${section}')"
            class="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
            }">
            ${icon}
            <span>${label}</span>
        </button>
    `;
}

function renderAdminMainContent() {
    switch (currentAdminSection) {
        case 'dashboard': return renderAdminDashboard();
        case 'teams': return renderAdminTeams();
        case 'categories': return renderAdminCategories();
        case 'competitions': return renderAdminCompetitions();
        case 'participants': return renderAdminParticipants();
        case 'users': return renderAdminUsers();
        case 'judges': return renderAdminJudges();
        case 'announcers': return renderAdminAnnouncers();
        case 'stages': return renderAdminStages();
        case 'results': return renderAdminResults();
        default: return renderAdminDashboard();
    }
}
// Admin function to calculate final positions and points
async function calculateFinalResults(competitionId) {
    try {
        const competition = adminAllCompetitions.find(c => c.id === competitionId);
        if (!competition) {
            showAlert('Competition not found', 'error');
            return;
        }

        console.log('Calculating final results for:', competition.name);

        if (competition.is_group) {
            await calculateGroupFinalResults(competitionId, competition);
        } else {
            await calculateIndividualFinalResults(competitionId, competition);
        }

        showAlert('Final results calculated successfully!', 'success');
        await loadAdminData(); // Refresh data

    } catch (error) {
        console.error('Error calculating final results:', error);
        showAlert(`Failed to calculate results: ${error.message}`, 'error');
    }
}

// Calculate individual competition results
async function calculateIndividualFinalResults(competitionId, competition) {
    // Get all results for this competition
    const { data: results, error } = await window.db
        .from('competition_results')
        .select(`
            *,
            participants!inner(name, teams(name))
        `)
        .eq('competition_id', competitionId)
        .order('marks', { ascending: false });

    if (error) throw error;

    // Group by participant and average marks from multiple judges
    const participantResults = {};
    results.forEach(result => {
        const participantId = result.participant_id;
        if (!participantResults[participantId]) {
            participantResults[participantId] = {
                participant: result.participants,
                participant_id: participantId,
                marks: [],
                totalMarks: 0,
                averageMarks: 0
            };
        }
        participantResults[participantId].marks.push(result.marks);
    });

    // Calculate averages and sort by marks
    const sortedResults = Object.values(participantResults).map(result => {
        result.totalMarks = result.marks.reduce((sum, mark) => sum + mark, 0);
        result.averageMarks = result.totalMarks / result.marks.length;
        return result;
    }).sort((a, b) => b.averageMarks - a.averageMarks);

    // Update database with final results
    for (let i = 0; i < sortedResults.length; i++) {
        const result = sortedResults[i];
        const position = i + 1;
        const finalMarks = Math.round(result.averageMarks);
        
        // Calculate points using your point system
        const commonPoints = calculateCommonPoints(finalMarks);
        const positionPoints = calculateIndividualPositionPoints(position);
        const totalPoints = commonPoints + positionPoints;

        // Update all records for this participant in this competition
        await window.db
            .from('competition_results')
            .update({
                marks: finalMarks,
                position: position,
                points: totalPoints,
                updated_at: new Date().toISOString()
            })
            .eq('competition_id', competitionId)
            .eq('participant_id', result.participant_id);
    }

    console.log('Updated individual results:', sortedResults.length);
}

// Calculate final positions and total points for group competitions
async function calculateGroupFinalResults() {
    try {
        console.log('Calculating group final results for:', judgeCurrentCompetition.name);
        
        // Get competition details including max_participants_per_team
        const { data: competition, error: compError } = await window.db
            .from('competitions')
            .select('max_participants_per_team')
            .eq('id', judgeCurrentCompetition.id)
            .single();
            
        if (compError) {
            console.error('Error getting competition details:', compError);
            throw compError;
        }
        
        const groupSize = competition.max_participants_per_team || 1;
        console.log('Group size for position points:', groupSize);

        // Get all results for this competition by this judge
        const { data: results, error } = await window.db
            .from('group_results')
            .select('*')
            .eq('competition_id', judgeCurrentCompetition.id)
            .eq('judge_id', judgeCurrentUser.id)
            .order('marks', { ascending: false });

        if (error) throw error;

        console.log('Group results to process:', results);

        // Calculate positions and total points
        for (let i = 0; i < results.length; i++) {
            const result = results[i];
            const position = i + 1;
            const commonPoints = calculateCommonPoints(result.marks);
            const positionPoints = calculateGroupPositionPoints(position, groupSize);
            const totalPoints = commonPoints + positionPoints;

            console.log(`Team ${i + 1}: Position ${position}, Group Size ${groupSize}, Common ${commonPoints}, Position ${positionPoints}, Total ${totalPoints}`);

            // Update with final position and points
            const { error: updateError } = await window.db
                .from('group_results')
                .update({
                    position: position,
                    points: totalPoints,
                    updated_at: new Date().toISOString()
                })
                .eq('id', result.id);
                
            if (updateError) {
                console.error('Error updating result:', updateError);
                throw updateError;
            }
        }

        console.log('Group final results calculated successfully');
    } catch (error) {
        console.error('Error calculating group final results:', error);
        throw error;
    }
}


// Calculate final positions and total points for individual competitions  
async function calculateIndividualFinalResults() {
    try {
        // Get all results for this competition by this judge
        const { data: results, error } = await window.db
            .from('competition_results')
            .select('*')
            .eq('competition_id', judgeCurrentCompetition.id)
            .eq('judge_id', judgeCurrentUser.id)
            .order('marks', { ascending: false });

        if (error) throw error;

        // Update positions and total points
        for (let i = 0; i < results.length; i++) {
            const result = results[i];
            const position = i + 1;
            const commonPoints = calculateCommonPoints(result.marks);
            const positionPoints = calculateIndividualPositionPoints(position);
            const totalPoints = commonPoints + positionPoints;

            await window.db
                .from('competition_results')
                .update({
                    position: position,
                    points: totalPoints,
                    updated_at: new Date().toISOString()
                })
                .eq('id', result.id);
        }

        console.log('Individual final results calculated');
    } catch (error) {
        console.error('Error calculating individual final results:', error);
    }
}


// DASHBOARD SECTION
function renderAdminDashboard() {
    const totalTeams = adminAllTeams.length;
    const totalParticipants = adminAllParticipants.length;
    const totalCompetitions = adminAllCompetitions.length;
    const totalJudges = adminAllJudges.length;
    
    // Calculate competition statuses
    const invigilatorCompleted = [...new Set(adminAllCompetitionSessions.map(s => s.competition_id))].length;
    const invigilatorNotCompleted = totalCompetitions - invigilatorCompleted;
    
    const judgementCompleted = [...new Set([...adminAllResults.map(r => r.competition_id), ...adminAllGroupResults.map(r => r.competition_id)])].length;
    const judgementNotCompleted = totalCompetitions - judgementCompleted;
    
    const announcedCompetitions = [...new Set(adminAllAnnouncements.map(a => a.competition_id))].length;
    const nonAnnounced = totalCompetitions - announcedCompetitions;

    return `
        <div class="space-y-6">
            <!-- Main Statistics -->
            <div class="bg-white rounded-lg shadow-sm p-6">
                <h2 class="text-2xl font-bold text-gray-900 mb-6">Festival Dashboard</h2>
                <p class="text-gray-600 mb-6">Complete overview of festival management</p>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div class="bg-blue-50 rounded-lg p-4 cursor-pointer hover:bg-blue-100 transition-colors dashboard-stat-card" data-type="teams">
                        <div class="flex items-center">
                            ${adminIcons.teams}
                            <div class="ml-3">
                                <p class="text-sm font-medium text-blue-600">Total Teams</p>
                                <p class="text-2xl font-bold text-blue-900">${totalTeams}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-green-50 rounded-lg p-4 cursor-pointer hover:bg-green-100 transition-colors dashboard-stat-card" data-type="participants">
                        <div class="flex items-center">
                            ${adminIcons.participants}
                            <div class="ml-3">
                                <p class="text-sm font-medium text-green-600">Total Participants</p>
                                <p class="text-2xl font-bold text-green-900">${totalParticipants}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-purple-50 rounded-lg p-4 cursor-pointer hover:bg-purple-100 transition-colors dashboard-stat-card" data-type="competitions">
                        <div class="flex items-center">
                            ${adminIcons.competitions}
                            <div class="ml-3">
                                <p class="text-sm font-medium text-purple-600">Total Competitions</p>
                                <p class="text-2xl font-bold text-purple-900">${totalCompetitions}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-indigo-50 rounded-lg p-4 cursor-pointer hover:bg-indigo-100 transition-colors dashboard-stat-card" data-type="judges">
                        <div class="flex items-center">
                            ${adminIcons.judges}
                            <div class="ml-3">
                                <p class="text-sm font-medium text-indigo-600">Total Judges</p>
                                <p class="text-2xl font-bold text-indigo-900">${totalJudges}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Competition Status Grid -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Invigilator Status -->
                    <div class="bg-gray-50 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-gray-900 mb-3">Invigilator Status</h3>
                        <div class="space-y-3">
                            <div class="flex justify-between items-center cursor-pointer hover:bg-gray-100 p-2 rounded dashboard-status-item" data-type="invigilator_completed">
                                <span class="text-sm text-gray-600">Completed</span>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    ${invigilatorCompleted}
                                </span>
                            </div>
                            <div class="flex justify-between items-center cursor-pointer hover:bg-gray-100 p-2 rounded dashboard-status-item" data-type="invigilator_not_completed">
                                <span class="text-sm text-gray-600">Not Completed</span>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    ${invigilatorNotCompleted}
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Judgement Status -->
                    <div class="bg-gray-50 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-gray-900 mb-3">Judgement Status</h3>
                        <div class="space-y-3">
                            <div class="flex justify-between items-center cursor-pointer hover:bg-gray-100 p-2 rounded dashboard-status-item" data-type="judgement_completed_no_results">
                                <span class="text-sm text-gray-600">Completed</span>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    ${judgementCompleted}
                                </span>
                            </div>
                            <div class="flex justify-between items-center cursor-pointer hover:bg-gray-100 p-2 rounded dashboard-status-item" data-type="judgement_not_completed">
                                <span class="text-sm text-gray-600">Not Completed</span>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    ${judgementNotCompleted}
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Announcer Status -->
                    <div class="bg-gray-50 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-gray-900 mb-3">Announcer Status</h3>
                        <div class="space-y-3">
                            <div class="flex justify-between items-center cursor-pointer hover:bg-gray-100 p-2 rounded dashboard-status-item" data-type="announced">
                                <span class="text-sm text-gray-600">Announced</span>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    ${announcedCompetitions}
                                </span>
                            </div>
                            <div class="flex justify-between items-center cursor-pointer hover:bg-gray-100 p-2 rounded dashboard-status-item" data-type="not_announced">
                                <span class="text-sm text-gray-600">Not Announced</span>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    ${nonAnnounced}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

<!-- Team Points Status -->
<div class="bg-white rounded-lg shadow-sm p-6">
    <h3 class="text-lg font-semibold text-gray-900 mb-4">Team Points Status (Based on Announced Results)</h3>
    <div class="overflow-x-auto">
        <table class="w-full">
            <thead class="bg-gray-50">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Team</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Points</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Participants</th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
                ${(function() {
                    try {
                        const teamData = calculateTeamPointsStatus();
                        if (!teamData || teamData.length === 0) {
                            return `
                                <tr>
                                    <td colspan="4" class="px-6 py-4 text-center text-gray-500">
                                        No team data available yet
                                    </td>
                                </tr>
                            `;
                        }
                        return teamData.map((team, index) => `
                            <tr>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <span class="inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                                        index === 0 ? 'bg-yellow-100 text-yellow-800' : 
                                        index === 1 ? 'bg-gray-100 text-gray-800' : 
                                        index === 2 ? 'bg-orange-100 text-orange-800' : 
                                        'bg-blue-100 text-blue-800'
                                    }">${index + 1}</span>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap font-medium text-gray-900">${team.name || 'Unknown Team'}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-lg font-bold text-green-600">${team.totalPoints || 0}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-gray-600">${team.participants || 0}</td>
                            </tr>
                        `).join('');
                    } catch (error) {
                        console.error('Error rendering team points:', error);
                        return `
                            <tr>
                                <td colspan="4" class="px-6 py-4 text-center text-red-500">
                                    Error loading team data
                                </td>
                            </tr>
                        `;
                    }
                })()}
            </tbody>
        </table>
    </div>
</div>
    `;
}

// TEAMS SECTION
function renderAdminTeams() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Teams</h2>
                        <p class="text-gray-600">Create and manage teams for the festival</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="teamSearch" onkeyup="filterTeams()" 
                                   placeholder="Search teams..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="openAdminBulkImport('teams')" class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                ${adminIcons.upload}
                                <span>Bulk Import</span>
                            </button>
                            <button onclick="openAdminModal('team', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                ${adminIcons.plus}
                                <span>Add Team</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team Name</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Points</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllTeams.map(team => {
                            const participantCount = adminAllParticipants.filter(p => p.team_id === team.id).length;
                            const totalPoints = calculateTeamPoints(team.id);
                            
                            return `
                                <tr class="team-row" data-name="${team.name.toLowerCase()}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                                <span class="text-white font-bold">${team.name.charAt(0)}</span>
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${team.name}</div>
                                                <div class="text-sm text-gray-500">Team ID: ${team.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${participantCount}</div>
                                        <div class="text-sm text-gray-500">participants</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm font-medium text-green-600">${totalPoints}</div>
                                        <div class="text-sm text-gray-500">points</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(team.created_at).toLocaleDateString()}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAdminModal('team', 'edit', '${team.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('teams', '${team.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// CATEGORIES SECTION
function renderAdminCategories() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Categories</h2>
                        <p class="text-gray-600">Organize competitions into categories</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="categorySearch" onkeyup="filterCategories()" 
                                   placeholder="Search categories..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <button onclick="openAdminModal('category', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            ${adminIcons.plus}
                            <span>Add Category</span>
                        </button>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category Name</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Competitions</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllCategories.map(category => {
                            const competitionCount = adminAllCompetitions.filter(c => c.category_id === category.id).length;
                            const participantCount = adminAllParticipants.filter(p => p.category_id === category.id).length;
                            
                            return `
                                <tr class="category-row" data-name="${category.name.toLowerCase()}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                                                ${adminIcons.categories}
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${category.name}</div>
                                                <div class="text-sm text-gray-500">ID: ${category.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${competitionCount}</div>
                                        <div class="text-sm text-gray-500">competitions</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${participantCount}</div>
                                        <div class="text-sm text-gray-500">participants</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(category.created_at).toLocaleDateString()}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAdminModal('category', 'edit', '${category.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('categories', '${category.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// COMPETITIONS SECTION
function renderAdminCompetitions() {
    const competitions = adminAllCompetitions;
    const headers = ['Competition Name', 'Category', 'Type', 'Stage', 'Judge', 'Announcer', 'Chess Numbers', 'Actions'];
    
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Competitions</h2>
                        <p class="text-gray-600">Assign stages, judges, announcers, and manage chess numbers</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="competitionSearch" onkeyup="filterCompetitions()" 
                                   placeholder="Search competitions..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="openAdminBulkImport('competitions')" class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                ${adminIcons.upload}
                                <span>Bulk Import</span>
                            </button>
                            <button onclick="openAdminModal('competition', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                ${adminIcons.plus}
                                <span>Add Competition</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full" id="competitionsTable">
                    <thead class="bg-gray-50">
                        <tr>
                            ${headers.map(header => `<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">${header}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody classbg-white divide-y divide-gray-200>
${competitions.map(competition => {
    const judge = adminAllJudgeAssignments.find(a => a.competition_id === competition.id);
    const announcer = adminAllAnnouncerAssignments.find(a => a.competition_id === competition.id);
    const participantsWithChess = adminAllParticipants.filter(p => 
        adminAllCompetitionSessions.some(s => s.participant_id === p.id && s.competition_id === competition.id && p.chess_number)
    ).length;
    const totalParticipants = adminAllCompetitionSessions.filter(s => s.competition_id === competition.id).length;

    return `
        <tr class="competition-row" data-name="${competition.name.toLowerCase()}" data-category="${competition.categories?.name?.toLowerCase() || ''}">
            <td class="px-6 py-4 whitespace-nowrap font-medium text-gray-900">${competition.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-gray-600">${competition.categories?.name || 'N/A'}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-wrap gap-1">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${competition.is_stage ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}">
                        ${competition.is_stage ? 'Stage' : 'Non-Stage'}
                    </span>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${competition.is_group ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'}">
                        ${competition.is_group ? 'Group' : 'Individual'}
                    </span>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                ${competition.stages?.name ? 
                    `<span class="text-gray-900">${competition.stages.name}</span>` :
                    `<button onclick="openAssignModal('stage', '${competition.id}')" class="text-blue-600 hover:text-blue-800 text-sm">
                        Assign Stage
                    </button>`
                }
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                ${judge ? 
                    `<div class="flex items-center space-x-2">
                        <span class="text-gray-900">${judge.users?.username}</span>
                        <button onclick="openAssignModal('judge', '${competition.id}')" 
                                class="text-blue-600 hover:text-blue-800 text-xs bg-blue-50 px-2 py-1 rounded">
                            Change
                        </button>
                    </div>` : 
                    `<button onclick="openAssignModal('judge', '${competition.id}')" 
                             class="text-blue-600 hover:text-blue-800 text-sm">
                        Assign Judge
                     </button>`
                }
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
    ${announcer ? 
        `<span class="text-gray-900">${announcer.users?.username}</span>` :
        adminAllAnnouncers.length === 1 ? 
        `<button onclick="assignSingleAnnouncer('${competition.id}')" 
                 class="text-blue-600 hover:text-blue-800 text-sm">
            Assign ${adminAllAnnouncers[0].username}
         </button>` :
        adminAllAnnouncers.length > 1 ? 
        `<button onclick="openAssignModal('announcer', '${competition.id}')" 
                 class="text-blue-600 hover:text-blue-800 text-sm">
            Assign Announcer
         </button>` :
        `<span class="text-gray-400 text-sm">No Announcers</span>`
    }
</td>

            <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm">
                    <div class="font-medium text-gray-900">${participantsWithChess}/${totalParticipants}</div>
                    <button onclick="openChessNumberModal('${competition.id}')" 
                            class="text-blue-600 hover:text-blue-800 text-xs">
                        Manage Chess Numbers
                    </button>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex space-x-2 flex-wrap gap-1">
                    <button onclick="viewCompetitionResultsInModal('${competition.id}')" 
                            class="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-xs">
                        View Results
                    </button>
                    <button onclick="openAdminModal('competition', 'edit', '${competition.id}')" 
                            class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                        ${adminIcons.edit}
                    </button>
                    <button onclick="deleteAdminItem('competitions', '${competition.id}')" 
                            class="text-red-600 hover:bg-red-50 p-1 rounded">
                        ${adminIcons.delete}
                    </button>
                </div>
            </td>
        </tr>
    `;
}).join('')}
</tbody>

                </table>
            </div>
        </div>
    `;
}

// PARTICIPANTS SECTION
function renderAdminParticipants() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Participants</h2>
                        <p class="text-gray-600">Add and manage festival participants</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="participantSearch" onkeyup="filterParticipants()" 
                                   placeholder="Search participants..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="openAdminBulkImport('participants')" class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                ${adminIcons.upload}
                                <span>Bulk Import</span>
                            </button>
                            <button onclick="openAdminModal('participant', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                ${adminIcons.plus}
                                <span>Add Participant</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Participant</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Chess Number</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Competitions</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllParticipants.map(participant => {
                            const competitionCount = adminAllCompetitionSessions.filter(s => s.participant_id === participant.id).length;
                            
                            return `
                                <tr class="participant-row" data-name="${participant.name.toLowerCase()}" data-team="${participant.teams?.name?.toLowerCase() || ''}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                                                <span class="text-white font-medium">${participant.name.charAt(0)}</span>
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${participant.name}</div>
                                                <div class="text-sm text-gray-500">ID: ${participant.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${participant.teams?.name || 'No Team'}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                            ${participant.categories?.name || 'No Category'}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm font-mono text-gray-900">${participant.chess_number || 'Not Assigned'}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${competitionCount}</div>
                                        <div class="text-sm text-gray-500">competitions</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAdminModal('participant', 'edit', '${participant.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('participants', '${participant.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Continue with remaining sections and helper functions...

// USERS SECTION
function renderAdminUsers() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Users</h2>
                        <p class="text-gray-600">Manage system users and their roles</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="userSearch" onkeyup="filterUsers()" 
                                   placeholder="Search users..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <button onclick="openAdminModal('user', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            ${adminIcons.plus}
                            <span>Add User</span>
                        </button>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignments</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllUsers.map(user => {
                            const assignments = user.role === 'judge' ? 
                                adminAllJudgeAssignments.filter(a => a.judge_id === user.id).length :
                                user.role === 'announcer' ?
                                adminAllAnnouncerAssignments.filter(a => a.announcer_id === user.id).length : 0;
                            
                            return `
                                <tr class="user-row" data-name="${user.username.toLowerCase()}" data-role="${user.role}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                                                <span class="text-white font-medium">${user.username.charAt(0).toUpperCase()}</span>
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${user.username}</div>
                                                <div class="text-sm text-gray-500">ID: ${user.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            user.role === 'admin' ? 'bg-red-100 text-red-800' :
                                            user.role === 'judge' ? 'bg-blue-100 text-blue-800' :
                                            user.role === 'announcer' ? 'bg-green-100 text-green-800' :
                                            user.role === 'invigilator' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-gray-100 text-gray-800'
                                        }">
                                            ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        ${user.teams?.name || 'No Team'}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${assignments}</div>
                                        <div class="text-sm text-gray-500">assignments</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(user.created_at).toLocaleDateString()}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAdminModal('user', 'edit', '${user.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('users', '${user.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// JUDGES SECTION
function renderAdminJudges() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Judges</h2>
                        <p class="text-gray-600">Assign judges to competitions</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="judgeSearch" onkeyup="filterJudges()" 
                                   placeholder="Search judges..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="openAdminBulkImport('judges')" class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                ${adminIcons.upload}
                                <span>Bulk Import</span>
                            </button>
                            <button onclick="openAdminModal('judge', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                ${adminIcons.plus}
                                <span>Add Judge</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judge</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Competitions</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completed Judgements</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllJudges.map(judge => {
                            const assignments = adminAllJudgeAssignments.filter(a => a.judge_id === judge.id);
                            const completedJudgements = adminAllResults.filter(r => r.judge_id === judge.id).length + 
                                                      adminAllGroupResults.filter(r => r.judge_id === judge.id).length;
                            
                            return `
                                <tr class="judge-row" data-name="${judge.username.toLowerCase()}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                                ${adminIcons.judges}
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${judge.username}</div>
                                                <div class="text-sm text-gray-500">Judge ID: ${judge.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${assignments.length}</div>
                                        <div class="text-sm text-gray-500">competitions</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${completedJudgements}</div>
                                        <div class="text-sm text-gray-500">judgements</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            completedJudgements > 0 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }">
                                            ${completedJudgements > 0 ? 'Active' : 'Pending'}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAssignModal('judge-competitions', '${judge.id}')" class="text-blue-600 hover:bg-blue-50 p-1 rounded">
                                                ${adminIcons.assign}
                                            </button>
                                            <button onclick="openAdminModal('judge', 'edit', '${judge.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('users', '${judge.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// ANNOUNCERS SECTION
function renderAdminAnnouncers() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Announcers</h2>
                        <p class="text-gray-600">Assign announcers to competitions</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="announcerSearch" onkeyup="filterAnnouncers()" 
                                   placeholder="Search announcers..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="openAdminBulkImport('announcers')" class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                ${adminIcons.upload}
                                <span>Bulk Import</span>
                            </button>
                            <button onclick="openAdminModal('announcer', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                ${adminIcons.plus}
                                <span>Add Announcer</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Announcer</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Competitions</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Announcements Made</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllAnnouncers.map(announcer => {
                            const assignments = adminAllAnnouncerAssignments.filter(a => a.announcer_id === announcer.id);
                            const announcements = adminAllAnnouncements.filter(a => a.announcer_id === announcer.id).length;
                            
                            return `
                                <tr class="announcer-row" data-name="${announcer.username.toLowerCase()}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                                                ${adminIcons.announcers}
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${announcer.username}</div>
                                                <div class="text-sm text-gray-500">Announcer ID: ${announcer.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${assignments.length}</div>
                                        <div class="text-sm text-gray-500">competitions</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${announcements}</div>
                                        <div class="text-sm text-gray-500">announcements</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            announcements > 0 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }">
                                            ${announcements > 0 ? 'Active' : 'Pending'}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAssignModal('announcer-competitions', '${announcer.id}')" class="text-blue-600 hover:bg-blue-50 p-1 rounded">
                                                ${adminIcons.assign}
                                            </button>
                                            <button onclick="openAdminModal('announcer', 'edit', '${announcer.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('users', '${announcer.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// STAGES SECTION
function renderAdminStages() {
    return `
        <div class="bg-white rounded-lg shadow-sm">
            <div class="p-6 border-b">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900">Manage Stages</h2>
                        <p class="text-gray-600">Create and manage competition stages</p>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="relative">
                            <input type="text" id="stageSearch" onkeyup="filterStages()" 
                                   placeholder="Search stages..." 
                                   class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center">
                                ${adminIcons.search}
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="openAdminBulkImport('stages')" class="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                ${adminIcons.upload}
                                <span>Bulk Import</span>
                            </button>
                            <button onclick="openAdminModal('stage', 'add')" class="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                ${adminIcons.plus}
                                <span>Add Stage</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stage Name</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Competitions</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${adminAllStages.map(stage => {
                            const competitionCount = adminAllCompetitions.filter(c => c.stage_id === stage.id).length;
                            
                            return `
                                <tr class="stage-row" data-name="${stage.name.toLowerCase()}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex items-center">
                                            <div class="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                                                ${adminIcons.stages}
                                            </div>
                                            <div class="ml-4">
                                                <div class="text-sm font-medium text-gray-900">${stage.name}</div>
                                                <div class="text-sm text-gray-500">Stage ID: ${stage.id.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">${competitionCount}</div>
                                        <div class="text-sm text-gray-500">competitions</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            competitionCount > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }">
                                            ${competitionCount > 0 ? 'In Use' : 'Available'}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${new Date(stage.created_at).toLocaleDateString()}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="flex space-x-2">
                                            <button onclick="openAdminModal('stage', 'edit', '${stage.id}')" class="text-yellow-600 hover:bg-yellow-50 p-1 rounded">
                                                ${adminIcons.edit}
                                            </button>
                                            <button onclick="deleteAdminItem('stages', '${stage.id}')" class="text-red-600 hover:bg-red-50 p-1 rounded">
                                                ${adminIcons.delete}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// RESULTS SECTION (with team points display and unlocking)
function renderAdminResults() {
    if (!resultSectionUnlocked) {
        return `
            <div class="bg-white rounded-lg shadow-sm p-8 text-center">
                <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    ${adminIcons.lock}
                </div>
                <h3 class="text-lg font-medium text-gray-900 mb-4">Results Section Locked</h3>
                <p class="text-gray-600 mb-4">Enter password to access results section</p>
                <div class="max-w-sm mx-auto">
                    <input type="password" id="resultPassword" placeholder="Enter password" 
                           class="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500">
                    <button onclick="unlockResultsSection()" class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
                        Unlock Results
                    </button>
                </div>
            </div>
        `;
    }

    // Calculate team scores and individual achievers
    const kalaprathipa = calculateKalaprathipa();
    const sargaprathipa = calculateSargaprathipa();
    const judgementCompleted = [...new Set([...adminAllResults.map(r => r.competition_id), ...adminAllGroupResults.map(r => r.competition_id)])];
    
    return `
        <div class="space-y-6">
            <!-- Overall Results -->
            <div class="bg-white rounded-lg shadow-sm">
                <div class="p-6 border-b">
                    <div class="flex justify-between items-center">
                        <div>
                            <h2 class="text-xl font-bold text-gray-900">Festival Results</h2>
                            <p class="text-gray-600">Competition results and team rankings</p>
                        </div>
                        <button onclick="lockResultsSection()" class="text-red-600 hover:text-red-800 flex items-center space-x-2">
                            ${adminIcons.lock}
                            <span>Lock Section</span>
                        </button>
                    </div>
                </div>
                
                <!-- Special Achievers -->
                <div class="p-6 border-b bg-gradient-to-r from-yellow-50 to-orange-50">
                    <h3 class="text-lg font-semibold text-gray-900 mb-4">Special Achievers</h3>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-500">
                            <h4 class="font-medium text-yellow-600 mb-2 flex items-center">
                                ${adminIcons.trophy}
                                <span class="ml-2">🏆 Kalaprathipa</span>
                            </h4>
                            <p class="text-sm text-gray-600 mb-2">Top individual achiever in stage competitions</p>
                            ${kalaprathipa.length > 0 ? `
                                <div class="space-y-2">
                                    ${kalaprathipa.map(achiever => `
                                        <div class="font-medium text-gray-900">${achiever.name} - ${achiever.points} total points</div>
                                        <div class="text-sm text-gray-600">${achiever.team} • ${achiever.competitions} stage competitions</div>
                                    `).join('')}
                                </div>
                                ` : `<div class="text-gray-500 italic">No results available</div>`
                                }
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500">
                            <h4 class="font-medium text-green-600 mb-2 flex items-center">
                                ${adminIcons.trophy}
                                <span class="ml-2">🌟 Sargaprathipa</span>
                            </h4>
                            <p class="text-sm text-gray-600 mb-2">Top individual achiever in non-stage competitions</p>
                            ${sargaprathipa.length > 0 ? `
                                <div class="space-y-2">
                                    ${sargaprathipa.map(achiever => `
                                        <div class="font-medium text-gray-900">${achiever.name} - ${achiever.points} total points</div>
                                        <div class="text-sm text-gray-600">${achiever.team} • ${achiever.competitions} non-stage competitions</div>
                                    `).join('')}
                                </div>
                                ` : `<div class="text-gray-500 italic">No results available</div>`
                                }
                        </div>
                    </div>
                </div>

                <!-- Judgement Completed - WITH TEAM POINTS DISPLAY -->
                <div class="p-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-lg font-semibold text-gray-900">Judgement Completed (${judgementCompleted.length})</h3>
                        <p class="text-sm text-green-600 font-medium">✓ Results section unlocked - Shows team points (Team Initial : Points)</p>
                    </div>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        ${judgementCompleted.map(compId => {
                            const competition = adminAllCompetitions.find(c => c.id === compId);
                            const teamPointsDisplay = calculateCompetitionTeamPoints(compId);
                            
                            return `
                                <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-r from-green-50 to-blue-50"
                                     onclick="viewCompetitionResultsInModal('${compId}')">
                                    <div class="flex items-center justify-between mb-3">
                                        <div class="flex-1">
                                            <h4 class="font-medium text-gray-900">${competition?.name || 'Unknown'}</h4>
                                            <p class="text-sm text-gray-600">${competition?.categories?.name || 'Unknown'}</p>
                                        </div>
                                        <div class="text-green-600">
                                            ${adminIcons.trophy}
                                        </div>
                                    </div>
                                    
                                    <!-- Team Points Display -->
                                    <div class="bg-white rounded-md p-3 border border-gray-100">
                                        <div class="text-xs font-medium text-gray-500 mb-1">Team Points:</div>
                                        <div class="text-sm font-mono text-gray-800">
                                            ${teamPointsDisplay}
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    ${judgementCompleted.length === 0 ? `
                        <div class="text-center py-8">
                            <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                ${adminIcons.trophy}
                            </div>
                            <p class="text-gray-500">No competitions have completed judgment yet.</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Helper Functions
function calculateTeamPointsStatus() {
    try {
        const teamScoreMap = new Map();
        
        // Ensure all required arrays exist and are not null
        if (!adminAllTeams) adminAllTeams = [];
        if (!adminAllParticipants) adminAllParticipants = [];
        if (!adminAllResults) adminAllResults = [];
        if (!adminAllGroupResults) adminAllGroupResults = [];
        if (!adminAllAnnouncements) adminAllAnnouncements = [];
        
        // Initialize teams
        adminAllTeams.forEach(team => {
            if (team && team.id && team.name) {
                teamScoreMap.set(team.id, {
                    id: team.id,
                    name: team.name,
                    totalPoints: 0,
                    participants: adminAllParticipants.filter(p => p && p.team_id === team.id).length
                });
            }
        });
        
        // Get announced competition IDs (competitions that have results announced)
        const announcedCompetitionIds = new Set();
        adminAllAnnouncements.forEach(announcement => {
            if (announcement && announcement.competition_id) {
                announcedCompetitionIds.add(announcement.competition_id);
            }
        });
        
        // Add individual competition points (only from announced competitions)
        adminAllResults.forEach(result => {
            try {
                if (!result || !result.participant_id || !result.competition_id) return;
                
                const participant = adminAllParticipants.find(p => p && p.id === result.participant_id);
                if (participant && 
                    participant.team_id && 
                    teamScoreMap.has(participant.team_id) && 
                    announcedCompetitionIds.has(result.competition_id)) {
                    
                    const team = teamScoreMap.get(participant.team_id);
                    team.totalPoints += (result.points || 0);
                }
            } catch (err) {
                console.error('Error processing individual result:', err);
            }
        });
        
        // Add group competition points (only from announced competitions)
        adminAllGroupResults.forEach(result => {
            try {
                if (!result || !result.team_id || !result.competition_id) return;
                
                if (teamScoreMap.has(result.team_id) && 
                    announcedCompetitionIds.has(result.competition_id)) {
                    
                    const team = teamScoreMap.get(result.team_id);
                    team.totalPoints += (result.points || 0);
                }
            } catch (err) {
                console.error('Error processing group result:', err);
            }
        });
        
        // Convert Map to Array and sort by total points (descending)
        return Array.from(teamScoreMap.values())
            .filter(team => team && team.name) // Filter out invalid teams
            .sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));
            
    } catch (error) {
        console.error('Error in calculateTeamPointsStatus:', error);
        
        // Return empty array with error message for display
        return [{
            id: 'error',
            name: 'Error loading team data',
            totalPoints: 0,
            participants: 0
        }];
    }
}


function calculateCompetitionTeamPoints(competitionId) {
    const teamPoints = new Map();
    
    // Initialize teams with 0 points
    adminAllTeams.forEach(team => {
        teamPoints.set(team.name.charAt(0).toUpperCase(), 0);
    });
    
    // Add points from individual results
    adminAllResults.forEach(result => {
        if (result.competition_id === competitionId) {
            const participant = adminAllParticipants.find(p => p.id === result.participant_id);
            if (participant && participant.teams) {
                const teamInitial = participant.teams.name.charAt(0).toUpperCase();
                const currentPoints = teamPoints.get(teamInitial) || 0;
                teamPoints.set(teamInitial, currentPoints + (result.points || 0));
            }
        }
    });
    
    // Add points from group results
    adminAllGroupResults.forEach(result => {
        if (result.competition_id === competitionId) {
            const team = adminAllTeams.find(t => t.id === result.team_id);
            if (team) {
                const teamInitial = team.name.charAt(0).toUpperCase();
                const currentPoints = teamPoints.get(teamInitial) || 0;
                teamPoints.set(teamInitial, currentPoints + (result.points || 0));
            }
        }
    });
    
    // Convert to array and filter out teams with 0 points
    const teamPointsArray = Array.from(teamPoints.entries())
        .filter(([initial, points]) => points > 0)
        .map(([initial, points]) => `${initial}: ${points}`)
        .sort();
    
    return teamPointsArray.length > 0 ? teamPointsArray.join(' • ') : 'No points yet';
}

function calculateTeamPoints(teamId) {
    let points = 0;
    
    // Add individual results points
    adminAllResults.forEach(result => {
        const participant = adminAllParticipants.find(p => p.id === result.participant_id);
        if (participant && participant.team_id === teamId) {
            points += result.points || 0;
        }
    });
    
    // Add group results points
    adminAllGroupResults.forEach(result => {
        if (result.team_id === teamId) {
            points += result.points || 0;
        }
    });
    
    return points;
}

// ✅ CORRECTED: Kalaprathipa - SUM of ALL stage competition points per participant
function calculateKalaprathipa() {
    // Get all stage competitions (excluding general category)
    const stageCompetitions = adminAllCompetitions.filter(comp => 
        comp.is_stage && 
        !comp.is_group && 
        comp.categories?.name?.toLowerCase() !== 'general'
    );
    
    if (stageCompetitions.length === 0) return [];
    
    const stageCompIds = stageCompetitions.map(c => c.id);
    
    // Get all individual results from stage competitions (excluding general category)
    const stageResults = adminAllResults.filter(result => 
        stageCompIds.includes(result.competition_id)
    );
    
    if (stageResults.length === 0) return [];

    // Calculate total points per participant across ALL stage competitions
    const participantTotals = {};
    
    stageResults.forEach(result => {
        const participantId = result.participant_id;
        if (!participantTotals[participantId]) {
            participantTotals[participantId] = {
                participantId,
                name: result.participants?.name,
                team: result.participants?.teams?.name,
                totalPoints: 0,
                competitionCount: 0
            };
        }
        participantTotals[participantId].totalPoints += (result.points || 0);
        participantTotals[participantId].competitionCount += 1;
    });

    // Find the maximum total points
    const allTotals = Object.values(participantTotals);
    if (allTotals.length === 0) return [];
    
    const maxTotalPoints = Math.max(...allTotals.map(p => p.totalPoints));
    
    // Return all participants with the maximum total points
    return allTotals
        .filter(p => p.totalPoints === maxTotalPoints)
        .map(p => ({
            name: p.name,
            team: p.team,
            points: p.totalPoints,
            competitions: p.competitionCount
        }));
}

// ✅ CORRECTED: Sargaprathipa - SUM of ALL non-stage competition points per participant  
function calculateSargaprathipa() {
    // Get all non-stage competitions (excluding general category)
    const nonStageCompetitions = adminAllCompetitions.filter(comp => 
        !comp.is_stage && 
        !comp.is_group && 
        comp.categories?.name?.toLowerCase() !== 'general'
    );
    
    if (nonStageCompetitions.length === 0) return [];
    
    const nonStageCompIds = nonStageCompetitions.map(c => c.id);
    
    // Get all individual results from non-stage competitions (excluding general category)
    const nonStageResults = adminAllResults.filter(result => 
        nonStageCompIds.includes(result.competition_id)
    );
    
    if (nonStageResults.length === 0) return [];

    // Calculate total points per participant across ALL non-stage competitions
    const participantTotals = {};
    
    nonStageResults.forEach(result => {
        const participantId = result.participant_id;
        if (!participantTotals[participantId]) {
            participantTotals[participantId] = {
                participantId,
                name: result.participants?.name,
                team: result.participants?.teams?.name,
                totalPoints: 0,
                competitionCount: 0
            };
        }
        participantTotals[participantId].totalPoints += (result.points || 0);
        participantTotals[participantId].competitionCount += 1;
    });

    // Find the maximum total points
    const allTotals = Object.values(participantTotals);
    if (allTotals.length === 0) return [];
    
    const maxTotalPoints = Math.max(...allTotals.map(p => p.totalPoints));
    
    // Return all participants with the maximum total points
    return allTotals
        .filter(p => p.totalPoints === maxTotalPoints)
        .map(p => ({
            name: p.name,
            team: p.team,
            points: p.totalPoints,
            competitions: p.competitionCount
        }));
}



// Dense ranking function to fix position gaps
function calculateDenseRanking(results) {
    if (!results || results.length === 0) return [];
    
    // Sort results by marks descending
    const sortedResults = [...results].sort((a, b) => b.marks - a.marks);
    
    // Calculate dense rankings (no gaps for ties)
    const rankings = [];
    let currentRank = 1;
    
    for (let i = 0; i < sortedResults.length; i++) {
        if (i === 0) {
            rankings.push({ ...sortedResults[i], displayPosition: currentRank });
        } else {
            if (sortedResults[i].marks === sortedResults[i - 1].marks) {
                // Same marks as previous, same rank
                rankings.push({ ...sortedResults[i], displayPosition: currentRank });
            } else {
                // Different marks, increment rank by 1 (dense ranking)
                currentRank++;
                rankings.push({ ...sortedResults[i], displayPosition: currentRank });
            }
        }
    }
    
    return rankings;
}

// Dashboard Click Handlers
function setupDashboardClicks() {
    // Setup click handlers for dashboard stat cards
    document.addEventListener('click', function(e) {
        if (e.target.closest('.dashboard-stat-card')) {
            const type = e.target.closest('.dashboard-stat-card').getAttribute('data-type');
            showDashboardDetails(type);
        }
        
        if (e.target.closest('.dashboard-status-item')) {
            const type = e.target.closest('.dashboard-status-item').getAttribute('data-type');
            showDashboardDetails(type);
        }
    });
}

function showDashboardDetails(type) {
    let title = '';
    let items = [];
    
    switch(type) {
        case 'teams':
            title = 'All Teams';
            items = adminAllTeams.map(team => ({
                id: team.id,
                name: team.name,
                details: `${adminAllParticipants.filter(p => p.team_id === team.id).length} participants`,
                type: 'team'
            }));
            break;
            
        case 'participants':
            title = 'All Participants';
            items = adminAllParticipants.map(participant => ({
                id: participant.id,
                name: participant.name,
                details: `${participant.teams?.name || 'No Team'} • ${participant.categories?.name || 'No Category'}`,
                chess: participant.chess_number ? `Chess: ${participant.chess_number}` : 'No Chess Number',
                type: 'participant'
            }));
            break;
            
        case 'competitions':
            title = 'All Competitions';
            items = adminAllCompetitions.map(comp => ({
                id: comp.id,
                name: comp.name,
                details: `${comp.categories?.name || 'No Category'} • ${comp.is_stage ? 'Stage' : 'Non-Stage'} • ${comp.is_group ? 'Group' : 'Individual'}`,
                stage: comp.stages?.name || 'No Stage Assigned',
                type: 'competition'
            }));
            break;
            
        case 'judges':
            title = 'All Judges';
            items = adminAllJudges.map(judge => ({
                id: judge.id,
                name: judge.username,
                details: `${adminAllJudgeAssignments.filter(a => a.judge_id === judge.id).length} assignments`,
                type: 'judge'
            }));
            break;
            
        case 'judgement_completed_no_results':
            title = 'Completed Judgements';
            const judgedCompIds = [...new Set([...adminAllResults.map(r => r.competition_id), ...adminAllGroupResults.map(r => r.competition_id)])];
            items = adminAllCompetitions
                .filter(comp => judgedCompIds.includes(comp.id))
                .map(comp => ({
                    id: comp.id,
                    name: comp.name,
                    details: comp.categories?.name || 'No Category',
                    type: 'competition' // NO VIEW RESULTS FOR JUDGEMENT COMPLETED IN DASHBOARD
                }));
            break;
            
        case 'announced':
            title = 'Announced Competitions';
            const announcedIds = [...new Set(adminAllAnnouncements.map(a => a.competition_id))];
            items = adminAllCompetitions
                .filter(comp => announcedIds.includes(comp.id))
                .map(comp => ({
                    id: comp.id,
                    name: comp.name,
                    details: comp.categories?.name || 'No Category',
                    type: 'competition_results' // KEEP VIEW RESULTS FOR ANNOUNCER STATUS
                }));
            break;
    }
    
    showFullScreenModal(title, items);
}

function showFullScreenModal(title, items) {
    const modal = document.getElementById('adminFullScreenModal');
    const content = document.getElementById('adminFullScreenContent');
    
    content.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-center mb-6 border-b pb-4">
                <h2 class="text-3xl font-bold text-gray-900">${title}</h2>
                <button onclick="closeAdminFullScreenModal()" class="text-gray-400 hover:text-gray-600 text-3xl font-bold">
                    &times;
                </button>
            </div>
            
            <div class="grid gap-4 max-h-[80vh] overflow-y-auto">
                ${items.length === 0 ? `
                    <div class="text-center py-12">
                        <p class="text-gray-500 text-lg">No items found</p>
                    </div>
                ` : items.map(item => `
                    <div class="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors ${item.type === 'competition_results' ? 'cursor-pointer' : ''}"
                         ${item.type === 'competition_results' ? `onclick="viewCompetitionResultsInModal('${item.id}')"` : ''}>
                        <div class="flex-1">
                            <h4 class="font-medium text-gray-900 text-lg">${item.name}</h4>
                            <p class="text-sm text-gray-600">${item.details}</p>
                            ${item.chess ? `<p class="text-xs text-blue-600">${item.chess}</p>` : ''}
                            ${item.stage ? `<p class="text-xs text-green-600">${item.stage}</p>` : ''}
                        </div>
                        ${item.type === 'competition_results' ? `
                            <div class="ml-4">
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                    View Results
                                </span>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

// Modal Functions
// Simple function to view competition results with points breakdown
// View Competition Results Function - Add this to your admin.js
async function viewCompetitionResultsInModal(competitionId) {
    try {
        // Find the competition
        const competition = adminAllCompetitions?.find(c => c.id === competitionId);
        if (!competition) {
            showAlert('Competition not found', 'error');
            return;
        }

        let resultsData = [];
        
        // Get results from database
        if (competition.is_group) {
            // Group competition results
            const { data: results, error } = await window.db
                .from('group_results')
                .select(`
                    *,
                    teams!inner(name)
                `)
                .eq('competition_id', competitionId)
                .order('position', { ascending: true, nullsLast: true })
                .order('marks', { ascending: false });
                
            if (error) {
                console.error('Database error:', error);
                showAlert('Failed to load group results', 'error');
                return;
            }
            
            resultsData = results || [];
        } else {
            // Individual competition results
            const { data: results, error } = await window.db
                .from('competition_results')
                .select(`
                    *,
                    participants!inner(name, teams(name))
                `)
                .eq('competition_id', competitionId)
                .order('position', { ascending: true, nullsLast: true })
                .order('marks', { ascending: false });
                
            if (error) {
                console.error('Database error:', error);
                showAlert('Failed to load individual results', 'error');
                return;
            }
            
            resultsData = results || [];
        }

        // Create modal HTML
        let modalHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onclick="this.remove()">
                <div class="bg-white rounded-lg p-6 max-w-5xl max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-bold text-gray-900">
                            ${competition.name} - Results 
                            <span class="text-sm font-normal text-gray-500">(${competition.is_group ? 'Group' : 'Individual'} Competition)</span>
                        </h3>
                        <button onclick="this.closest('.fixed').remove()" 
                                class="text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
                    </div>
        `;

        if (resultsData.length === 0) {
            modalHTML += `
                <div class="text-center py-12">
                    <div class="text-gray-400 text-6xl mb-4">📊</div>
                    <h4 class="text-lg font-medium text-gray-900 mb-2">No Results Available</h4>
                    <p class="text-gray-500">No results have been recorded for this competition yet.</p>
                    <p class="text-gray-500 text-sm mt-2">Judges need to complete scoring first.</p>
                </div>
            `;
        } else {
            // Build results table
            modalHTML += `
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse border border-gray-300">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="border border-gray-300 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                                <th class="border border-gray-300 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    ${competition.is_group ? 'Team' : 'Participant'}
                                </th>
                                ${!competition.is_group ? '<th class="border border-gray-300 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Team</th>' : ''}
                                <th class="border border-gray-300 px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Marks</th>
                                <th class="border border-gray-300 px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Position</th>
                                <th class="border border-gray-300 px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Points</th>
                                <th class="border border-gray-300 px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

            resultsData.forEach((result, index) => {
                const displayRank = result.position || (index + 1);
                const statusBadge = result.position ? 
                    '<span class="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Finalized</span>' :
                    '<span class="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Pending</span>';
                
                // Calculate points breakdown for display
                const commonPoints = calculateCommonPoints(result.marks || 0);
                const positionPoints = result.position ? 
                    (competition.is_group ? 
                        calculateGroupPositionPoints(result.position, result.group_size || 1) : 
                        calculateIndividualPositionPoints(result.position)
                    ) : 0;
                
                modalHTML += `
                    <tr class="${result.position <= 3 && result.position ? 'bg-yellow-50' : ''}">
                        <td class="border border-gray-300 px-4 py-2 text-center">
                            ${displayRank <= 3 ? 
                                `<span class="inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                                    displayRank === 1 ? 'bg-yellow-100 text-yellow-800' : 
                                    displayRank === 2 ? 'bg-gray-100 text-gray-800' : 
                                    'bg-orange-100 text-orange-800'
                                }">
                                    ${displayRank === 1 ? '🥇' : displayRank === 2 ? '🥈' : '🥉'}
                                </span>` : 
                                `<span class="text-gray-600">${displayRank}</span>`
                            }
                        </td>
                        <td class="border border-gray-300 px-4 py-2 font-medium">
                            ${competition.is_group ? 
                                (result.teams?.name || 'Unknown Team') : 
                                (result.participants?.name || 'Unknown Participant')}
                        </td>
                        ${!competition.is_group ? 
                            `<td class="border border-gray-300 px-4 py-2 text-sm text-gray-600">${result.participants?.teams?.name || 'No Team'}</td>` : 
                            ''
                        }
                        <td class="border border-gray-300 px-4 py-2 text-center font-medium">${result.marks || 0}</td>
                        <td class="border border-gray-300 px-4 py-2 text-center">${result.position || '-'}</td>
                        <td class="border border-gray-300 px-4 py-2 text-center">
                            <div class="font-bold text-green-600">${result.points || 0}</div>
                            <div class="text-xs text-gray-500">
                                ${commonPoints}${positionPoints > 0 ? ` + ${positionPoints}` : ''}
                            </div>
                        </td>
                        <td class="border border-gray-300 px-4 py-2 text-center">${statusBadge}</td>
                    </tr>
                `;
            });

            modalHTML += `
                        </tbody>
                    </table>
                </div>
                
                <div class="mt-4 text-sm text-gray-600 bg-gray-50 p-3 rounded">
                    <strong>Points Breakdown:</strong>
                    <div class="mt-1">
                        • Common Points: 90-100% = 6pts, 70-89% = 5pts, 60-69% = 3pts, 50-59% = 1pt<br>
                        • Position Points: ${competition.is_group ? 
                            'Group competitions vary by team size (2-member: 7,5,3 | 3-member: 10,7,4 | 4-5 member: 15,10,5)' :
                            'Individual competitions (1st: 5pts, 2nd: 3pts, 3rd: 1pt)'
                        }
                    </div>
                </div>
            `;
        }

        modalHTML += `
                    <div class="mt-6 flex justify-between">
                        <div class="text-sm text-gray-500">
                            Total Results: ${resultsData.length} ${competition.is_group ? 'teams' : 'participants'}
                        </div>
                        <button onclick="this.closest('.fixed').remove()" 
                                class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHTML);

    } catch (error) {
        console.error('Error viewing competition results:', error);
        showAlert('Failed to load competition results. Please try again.', 'error');
    }
}



function showCompetitionResultsPopup(competition, results) {
    console.log('Showing results popup for:', competition.name);
    
    const modal = document.getElementById('adminResultsModal');
    const content = document.getElementById('adminResultsContent');
    
    content.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-center mb-6 border-b pb-4">
                <div>
                    <h2 class="text-2xl font-bold text-gray-900">${competition.name} - Results</h2>
                    <p class="text-gray-600 text-lg">${competition.categories?.name} • ${competition.is_group ? 'Group' : 'Individual'} Competition</p>
                </div>
                <button onclick="closeCompetitionResultsModal()" class="text-gray-400 hover:text-gray-600 text-2xl font-bold">
                    &times;
                </button>
            </div>
            
            ${results.length === 0 ? `
                <div class="text-center py-12">
                    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        ${adminIcons.trophy}
                    </div>
                    <h3 class="text-xl font-medium text-gray-900 mb-2">No Results Available</h3>
                    <p class="text-gray-500">Results have not been published for this competition yet.</p>
                </div>
            ` : `
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse border border-gray-300">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Position</th>
                                <th class="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">${competition.is_group ? 'Group' : 'Participant'}</th>
                                <th class="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Team</th>
                                <th class="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Marks</th>
                                <th class="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Grade</th>
                                <th class="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Points</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            ${results.map((result, index) => {
                                const grade = calculateGrade(result.marks);
                                const position = result.displayPosition; // Use dense ranking position
                                return `
                                    <tr class="${position <= 3 ? 'bg-yellow-50' : index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
                                        <td class="border border-gray-300 px-4 py-3 whitespace-nowrap">
                                            <div class="flex items-center">
                                                                                                <span class="inline-flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg ${
                                                    position === 1 ? 'bg-yellow-100 text-yellow-800' :
                                                    position === 2 ? 'bg-gray-100 text-gray-800' :
                                                    position === 3 ? 'bg-orange-100 text-orange-800' :
                                                    'bg-blue-100 text-blue-800'
                                                }">
                                                    ${getOrdinalSuffix(position)}
                                                </span>
                                                ${position <= 3 ? `
                                                    <span class="ml-2 text-2xl">
                                                        ${position === 1 ? '🥇' : position === 2 ? '🥈' : '🥉'}
                                                    </span>
                                                ` : ''}
                                            </div>
                                        </td>
                                        <td class="border border-gray-300 px-4 py-3 whitespace-nowrap">
                                            <div class="font-medium text-gray-900 text-base">
                                                ${competition.is_group ? 'Group Entry' : result.participants?.name || 'Unknown'}
                                            </div>
                                        </td>
                                        <td class="border border-gray-300 px-4 py-3 whitespace-nowrap text-gray-600 text-base">
                                            ${competition.is_group ? result.teams?.name : result.participants?.teams?.name || 'No Team'}
                                        </td>
                                        <td class="border border-gray-300 px-4 py-3 whitespace-nowrap">
                                            <span class="font-medium text-lg">${result.marks}/100</span>
                                        </td>
                                        <td class="border border-gray-300 px-4 py-3 whitespace-nowrap">
                                            <span class="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${getGradeBadgeClass(grade)}">
                                                ${grade}
                                            </span>
                                        </td>
                                        <td class="border border-gray-300 px-4 py-3 whitespace-nowrap">
                                            <span class="font-bold text-green-600 text-lg">${result.points}</span>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            `}
            
            <!-- Close Button -->
            <div class="flex justify-end mt-6 pt-4 border-t">
                <button onclick="closeCompetitionResultsModal()" class="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                    Close (ESC)
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    console.log('Results popup displayed');
}

function closeCompetitionResultsModal() {
    const modal = document.getElementById('adminResultsModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function closeAdminFullScreenModal() {
    document.getElementById('adminFullScreenModal').classList.add('hidden');
}

async function unlockResultsSection() {
    const password = document.getElementById('resultPassword').value;
    
    if (password === 'er') {
        resultSectionUnlocked = true;
        
        // Store password in database for future reference
        try {
            await window.db.from('system_settings')
                .upsert({ key: 'results_password', value: password }, { onConflict: 'key' });
        } catch (error) {
            console.log('Could not store password setting');
        }
        
        showAlert('Results section unlocked - You can now view all competition results!', 'success');
        renderAdminApp();
    } else {
        showAlert('Invalid password', 'error');
    }
}

function lockResultsSection() {
    resultSectionUnlocked = false;
    showAlert('Results section locked', 'info');
    renderAdminApp();
}

// CRUD MODAL FUNCTIONS
function openAdminModal(type, action, id = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    let title = '';
    let formContent = '';
    
    switch (type) {
        case 'team':
            title = action === 'add' ? 'Add New Team' : 'Edit Team';
            formContent = renderTeamForm(action, id);
            break;
        case 'category':
            title = action === 'add' ? 'Add New Category' : 'Edit Category';
            formContent = renderCategoryForm(action, id);
            break;
        case 'competition':
            title = action === 'add' ? 'Add New Competition' : 'Edit Competition';
            formContent = renderCompetitionForm(action, id);
            break;
        case 'participant':
            title = action === 'add' ? 'Add New Participant' : 'Edit Participant';
            formContent = renderParticipantForm(action, id);
            break;
        case 'user':
            title = action === 'add' ? 'Add New User' : 'Edit User';
            formContent = renderUserForm(action, id);
            break;
        case 'judge':
            title = action === 'add' ? 'Add New Judge' : 'Edit Judge';
            formContent = renderJudgeForm(action, id);
            break;
        case 'announcer':
            title = action === 'add' ? 'Add New Announcer' : 'Edit Announcer';
            formContent = renderAnnouncerForm(action, id);
            break;
        case 'stage':
            title = action === 'add' ? 'Add New Stage' : 'Edit Stage';
            formContent = renderStageForm(action, id);
            break;
    }
    
    content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h3 class="text-lg font-medium text-gray-900">${title}</h3>
            <button onclick="closeAdminModal()" class="text-gray-400 hover:text-gray-600">×</button>
        </div>
        ${formContent}
    `;
    
    modal.classList.remove('hidden');
}

function renderTeamForm(action, id) {
    const team = action === 'edit' ? adminAllTeams.find(t => t.id === id) : null;
    
    return `
        <form onsubmit="saveTeam(event, '${action}', '${id || ''}')" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Team Name</label>
                <input type="text" name="name" value="${team?.name || ''}" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input type="password" name="password" ${action === 'add' ? 'required' : ''} 
                       placeholder="${action === 'edit' ? 'Leave blank to keep current password' : 'Enter password'}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div class="flex justify-end space-x-3">
                <button type="button" onclick="closeAdminModal()" 
                        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Cancel
                </button>
                <button type="submit" 
                        class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    ${action === 'add' ? 'Add Team' : 'Update Team'}
                </button>
            </div>
        </form>
    `;
}

function renderCategoryForm(action, id) {
    const category = action === 'edit' ? adminAllCategories.find(c => c.id === id) : null;
    
    return `
        <form onsubmit="saveCategory(event, '${action}', '${id || ''}')" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Category Name</label>
                <input type="text" name="name" value="${category?.name || ''}" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div class="flex justify-end space-x-3">
                <button type="button" onclick="closeAdminModal()" 
                        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Cancel
                </button>
                <button type="submit" 
                        class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    ${action === 'add' ? 'Add Category' : 'Update Category'}
                </button>
            </div>
        </form>
    `;
}

function renderCompetitionForm(action, id) {
    const competition = action === 'edit' ? adminAllCompetitions.find(c => c.id === id) : null;
    
    return `
        <form onsubmit="saveCompetition(event, '${action}', '${id || ''}')" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Competition Name</label>
                <input type="text" name="name" value="${competition?.name || ''}" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select name="category_id" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select Category</option>
                    ${adminAllCategories.map(cat => 
                        `<option value="${cat.id}" ${competition?.category_id === cat.id ? 'selected' : ''}>${cat.name}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Maximum Participants</label>
                <input type="number" name="max_participants_per_team" value="${competition?.max_participants_per_team}" min="1" required
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="flex items-center">
                        <input type="checkbox" name="is_stage" ${competition?.is_stage ? 'checked' : ''} 
                               class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-gray-700">Stage Competition</span>
                    </label>
                </div>
                <div>
                    <label class="flex items-center">
                        <input type="checkbox" name="is_group" ${competition?.is_group ? 'checked' : ''} 
                               class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-gray-700">Group Competition</span>
                    </label>
                </div>
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Stage (Optional)</label>
                <select name="stage_id" 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                    <option value="">No Stage Assigned</option>
                    ${adminAllStages.map(stage => 
                        `<option value="${stage.id}" ${competition?.stage_id === stage.id ? 'selected' : ''}>${stage.name}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div class="flex justify-end space-x-3">
                <button type="button" onclick="closeAdminModal()" 
                        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Cancel
                </button>
                <button type="submit" 
                        class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    ${action === 'add' ? 'Add Competition' : 'Update Competition'}
                </button>
            </div>
        </form>
    `;
}

function renderParticipantForm(action, id) {
    const participant = action === 'edit' ? adminAllParticipants.find(p => p.id === id) : null;
    
    return `
        <form onsubmit="saveParticipant(event, '${action}', '${id || ''}')" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Participant Name</label>
                <input type="text" name="name" value="${participant?.name || ''}" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Team</label>
                <select name="team_id" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select Team</option>
                    ${adminAllTeams.map(team => 
                        `<option value="${team.id}" ${participant?.team_id === team.id ? 'selected' : ''}>${team.name}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select name="category_id" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select Category</option>
                    ${adminAllCategories.map(cat => 
                        `<option value="${cat.id}" ${participant?.category_id === cat.id ? 'selected' : ''}>${cat.name}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Chess Number (Optional)</label>
                <input type="number" name="chess_number" value="${participant?.chess_number || ''}" 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div class="flex justify-end space-x-3">
                <button type="button" onclick="closeAdminModal()" 
                        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Cancel
                </button>
                <button type="submit" 
                        class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    ${action === 'add' ? 'Add Participant' : 'Update Participant'}
                </button>
            </div>
        </form>
    `;
}

function renderUserForm(action, id) {
    const user = action === 'edit' ? adminAllUsers.find(u => u.id === id) : null;
    
    return `
        <form onsubmit="saveUser(event, '${action}', '${id || ''}')" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input type="text" name="username" value="${user?.username || ''}" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input type="password" name="password" ${action === 'add' ? 'required' : ''} 
                       placeholder="${action === 'edit' ? 'Leave blank to keep current password' : 'Enter password'}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select name="role" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select Role</option>
                    <option value="admin" ${user?.role === 'admin' ? 'selected' : ''}>Admin</option>
                    <option value="judge" ${user?.role === 'judge' ? 'selected' : ''}>Judge</option>
                    <option value="announcer" ${user?.role === 'announcer' ? 'selected' : ''}>Announcer</option>
                    <option value="invigilator" ${user?.role === 'invigilator' ? 'selected' : ''}>Invigilator</option>
                    <option value="leader" ${user?.role === 'leader' ? 'selected' : ''}>Team Leader</option>
                </select>
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Team (Optional)</label>
                <select name="team_id" 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                    <option value="">No Team</option>
                    ${adminAllTeams.map(team => 
                        `<option value="${team.id}" ${user?.team_id === team.id ? 'selected' : ''}>${team.name}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div class="flex justify-end space-x-3">
                <button type="button" onclick="closeAdminModal()" 
                        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Cancel
                </button>
                <button type="submit" 
                        class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    ${action === 'add' ? 'Add User' : 'Update User'}
                </button>
            </div>
        </form>
    `;
}

function renderJudgeForm(action, id) {
    return renderUserForm(action, id).replace(/Select Role[\s\S]*?<\/select>/, `
        <input type="hidden" name="role" value="judge">
        <div class="text-sm text-gray-600">Role: Judge</div>
    `);
}

function renderAnnouncerForm(action, id) {
    return renderUserForm(action, id).replace(/Select Role[\s\S]*?<\/select>/, `
        <input type="hidden" name="role" value="announcer">
        <div class="text-sm text-gray-600">Role: Announcer</div>
    `);
}

function renderStageForm(action, id) {
    const stage = action === 'edit' ? adminAllStages.find(s => s.id === id) : null;
    
    return `
        <form onsubmit="saveStage(event, '${action}', '${id || ''}')" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Stage Name</label>
                <input type="text" name="name" value="${stage?.name || ''}" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input type="password" name="password" ${action === 'add' ? 'required' : ''} 
                       placeholder="${action === 'edit' ? 'Leave blank to keep current password' : 'Enter password'}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div class="flex justify-end space-x-3">
                <button type="button" onclick="closeAdminModal()" 
                        class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Cancel
                </button>
                <button type="submit" 
                        class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    ${action === 'add' ? 'Add Stage' : 'Update Stage'}
                </button>
            </div>
        </form>
    `;
}

// SAVE FUNCTIONS
async function saveTeam(event, action, id) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            name: formData.get('name'),
        };
        
        if (formData.get('password')) {
            data.password = formData.get('password');
        }
        
        if (action === 'add') {
            data.created_at = new Date().toISOString();
            const { error } = await window.db.from('teams').insert(data);
            if (error) throw error;
            showAlert('Team added successfully!', 'success');
        } else {
            const { error } = await window.db.from('teams').update(data).eq('id', id);
            if (error) throw error;
            showAlert('Team updated successfully!', 'success');
        }
        
        closeAdminModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error saving team:', error);
        showAlert('Failed to save team: ' + error.message, 'error');
    }
}

async function saveCategory(event, action, id) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            name: formData.get('name'),
        };
        
        if (action === 'add') {
            data.created_at = new Date().toISOString();
            const { error } = await window.db.from('categories').insert(data);
            if (error) throw error;
            showAlert('Category added successfully!', 'success');
        } else {
            const { error } = await window.db.from('categories').update(data).eq('id', id);
            if (error) throw error;
            showAlert('Category updated successfully!', 'success');
        }
        
        closeAdminModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error saving category:', error);
        showAlert('Failed to save category: ' + error.message, 'error');
    }
}

async function saveCompetition(event, action, id) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            name: formData.get('name'),
            category_id: formData.get('category_id'),
            max_participants_per_team: parseInt(formData.get('max_participants_per_team')),
            is_stage: formData.get('is_stage') === 'on',
            is_group: formData.get('is_group') === 'on',
            stage_id: formData.get('stage_id') || null,
        };
        
        if (action === 'add') {
            data.created_at = new Date().toISOString();
            const { error } = await window.db.from('competitions').insert(data);
            if (error) throw error;
            showAlert('Competition added successfully!', 'success');
        } else {
            const { error } = await window.db.from('competitions').update(data).eq('id', id);
            if (error) throw error;
            showAlert('Competition updated successfully!', 'success');
        }
        
        closeAdminModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error saving competition:', error);
        showAlert('Failed to save competition: ' + error.message, 'error');
    }
}

async function saveParticipant(event, action, id) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            name: formData.get('name'),
            team_id: formData.get('team_id'),
            category_id: formData.get('category_id'),
            chess_number: formData.get('chess_number') ? parseInt(formData.get('chess_number')) : null,
        };
        
        if (action === 'add') {
            data.created_at = new Date().toISOString();
            const { error } = await window.db.from('participants').insert(data);
            if (error) throw error;
            showAlert('Participant added successfully!', 'success');
        } else {
            const { error } = await window.db.from('participants').update(data).eq('id', id);
            if (error) throw error;
            showAlert('Participant updated successfully!', 'success');
        }
        
        closeAdminModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error saving participant:', error);
        showAlert('Failed to save participant: ' + error.message, 'error');
    }
}

async function saveUser(event, action, id) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            username: formData.get('username'),
            role: formData.get('role'),
            team_id: formData.get('team_id') || null,
        };
        
        if (formData.get('password')) {
            data.password = formData.get('password');
        }
        
        if (action === 'add') {
            data.created_at = new Date().toISOString();
            const { error } = await window.db.from('users').insert(data);
            if (error) throw error;
            showAlert('User added successfully!', 'success');
        } else {
            const { error } = await window.db.from('users').update(data).eq('id', id);
            if (error) throw error;
            showAlert('User updated successfully!', 'success');
        }
        
        closeAdminModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error saving user:', error);
        showAlert('Failed to save user: ' + error.message, 'error');
    }
}

async function saveStage(event, action, id) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            name: formData.get('name'),
        };
        
        if (formData.get('password')) {
            data.password = formData.get('password');
        }
        
        if (action === 'add') {
            data.created_at = new Date().toISOString();
            const { error } = await window.db.from('stages').insert(data);
            if (error) throw error;
            showAlert('Stage added successfully!', 'success');
        } else {
            const { error } = await window.db.from('stages').update(data).eq('id', id);
            if (error) throw error;
            showAlert('Stage updated successfully!', 'success');
        }
        
        closeAdminModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error saving stage:', error);
        showAlert('Failed to save stage: ' + error.message, 'error');
    }
}

// DELETE FUNCTIONS
async function deleteAdminItem(table, id) {
    if (!confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
        return;
    }
    
    try {
        const { error } = await window.db.from(table).delete().eq('id', id);
        if (error) throw error;
        
        showAlert('Item deleted successfully!', 'success');
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error deleting item:', error);
        showAlert('Failed to delete item: ' + error.message, 'error');
    }
}

// ASSIGNMENT FUNCTIONS
function openAssignModal(type, id) {
    const modal = document.getElementById('adminAssignModal');
    const content = document.getElementById('adminAssignContent');
    
    let title = '';
    let assignContent = '';
    
    switch (type) {
        case 'stage':
            title = 'Assign Stage to Competition';
            assignContent = renderStageAssignment(id);
            break;
        case 'judge':
            title = 'Assign Judge to Competition';
            assignContent = renderJudgeAssignment(id);
            break;
        case 'announcer':
            title = 'Assign Announcer to Competition';
            assignContent = renderAnnouncerAssignment(id);
            break;
        case 'judge-competitions':
            title = 'Assign Competitions to Judge';
            assignContent = renderJudgeCompetitionsAssignment(id);
            break;
        case 'announcer-competitions':
            title = 'Assign Competitions to Announcer';
            assignContent = renderAnnouncerCompetitionsAssignment(id);
            break;
    }
    
    content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h3 class="text-lg font-medium text-gray-900">${title}</h3>
            <button onclick="closeAssignModal()" class="text-gray-400 hover:text-gray-600">×</button>
        </div>
        ${assignContent}
    `;
    
    modal.classList.remove('hidden');
}

function renderStageAssignment(competitionId) {
    const competition = adminAllCompetitions.find(c => c.id === competitionId);
    
    return `
        <div class="space-y-4">
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-gray-900">${competition?.name}</h4>
                <p class="text-sm text-gray-600">${competition?.categories?.name}</p>
            </div>
            
            <form onsubmit="saveStageAssignment(event, '${competitionId}')" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Select Stage</label>
                    <select name="stage_id" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Select Stage</option>
                        ${adminAllStages.map(stage => 
                            `<option value="${stage.id}" ${competition?.stage_id === stage.id ? 'selected' : ''}>${stage.name}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="flex justify-end space-x-3">
                    <button type="button" onclick="closeAssignModal()" 
                            class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                        Cancel
                    </button>
                    <button type="submit" 
                            class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                        Assign Stage
                    </button>
                </div>
            </form>
        </div>
    `;
}

function renderJudgeAssignment(competitionId) {
    const competition = adminAllCompetitions.find(c => c.id === competitionId);
    const currentAssignment = adminAllJudgeAssignments.find(a => a.competition_id === competitionId);
    
    return `
        <div class="space-y-4">
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-gray-900">${competition?.name}</h4>
                <p class="text-sm text-gray-600">${competition?.categories?.name}</p>
            </div>
            
            <form onsubmit="saveJudgeAssignment(event, '${competitionId}')" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Select Judge</label>
                    <select name="judge_id" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Select Judge</option>
                        ${adminAllJudges.map(judge => 
                            `<option value="${judge.id}" ${currentAssignment?.judge_id === judge.id ? 'selected' : ''}>${judge.username}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="flex justify-end space-x-3">
                    <button type="button" onclick="closeAssignModal()" 
                            class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                        Cancel
                    </button>
                    <button type="submit" 
                            class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                        Assign Judge
                    </button>
                </div>
            </form>
        </div>
    `;
}

function renderAnnouncerAssignment(competitionId) {
    const competition = adminAllCompetitions.find(c => c.id === competitionId);
    const currentAssignment = adminAllAnnouncerAssignments.find(a => a.competition_id === competitionId);
    
    return `
        <div class="space-y-4">
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-gray-900">${competition?.name}</h4>
                <p class="text-sm text-gray-600">${competition?.categories?.name}</p>
            </div>
            
            <form onsubmit="saveAnnouncerAssignment(event, '${competitionId}')" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Select Announcer</label>
                    <select name="announcer_id" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Select Announcer</option>
                        ${adminAllAnnouncers.map(announcer => 
                            `<option value="${announcer.id}" ${currentAssignment?.announcer_id === announcer.id ? 'selected' : ''}>${announcer.username}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="flex justify-end space-x-3">
                    <button type="button" onclick="closeAssignModal()" 
                            class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                        Cancel
                    </button>
                    <button type="submit" 
                            class="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">
                        Assign Announcer
                    </button>
                </div>
            </form>
        </div>
    `;
}

async function saveStageAssignment(event, competitionId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const { error } = await window.db.from('competitions')
            .update({ stage_id: formData.get('stage_id') })
            .eq('id', competitionId);
        
        if (error) throw error;
        
        showAlert('Stage assigned successfully!', 'success');
        closeAssignModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error assigning stage:', error);
        showAlert('Failed to assign stage: ' + error.message, 'error');
    }
}

async function saveJudgeAssignment(event, competitionId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            judge_id: formData.get('judge_id'),
            competition_id: competitionId,
            created_at: new Date().toISOString()
        };
        
        // Use upsert to handle existing assignments
        const { error } = await window.db.from('judge_assignments')
            .upsert(data, { onConflict: ['judge_id', 'competition_id'] });
        
        if (error) throw error;
        
        showAlert('Judge assigned successfully!', 'success');
        closeAssignModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error assigning judge:', error);
        showAlert('Failed to assign judge: ' + error.message, 'error');
    }
}

async function saveAnnouncerAssignment(event, competitionId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const data = {
            announcer_id: formData.get('announcer_id'),
            competition_id: competitionId,
            created_at: new Date().toISOString()
        };
        
        // Use upsert to handle existing assignments
        const { error } = await window.db.from('announcer_assignments')
            .upsert(data, { onConflict: ['announcer_id', 'competition_id'] });
        
        if (error) throw error;
        
        showAlert('Announcer assigned successfully!', 'success');
        closeAssignModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error assigning announcer:', error);
        showAlert('Failed to assign announcer: ' + error.message, 'error');
    }
}

async function assignSingleAnnouncer(competitionId) {
    if (adminAllAnnouncers.length !== 1) return;
    
    try {
        const data = {
            announcer_id: adminAllAnnouncers[0].id,
            competition_id: competitionId,
            created_at: new Date().toISOString()
        };
        
        const { error } = await window.db.from('announcer_assignments')
            .upsert(data, { onConflict: ['announcer_id', 'competition_id'] });
        
        if (error) throw error;
        
        showAlert('Announcer assigned successfully!', 'success');
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error assigning announcer:', error);
        showAlert('Failed to assign announcer: ' + error.message, 'error');
    }
}

function closeAssignModal() {
    document.getElementById('adminAssignModal').classList.add('hidden');
}

// BULK IMPORT FUNCTIONS
function openAdminBulkImport(type) {
    const modal = document.getElementById('adminBulkImportModal');
    const content = document.getElementById('adminBulkImportContent');
    const template = adminFormatTemplates[type];
    
    if (!template) {
        showAlert('Bulk import not available for this type', 'warning');
        return;
    }
    
    content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h3 class="text-lg font-medium text-gray-900">Bulk Import ${type.charAt(0).toUpperCase() + type.slice(1)}</h3>
            <button onclick="closeBulkImportModal()" class="text-gray-400 hover:text-gray-600">×</button>
        </div>
        
        <div class="space-y-6">
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 class="font-medium text-blue-800 mb-2">Format Required</h4>
                <p class="text-sm text-blue-700 mb-2"><strong>CSV Format:</strong> ${template.format}</p>
                <div class="bg-white p-3 rounded border">
                    <pre class="text-xs text-gray-600">${template.example}</pre>
                </div>
            </div>
            
            <form onsubmit="processBulkImport(event, '${type}')" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Upload CSV File</label>
                    <input type="file" name="csvFile" accept=".csv" required 
                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                </div>
                
                <div class="flex justify-end space-x-3">
                    <button type="button" onclick="closeBulkImportModal()" 
                            class="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                        Cancel
                    </button>
                    <button type="submit" 
                            class="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700">
                        Import Data
                    </button>
                </div>
            </form>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

async function processBulkImport(event, type) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const file = formData.get('csvFile');
    
    if (!file) {
        showAlert('Please select a CSV file', 'error');
        return;
    }
    
    try {
        const text = await file.text();
        const lines = text.split('\n').filter(line => line.trim());
        
        if (lines.length <= 1) {
            showAlert('CSV file appears to be empty or has no data rows', 'error');
            return;
        }
        
        // Skip header and process data
        const dataLines = lines.slice(1);
        const processedData = [];
        
        for (const line of dataLines) {
            const values = line.split(',').map(v => v.trim());
            const record = await processBulkImportRecord(type, values);
            if (record) {
                processedData.push(record);
            }
        }
        
        if (processedData.length === 0) {
            showAlert('No valid records found to import', 'warning');
            return;
        }
        
        // Insert data into database
        const tableName = type === 'judges' || type === 'announcers' ? 'users' : type;
        const { error } = await window.db.from(tableName).insert(processedData);
        
        if (error) throw error;
        
        showAlert(`Successfully imported ${processedData.length} ${type}!`, 'success');
        closeBulkImportModal();
        await loadAdminData();
        renderAdminApp();
        
    } catch (error) {
        console.error('Error processing bulk import:', error);
        showAlert('Failed to import data: ' + error.message, 'error');
    }
}

async function processBulkImportRecord(type, values) {
    const now = new Date().toISOString();
    
    switch (type) {
        case 'teams':
            if (values.length < 2) return null;
            return {
                name: values[0],
                password: values[1],
                created_at: now
            };
            
        case 'participants':
            if (values.length < 3) return null;
            const team = adminAllTeams.find(t => t.name === values[1]);
            const category = adminAllCategories.find(c => c.name === values[2]);
            return {
                name: values[0],
                team_id: team?.id,
                category_id: category?.id,
                created_at: now
            };
            
        case 'competitions':
            if (values.length < 6) return null;
            const compCategory = adminAllCategories.find(c => c.name === values[1]);
            const stage = adminAllStages.find(s => s.name === values[5]);
            return {
                name: values[0],
                category_id: compCategory?.id,
                max_participants: parseInt(values[2]) || 3,
                is_stage: values[3]?.toLowerCase() === 'true',
                is_group: values[4]?.toLowerCase() === 'true',
                stage_id: stage?.id,
                created_at: now
            };
            
        case 'judges':
        case 'announcers':
            if (values.length < 2) return null;
            return {
                username: values[0],
                password: values[1],
                role: type.slice(0, -1), // Remove 's' from plural
                created_at: now
            };
            
        case 'stages':
            if (values.length < 2) return null;
            return {
                name: values[0],
                password: values[1],
                created_at: now
            };
            
        default:
            return null;
    }
}

function closeBulkImportModal() {
    document.getElementById('adminBulkImportModal').classList.add('hidden');
}

// FILTER FUNCTIONS
function filterTeams() {
    const searchTerm = document.getElementById('teamSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.team-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        if (name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterCategories() {
    const searchTerm = document.getElementById('categorySearch').value.toLowerCase();
    const rows = document.querySelectorAll('.category-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        if (name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterCompetitions() {
    const searchTerm = document.getElementById('competitionSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.competition-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        const category = row.getAttribute('data-category');
        
        if (name.includes(searchTerm) || category.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterParticipants() {
    const searchTerm = document.getElementById('participantSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.participant-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        const team = row.getAttribute('data-team');
        
        if (name.includes(searchTerm) || team.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.user-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        const role = row.getAttribute('data-role');
        
        if (name.includes(searchTerm) || role.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterJudges() {
    const searchTerm = document.getElementById('judgeSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.judge-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        if (name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterAnnouncers() {
    const searchTerm = document.getElementById('announcerSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.announcer-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        if (name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterStages() {
    const searchTerm = document.getElementById('stageSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.stage-row');
    
    rows.forEach(row => {
        const name = row.getAttribute('data-name');
        if (name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// UTILITY FUNCTIONS
function switchAdminSection(section) {
    currentAdminSection = section;
    renderAdminApp();
}

function closeAdminModal() {
    document.getElementById('adminModal').classList.add('hidden');
}

function calculateGrade(marks) {
    if (marks >= 90) return 'A+';
    if (marks >= 70) return 'A';
    if (marks >= 60) return 'B';
    if (marks >= 50) return 'C';
    return 'F';
}

function getGradeBadgeClass(grade) {
    switch (grade) {
        case 'A+': return 'bg-green-100 text-green-800';
        case 'A': return 'bg-blue-100 text-blue-800';
        case 'B': return 'bg-yellow-100 text-yellow-800';
        case 'C': return 'bg-orange-100 text-orange-800';
        case 'F': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function getOrdinalSuffix(num) {
    if (num === 1) return '1st';
    if (num === 2) return '2nd';
    if (num === 3) return '3rd';
    return `${num}th`;
}

function showAlert(message, type = 'info') {
    // Create alert toast notification
    const alertDiv = document.createElement('div');
    alertDiv.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-[10000] max-w-md ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    alertDiv.innerHTML = `
        <div class="flex items-center">
            <span class="flex-1">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">
                ×
            </button>
        </div>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (document.body.contains(alertDiv)) {
            document.body.removeChild(alertDiv);
        }
    }, 4000);
    
    console.log(`${type.toUpperCase()}: ${message}`);
}

function getUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

function hapticFeedback(type = 'light') {
    if ('vibrate' in navigator) {
        switch(type) {
            case 'success':
                navigator.vibrate([100, 50, 100]);
                break;
            case 'error':
                navigator.vibrate([200, 100, 200, 100, 200]);
                break;
            case 'light':
            default:
                navigator.vibrate(50);
                break;
        }
    }
}

// Click outside modal to close
document.addEventListener('click', function(event) {
    const resultsModal = document.getElementById('adminResultsModal');
    const fullScreenModal = document.getElementById('adminFullScreenModal');
    const adminModal = document.getElementById('adminModal');
    const bulkImportModal = document.getElementById('adminBulkImportModal');
    const assignModal = document.getElementById('adminAssignModal');
    
    // Close modals if clicked outside
    if (resultsModal && event.target === resultsModal) {
        closeCompetitionResultsModal();
    }
    
    if (fullScreenModal && event.target === fullScreenModal) {
        closeAdminFullScreenModal();
    }
    
    if (adminModal && event.target === adminModal) {
        closeAdminModal();
    }
    
    if (bulkImportModal && event.target === bulkImportModal) {
        closeBulkImportModal();
    }
    
    if (assignModal && event.target === assignModal) {
        closeAssignModal();
    }
});

// Make all functions globally available
window.renderAdminApp = renderAdminApp;
window.switchAdminSection = switchAdminSection;
window.showDashboardDetails = showDashboardDetails;
window.closeAdminFullScreenModal = closeAdminFullScreenModal;
window.viewCompetitionResultsInModal = viewCompetitionResultsInModal;
window.closeCompetitionResultsModal = closeCompetitionResultsModal;
window.unlockResultsSection = unlockResultsSection;
window.lockResultsSection = lockResultsSection;
window.closeAdminModal = closeAdminModal;
window.openAdminModal = openAdminModal;
window.openAdminBulkImport = openAdminBulkImport;
window.openAssignModal = openAssignModal;
window.closeAssignModal = closeAssignModal;
window.deleteAdminItem = deleteAdminItem;
window.assignSingleAnnouncer = assignSingleAnnouncer;
window.saveTeam = saveTeam;
window.saveCategory = saveCategory;
window.saveCompetition = saveCompetition;
window.saveParticipant = saveParticipant;
window.saveUser = saveUser;
window.saveStage = saveStage;
window.saveStageAssignment = saveStageAssignment;
window.saveJudgeAssignment = saveJudgeAssignment;
window.saveAnnouncerAssignment = saveAnnouncerAssignment;
window.processBulkImport = processBulkImport;
window.closeBulkImportModal = closeBulkImportModal;
window.filterTeams = filterTeams;
window.filterCategories = filterCategories;
window.filterCompetitions = filterCompetitions;
window.filterParticipants = filterParticipants;
window.filterUsers = filterUsers;
window.filterJudges = filterJudges;
window.filterAnnouncers = filterAnnouncers;
window.filterStages = filterStages;
window.showAlert = showAlert;
window.getUser = getUser;
window.hapticFeedback = hapticFeedback;
window.refreshAdminData = refreshAdminData;
window.showKeyboardShortcuts = showKeyboardShortcuts;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin app initialized and ready');
    // Setup keyboard shortcuts
    setupKeyboardShortcuts();
});

console.log('Admin.js loaded successfully with full CRUD operations, team points display, popup modals, and keyboard shortcuts');