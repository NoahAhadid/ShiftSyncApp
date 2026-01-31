/**
 * ShiftSync App - Main JavaScript
 * Complete application logic with all features
 */

// App State
const AppState = {
    currentUser: {
        id: 1,
        name: 'Max Mustermann',
        initials: 'MM',
        chronotype: 'evening',
        points: 1250,
        badges: ['first_assessment', 'sleep_tracker', 'shift_master']
    },
    currentPage: 'dashboard',
    assessments: [],
    shifts: [],
    lessons: [],
    colleagues: [],
    patterns: [],
    notifications: [],
    chartInstances: {}
};

// Shift Types Configuration
const ShiftTypes = {
    day: {
        name: 'Tagschicht',
        icon: '☀️',
        startTime: '06:00',
        endTime: '14:00',
        color: '#48bb78',
        timeline: [
            { time: '05:30', title: 'Aufwachen', description: 'Langsam aufstehen, Licht einschalten', tips: ['Keine Snooze-Taste', 'Sofort Wasser trinken'] },
            { time: '06:00', title: 'Schichtbeginn', description: 'Start der Tagschicht', tips: ['Helllicht-Exposition', 'Leichtes Frühstück'] },
            { time: '10:00', title: 'Peak Performance', description: 'Höchste Leistungsfähigkeit', tips: ['Wichtige Aufgaben erledigen', 'Kurze Pausen einlegen'] },
            { time: '12:00', title: 'Mittagspause', description: 'Ausgewogenes Mittagessen', tips: ['Keine schwere Mahlzeit', 'Kurzer Spaziergang'] },
            { time: '14:00', title: 'Schichtende', description: 'Feierabend', tips: ['Debriefing', 'Übergabe'] },
            { time: '14:30', title: 'Freizeit', description: 'Sport oder Aktivitäten', tips: ['Tageslicht nutzen', 'Moderate Aktivität'] },
            { time: '21:00', title: 'Schlafenszeit', description: 'Vorbereitung auf Schlaf', tips: ['Dimmbares Licht', 'Keine Bildschirme'] }
        ]
    },
    evening: {
        name: 'Spätschicht',
        icon: '🌅',
        startTime: '14:00',
        endTime: '22:00',
        color: '#ed8936',
        timeline: [
            { time: '10:00', title: 'Aufwachen', description: 'Entspannter Start in den Tag', tips: ['Kein Wecker nötig', 'Natürliches Licht'] },
            { time: '12:00', title: 'Mittagessen', description: 'Hauptmahlzeit des Tages', tips: ['Ausgewogene Ernährung', 'Kein Koffein'] },
            { time: '13:00', title: 'Vorbereitung', description: 'Vorbereitung auf die Schicht', tips: ['Leichter Snack', 'Helllicht-Exposition'] },
            { time: '14:00', title: 'Schichtbeginn', description: 'Start der Spätschicht', tips: ['Fokus auf Routine', 'Kollegen begrüßen'] },
            { time: '18:00', title: 'Abendessen', description: 'Mahlzeit während der Schicht', tips: ['Leicht verdaulich', 'Keine Süßigkeiten'] },
            { time: '22:00', title: 'Schichtende', description: 'Feierabend', tips: ['Dunkle Sonnenbrille', 'Entspannungsritual'] },
            { time: '23:00', title: 'Schlafenszeit', description: 'Ab ins Bett', tips: ['Dunkles Zimmer', 'Kühle Temperatur'] }
        ]
    },
    night: {
        name: 'Nachtschicht',
        icon: '🌙',
        startTime: '22:00',
        endTime: '06:00',
        color: '#764ba2',
        timeline: [
            { time: '14:00', title: 'Aufwachen', description: 'Später Start in den Tag', tips: ['Natürliches Licht', 'Leichte Aktivität'] },
            { time: '15:00', title: 'Mittagessen', description: 'Hauptmahlzeit', tips: ['Ausgewogene Ernährung', 'Viel Wasser'] },
            { time: '18:00', title: 'Vorschlaf', description: 'Prophylaktischer Schlaf', tips: ['1-2 Stunden', 'Dunkles Zimmer'] },
            { time: '20:00', title: 'Aufwachen', description: 'Vorbereitung auf Nachtschicht', tips: ['Helllicht-Exposition', 'Leichte Mahlzeit'] },
            { time: '21:30', title: 'Anfahrt', description: 'Fahrt zur Arbeit', tips: ['Keine Autofahren bei Müdigkeit', 'ÖPNV nutzen'] },
            { time: '22:00', title: 'Schichtbeginn', description: 'Start der Nachtschicht', tips: ['Helllicht-Box nutzen', 'Koffein in Maßen'] },
            { time: '02:00', title: 'Circadianer Tiefpunkt', description: 'Höchste Müdigkeit', tips: ['Aktivitätspause', 'Frische Luft'] },
            { time: '03:00', title: 'Power Nap', description: '20-minütiger Nickerchen', tips: ['Wenn möglich erlaubt', 'Wecker stellen'] },
            { time: '06:00', title: 'Schichtende', description: 'Ende der Nachtschicht', tips: ['Blaufilter-Brille', 'Sonnenlicht meiden'] },
            { time: '07:00', title: 'Schlafenszeit', description: 'Direkt ins Bett', tips: ['Dunkle Sonnenbrille', 'Schnellstmöglich schlafen'] }
        ]
    }
};

