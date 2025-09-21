// Announcer App Variables
let announcerCurrentUser = null;
let announcerAssignedCompetitions = [];
let announcerCurrentSection = 'pending';

// SVG Icons for Announcer Interface
const announcerIcons = {
    microphone: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>`,
    announce: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>`,
    trophy: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>`,
    pending: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
    completed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
    view: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`
};

async function renderAnnouncerApp() {
    try {
        announcerCurrentUser = getUser();
        if (!announcerCurrentUser || announcerCurrentUser.role !== 'announcer') {
            showAlert('Access denied. Announcer credentials required.', 'error');
            return;
        }

        await loadAnnouncerData();
        
        const root = document.getElementById('announcer-app');
        root.innerHTML = `
            <div class="min-h-screen bg-gray-50">
                <!-- Header -->
                <div class="bg-white shadow-sm border-b">
                    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex justify-between items-center h-16">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                                    ${announcerIcons.microphone}
                                </div>
                                <div>
                                    <h1 class="text-xl font-semibold text-gray-900">Announcer Panel</h1>
                                    <p class="text-sm text-gray-600">Welcome, ${announcerCurrentUser.username}</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-4">
                                <div class="text-right">
                                    <div class="text-sm text-gray-500">Assigned Competitions</div>
                                    <div class="text-lg font-bold text-gray-900">${announcerAssignedCompetitions.length}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Section Navigation -->
                <div class="bg-white border-b">
                    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex space-x-8">
                            <button onclick="switchAnnouncerSection('pending')" 
                                    class="py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                        announcerCurrentSection === 'pending' 
                                            ? 'border-orange-500 text-orange-600' 
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }">
                                ${announcerIcons.pending}
                                <span class="ml-2">Pending Announcements (${getPendingAnnouncements().length})</span>
                            </button>
                            <button onclick="switchAnnouncerSection('completed')" 
                                    class="py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                        announcerCurrentSection === 'completed' 
                                            ? 'border-green-500 text-green-600' 
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }">
                                ${announcerIcons.completed}
                                <span class="ml-2">Announced (${getAnnouncedCompetitions().length})</span>
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Content -->
                <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    ${renderAnnouncerContent()}
                </div>
            </div>

            <!-- Competition Results Modal -->
            <div id="resultsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden">
                <div class="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                    <div id="resultsModalContent"></div>
                </div>
            </div>
        `;

        console.log('Announcer app rendered successfully');
        
    } catch (error) {
        console.error('Error rendering announcer app:', error);
        showAlert('Failed to load announcer interface: ' + error.message, 'error');
    }
}

async function loadAnnouncerData() {
    try {
        // Get competitions assigned to this announcer
        const { data: assignments, error } = await window.db
            .from('announcer_assignments')
            .select(`
                *,
                competitions!inner(
                    *,
                    categories(name),
                    stages(name)
                )
            `)
            .eq('announcer_id', announcerCurrentUser.id);

        if (error) throw error;

        announcerAssignedCompetitions = assignments || [];

        // Check which competitions have been announced
        for (let assignment of announcerAssignedCompetitions) {
            const { data: announcement } = await window.db
                .from('announcements')
                .select('*')
                .eq('competition_id', assignment.competition_id)
                .eq('announcer_id', announcerCurrentUser.id)
                .single();
            
            assignment.competitions.isAnnounced = !!announcement;
            assignment.competitions.announcedAt = announcement?.announced_at;
        }

    } catch (error) {
        console.error('Error loading announcer data:', error);
        throw error;
    }
}

function getPendingAnnouncements() {
    return announcerAssignedCompetitions.filter(a => !a.competitions.isAnnounced);
}

function getAnnouncedCompetitions() {
    return announcerAssignedCompetitions.filter(a => a.competitions.isAnnounced);
}

