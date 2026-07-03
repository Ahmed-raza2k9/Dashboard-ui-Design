// Progress Loader UI Simulation Drivers
const loadingScreen = document.getElementById('loadingScreen');
const loadingPercent = document.getElementById('loadingPercent');
const loaderRing = document.getElementById('loaderRing');
const loaderStatus = document.getElementById('loaderStatus');
const circumference = 2 * Math.PI * 50; // Ring boundary calculation (314.159)

const loaderMessages = [
    "Donezo Dashboard is Initializing...",
    "Donezo Dashboard is Initializing...",
    "Donezo Dashboard is Initializing...",
    "Donezo Dashboard is Initializing...",
    "Donezo Dashboard is Initializing...",
    "Donezo Dashboard is Initializing...",
    "Donezo Dashboard is Initializing...",
];

let loadProgress = 0;

function tickLoadingProcess() {
    if (loadProgress <= 100) {
        loadingPercent.textContent = `${loadProgress}%`;

        // Adjust circular gauge offsets
        const offset = circumference - (loadProgress / 100) * circumference;
        loaderRing.style.strokeDashoffset = offset;

        // Shift informational phrases step-by-step
        if (loadProgress < 15) {
            loaderStatus.textContent = loaderMessages[0];
        } else if (loadProgress < 35) {
            loaderStatus.textContent = loaderMessages[1];
        } else if (loadProgress < 55) {
            loaderStatus.textContent = loaderMessages[2];
        } else if (loadProgress < 75) {
            loaderStatus.textContent = loaderMessages[3];
        } else if (loadProgress < 90) {
            loaderStatus.textContent = loaderMessages[4];
        } else {
            loaderStatus.textContent = loaderMessages[5];
        }

        // Random speed variance to look highly organic and organic load performance
        let waitDuration = Math.random() * 20 + 5;
        if (loadProgress > 75) {
            waitDuration += 15; // mimics subtle finishing processes
        }

        loadProgress++;
        setTimeout(tickLoadingProcess, waitDuration);
    } else {
        // Exit overlay with a beautiful CSS scale + fade combination
        loadingScreen.classList.add('opacity-0', 'pointer-events-none', 'scale-105');
        setTimeout(() => {
            loadingScreen.remove();
        }, 750);
    }
}

// Engage Loader Sequence Immediately on body render
tickLoadingProcess();

// Mobile Sidebar Navigation Sliders
const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeSidebarBtn = document.getElementById('closeSidebarBtn');
const sidebarMenu = document.getElementById('sidebarMenu');
const mobileBackdrop = document.getElementById('mobileBackdrop');

function toggleSidebar(open) {
    if (open) {
        sidebarMenu.classList.remove('-translate-x-full');
        mobileBackdrop.classList.remove('hidden');
        setTimeout(() => mobileBackdrop.classList.add('opacity-100'), 50);
    } else {
        sidebarMenu.classList.add('-translate-x-full');
        mobileBackdrop.classList.remove('opacity-100');
        setTimeout(() => mobileBackdrop.classList.add('hidden'), 300);
    }
}

hamburgerBtn.addEventListener('click', () => toggleSidebar(true));
closeSidebarBtn.addEventListener('click', () => toggleSidebar(false));
mobileBackdrop.addEventListener('click', () => toggleSidebar(false));

// Project Counter Simulation
let totalProjects = 24;
let endedProjects = 10;
const addProjectBtn = document.getElementById('addProjectBtn');
const endedProjectsCount = document.getElementById('endedProjectsCount');

addProjectBtn.addEventListener('click', () => {
    endedProjects++;
    endedProjectsCount.textContent = endedProjects;
    // Display dynamic response toast to show updated progress state
    const notify = document.createElement('div');
    notify.className = 'fixed bottom-6 right-6 bg-forest-900 text-white px-5 py-3 rounded-2xl shadow-xl z-50 text-sm font-semibold flex items-center gap-2 animate-bounce';
    notify.innerHTML = '<i class="fa-solid fa-circle-check text-mint-400"></i> Project state successfully updated!';
    document.body.appendChild(notify);
    setTimeout(() => notify.remove(), 2500);
});

// Interactive Live Time Tracker Engine
let trackingSeconds = 5048; // Preseeded to 01:24:08 matching original design layout style precisely
let trackerInterval = null;
let runningState = false;

const timerString = document.getElementById('timerString');
const timerToggle = document.getElementById('timerToggle');
const toggleIcon = document.getElementById('toggleIcon');
const timerReset = document.getElementById('timerReset');

function formatStopwatch(totalSeconds) {
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
}

function runTimer() {
    if (!runningState) {
        runningState = true;
        toggleIcon.className = 'fa-solid fa-pause';
        trackerInterval = setInterval(() => {
            trackingSeconds++;
            timerString.textContent = formatStopwatch(trackingSeconds);
        }, 1000);
    } else {
        runningState = false;
        toggleIcon.className = 'fa-solid fa-play';
        clearInterval(trackerInterval);
    }
}

// Initialize Timer on Start representing active tracking state
runTimer();

timerToggle.addEventListener('click', runTimer);

timerReset.addEventListener('click', () => {
    runningState = false;
    clearInterval(trackerInterval);
    toggleIcon.className = 'fa-solid fa-play';
    trackingSeconds = 0;
    timerString.textContent = formatStopwatch(trackingSeconds);
});