// Lessons Data
const LessonsData = [
    {
        id: 1,
        title: 'Einführung in den circadianen Rhythmus',
        description: 'Lerne die Grundlagen deiner biologischen Uhr kennen',
        icon: '🕐',
        duration: '5 Min',
        points: 50,
        completed: true,
        content: `
            <h4>Was ist der circadiane Rhythmus?</h4>
            <p>Der circadiane Rhythmus ist deine innere Uhr, die über 24 Stunden läuft. Er steuert wichtige Funktionen wie:</p>
            <ul>
                <li>Schlaf-Wach-Zyklus</li>
                <li>Hormonproduktion</li>
                <li>Körpertemperatur</li>
                <li>Verdauung</li>
            </ul>
            <h4 class="mt-4">Wichtige Faktoren:</h4>
            <p><strong>Licht:</strong> Das wichtigste Zeitgeber-Signal für deinen Körper. Helles Licht am Morgen sagt deinem Körper "Es ist Zeit, wach zu sein".</p>
            <p><strong>Mahlzeiten:</strong> Regelmäßige Essenszeiten helfen, deinen Rhythmus zu stabilisieren.</p>
            <p><strong>Aktivität:</strong> Bewegung tagsüber fördert besseren Schlaf nachts.</p>
        `
    },
    {
        id: 2,
        title: 'Chronotypen verstehen',
        description: 'Bist du ein Lerche, eine Eule oder etwas dazwischen?',
        icon: '🐦',
        duration: '8 Min',
        points: 75,
        completed: true,
        content: `
            <h4>Die drei Chronotypen</h4>
            <p>Jeder Mensch hat einen genetisch bedingten Chronotypen:</p>
            
            <h5 class="mt-3">🌅 Extreme Lerche (ca. 25%)</h5>
            <ul>
                <li>Wachen vor 6 Uhr auf (ohne Wecker)</li>
                <li>Müdig ab 21 Uhr</li>
                <li>Peak-Leistung: 8-12 Uhr</li>
            </ul>
            
            <h5 class="mt-3">🌙 Extreme Eule (ca. 25%)</h5>
            <ul>
                <li>Schwierig vor 9 Uhr aufzustehen</li>
                <li>Wach bis nach Mitternacht</li>
                <li>Peak-Leistung: 16-20 Uhr</li>
            </ul>
            
            <h5 class="mt-3">🕐 Zwischentyp (ca. 50%)</h5>
            <ul>
                <li>Flexible Schlafzeiten</li>
                <li>Gute Anpassungsfähigkeit</li>
                <li>Peak-Leistung: 10-14 Uhr</li>
            </ul>
            
            <div class="alert alert-info mt-4">
                <strong>Tipp:</strong> Schichtarbeiter sollten ihren Chronotypen kennen, um bessere Strategien zu entwickeln!
            </div>
        `
    },
    {
        id: 3,
        title: 'Strategisches Schlafen',
        description: 'Optimiere deinen Schlaf trotz unregelmäßiger Schichten',
        icon: '💤',
        duration: '10 Min',
        points: 100,
        completed: false,
        content: `
            <h4>Schlafstrategien für Schichtarbeiter</h4>
            
            <h5 class="mt-3">1. Anchor Sleep (Ankerschlaf)</h5>
            <p>Behalte einen festen 4-6 stündigen Schlafblock bei, egal welche Schicht du hast. Dies stabilisiert deinen Rhythmus.</p>
            
            <h5 class="mt-3">2. Prophylaktische Nickerchen</h5>
            <p>Vor einer Nachtschicht: 60-90 Minuten schlafen am späten Nachmittag. Dies reduziert Schlafdefizite.</p>
            
            <h5 class="mt-3">3. Recovery Naps</h5>
            <p>Während der Schicht: 10-20 Minuten Power-Nap. Verhindert Schlaftrunkenheit und steigert Leistung.</p>
            
            <h5 class="mt-3">4. Split Sleep Schedule</h5>
            <p>Teile deinen Schlaf in zwei Blöcke auf: z.B. 3 Stunden nach der Schicht + 4 Stunden vor der nächsten Schicht.</p>
            
            <div class="alert alert-warning mt-4">
                <strong>Wichtig:</strong> Schlafdefizite summieren sich! Versuche, pro Woche mindestens 50-56 Stunden Schlaf zu bekommen.
            </div>
        `
    },
    {
        id: 4,
        title: 'Lichttherapie für Schichtarbeiter',
        description: 'Nutze Licht strategisch für bessere Anpassung',
        icon: '💡',
        duration: '7 Min',
        points: 75,
        completed: false,
        content: `
            <h4>Licht als Medizin</h4>
            <p>Licht ist der stärkste Zeitgeber für deinen circadianen Rhythmus. Richtig eingesetzt kann es:</p>
            <ul>
                <li>Müdigkeit reduzieren</li>
                <li>Leistungsfähigkeit steigern</li>
                <li>Den Rhythmus verschieben</li>
            </ul>
            
            <h4 class="mt-4">Helles Licht (2.500-10.000 Lux)</h4>
            <p><strong>Wann nutzen:</strong></p>
            <ul>
                <li>Während der ersten 4-6 Stunden einer Nachtschicht</li>
                <li>Am Morgen nach einer Frühschicht</li>
                <li>Zur Phase-Verschiebung vor Schichtwechsel</li>
            </ul>
            
            <h4 class="mt-4">Dunkelheit & Blaulicht-Filter</h4>
            <p><strong>Wann nutzen:</strong></p>
            <ul>
                <li>Auf dem Heimweg nach einer Nachtschicht (Sonnenbrille!)</li>
                <li>2-3 Stunden vor dem Schlafengehen</li>
                <li>Während des Tagschlafs (Blackout-Vorhänge)</li>
            </ul>
            
            <div class="alert alert-success mt-4">
                <strong>Effektivität:</strong> Studien zeigen eine Verbesserung der Schlafeffizienz um 86% (Effect Size g=0.86)!
            </div>
        `
    },
    {
        id: 5,
        title: 'Ernährung für Schichtarbeiter',
        description: 'Optimiere deine Mahlzeiten für mehr Energie',
        icon: '🍎',
        duration: '8 Min',
        points: 75,
        completed: false,
        content: `
            <h4>Ernährungsstrategien</h4>
            
            <h5 class="mt-3">Vor der Nachtschicht</h5>
            <ul>
                <li>Leichte Hauptmahlzeit 2-3 Stunden vor Schichtbeginn</li>
                <li>Vermeide schwere, fettige Speisen</li>
                <li>Kein Alkohol!</li>
            </ul>
            
            <h5 class="mt-3">Während der Nachtschicht</h5>
            <ul>
                <li>Kleine, regelmäßige Snacks</li>
                <li>Proteinreich und kohlenhydratarm</li>
                <li>Vermeide Zucker (Blood Sugar Crash!)</li>
                <li>Stoppe Koffein 4-6 Stunden vor Schlafenszeit</li>
            </ul>
            
            <h5 class="mt-3">Nach der Nachtschicht</h5>
            <ul>
                <li>Leichte Mahlzeit vor dem Schlafen</li>
                <li>Kein Koffein!</li>
                <li>Warme Milch oder Kräutertee kann helfen</li>
            </ul>
            
            <div class="alert alert-info mt-4">
                <strong>Tipp:</strong> Iss deine Hauptmahlzeit zur "normalen" Zeit deines Körpers - also eher tagsüber für Nachtschichtler.
            </div>
        `
    }
];