function switchAnnouncerSection(section) {
    announcerCurrentSection = section;
    const content = document.querySelector('.max-w-6xl.mx-auto.px-4.sm\\:px-6.lg\\:px-8.py-8');
    if (content) {
        content.innerHTML = renderAnnouncerContent();
    }
    
    // Update tab styles
    document.querySelectorAll('button[onclick^="switchAnnouncerSection"]').forEach(btn => {
        if (btn.onclick.toString().includes(section)) {
            if (section === 'pending') {
                btn.className = btn.className.replace('border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300', 'border-orange-500 text-orange-600');
                btn.className = btn.className.replace('border-green-500 text-green-600', 'border-orange-500 text-orange-600');
            } else {
                btn.className = btn.className.replace('border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300', 'border-green-500 text-green-600');
                btn.className = btn.className.replace('border-orange-500 text-orange-600', 'border-green-500 text-green-600');
            }
        } else {
            btn.className = btn.className.replace('border-orange-500 text-orange-600', 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300');
            btn.className = btn.className.replace('border-green-500 text-green-600', 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300');
        }
    });
}

function renderAnnouncerContent() {
    const competitions = announcerCurrentSection === 'pending' ? getPendingAnnouncements() : getAnnouncedCompetitions();
    
    if (competitions.length === 0) {
        return `
            <div class="bg-white rounded-lg shadow-sm p-8 text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    ${announcerCurrentSection === 'pending' ? announcerIcons.pending : announcerIcons.completed}
                </div>
                <h3 class="text-lg font-medium text-gray-900 mb-2">
                    No ${announcerCurrentSection === 'pending' ? 'Pending Announcements' : 'Announced Competitions'}
                </h3>
                <p class="text-gray-500">
                    ${announcerCurrentSection === 'pending' 
                        ? 'All assigned competitions have been announced.' 
                        : 'No competitions have been announced yet.'}
                </p>
            </div>
        `;
    }
    
    return `
        <div class="space-y-6">
            <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                ${competitions.map(assignment => {
                    const competition = assignment.competitions;
                    return `
                        <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div class="p-6">
                                <div class="flex items-start justify-between mb-4">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-12 h-12 ${competition.isAnnounced ? 'bg-green-600' : 'bg-orange-600'} rounded-lg flex items-center justify-center">
                                            ${competition.isAnnounced ? announcerIcons.completed : announcerIcons.trophy}
                                        </div>
                                        <div class="flex-1">
                                            <h3 class="text-lg font-semibold text-gray-900">${competition.name}</h3>
                                            <p class="text-sm text-gray-600">${competition.categories?.name}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="space-y-3 mb-4">
                                    <div class="flex items-center space-x-4">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            competition.is_stage ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                                        }">
                                            ${competition.is_stage ? 'Stage' : 'Non-Stage'}
                                        </span>
                                        
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            competition.is_group ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                                        }">
                                            ${competition.is_group ? 'Group' : 'Individual'}
                                        </span>
                                    </div>
                                    
                                    ${competition.stages?.name ? `
                                        <div class="text-sm text-gray-600">
                                            <span class="font-medium">Stage:</span> ${competition.stages.name}
                                        </div>
                                    ` : ''}
                                    
                                    ${competition.isAnnounced && competition.announcedAt ? `
                                        <div class="text-sm text-green-600">
                                            <span class="font-medium">Announced:</span> ${new Date(competition.announcedAt).toLocaleDateString()} at ${new Date(competition.announcedAt).toLocaleTimeString()}
                                        </div>
                                    ` : ''}
                                </div>
                                
                                <div class="flex space-x-2">
                                    <button onclick="viewCompetitionResults('${competition.id}')" 
                                            class="flex-1 flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                                        ${announcerIcons.view}
                                        <span class="ml-1">View Results</span>
                                    </button>
                                    
                                    ${!competition.isAnnounced ? `
                                        <button onclick="announceResults('${competition.id}', '${competition.name}')" 
                                                class="flex-1 flex items-center justify-center px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium">
                                            ${announcerIcons.announce}
                                            <span class="ml-1">Announce</span>
                                        </button>
                                    ` : `
                                        <div class="flex-1 flex items-center justify-center px-3 py-2 bg-green-100 text-green-800 rounded-lg text-sm font-medium">
                                            ${announcerIcons.completed}
                                            <span class="ml-1">Announced</span>
                                        </div>
                                    `}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

async function viewCompetitionResults(competitionId) {
    try {
        const assignment = announcerAssignedCompetitions.find(a => a.competitions.id === competitionId);
        const competition = assignment.competitions;
        
        // Load results for this competition
        const tableName = competition.is_group ? 'group_results' : 'competition_results';
        const { data: results, error } = await window.db
            .from(tableName)
            .select(`
                *,
                ${competition.is_group ? 'teams(name)' : 'participants(name, teams(name))'}
            `)
            .eq('competition_id', competitionId)
            .order('position', { ascending: true });
            
        if (error) throw error;
        
        showResultsModal(competition, results || []);
        
    } catch (error) {
        console.error('Error loading competition results:', error);
        showAlert('Failed to load results', 'error');
    }
}

function showResultsModal(competition, results) {
    const modal = document.getElementById('resultsModal');
    const content = document.getElementById('resultsModalContent');
    
    content.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-center mb-6">
                <div>
                    <h3 class="text-xl font-bold text-gray-900">${competition.name} - Results</h3>
                    <p class="text-gray-600">${competition.categories?.name} • ${competition.is_group ? 'Group' : 'Individual'} Competition</p>
                </div>
                <button onclick="closeResultsModal()" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
            
            ${results.length === 0 ? `
                <div class="text-center py-12">
                    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        ${announcerIcons.trophy}
                    </div>
                    <h4 class="text-lg font-medium text-gray-900 mb-2">No Results Available</h4>
                    <p class="text-gray-500">Results have not been published for this competition yet.</p>
                </div>
            ` : `
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">${competition.is_group ? 'Team' : 'Participant'}</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Team</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Points</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            ${results.map(result => `
                                <tr class="${result.position <= 3 ? 'bg-yellow-50' : ''}">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                                            result.position === 1 ? 'bg-yellow-100 text-yellow-800' :
                                            result.position === 2 ? 'bg-gray-100 text-gray-800' :
                                            result.position === 3 ? 'bg-orange-100 text-orange-800' :
                                            'bg-blue-100 text-blue-800'
                                        }">
                                            ${result.position}
                                        </span>
                                        ${result.position <= 3 ? `
                                            <span class="ml-2">
                                                ${result.position === 1 ? '🥇' : result.position === 2 ? '🥈' : '🥉'}
                                            </span>
                                        ` : ''}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="font-medium text-gray-900">
                                            ${competition.is_group ? 'Group Entry' : result.participants?.name || 'Unknown'}
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-gray-600">
                                        ${competition.is_group ? result.teams?.name : result.participants?.teams?.name || 'No Team'}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="font-medium text-lg">${result.marks}/100</span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="font-bold text-green-600 text-lg">${result.points}</span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `}
            
            <div class="flex justify-end mt-6">
                <button onclick="closeResultsModal()" 
                        class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Close
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

async function announceResults(competitionId, competitionName) {
    // First check if results exist
    try {
        const assignment = announcerAssignedCompetitions.find(a => a.competitions.id === competitionId);
        const competition = assignment.competitions;
        
        const tableName = competition.is_group ? 'group_results' : 'competition_results';
        const { data: results, error } = await window.db
            .from(tableName)
            .select('id')
            .eq('competition_id', competitionId)
            .limit(1);
            
        if (error) throw error;
        
        if (!results || results.length === 0) {
            showAlert('Cannot announce results. No results available for this competition yet.', 'error');
            return;
        }
        
        // Confirm announcement
        if (!confirm(`🎉 Announce results for "${competitionName}"?\n\nThis will make the results official and visible to all participants.`)) {
            return;
        }

        // Check if already announced
        const { data: existing, error: checkError } = await window.db
            .from('announcements')
            .select('*')
            .eq('competition_id', competitionId)
            .eq('announcer_id', announcerCurrentUser.id)
            .single();

        if (existing) {
            showAlert('Results have already been announced for this competition.', 'info');
            return;
        }

        // Create announcement record
        const { error: announceError } = await window.db
            .from('announcements')
            .insert({
                competition_id: competitionId,
                announcer_id: announcerCurrentUser.id,
                announced_at: new Date().toISOString()
            });

        if (announceError) throw announceError;

        showAlert(`🎉 Results announced successfully for "${competitionName}"!`, 'success');
        hapticFeedback('success');
        
        // Reload data and refresh interface
        await loadAnnouncerData();
        renderAnnouncerApp();

    } catch (error) {
        console.error('Error announcing results:', error);
        showAlert('Failed to announce results. Please try again.', 'error');
    }
}

function closeResultsModal() {
    document.getElementById('resultsModal').classList.add('hidden');
}

// Make functions globally available
window.renderAnnouncerApp = renderAnnouncerApp;
window.switchAnnouncerSection = switchAnnouncerSection;
window.viewCompetitionResults = viewCompetitionResults;
window.announceResults = announceResults;
window.closeResultsModal = closeResultsModal;