// Badges Data
const BadgesData = [
    { id: 'first_assessment', name: 'Erste Bewertung', icon: '📝', description: 'Erste Zustandsbewertung abgeschlossen', earned: true },
    { id: 'sleep_tracker', name: 'Schlaf-Tracker', icon: '💤', description: '7 Tage Schlaf erfasst', earned: true },
    { id: 'shift_master', name: 'Schicht-Meister', icon: '📅', description: '10 Schichten eingetragen', earned: true },
    { id: 'pattern_finder', name: 'Muster-Sucher', icon: '🔍', description: 'Erstes Muster erkannt', earned: false },
    { id: 'learner', name: 'Wissbegierig', icon: '📚', description: '5 Lektionen abgeschlossen', earned: false },
    { id: 'social', name: 'Team-Player', icon: '👥', description: '3 Kollegen verbunden', earned: false },
    { id: 'health_champion', name: 'Gesundheits-Champion', icon: '🏆', description: '30 Tage gute Gesundheitsscore', earned: false },
    { id: 'night_owl', name: 'Nachteule', icon: '🦉', description: '10 Nachtschichten gemeistert', earned: false },
    { id: 'early_bird', name: 'Frühaufsteher', icon: '🐦', description: '10 Frühschichten gemeistert', earned: false },
    { id: 'expert', name: 'Experte', icon: '🎓', description: 'Alle Lektionen abgeschlossen', earned: false }
];

// Colleagues Data
const ColleaguesData = [
    { id: 2, name: 'Anna Schmidt', initials: 'AS', status: 'online', role: 'Pflegefachkraft', sharedShifts: 5 },
    { id: 3, name: 'Thomas Weber', initials: 'TW', status: 'offline', role: 'Arzt', sharedShifts: 3 },
    { id: 4, name: 'Lisa Müller', initials: 'LM', status: 'online', role: 'Pflegefachkraft', sharedShifts: 8 },
    { id: 5, name: 'Michael Bauer', initials: 'MB', status: 'offline', role: 'Pflegefachkraft', sharedShifts: 2 }
];

// Leaderboard Data
const LeaderboardData = [
    { rank: 1, name: 'Lisa Müller', initials: 'LM', points: 1580, isUser: false },
    { rank: 2, name: 'Anna Schmidt', initials: 'AS', points: 1420, isUser: false },
    { rank: 3, name: 'Thomas Weber', initials: 'TW', points: 1380, isUser: false },
    { rank: 4, name: 'Max Mustermann', initials: 'MM', points: 1250, isUser: true },
    { rank: 5, name: 'Michael Bauer', initials: 'MB', points: 980, isUser: false }
];

// Initialize App
function init() {
    loadData();
    setupNavigation();
    setupEventListeners();
    
    // Hide loading screen after initialization
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1000);
    
    // Render initial page
    navigateTo('dashboard');
    
    // Start background processes
    startBackgroundProcesses();
}

// Data Management
function loadData() {
    // Load from localStorage or use sample data
    const storedAssessments = localStorage.getItem('shiftsync_assessments');
    const storedShifts = localStorage.getItem('shiftsync_shifts');
    
    if (storedAssessments) {
        AppState.assessments = JSON.parse(storedAssessments);
    } else {
        // Generate sample assessments for the last 7 days
        generateSampleAssessments();
    }
    
    if (storedShifts) {
        AppState.shifts = JSON.parse(storedShifts);
    } else {
        // Generate sample shifts
        generateSampleShifts();
    }
    
    // Initialize lessons
    AppState.lessons = LessonsData;
    AppState.colleagues = ColleaguesData;
    AppState.patterns = generateSamplePatterns();
    AppState.notifications = generateSampleNotifications();
}

function generateSampleAssessments() {
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        AppState.assessments.push({
            id: Date.now() - i * 86400000,
            date: date.toISOString().split('T')[0],
            fatigue: Math.floor(Math.random() * 5) + 1,
            sleepHours: (Math.random() * 4 + 5).toFixed(1),
            sleepQuality: Math.floor(Math.random() * 6) + 5,
            mood: ['excellent', 'good', 'neutral', 'bad', 'terrible'][Math.floor(Math.random() * 3)],
            notes: ''
        });
    }
    saveData();
}

function generateSampleShifts() {
    const now = new Date();
    const shiftTypes = ['day', 'evening', 'night'];
    
    for (let i = -3; i < 14; i++) {
        if (Math.random() > 0.4) {
            const date = new Date(now);
            date.setDate(date.getDate() + i);
            const type = shiftTypes[Math.floor(Math.random() * shiftTypes.length)];
            
            AppState.shifts.push({
                id: Date.now() + i,
                date: date.toISOString().split('T')[0],
                type: type,
                startTime: ShiftTypes[type].startTime,
                endTime: ShiftTypes[type].endTime,
                notes: ''
            });
        }
    }
    saveData();
}

function generateSamplePatterns() {
    return [
        {
            id: 1,
            title: 'Müdigkeit nach dritter Nachtschicht',
            description: 'Du zeigst erhöhte Müdigkeit jeden Mittwoch nach einer Serie von 3+ Nachtschichten.',
            confidence: 87,
            icon: 'bi-moon-stars'
        },
        {
            id: 2,
            title: 'Bessere Schlafqualität am Wochenende',
            description: 'Deine Schlafqualität ist durchschnittlich 1.5 Punkte höher an freien Tagen.',
            confidence: 92,
            icon: 'bi-graph-up'
        },
        {
            id: 3,
            title: 'Frühschicht-Ermüdung',
            description: 'Tagschichten vor 7 Uhr führen zu signifikant höherer Müdigkeit bei dir.',
            confidence: 78,
            icon: 'bi-sun'
        }
    ];
}

function generateSampleNotifications() {
    return [
        {
            id: 1,
            type: 'warning',
            title: 'Hohe Müdigkeit erkannt',
            message: 'Dein Müdigkeitslevel ist heute sehr hoch. Bitte sei vorsichtig beim Autofahren!',
            icon: 'bi-exclamation-triangle',
            time: '10:30'
        },
        {
            id: 2,
            type: 'info',
            title: 'Schlafempfehlung',
            message: 'Basierend auf deiner Nachtschicht morgen: Gehe heute um 14:00 schlafen.',
            icon: 'bi-moon',
            time: '09:15'
        },
        {
            id: 3,
            type: 'success',
            title: 'Neues Muster erkannt!',
            message: 'Dein Digital Twin hat ein neues Verhaltensmuster identifiziert.',
            icon: 'bi-cpu',
            time: '08:00'
        }
    ];
}

function saveData() {
    localStorage.setItem('shiftsync_assessments', JSON.stringify(AppState.assessments));
    localStorage.setItem('shiftsync_shifts', JSON.stringify(AppState.shifts));
    localStorage.setItem('shiftsync_user', JSON.stringify(AppState.currentUser));
}

// Navigation
function setupNavigation() {
    // Navigation is handled via the nav-item buttons
}

function navigateTo(page) {
    AppState.currentPage = page;
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(page + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Page-specific initialization
        switch(page) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'shifts':
                renderShiftsPage();
                break;
            case 'timeline':
                renderTimelinePage();
                break;
            case 'assessment':
                renderAssessmentPage();
                break;
            case 'digitaltwin':
                renderDigitalTwinPage();
                break;
            case 'learn':
                renderLearnPage();
                break;
            case 'social':
                renderSocialPage();
                break;
        }
    }
    
    window.scrollTo(0, 0);
}

function setupEventListeners() {
    // Shift type selector in modal
    const shiftTypeSelect = document.getElementById('shiftType');
    if (shiftTypeSelect) {
        shiftTypeSelect.addEventListener('change', function() {
            const customFields = document.getElementById('customTimeFields');
            if (this.value === 'custom') {
                customFields.style.display = 'flex';
            } else {
                customFields.style.display = 'none';
            }
        });
    }
}

// Dashboard Page
function renderDashboard() {
    renderConditionCards();
    renderNextShiftBanner();
    renderWeeklyChart();
    renderNotifications();
    renderRecommendations();
}

function renderConditionCards() {
    const today = new Date().toISOString().split('T')[0];
    const todayAssessment = AppState.assessments.find(a => a.date === today);
    
    if (todayAssessment) {
        // Fatigue
        const fatigueLabels = ['Ausgeschlafen', 'Fit', 'Neutral', 'Müde', 'Extrem müde'];
        document.getElementById('currentFatigue').textContent = fatigueLabels[todayAssessment.fatigue - 1];
        document.getElementById('fatigueStatus').textContent = todayAssessment.fatigue > 3 ? 'Achtung!' : 'OK';
        
        // Sleep
        document.getElementById('lastNightSleep').textContent = todayAssessment.sleepHours + 'h';
        const sleepQualityLabels = ['Sehr schlecht', 'Schlecht', 'Durchschnittlich', 'Gut', 'Sehr gut'];
        const qualityIndex = Math.floor(todayAssessment.sleepQuality / 2);
        document.getElementById('sleepQualityStatus').textContent = sleepQualityLabels[qualityIndex] || 'Durchschnittlich';
        
        // Mood
        const moodLabels = {
            'excellent': '😄 Hervorragend',
            'good': '🙂 Gut',
            'neutral': '😐 Neutral',
            'bad': '😕 Schlecht',
            'terrible': '😢 Sehr schlecht'
        };
        document.getElementById('currentMood').textContent = moodLabels[todayAssessment.mood] || '--';
        document.getElementById('moodStatus').textContent = todayAssessment.mood === 'excellent' || todayAssessment.mood === 'good' ? 'Positiv' : 'Achtung';
        
        // Overall Score
        const overallScore = calculateOverallScore(todayAssessment);
        document.getElementById('overallScore').textContent = overallScore + '%';
        document.getElementById('overallStatus').textContent = overallScore > 70 ? 'Gut' : overallScore > 50 ? 'Durchschnittlich' : 'Achtung geben';
    } else {
        // No assessment for today
        document.getElementById('currentFatigue').textContent = '--';
        document.getElementById('lastNightSleep').textContent = '--';
        document.getElementById('currentMood').textContent = '--';
        document.getElementById('overallScore').textContent = '--';
    }
}

function calculateOverallScore(assessment) {
    const fatigueScore = (6 - assessment.fatigue) * 20; // 20-100
    const sleepScore = assessment.sleepQuality * 10; // 10-100
    const moodScore = {'excellent': 100, 'good': 80, 'neutral': 60, 'bad': 40, 'terrible': 20}[assessment.mood] || 60;
    return Math.round((fatigueScore + sleepScore + moodScore) / 3);
}

function renderNextShiftBanner() {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    const upcomingShifts = AppState.shifts
        .filter(s => s.date >= today)
        .sort((a, b) => new Date(a.date + 'T' + a.startTime) - new Date(b.date + 'T' + b.startTime));
    
    if (upcomingShifts.length > 0) {
        const nextShift = upcomingShifts[0];
        const shiftType = ShiftTypes[nextShift.type];
        const shiftDateTime = new Date(nextShift.date + 'T' + nextShift.startTime);
        
        document.getElementById('nextShiftType').textContent = shiftType.name;
        document.getElementById('nextShiftTime').textContent = formatDateTime(nextShift.date, nextShift.startTime);
        
        const hoursUntil = Math.ceil((shiftDateTime - now) / (1000 * 60 * 60));
        if (hoursUntil > 24) {
            document.getElementById('shiftCountdown').textContent = `In ${Math.ceil(hoursUntil / 24)} Tagen`;
        } else if (hoursUntil > 0) {
            document.getElementById('shiftCountdown').textContent = `In ${hoursUntil} Stunden`;
        } else {
            document.getElementById('shiftCountdown').textContent = 'Jetzt!';
        }
    } else {
        document.getElementById('nextShiftType').textContent = 'Keine Schicht';
        document.getElementById('nextShiftTime').textContent = '--';
        document.getElementById('shiftCountdown').textContent = '--';
    }
}

function renderWeeklyChart() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx) return;
    
    // Destroy existing chart if any
    if (AppState.chartInstances.weekly) {
        AppState.chartInstances.weekly.destroy();
    }
    
    const last7Days = AppState.assessments.slice(-7);
    const labels = last7Days.map(a => {
        const date = new Date(a.date);
        return date.toLocaleDateString('de-DE', { weekday: 'short' });
    });
    
    const fatigueData = last7Days.map(a => 6 - a.fatigue); // Invert so higher is better
    const sleepData = last7Days.map(a => a.sleepQuality);
    
    AppState.chartInstances.weekly = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Energielevel',
                    data: fatigueData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Schlafqualität',
                    data: sleepData,
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10
                }
            }
        }
    });
}

function renderNotifications() {
    const container = document.getElementById('notificationsList');
    if (!container) return;
    
    container.innerHTML = AppState.notifications.map(n => `
        <div class="notification-item ${n.type}">
            <div class="notification-icon">
                <i class="bi ${n.icon}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${n.title}</div>
                <div class="notification-text">${n.message}</div>
            </div>
        </div>
    `).join('');
}

function renderRecommendations() {
    const container = document.getElementById('recommendationsList');
    if (!container) return;
    
    const recommendations = [
        {
            icon: 'bi-moon',
            title: 'Optimaler Schlafzeitpunkt',
            text: 'Basierend auf deinem Chronotyp: 23:00 - 07:00'
        },
        {
            icon: 'bi-sun',
            title: 'Lichttherapie',
            text: 'Nutze 30 Minuten helles Licht nach dem Aufwachen'
        },
        {
            icon: 'bi-cup-hot',
            title: 'Koffein-Strategie',
            text: 'Stoppe Koffein 6 Stunden vor dem Schlafengehen'
        }
    ];
    
    container.innerHTML = recommendations.map(r => `
        <div class="recommendation-item">
            <div class="recommendation-icon">
                <i class="bi ${r.icon}"></i>
            </div>
            <div class="recommendation-content">
                <div class="recommendation-title">${r.title}</div>
                <div class="recommendation-text">${r.text}</div>
            </div>
        </div>
    `).join('');
}

// Shifts Page
function renderShiftsPage() {
    renderShiftCalendar();
    renderShiftStats();
    renderUpcomingShifts();
}

function renderShiftCalendar() {
    const container = document.getElementById('shiftCalendar');
    if (!container) return;
    
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    let html = '';
    
    // Weekday headers
    const weekdays = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    weekdays.forEach(day => {
        html += `<div class="calendar-header">${day}</div>`;
    });
    
    // Empty cells before first day
    for (let i = 0; i < startingDay; i++) {
        html += '<div class="calendar-day other-month"></div>';
    }
    
    // Days
    for (let day = 1; day <= daysInMonth; day++) {
        const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const shift = AppState.shifts.find(s => s.date === date);
        const isToday = day === now.getDate();
        
        let indicator = '';
        if (shift) {
            indicator = `<div class="shift-indicator ${shift.type}"></div>`;
        }
        
        html += `
            <div class="calendar-day ${isToday ? 'today' : ''}" onclick="selectDate('${date}')">
                <div class="day-number">${day}</div>
                ${indicator}
            </div>
        `;
    }
    
    container.innerHTML = html;
}

function renderShiftStats() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const monthShifts = AppState.shifts.filter(s => {
        const date = new Date(s.date);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });
    
    const nightShifts = monthShifts.filter(s => s.type === 'night').length;
    const dayShifts = monthShifts.filter(s => s.type === 'day').length;
    const avgPerWeek = (monthShifts.length / 4).toFixed(1);
    
    document.getElementById('monthlyShifts').textContent = monthShifts.length + ' Schichten';
    document.getElementById('nightShiftsCount').textContent = nightShifts;
    document.getElementById('dayShiftsCount').textContent = dayShifts;
    document.getElementById('avgShiftsPerWeek').textContent = avgPerWeek;
}

function renderUpcomingShifts() {
    const container = document.getElementById('upcomingShiftsList');
    if (!container) return;
    
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    const upcoming = AppState.shifts
        .filter(s => s.date >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);
    
    container.innerHTML = upcoming.map(s => {
        const date = new Date(s.date);
        const shiftType = ShiftTypes[s.type];
        
        return `
            <div class="upcoming-shift-item">
                <div class="shift-date-box">
                    <span class="day">${date.toLocaleDateString('de-DE', { weekday: 'short' })}</span>
                    <span class="date">${date.getDate()}</span>
                </div>
                <div class="shift-info-box">
                    <div class="type">${shiftType.name}</div>
                    <div class="time">${shiftType.startTime} - ${shiftType.endTime}</div>
                </div>
            </div>
        `;
    }).join('');
}

function openShiftModal() {
    const modal = new bootstrap.Modal(document.getElementById('shiftModal'));
    document.getElementById('shiftDate').value = new Date().toISOString().split('T')[0];
    modal.show();
}

function saveShift() {
    const date = document.getElementById('shiftDate').value;
    const type = document.getElementById('shiftType').value;
    const notes = document.getElementById('shiftNotes').value;
    
    if (!date || !type) {
        showToast('Bitte fülle alle Pflichtfelder aus', 'error');
        return;
    }
    
    let startTime, endTime;
    if (type === 'custom') {
        startTime = document.getElementById('shiftStart').value;
        endTime = document.getElementById('shiftEnd').value;
    } else {
        startTime = ShiftTypes[type].startTime;
        endTime = ShiftTypes[type].endTime;
    }
    
    const newShift = {
        id: Date.now(),
        date: date,
        type: type === 'custom' ? 'custom' : type,
        startTime: startTime,
        endTime: endTime,
        notes: notes
    };
    
    AppState.shifts.push(newShift);
    saveData();
    
    bootstrap.Modal.getInstance(document.getElementById('shiftModal')).hide();
    showToast('Schicht gespeichert!', 'success');
    
    renderShiftsPage();
    updateNotifications();
}

// Timeline Page
function renderTimelinePage() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    
    // Check for upcoming shift
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const todaysShift = AppState.shifts.find(s => s.date === today);
    
    if (todaysShift) {
        renderTimeline(todaysShift.type);
    } else {
        // Show selector
        let html = `
            <div class="timeline-shift-selector">
                <button class="timeline-shift-btn active" onclick="renderTimeline('day')">
                    <div class="icon">☀️</div>
                    <div class="label">Tagschicht</div>
                    <div class="time">06:00 - 14:00</div>
                </button>
                <button class="timeline-shift-btn" onclick="renderTimeline('evening')">
                    <div class="icon">🌅</div>
                    <div class="label">Spätschicht</div>
                    <div class="time">14:00 - 22:00</div>
                </button>
                <button class="timeline-shift-btn" onclick="renderTimeline('night')">
                    <div class="icon">🌙</div>
                    <div class="label">Nachtschicht</div>
                    <div class="time">22:00 - 06:00</div>
                </button>
            </div>
        `;
        container.innerHTML = html;
        renderTimeline('day');
    }
}

function renderTimeline(shiftType) {
    const container = document.getElementById('timelineContainer');
    const shift = ShiftTypes[shiftType];
    
    // If selector exists, keep it and add timeline below
    let html = container.querySelector('.timeline-shift-selector') ? 
        container.querySelector('.timeline-shift-selector').outerHTML : '';
    
    html += '<div class="timeline-flow">';
    
    shift.timeline.forEach(item => {
        html += `
            <div class="timeline-item">
                <div class="timeline-time">${item.time}</div>
                <div class="timeline-content">
                    <div class="timeline-title">${item.title}</div>
                    <div class="timeline-description">${item.description}</div>
                    <div class="timeline-tips">
                        ${item.tips.map(tip => `<div class="tip"><i class="bi bi-check-circle"></i>${tip}</div>`).join('')}
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    // Update active button
    document.querySelectorAll('.timeline-shift-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(shift.name)) {
            btn.classList.add('active');
        }
    });
}

// Assessment Page
function renderAssessmentPage() {
    // Reset form
    document.querySelectorAll('.rating-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('.star-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="bi bi-star"></i>';
    });
    document.getElementById('sleepHours').value = 7;
    document.getElementById('sleepHoursDisplay').textContent = '7.0 Stunden';
    document.getElementById('assessmentNotes').value = '';
    
    // Check if already assessed today
    const today = new Date().toISOString().split('T')[0];
    const todayAssessment = AppState.assessments.find(a => a.date === today);
    
    if (todayAssessment) {
        // Pre-fill values
        setFatigue(todayAssessment.fatigue);
        document.getElementById('sleepHours').value = todayAssessment.sleepHours;
        document.getElementById('sleepHoursDisplay').textContent = todayAssessment.sleepHours + ' Stunden';
        setSleepQuality(todayAssessment.sleepQuality);
        setMood(todayAssessment.mood);
        document.getElementById('assessmentNotes').value = todayAssessment.notes || '';
    }
}

let currentAssessment = {
    fatigue: null,
    sleepHours: 7,
    sleepQuality: null,
    mood: null
};

function setFatigue(value) {
    currentAssessment.fatigue = value;
    document.querySelectorAll('#fatigueScale .rating-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (parseInt(btn.dataset.value) === value) {
            btn.classList.add('selected');
        }
    });
}

function updateSleepDisplay(value) {
    currentAssessment.sleepHours = value;
    document.getElementById('sleepHoursDisplay').textContent = value + ' Stunden';
}

function setSleepQuality(value) {
    currentAssessment.sleepQuality = value;
    const buttons = document.querySelectorAll('#sleepQuality .star-btn');
    const labels = ['Sehr schlecht', 'Schlecht', 'Mangelhaft', 'Genügend', 'Befriedigend', 'Gut', 'Sehr gut', 'Ausgezeichnet', 'Hervorragend', 'Perfekt'];
    
    buttons.forEach((btn, index) => {
        if (index < value) {
            btn.classList.add('active');
            btn.innerHTML = '<i class="bi bi-star-fill"></i>';
        } else {
            btn.classList.remove('active');
            btn.innerHTML = '<i class="bi bi-star"></i>';
        }
    });
    
    document.getElementById('sleepQualityLabel').textContent = labels[value - 1];
}

function setMood(value) {
    currentAssessment.mood = value;
    document.querySelectorAll('#moodSelector .mood-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.dataset.value === value) {
            btn.classList.add('selected');
        }
    });
}

function openAssessment() {
    navigateTo('assessment');
}

function saveAssessment() {
    if (!currentAssessment.fatigue || !currentAssessment.sleepQuality || !currentAssessment.mood) {
        showToast('Bitte bewerte alle Kategorien', 'error');
        return;
    }
    
    const today = new Date().toISOString().split('T')[0];
    const existingIndex = AppState.assessments.findIndex(a => a.date === today);
    
    const assessment = {
        id: existingIndex >= 0 ? AppState.assessments[existingIndex].id : Date.now(),
        date: today,
        fatigue: currentAssessment.fatigue,
        sleepHours: currentAssessment.sleepHours,
        sleepQuality: currentAssessment.sleepQuality,
        mood: currentAssessment.mood,
        notes: document.getElementById('assessmentNotes').value
    };
    
    if (existingIndex >= 0) {
        AppState.assessments[existingIndex] = assessment;
    } else {
        AppState.assessments.push(assessment);
    }
    
    saveData();
    showToast('Bewertung gespeichert!', 'success');
    navigateTo('dashboard');
    
    // Add points for assessment
    addPoints(25);
}

// Digital Twin Page
function renderDigitalTwinPage() {
    // Update user info
    document.getElementById('twinName').textContent = AppState.currentUser.name;
    const chronotypeLabels = {
        'morning': 'Lerche (Morgentyp)',
        'evening': 'Eule (Abendtyp)',
        'intermediate': 'Zwischentyp'
    };
    document.getElementById('twinChronotype').textContent = 'Chronotyp: ' + chronotypeLabels[AppState.currentUser.chronotype];
    
    // Calculate accuracy based on data points
    const dataPoints = AppState.assessments.length;
    const accuracy = Math.min(95, 50 + dataPoints * 3);
    document.getElementById('twinAccuracy').textContent = accuracy + '%';
    
    // Render strengths
    const strengths = [
        { icon: 'bi-clock', text: 'Regelmäßige Schlafzeiten' },
        { icon: 'bi-heart', text: 'Gute Selbstbeobachtung' },
        { icon: 'bi-graph-up', text: 'Kontinuierliche Verbesserung' }
    ];
    
    document.getElementById('strengthsList').innerHTML = strengths.map(s => `
        <div class="strength-item">
            <i class="bi ${s.icon}"></i>
            <span>${s.text}</span>
        </div>
    `).join('');
    
    // Render patterns
    document.getElementById('patternsList').innerHTML = AppState.patterns.map(p => `
        <div class="pattern-item">
            <div class="pattern-header">
                <i class="bi ${p.icon}"></i>
                <span class="pattern-title">${p.title}</span>
            </div>
            <div class="pattern-description">${p.description}</div>
            <span class="pattern-confidence">${p.confidence}% Konfidenz</span>
        </div>
    `).join('');
    
    // Render recommendations
    const recommendations = [
        { icon: 'bi-moon', text: 'Priorisiere Anchor-Schlaf um 15:00 Uhr vor Nachtschichten' },
        { icon: 'bi-sun', text: 'Nutze helles Licht zwischen 22:00-02:00 während Nachtschichten' },
        { icon: 'bi-cup', text: 'Reduziere Koffein nach 03:00 in Nachtschichten' }
    ];
    
    document.getElementById('twinRecommendations').innerHTML = recommendations.map(r => `
        <div class="twin-rec-item">
            <i class="bi ${r.icon}"></i>
            <span>${r.text}</span>
        </div>
    `).join('');
}

// Learn Page
function renderLearnPage() {
    // Update progress
    const completedLessons = AppState.lessons.filter(l => l.completed).length;
    const totalLessons = AppState.lessons.length;
    const progress = (completedLessons / totalLessons) * 100;
    
    document.getElementById('completedLessons').textContent = `${completedLessons}/${totalLessons}`;
    document.getElementById('lessonsProgress').style.width = progress + '%';
    document.getElementById('totalPoints').textContent = AppState.currentUser.points;
    
    // Render lessons
    document.getElementById('lessonsList').innerHTML = AppState.lessons.map(l => `
        <div class="lesson-item ${l.completed ? 'completed' : ''}" onclick="openLesson(${l.id})">
            <div class="lesson-icon">${l.icon}</div>
            <div class="lesson-info">
                <div class="lesson-title">${l.title}</div>
                <div class="lesson-description">${l.description}</div>
                <div class="lesson-meta">
                    <span><i class="bi bi-clock"></i> ${l.duration}</span>
                    <span><i class="bi bi-star"></i> ${l.points} Punkte</span>
                </div>
            </div>
            <div class="lesson-status ${l.completed ? 'completed' : ''}">
                <i class="bi ${l.completed ? 'bi-check-circle-fill' : 'bi-circle'}"></i>
            </div>
        </div>
    `).join('');
    
    // Render badges
    const userBadges = AppState.currentUser.badges;
    document.getElementById('badgesGrid').innerHTML = BadgesData.map(b => `
        <div class="badge-item ${userBadges.includes(b.id) ? 'earned' : 'locked'}">
            <div class="badge-icon">${b.icon}</div>
            <div class="badge-name">${b.name}</div>
        </div>
    `).join('');
}

function openLesson(lessonId) {
    const lesson = AppState.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    document.getElementById('lessonTitle').textContent = lesson.title;
    document.getElementById('lessonContent').innerHTML = lesson.content;
    
    const completeBtn = document.getElementById('lessonCompleteBtn');
    if (lesson.completed) {
        completeBtn.textContent = 'Bereits abgeschlossen';
        completeBtn.disabled = true;
        completeBtn.classList.remove('btn-primary');
        completeBtn.classList.add('btn-success');
    } else {
        completeBtn.innerHTML = '<i class="bi bi-check-lg me-1"></i>Abschließen';
        completeBtn.disabled = false;
        completeBtn.classList.remove('btn-success');
        completeBtn.classList.add('btn-primary');
        completeBtn.onclick = () => completeLesson(lessonId);
    }
    
    const modal = new bootstrap.Modal(document.getElementById('lessonModal'));
    modal.show();
}

function completeLesson(lessonId) {
    const lesson = AppState.lessons.find(l => l.id === lessonId);
    if (!lesson || lesson.completed) return;
    
    lesson.completed = true;
    addPoints(lesson.points);
    
    // Award badges
    if (AppState.lessons.filter(l => l.completed).length >= 5) {
        awardBadge('learner');
    }
    if (AppState.lessons.every(l => l.completed)) {
        awardBadge('expert');
    }
    
    bootstrap.Modal.getInstance(document.getElementById('lessonModal')).hide();
    showToast(`Lektion abgeschlossen! +${lesson.points} Punkte`, 'success');
    renderLearnPage();
}

// Social Page
function renderSocialPage() {
    // Render colleagues
    document.getElementById('colleaguesList').innerHTML = AppState.colleagues.map(c => `
        <div class="colleague-item">
            <div class="colleague-avatar">${c.initials}</div>
            <div class="colleague-info">
                <div class="colleague-name">${c.name}</div>
                <div class="colleague-status ${c.status}">${c.status === 'online' ? 'Online' : 'Offline'}</div>
            </div>
        </div>
    `).join('');
    
    // Render shared shifts
    const sharedShifts = [
        { date: '2024-01-26', time: '22:00 - 06:00', type: 'night', colleagues: [2, 3] },
        { date: '2024-01-28', time: '14:00 - 22:00', type: 'evening', colleagues: [4] },
        { date: '2024-01-30', time: '06:00 - 14:00', type: 'day', colleagues: [2, 5] }
    ];
    
    document.getElementById('sharedShifts').innerHTML = sharedShifts.map(s => {
        const shiftColleagues = s.colleagues.map(id => ColleaguesData.find(c => c.id === id));
        return `
            <div class="shared-shift-item">
                <div class="shared-shift-avatars">
                    ${shiftColleagues.map(c => `
                        <div class="colleague-avatar">${c.initials}</div>
                    `).join('')}
                </div>
                <div class="shared-shift-info">
                    <div class="shared-shift-date">${formatDate(s.date)}</div>
                    <div class="shared-shift-time">${s.time}</div>
                </div>
            </div>
        `;
    }).join('');
    
    // Render leaderboard
    document.getElementById('leaderboard').innerHTML = LeaderboardData.map(l => `
        <div class="leaderboard-item ${l.isUser ? 'current-user' : ''}">
            <div class="leaderboard-rank ${l.rank <= 3 ? 'top-3' : ''}">${l.rank}</div>
            <div class="colleague-avatar">${l.initials}</div>
            <div class="colleague-info">
                <div class="colleague-name">${l.name} ${l.isUser ? '(Du)' : ''}</div>
            </div>
            <div class="leaderboard-points">${l.points} Punkte</div>
        </div>
    `).join('');
}

// Utility Functions
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
}

function formatDateTime(dateStr, timeStr) {
    const date = new Date(dateStr + 'T' + timeStr);
    return date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + timeStr;
}

function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    toastContainer.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast, { delay: 3000 });
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

function addPoints(points) {
    AppState.currentUser.points += points;
    saveData();
}

function awardBadge(badgeId) {
    if (!AppState.currentUser.badges.includes(badgeId)) {
        AppState.currentUser.badges.push(badgeId);
        const badge = BadgesData.find(b => b.id === badgeId);
        showToast(`Neues Abzeichen: ${badge.name}! 🎉`, 'success');
        saveData();
    }
}

function toggleProfile() {
    showToast('Profil-Einstellungen kommen in der nächsten Version!', 'info');
}

function refreshCharts() {
    renderWeeklyChart();
    showToast('Charts aktualisiert', 'success');
}

function updateNotifications() {
    // Generate notifications based on current state
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const todayShift = AppState.shifts.find(s => s.date === today);
    
    if (todayShift && todayShift.type === 'night') {
        AppState.notifications.unshift({
            id: Date.now(),
            type: 'info',
            title: 'Nachtschicht-Reminder',
            message: 'Denke an deine helllicht-Box und blaufilter-Brille für die Heimfahrt!',
            icon: 'bi-moon-stars',
            time: now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
        });
    }
}

function startBackgroundProcesses() {
    // Check for patterns every hour
    setInterval(() => {
        analyzePatterns();
    }, 3600000);
    
    // Update notifications every 30 minutes
    setInterval(() => {
        updateNotifications();
        if (AppState.currentPage === 'dashboard') {
            renderNotifications();
        }
    }, 1800000);
}

function analyzePatterns() {
    // Simple pattern detection
    const nightShifts = AppState.shifts.filter(s => s.type === 'night');
    if (nightShifts.length >= 3) {
        const nightShiftFatigue = AppState.assessments.filter(a => {
            const dateShift = AppState.shifts.find(s => s.date === a.date && s.type === 'night');
            return dateShift && a.fatigue >= 4;
        });
        
        if (nightShiftFatigue.length >= 3 && !AppState.patterns.find(p => p.id === 1)) {
            AppState.patterns.push({
                id: 1,
                title: 'Müdigkeit nach Nachtschichten',
                description: 'Du zeigst erhöhte Müdigkeit nach Nachtschichten.',
                confidence: 75,
                icon: 'bi-moon-stars'
            });
            awardBadge('pattern_finder');
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
