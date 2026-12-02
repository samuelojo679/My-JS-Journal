const desktopScreen = document.getElementById("desktop-screen");
const lockScreen = document.getElementById("lock-screen");
const desktopIcons = document.getElementById("desktop-icons");
const windowLayer = document.getElementById("window-layer");
const appSwitcher = document.getElementById("app-switcher");
const appSwitcherList = document.getElementById("app-switcher-list");
const startMenu = document.getElementById("start-menu");
const startMenuApps = document.getElementById("start-menu-apps");
const startMenuPinned = document.getElementById("start-menu-pinned");
const startRecentApps = document.getElementById("start-recent-apps");
const startRecentSection = document.getElementById("start-recent-section");
const startPinnedSection = document.getElementById("start-pinned-section");
const startAllSection = document.getElementById("start-all-section");
const startResultsSection = document.getElementById("start-results-section");
const startSearch = document.getElementById("start-search");
const startSearchResults = document.getElementById("start-search-results");
const startButton = document.getElementById("start-button");
const taskbarSearch = document.getElementById("taskbar-search");
const taskbarPinned = document.getElementById("taskbar-pinned");
const runningWindows = document.getElementById("running-windows");
const trayButton = document.getElementById("tray-button");
const trayPanel = document.getElementById("tray-panel");
const wifiToggle = document.getElementById("wifi-toggle");
const wifiStatus = document.getElementById("wifi-status");
const volumeLevel = document.getElementById("volume-level");
const volumeValue = document.getElementById("volume-value");
const volumeMute = document.getElementById("volume-mute");
const notificationsButton = document.getElementById("notifications-button");
const notificationPanel = document.getElementById("notification-panel");
const notificationList = document.getElementById("notification-list");
const notificationCount = document.getElementById("notification-count");
const notificationDate = document.getElementById("notification-date");
const clearNotifications = document.getElementById("clear-notifications");
const calendarButton = document.getElementById("calendar-button");
const calendarPanel = document.getElementById("calendar-panel");
const calendarMonth = document.getElementById("calendar-month");
const calendarDays = document.getElementById("calendar-days");
const unlockButton = document.getElementById("unlock-button");
const lockInstallButton = document.getElementById("lock-install");
const unlockHint = document.getElementById("unlock-hint");
const lockButton = document.getElementById("lock-desktop");
const startLockButton = document.getElementById("start-lock");
const startInstallButton = document.getElementById("start-install");
const lockClock = document.getElementById("lock-clock");
const lockDate = document.getElementById("lock-date");
const taskbarClock = document.getElementById("taskbar-clock");
const taskbarDate = document.getElementById("taskbar-date");

const requiredElements = [
    desktopScreen,
    lockScreen,
    desktopIcons,
    windowLayer,
    appSwitcher,
    appSwitcherList,
    startMenu,
    startMenuApps,
    startMenuPinned,
    startRecentApps,
    startRecentSection,
    startPinnedSection,
    startAllSection,
    startResultsSection,
    startSearch,
    startSearchResults,
    startButton,
    taskbarSearch,
    taskbarPinned,
    runningWindows,
    trayButton,
    trayPanel,
    wifiToggle,
    wifiStatus,
    volumeLevel,
    volumeValue,
    volumeMute,
    notificationsButton,
    notificationPanel,
    notificationList,
    notificationCount,
    notificationDate,
    clearNotifications,
    calendarButton,
    calendarPanel,
    calendarMonth,
    calendarDays,
    unlockButton,
    lockInstallButton,
    lockButton,
    startLockButton,
    startInstallButton,
    lockClock,
    lockDate,
    taskbarClock,
    taskbarDate
];

if (requiredElements.some(function (element) { return !element; })) {
    throw new Error("The desktop environment is missing a required element.");
}

const applications = [
    { id: "about", title: "About Me", image: "assets/icons/about-me.png", searchTerms: "Samuel profile SQI College ICT software developer HTML CSS JavaScript" },
    { id: "gradewise", title: "GradeWise", image: "assets/icons/gradewise.png", searchTerms: "grades score CGPA secondary school university polytechnic academic calculator" },
    { id: "inec", title: "INEC Eligibility Checker", image: "assets/icons/inec-checker.png", searchTerms: "voter eligibility age date birth calculator Nigeria" },
    { id: "mathblox", title: "MathBlox", image: "assets/icons/mathblox.png", searchTerms: "math mathematics area square circle triangle calculator education" },
    { id: "minicart", title: "Mini Cart", image: "assets/icons/cart.png", searchTerms: "shopping cart store ecommerce products basket deployment" },
    { id: "journal", title: "Learning Journal", image: "assets/icons/learning-journal.png", searchTerms: "learning progress lessons programming experiments" },
    { id: "github", title: "GitHub", image: "assets/icons/github.png", searchTerms: "repositories source code profile developer" },
    { id: "notes", title: "Notes", image: "assets/icon/note.png", searchTerms: "notes personal information thoughts snippets reminders writing journal" },
    { id: "files", title: "My Files", image: "assets/icons/files.png", searchTerms: "projects assignments coursework resources files" },
    { id: "contact", title: "Contact", image: "assets/icons/contact.png", searchTerms: "email WhatsApp LinkedIn connect social" },
    { id: "settings", title: "Settings", image: "assets/icons/settings.png", searchTerms: "theme personalization wallpaper preferences" },
    { id: "recycle", title: "Recycle Bin", image: "assets/icons/recycle-bin.png", searchTerms: "deleted restore trash items" }
];

const storageKeys = {
    preferences: "orchidev.preferences.v1",
    pinned: "orchidev.pinned.v1",
    recent: "orchidev.recent.v1",
    coursework: "orchidev.coursework.v1",
    journal: "orchidev.journal.v1",
    notes: "orchidev.notes.v1"
};
const defaultPreferences = {
    theme: "light",
    wallpaper: "atmosphere",
    accent: "blue",
    clockFormat: "12-hour",
    iconSize: "regular",
    motion: "system"
};
const storedPreferences = readStoredJson(storageKeys.preferences, {});
if (!storedPreferences || Array.isArray(storedPreferences) || typeof storedPreferences !== "object") {
    throw new Error("Saved ORCHIDEV preferences are invalid.");
}
const preferences = Object.assign({}, defaultPreferences, storedPreferences);
const preferenceOptions = {
    theme: ["light", "dark"],
    wallpaper: ["atmosphere", "profile", "gradewise", "inec", "mathblox"],
    accent: ["blue", "teal", "violet", "amber"],
    clockFormat: ["12-hour", "24-hour"],
    iconSize: ["small", "regular", "large"],
    motion: ["system", "reduced", "full"]
};
Object.keys(preferenceOptions).forEach(function (key) {
    if (!preferenceOptions[key].includes(preferences[key])) {
        throw new Error("Saved ORCHIDEV preference is unsupported: " + key + ".");
    }
});
const knownApplicationIds = applications.map(function (app) { return app.id; });
const storedPinnedIds = readStoredJson(storageKeys.pinned, ["about", "gradewise", "files", "journal"]);
const storedRecentIds = readStoredJson(storageKeys.recent, []);
const pinnedApplicationIds = (Array.isArray(storedPinnedIds) ? storedPinnedIds : ["about", "gradewise", "files", "journal"])
    .filter(function (id, index, ids) {
        return knownApplicationIds.includes(id) && ids.indexOf(id) === index;
    });
const recentlyUsedApplicationIds = (Array.isArray(storedRecentIds) ? storedRecentIds : [])
    .filter(function (id, index, ids) {
        return knownApplicationIds.includes(id) && ids.indexOf(id) === index;
    })
    .slice(0, 4);
const courseworkRecords = readStoredArray(storageKeys.coursework);
const journalEntries = readStoredArray(storageKeys.journal);
const notesRecords = readStoredArray(storageKeys.notes);
const desktopNotifications = [];
const publishedProjectAppPrefix = "published-project-";
const publishedProjectIds = new Set();
let publishedProjectsClient = null;
let publishedProjectsChannel = null;
let publishedProjectsSyncStarted = false;
let publishedProjectsRefreshSequence = 0;
let publishedProjectsRefreshTimer = null;
let publishedProjectsReconnectTimer = null;

const projects = {
    gradewise: {
        title: "GradeWise",
        description: "An academic grading platform that brings secondary school, polytechnic and university calculators together in one consistent starting point.",
        image: "assets/images/projects/gradewise-preview.png",
        alt: "GradeWise academic platform preview",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Secondary School Grade Checker: enter an examination score to see its corresponding grade.",
            "Polytechnic CGPA Checker: calculate CGPA and display its academic classification.",
            "University CGPA Checker: calculate CGPA and determine its degree classification."
        ],
        concepts: ["JavaScript functions", "Conditional statements", "Comparison and logical operators", "DOM manipulation", "Input validation"],
        liveUrl: "https://gradewise-ochre.vercel.app"
    },
    inec: {
        title: "INEC Eligibility Checker",
        description: "A student-built calculator that uses a complete date of birth to calculate age and explore voting-age eligibility.",
        image: "assets/images/projects/inec-preview.png",
        alt: "INEC eligibility date calculator preview",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Full date-of-birth input and age calculation using the actual date.",
            "Eligibility determination based on reaching age 18.",
            "For underage users, calculates the remaining years, months and days until eligibility."
        ],
        concepts: ["JavaScript date handling", "Conditional statements", "Functions and comparisons", "Input validation", "Date-related edge cases"],
        note: "This is a student-built eligibility calculator, not an official INEC verification service.",
        liveUrl: "https://inecchecker.vercel.app"
    },
    mathblox: {
        title: "MathBlox",
        description: "A kid-friendly mathematics website that combines separate shape-area exercises into one accessible platform.",
        image: "assets/images/projects/mathblox-preview.png",
        alt: "MathBlox shape-area calculator preview",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Square area calculator.",
            "Circle area calculator.",
            "Triangle area calculator."
        ],
        concepts: ["JavaScript functions", "Mathematical operations", "User input", "DOM manipulation", "Conditional logic and input validation"],
        liveUrl: "https://mathblox-chi.vercel.app"
    },
    minicart: {
        title: "Mini Cart",
        description: "A practical shopping-list application for adding essentials, reviewing an itemized cart and clearing completed or unwanted entries.",
        image: "assets/icons/cart.png",
        alt: "Mini Cart shopping cart icon",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Add shopping items from a focused item-entry form.",
            "Review the current itemized shopping list.",
            "Delete the final item or clear the complete list."
        ],
        concepts: ["JavaScript array handling", "DOM manipulation", "Form input", "User interactions", "Responsive interface design"],
        liveUrl: "https://myminicart.vercel.app"
    }
};

const windows = new Map();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const transitionDelay = reducedMotion ? 0 : 800;
let nextWindowZ = 10;
let activeWindowId = null;
let appSwitcherIndex = -1;
let lastTouchApp = null;
let lastTouchAt = 0;
let focusTimer;
let focusFrame;
let pendingAppId = new URLSearchParams(window.location.search).get("app");
let wifiEnabled = true;
let volumeMuted = false;
let calendarCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
const today = new Date();
let selectedCalendarDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");

function readStoredJson(key, fallback) {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
        return fallback;
    }
    try {
        return JSON.parse(raw);
    } catch (error) {
        throw new Error("Unable to read saved workspace data for " + key + ": " + error.message);
    }
}

function readStoredArray(key) {
    const value = readStoredJson(key, []);
    if (!Array.isArray(value) || !value.every(function (item) {
        return item && typeof item === "object" && !Array.isArray(item);
    })) {
        throw new Error("Saved workspace list is invalid: " + key + ".");
    }
    return value;
}

function writeStoredJson(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value));
}

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

function createIcon(className) {
    const icon = createElement("i", "bi " + className);
    icon.setAttribute("aria-hidden", "true");
    return icon;
}

function createAppImage(app, className) {
    const image = createElement("img", className);
    image.src = app.image;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.decoding = "async";
    return image;
}

function createAppButton(app, context) {
    const button = createElement("button", context === "desktop" ? "desktop-app-icon-button" : "start-app-button");
    button.type = "button";
    button.dataset.app = app.id;
    button.setAttribute("aria-label", app.title);

    if (context === "desktop") {
        const touchHint = window.matchMedia("(pointer: coarse)").matches;
        button.dataset.tooltip = touchHint ? "Tap twice to open" : "Double-click to open";
        button.setAttribute("aria-description", button.dataset.tooltip);
        const surface = createElement("span", "desktop-icon-surface");
        const art = createElement("span", "desktop-icon-art");
        art.appendChild(createAppImage(app, "app-icon-image"));
        surface.append(art, createElement("span", "desktop-icon-label", app.title));
        button.appendChild(surface);
        button.addEventListener("pointerdown", function (event) {
            button.dataset.pointerType = event.pointerType;
        });
        button.addEventListener("click", function (event) {
            const pointerType = button.dataset.pointerType;
            button.dataset.pointerType = "";

            if (event.detail === 0) {
                openApplication(app.id);
                return;
            }

            if (pointerType === "touch") {
                event.preventDefault();
                const now = Date.now();
                if (lastTouchApp === app.id && now - lastTouchAt < 500) {
                    lastTouchApp = null;
                    openApplication(app.id);
                    return;
                }
                lastTouchApp = app.id;
                lastTouchAt = now;
                button.dataset.showHint = "true";
                window.setTimeout(function () {
                    delete button.dataset.showHint;
                }, 1400);
                return;
            }

            if (event.detail >= 2) {
                openApplication(app.id);
                return;
            }

        });
    } else {
        button.append(createAppImage(app, "app-icon-image start-app-icon"), createElement("span", "", app.title));
        button.addEventListener("click", function () {
            closeStartMenu();
            openApplication(app.id);
        });
    }

    return button;
}

function createPinnedAppButton(app, context) {
    const className = context === "taskbar" ? "taskbar-pinned-app" : "start-pinned-app";
    const button = createElement("button", className);
    button.type = "button";
    button.dataset.app = app.id;
    button.setAttribute("aria-label", "Open " + app.title);
    button.title = app.title;
    button.appendChild(createAppImage(app, context === "taskbar" ? "taskbar-pinned-icon" : "start-pinned-icon"));
    if (context !== "taskbar") {
        button.appendChild(createElement("span", "", app.title));
    }
    return button;
}

function createRecentAppButton(app) {
    const button = createElement("button", "start-recent-app");
    button.type = "button";
    button.dataset.app = app.id;
    button.setAttribute("aria-label", "Reopen " + app.title);
    button.append(
        createAppImage(app, "start-recent-icon"),
        createElement("span", "", app.title)
    );
    return button;
}

function createSearchResult(app) {
    const button = createElement("button", "start-search-result");
    button.type = "button";
    button.dataset.app = app.id;
    button.setAttribute("role", "listitem");
    button.append(
        createAppImage(app, "search-result-icon"),
        createElement("span", "search-result-copy",
            app.title + " — " + (app.searchTerms.split(" ").slice(0, 4).join(" "))
        )
    );
    return button;
}

function getApplicationSearchText(app) {
    const project = projects[app.id];
    const projectText = project
        ? [project.description].concat(project.technologies, project.features, project.concepts).join(" ")
        : "";
    return (app.title + " " + app.searchTerms + " " + projectText).toLowerCase();
}

function renderPinnedApplications() {
    const pinnedApps = pinnedApplicationIds.map(function (id) {
        return applications.find(function (app) { return app.id === id; });
    }).filter(Boolean);
    taskbarPinned.replaceChildren();
    startMenuPinned.replaceChildren();
    pinnedApps.forEach(function (app) {
        taskbarPinned.appendChild(createPinnedAppButton(app, "taskbar"));
        startMenuPinned.appendChild(createPinnedAppButton(app, "start"));
    });
}

function renderRecentlyUsedApps() {
    startRecentApps.replaceChildren();
    recentlyUsedApplicationIds.slice(0, 4).forEach(function (id) {
        const app = applications.find(function (item) { return item.id === id; });
        if (app) {
            startRecentApps.appendChild(createRecentAppButton(app));
        }
    });
    startRecentSection.hidden = startRecentApps.childElementCount === 0;
}

function updateStartSearch() {
    const query = startSearch.value.trim().toLowerCase();
    const searching = query.length > 0;
    startPinnedSection.hidden = searching;
    startAllSection.hidden = searching;
    startRecentSection.hidden = searching || startRecentApps.childElementCount === 0;
    startResultsSection.hidden = !searching;
    startSearchResults.replaceChildren();

    if (!searching) {
        return;
    }

    const results = applications.filter(function (app) {
        return getApplicationSearchText(app).includes(query);
    });
    if (results.length === 0) {
        startSearchResults.appendChild(createElement("p", "search-empty", "No matching applications or workspace content."));
        return;
    }
    results.slice(0, 8).forEach(function (app) {
        startSearchResults.appendChild(createSearchResult(app));
    });
}

function renderDesktopApps() {
    applications.forEach(function (app) {
        desktopIcons.appendChild(createAppButton(app, "desktop"));
        startMenuApps.appendChild(createAppButton(app, "start"));
    });
    renderPinnedApplications();
    renderRecentlyUsedApps();
}

function getPublishedProjectList(value, fieldName) {
    if (!Array.isArray(value) || value.some(function (item) { return typeof item !== "string"; })) {
        throw new Error("Published project " + fieldName + " must be a list of strings.");
    }
    return value.map(function (item) { return item.trim(); }).filter(Boolean);
}

function createPublishedProjectEntry(record, supabase) {
    if (
        !record
        || typeof record.id !== "string"
        || typeof record.title !== "string"
        || !record.title.trim()
        || typeof record.description !== "string"
        || typeof record.public_icon_path !== "string"
    ) {
        throw new Error("A published project is missing required public fields.");
    }

    const iconPrefix = "published/" + record.id + "/";
    const filename = record.public_icon_path.startsWith(iconPrefix)
        ? record.public_icon_path.slice(iconPrefix.length)
        : "";
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(filename)) {
        throw new Error("Published project " + record.id + " has an invalid public icon path.");
    }

    let deploymentUrl;
    try {
        deploymentUrl = new URL(record.deployment_url);
    } catch {
        throw new Error("Published project " + record.id + " has an invalid deployment URL.");
    }
    if (deploymentUrl.protocol !== "https:" || !deploymentUrl.hostname || deploymentUrl.username || deploymentUrl.password) {
        throw new Error("Published project " + record.id + " must use a valid HTTPS deployment URL.");
    }

    const technologies = getPublishedProjectList(record.technologies, "technologies");
    const features = getPublishedProjectList(record.features, "features");
    const iconUrl = supabase.storage
        .from("orchidev-icons-public")
        .getPublicUrl(record.public_icon_path).data.publicUrl;
    const appId = publishedProjectAppPrefix + record.id;
    const app = {
        id: appId,
        title: record.title.trim(),
        image: iconUrl,
        searchTerms: [
            record.title,
            record.category || "",
            record.description
        ].concat(technologies, features).join(" ")
    };
    const project = {
        title: app.title,
        category: typeof record.category === "string" ? record.category.trim() : "",
        description: record.description,
        image: iconUrl,
        alt: app.title + " project icon",
        technologies: technologies,
        features: features,
        concepts: [],
        liveUrl: deploymentUrl.href
    };

    return { app: app, project: project };
}

function replaceApplicationButton(container, app, context, changed) {
    const existing = Array.from(container.querySelectorAll("[data-app]")).find(function (button) {
        return button.dataset.app === app.id;
    });
    if (existing && !changed) {
        return;
    }

    const button = createAppButton(app, context);
    if (existing) {
        existing.replaceWith(button);
    } else {
        container.appendChild(button);
    }
}

function updateOpenPublishedProjectWindow(app, changed) {
    const record = windows.get(app.id);
    if (!record) {
        return;
    }

    record.app = app;
    const titleIcon = record.titlebar.querySelector(".window-title-icon");
    const titleText = record.titlebar.querySelector(".window-title-text");
    if (titleIcon) {
        titleIcon.src = app.image;
    }
    if (titleText) {
        titleText.textContent = app.title;
    }

    const windowActionLabels = {
        minimize: "Minimize",
        maximize: record.maximized ? "Restore" : "Maximize",
        close: "Close"
    };
    record.element.querySelectorAll("[data-window-action]").forEach(function (button) {
        button.setAttribute(
            "aria-label",
            windowActionLabels[button.dataset.windowAction] + " " + app.title
        );
    });
    record.resizeHandle.setAttribute("aria-label", "Resize " + app.title + " window");

    const taskbarLabel = record.taskbarButton.querySelector(".taskbar-window-label");
    record.taskbarButton.setAttribute("aria-label", app.title);
    if (taskbarLabel) {
        taskbarLabel.textContent = app.title;
    }
    record.taskbarButton.querySelector(".taskbar-app-icon").src = app.image;

    if (changed) {
        const content = record.element.querySelector(".window-content");
        if (content && !content.classList.contains("window-content-embedded")) {
            content.replaceChildren(createWindowContent(app.id));
        }
    }
}

function upsertPublishedProject(entry) {
    const appId = entry.app.id;
    const existingApp = applications.find(function (app) { return app.id === appId; });
    const existingProject = projects[appId];
    const changed = !existingApp
        || !existingProject
        || existingApp.title !== entry.app.title
        || existingApp.image !== entry.app.image
        || existingApp.searchTerms !== entry.app.searchTerms
        || JSON.stringify(existingProject) !== JSON.stringify(entry.project);
    const isNew = !existingApp;
    const app = existingApp || entry.app;

    if (existingApp) {
        Object.assign(existingApp, entry.app);
    } else {
        applications.push(app);
    }
    projects[appId] = entry.project;
    publishedProjectIds.add(appId);

    replaceApplicationButton(desktopIcons, app, "desktop", changed);
    replaceApplicationButton(startMenuApps, app, "start", changed);
    updateOpenPublishedProjectWindow(app, changed);
    return changed || isNew;
}

function removePublishedProject(appId) {
    const desktopButton = Array.from(desktopIcons.querySelectorAll("[data-app]")).find(function (button) {
        return button.dataset.app === appId;
    });
    const startButton = Array.from(startMenuApps.querySelectorAll("[data-app]")).find(function (button) {
        return button.dataset.app === appId;
    });
    if (desktopButton) {
        desktopButton.remove();
    }
    if (startButton) {
        startButton.remove();
    }

    const pinnedIndex = pinnedApplicationIds.indexOf(appId);
    if (pinnedIndex !== -1) {
        pinnedApplicationIds.splice(pinnedIndex, 1);
        writeStoredJson(storageKeys.pinned, pinnedApplicationIds);
        renderPinnedApplications();
    }
    const recentIndex = recentlyUsedApplicationIds.indexOf(appId);
    if (recentIndex !== -1) {
        recentlyUsedApplicationIds.splice(recentIndex, 1);
        writeStoredJson(storageKeys.recent, recentlyUsedApplicationIds);
        renderRecentlyUsedApps();
    }

    const windowRecord = windows.get(appId);
    if (windowRecord) {
        closeWindow(windowRecord);
    }
    const applicationIndex = applications.findIndex(function (app) { return app.id === appId; });
    if (applicationIndex !== -1) {
        applications.splice(applicationIndex, 1);
    }
    delete projects[appId];
    publishedProjectIds.delete(appId);
    return true;
}

function reconcilePublishedProjects(records, supabase) {
    const currentIds = new Set();
    let changed = false;
    records.forEach(function (record) {
        try {
            const entry = createPublishedProjectEntry(record, supabase);
            if (upsertPublishedProject(entry)) {
                changed = true;
            }
            currentIds.add(entry.app.id);
        } catch (error) {
            console.error("Could not render a published project in the workspace.", error);
        }
    });

    Array.from(publishedProjectIds).forEach(function (appId) {
        if (!currentIds.has(appId)) {
            if (removePublishedProject(appId)) {
                changed = true;
            }
        }
    });
    if (changed) {
        renderPinnedApplications();
        renderRecentlyUsedApps();
        updateStartSearch();
        updateTaskbarButtons();
    }
}

async function getPublishedProjectsClient() {
    if (!publishedProjectsClient) {
        const clientModule = await import("./supabase-client.js");
        publishedProjectsClient = clientModule.supabase;
    }
    return publishedProjectsClient;
}

async function refreshPublishedProjects() {
    const requestSequence = ++publishedProjectsRefreshSequence;
    const supabase = await getPublishedProjectsClient();
    subscribeToPublishedProjects(supabase);
    const { data, error } = await supabase
        .from("orchidev_published_content")
        .select("id,title,category,description,technologies,features,deployment_url,public_icon_path")
        .eq("content_type", "project")
        .eq("status", "published")
        .eq("visibility", "public")
        .order("display_order", { ascending: true })
        .order("title", { ascending: true });
    if (error) {
        console.error("Could not load published projects from Supabase.", error);
        return;
    }
    if (!Array.isArray(data)) {
        console.error("Supabase returned an invalid published-project list.", data);
        return;
    }
    if (requestSequence !== publishedProjectsRefreshSequence) {
        return;
    }
    reconcilePublishedProjects(data, supabase);
}

function schedulePublishedProjectsRefresh() {
    if (document.visibilityState && document.visibilityState !== "visible") {
        return;
    }
    window.clearTimeout(publishedProjectsRefreshTimer);
    publishedProjectsRefreshTimer = window.setTimeout(function () {
        publishedProjectsRefreshTimer = null;
        void refreshPublishedProjects().catch(function (error) {
            console.error("Could not refresh published projects in the workspace.", error);
        });
    }, 200);
}

function schedulePublishedProjectsReconnect(supabase) {
    if (publishedProjectsReconnectTimer !== null) {
        return;
    }
    publishedProjectsReconnectTimer = window.setTimeout(function () {
        publishedProjectsReconnectTimer = null;
        if (!publishedProjectsChannel) {
            subscribeToPublishedProjects(supabase);
        }
    }, 2000);
}

function subscribeToPublishedProjects(supabase) {
    if (publishedProjectsChannel) {
        return;
    }

    const channel = supabase
        .channel("orchidev-published-projects")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "orchidev_published_content"
            },
            function () {
                void refreshPublishedProjects().catch(function (error) {
                    console.error("Could not refresh after a published-content update.", error);
                });
            }
        );
    publishedProjectsChannel = channel;
    channel.subscribe(function (status, error) {
        if (publishedProjectsChannel !== channel) {
            return;
        }
        if (status === "SUBSCRIBED") {
            void refreshPublishedProjects().catch(function (refreshError) {
                console.error("Could not refresh after Realtime reconnected.", refreshError);
            });
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            console.error("Published-project Realtime connection failed; Supabase will retry.", error || status);
        } else if (status === "CLOSED") {
            publishedProjectsChannel = null;
            schedulePublishedProjectsReconnect(supabase);
        }
    });
}

function startPublishedProjectSync() {
    if (publishedProjectsSyncStarted) {
        return;
    }
    publishedProjectsSyncStarted = true;
    window.addEventListener("focus", schedulePublishedProjectsRefresh);
    document.addEventListener("visibilitychange", schedulePublishedProjectsRefresh);
    void refreshPublishedProjects().catch(function (error) {
        console.error("Could not initialize published-project synchronization.", error);
    });
}

function updateLocalDateTime() {
    const now = new Date();
    const timeLabel = new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "2-digit"
    }).format(now);
    const dateLabel = new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric"
    }).format(now);
    const shortDate = new Intl.DateTimeFormat(undefined, {
        month: "numeric",
        day: "numeric",
        year: "numeric"
    }).format(now);

    lockClock.dateTime = now.toISOString();
    lockClock.textContent = timeLabel;
    lockDate.dateTime = now.toISOString();
    lockDate.textContent = dateLabel;
    taskbarClock.dateTime = now.toISOString();
    taskbarClock.textContent = timeLabel;
    taskbarDate.dateTime = now.toISOString();
    taskbarDate.textContent = shortDate;
    notificationDate.textContent = dateLabel;
}

function renderCalendar() {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    calendarMonth.textContent = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }).format(calendarCursor);
    const weekdays = calendarPanel.querySelector(".calendar-weekdays");
    weekdays.replaceChildren();
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(function (day) {
        weekdays.appendChild(createElement("span", "", day));
    });

    calendarDays.replaceChildren();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    for (let blank = 0; blank < firstWeekday; blank += 1) {
        calendarDays.appendChild(createElement("span", "calendar-empty"));
    }

    const dayCount = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    for (let day = 1; day <= dayCount; day += 1) {
        const date = new Date(year, month, day);
        const dateKey = [year, String(month + 1).padStart(2, "0"), String(day).padStart(2, "0")].join("-");
        const button = createElement("button", "calendar-day", String(day));
        button.type = "button";
        button.dataset.calendarDate = dateKey;
        button.setAttribute("aria-label", new Intl.DateTimeFormat(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }).format(date));
        button.setAttribute("aria-pressed", String(dateKey === selectedCalendarDate));
        if (dateKey === selectedCalendarDate) {
            button.classList.add("is-selected");
        }
        if (date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && day === today.getDate()) {
            button.setAttribute("aria-current", "date");
            button.classList.add("is-today");
        }
        calendarDays.appendChild(button);
    }
}

function closeDesktopPanels() {
    [
        [trayPanel, trayButton],
        [notificationPanel, notificationsButton],
        [calendarPanel, calendarButton]
    ].forEach(function (item) {
        item[0].hidden = true;
        item[0].inert = true;
        item[1].setAttribute("aria-expanded", "false");
    });
}

function toggleDesktopPanel(panel, button) {
    const shouldOpen = panel.hidden;
    closeStartMenu();
    closeDesktopPanels();
    closeAppSwitcher(false);
    if (shouldOpen) {
        panel.hidden = false;
        panel.inert = false;
        button.setAttribute("aria-expanded", "true");
        if (panel === calendarPanel) {
            renderCalendar();
        }
    }
}

function updateQuickSettings() {
    const trayIcons = trayButton.querySelectorAll("i");
    const wifiIcon = wifiToggle.querySelector("i");
    wifiToggle.setAttribute("aria-pressed", String(wifiEnabled));
    wifiStatus.textContent = wifiEnabled ? "Connected" : "Off";
    wifiIcon.className = "bi " + (wifiEnabled ? "bi-wifi" : "bi-wifi-off");
    trayIcons[0].className = "bi " + (wifiEnabled ? "bi-wifi" : "bi-wifi-off");

    volumeMute.setAttribute("aria-pressed", String(volumeMuted));
    volumeMute.textContent = volumeMuted ? "Unmute" : "Mute";
    volumeLevel.disabled = volumeMuted;
    volumeValue.textContent = volumeLevel.value + "%";
    trayIcons[1].className = "bi " + (volumeMuted || Number(volumeLevel.value) === 0 ? "bi-volume-mute" : Number(volumeLevel.value) < 35 ? "bi-volume-down" : "bi-volume-up");
}

function renderNotifications() {
    notificationList.replaceChildren();
    notificationCount.hidden = desktopNotifications.length === 0;
    notificationCount.textContent = desktopNotifications.length > 9 ? "9+" : String(desktopNotifications.length);
    notificationsButton.setAttribute(
        "aria-label",
        desktopNotifications.length ? "Open notification centre, " + desktopNotifications.length + " notifications" : "Open notification centre"
    );
    if (desktopNotifications.length === 0) {
        notificationList.appendChild(createElement("p", "notification-empty", "You’re all caught up."));
        return;
    }

    desktopNotifications.forEach(function (notification) {
        const item = createElement("article", "notification-item");
        item.append(
            createElement("strong", "", notification.title),
            createElement("p", "", notification.message),
            createElement("time", "", notification.time)
        );
        notificationList.appendChild(item);
    });
}

function addDesktopNotification(title, message) {
    const time = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date());
    desktopNotifications.unshift({ title: title, message: message, time: time });
    desktopNotifications.splice(8);
    renderNotifications();
}

function focusAfterTransition(element) {
    window.clearTimeout(focusTimer);
    window.cancelAnimationFrame(focusFrame);
    focusTimer = window.setTimeout(function () {
        focusFrame = window.requestAnimationFrame(function () {
            focusFrame = window.requestAnimationFrame(function () {
                if (element && element.isConnected && !element.closest("[inert]")) {
                    element.focus();
                }
            });
        });
    }, transitionDelay);
}

function unlockDesktop() {
    if (document.body.classList.contains("is-unlocked")) {
        return;
    }

    document.body.classList.add("is-unlocked");
    lockScreen.setAttribute("aria-hidden", "true");
    lockScreen.inert = true;
    desktopScreen.removeAttribute("aria-hidden");
    desktopScreen.inert = false;

    if (pendingAppId && applications.some(function (app) { return app.id === pendingAppId; })) {
        const appId = pendingAppId;
        pendingAppId = null;
        focusAfterTransition(null);
        window.setTimeout(function () {
            openApplication(appId);
        }, transitionDelay);
    } else {
        focusAfterTransition(desktopIcons.querySelector("[data-app]"));
    }
}

function lockDesktop() {
    if (!document.body.classList.contains("is-unlocked")) {
        return;
    }

    closeStartMenu();
    closeDesktopPanels();
    document.body.classList.remove("is-unlocked");
    desktopScreen.setAttribute("aria-hidden", "true");
    desktopScreen.inert = true;
    lockScreen.removeAttribute("aria-hidden");
    lockScreen.inert = false;
    focusAfterTransition(unlockButton);
}

function moveDesktopFocus(event) {
    const button = event.target.closest("[data-app]");
    if (!button) {
        return;
    }

    const buttons = Array.from(desktopIcons.querySelectorAll("[data-app]"));
    const index = buttons.indexOf(button);
    const columnCount = getComputedStyle(desktopIcons).gridTemplateColumns.split(" ").length;
    const moves = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -columnCount,
        ArrowDown: columnCount,
        Home: -index,
        End: buttons.length - 1 - index
    };

    if (!Object.prototype.hasOwnProperty.call(moves, event.key)) {
        return;
    }

    const nextIndex = index + moves[event.key];
    if (nextIndex < 0 || nextIndex >= buttons.length) {
        return;
    }
    event.preventDefault();
    buttons[nextIndex].focus();
}

function makeProjectContent(project) {
    const layout = createElement("div", "project-window-layout");
    const copy = createElement("div", "project-window-copy");
    const preview = document.createElement("img");
    preview.className = "project-preview";
    preview.src = project.image;
    preview.alt = project.alt;
    preview.loading = "lazy";

    copy.append(
        createElement("p", "app-kicker", project.category ? "Project · " + project.category : "Project"),
        createElement("h2", "", project.title),
        createElement("p", "", project.description)
    );

    if (project.technologies.length > 0) {
        const techList = createElement("ul", "technology-list");
        project.technologies.forEach(function (technology) {
            techList.appendChild(createElement("li", "", technology));
        });
        copy.appendChild(techList);
    } else {
        copy.appendChild(createElement("p", "project-note", "No confirmed technologies are listed."));
    }

    if (project.note) {
        const note = createElement("p", "project-note", project.note);
        copy.appendChild(note);
    }

    const actions = createElement("div", "project-actions");
    const liveLink = createElement("a", "primary-button");
    liveLink.href = project.liveUrl;
    liveLink.addEventListener("click", function (event) {
        event.preventDefault();
        embedUrlInWindow(liveLink, project.liveUrl, project.title);
    });
    liveLink.append(createElement("span", "", "Open Live Project"), createIcon("bi-box-arrow-up-right"));
    actions.appendChild(liveLink);
    copy.appendChild(actions);

    layout.append(copy, preview);

    const content = createElement("div", "project-app-content");
    content.appendChild(layout);
    appendTextList(content, "Features", project.features, "app-section");
    appendTextList(content, "Concepts demonstrated", project.concepts, "app-section");
    return content;
}

function appendTextList(parent, title, values, sectionClass) {
    if (values.length === 0) {
        return;
    }
    const section = createElement("section", sectionClass || "app-section");
    section.appendChild(createElement("h3", "", title));
    const list = createElement("ul", "feature-list");
    values.forEach(function (value) {
        const item = createElement("li");
        item.append(createIcon("bi-check2"), createElement("span", "", value));
        list.appendChild(item);
    });
    section.appendChild(list);
    parent.appendChild(section);
    return section;
}

function addFormField(form, id, labelText, control, required) {
    const field = createElement("div", "workspace-form-field");
    const label = createElement("label", "", labelText);
    label.htmlFor = id;
    control.id = id;
    if (required) {
        control.required = true;
    }
    field.append(label, control);
    form.appendChild(field);
    return control;
}

function createSelect(options) {
    const select = document.createElement("select");
    select.className = "form-control";
    options.forEach(function (item) {
        const option = createElement("option", "", item.value);
        option.value = item.value;
        select.appendChild(option);
    });
    return select;
}

function createEntryCard(entry, kind) {
    const card = createElement("article", "workspace-entry-card");
    const header = createElement("div", "workspace-entry-heading");
    const title = createElement("h3", "", entry.title);
    const category = createElement("span", "workspace-entry-category", entry.category || entry.kind || "Entry");
    header.append(title, category);
    card.appendChild(header);

    if (entry.subject) {
        card.appendChild(createElement("p", "workspace-entry-meta", entry.subject));
    }
    if (entry.description || entry.notes) {
        card.appendChild(createElement("p", "workspace-entry-description", entry.description || entry.notes));
    }
    if (entry.status) {
        card.appendChild(createElement("p", "workspace-entry-meta", "Status: " + entry.status));
    }
    const dateValue = entry.dueDate || entry.date;
    if (dateValue) {
        const date = createElement("time", "workspace-entry-meta", dateValue);
        date.dateTime = dateValue;
        card.appendChild(date);
    }
    if (entry.resourceUrl) {
        const resource = createElement("a", "workspace-resource-link", "Open related resource");
        resource.href = entry.resourceUrl;
        resource.addEventListener("click", function (event) {
            event.preventDefault();
            embedUrlInWindow(resource, entry.resourceUrl, entry.title || "Related resource");
        });
        card.appendChild(resource);
    }

    return card;
}

function renderJournalEntries(content) {
    const list = content.querySelector("[data-journal-list]");
    list.replaceChildren();
    if (journalEntries.length === 0) {
        list.appendChild(createElement("p", "workspace-empty", "No journal entries yet. Add a lesson, experiment or progress note when you are ready."));
        return;
    }
    journalEntries.slice().sort(function (a, b) {
        return String(b.date || b.createdAt).localeCompare(String(a.date || a.createdAt));
    }).forEach(function (entry) {
        list.appendChild(createEntryCard(entry, "journal"));
    });
}

function makeJournalContent() {
    const content = createElement("div", "journal-app-content");
    content.append(
        createElement("p", "app-kicker", "Learning Journal"),
        createElement("h2", "", "A learning journey in progress"),
        createElement("p", "", "A living record of lessons, coding experiments and progress notes. Add entries as your learning develops.")
    );

    const path = createElement("div", "learning-path");
    const steps = [
        {
            title: "HTML and CSS",
            text: "Learning how to structure and style websites, build basic pages, and understand layout and visual presentation.",
            topics: "Page structure · Styling and layout · Visual presentation"
        },
        {
            title: "Bootstrap and responsive design",
            text: "Learning to use Bootstrap components and layout utilities, and to consider how a website adapts to different screen sizes.",
            topics: "Bootstrap · Responsive layouts · Mobile-first thinking"
        },
        {
            title: "JavaScript",
            text: "Developing programming logic, learning variables, functions and conditional statements, and using the DOM to make websites interactive.",
            topics: "Programming logic · Functions and conditions · DOM manipulation · Practical projects",
            current: true
        }
    ];

    steps.forEach(function (step, index) {
        const article = createElement("article", "learning-step" + (step.current ? " learning-step-current" : ""));
        article.appendChild(createElement("span", "learning-step-number", "0" + (index + 1)));
        const copy = createElement("div");
        copy.appendChild(createElement("h3", "", step.title));
        copy.appendChild(createElement("p", "", step.text));
        copy.appendChild(createElement("p", "learning-step-topics", step.topics));
        article.appendChild(copy);
        path.appendChild(article);
    });
    content.appendChild(path);

    const section = createElement("section", "workspace-journal-section");
    section.append(
        createElement("h3", "", "Journal entries"),
        createElement("p", "workspace-help", "Entries are saved in this browser on this device.")
    );
    const form = createElement("form", "workspace-entry-form");
    form.dataset.journalForm = "true";
    const title = addFormField(form, "journal-title", "Title", createElement("input", "form-control"), true);
    title.type = "text";
    title.maxLength = 100;
    title.placeholder = "What did you learn or explore?";

    const category = createSelect([
        { value: "Lesson" },
        { value: "Experiment" },
        { value: "Progress note" }
    ]);
    addFormField(form, "journal-category", "Entry type", category, true);

    const notes = addFormField(form, "journal-notes", "Notes", createElement("textarea", "form-control"), true);
    notes.rows = 3;
    notes.maxLength = 3000;
    notes.placeholder = "Describe the concept, experiment or progress.";

    const date = addFormField(form, "journal-date", "Date (optional)", createElement("input", "form-control"));
    date.type = "date";

    const submit = createElement("button", "primary-button", "Save journal entry");
    submit.type = "submit";
    form.appendChild(submit);
    section.append(form, createElement("div", "workspace-entry-list"));
    section.lastElementChild.dataset.journalList = "true";
    content.appendChild(section);
    renderJournalEntries(content);
    return content;
}

function makeGithubContent() {
    const content = createElement("div", "github-app-content");
    content.append(
        createElement("p", "app-kicker", "GitHub"),
        createElement("h2", "", "Samuel O. Ojo"),
        createElement("p", "", "Explore the public profile and repositories associated with ORCHIDEV.")
    );
    const link = createElement("a", "primary-button");
    link.href = "https://github.com/samuelojo679";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(createIcon("bi-github"), createElement("span", "", "Open GitHub profile"), createIcon("bi-box-arrow-up-right"));
    content.appendChild(link);
    return content;
}

function makeRecycleContent() {
    const content = createElement("div", "recycle-app-content");
    content.append(
        createElement("p", "app-kicker", "Recycle Bin"),
        createElement("h2", "", "The Recycle Bin is empty."),
        createElement("p", "", "There are no deleted items in this desktop environment.")
    );
    return content;
}

function makeAboutContent() {
    const layout = createElement("div", "about-window-layout");
    const photo = document.createElement("img");
    photo.className = "about-preview";
    photo.src = "assets/images/photographs/profile-about.jpg";
    photo.alt = "Samuel O. Ojo at SQI College of ICT";
    photo.loading = "lazy";

    const copy = createElement("div", "about-window-copy");
    const brand = createElement("img", "brand-logo about-brand");
    brand.src = "assets/icons/logo.png";
    brand.alt = "ORCHIDEV";
    copy.append(
        brand,
        createElement("p", "app-kicker", "About me"),
        createElement("h2", "", "Samuel O. Ojo"),
        createElement("p", "", "I’m an aspiring software developer currently studying at SQI College of ICT."),
        createElement("p", "", "My journey into web development started with HTML and CSS, where I built my foundation in creating and styling websites. I’m now exploring JavaScript, developing my programming logic, understanding how websites become interactive, and learning to solve problems through code."),
        createElement("p", "", "ORCHIDEV is where I document that journey: the projects I build, the challenges I encounter, the concepts I learn, and the progress I make along the way."),
        createElement("p", "", "I believe the best way to learn programming is by building, experimenting, and continuously improving.")
    );
    const facts = createElement("div", "about-facts");
    ["SQI College of ICT", "HTML & CSS foundation", "Current focus: JavaScript"].forEach(function (fact) {
        facts.appendChild(createElement("span", "", fact));
    });
    copy.appendChild(facts);
    layout.append(photo, copy);
    return layout;
}

function renderFilesView(container, view) {
    container.replaceChildren();
    if (view === "projects") {
        container.appendChild(createElement("p", "workspace-help", "Existing projects and their preview images remain available in this workspace."));
        const list = createElement("div", "file-list");
        Object.keys(projects).forEach(function (id) {
            const project = projects[id];
            const row = createElement("button", "file-row workspace-file-row");
            row.type = "button";
            row.dataset.openApp = id;
            row.append(
                createAppImage(applications.find(function (app) { return app.id === id; }), "workspace-file-icon"),
                createElement("span", "", project.title),
                createElement("small", "", project.description)
            );
            list.appendChild(row);
        });
        container.appendChild(list);
        return;
    }

    if (view === "coursework") {
        container.appendChild(createElement("p", "workspace-help", "Add your own assignments, coursework and practical exercises. No course records are pre-filled."));
        const formToggle = createElement("button", "secondary-button", "Add an item");
        formToggle.type = "button";
        formToggle.dataset.showCourseworkForm = "true";
        container.appendChild(formToggle);

        const form = createElement("form", "workspace-entry-form");
        form.dataset.courseworkForm = "true";
        form.hidden = true;
        const title = addFormField(form, "coursework-title", "Title", createElement("input", "form-control"), true);
        title.type = "text";
        title.maxLength = 120;
        const subject = addFormField(form, "coursework-subject", "Subject or course (optional)", createElement("input", "form-control"));
        subject.type = "text";
        subject.maxLength = 100;
        addFormField(form, "coursework-category", "Category", createSelect([
            { value: "Assignment" },
            { value: "Coursework" },
            { value: "Practical exercise" },
            { value: "Programming project" },
            { value: "Learning resource" }
        ]), true);
        addFormField(form, "coursework-status", "Status", createSelect([
            { value: "Not started" },
            { value: "In progress" },
            { value: "Completed" }
        ]), true);
        const description = addFormField(form, "coursework-description", "Description", createElement("textarea", "form-control"), true);
        description.rows = 3;
        description.maxLength = 3000;
        const dueDate = addFormField(form, "coursework-date", "Date (optional)", createElement("input", "form-control"));
        dueDate.type = "date";
        const resourceUrl = addFormField(form, "coursework-resource", "Related resource URL (optional)", createElement("input", "form-control"));
        resourceUrl.type = "url";
        resourceUrl.placeholder = "https://";
        const submit = createElement("button", "primary-button", "Save workspace item");
        submit.type = "submit";
        form.appendChild(submit);
        container.appendChild(form);

        const entries = createElement("div", "workspace-entry-list");
        if (courseworkRecords.length === 0) {
            entries.appendChild(createElement("p", "workspace-empty", "No coursework has been added."));
        } else {
            courseworkRecords.slice().sort(function (a, b) {
                return String(a.dueDate || "9999").localeCompare(String(b.dueDate || "9999"));
            }).forEach(function (entry) {
                entries.appendChild(createEntryCard(entry, "coursework"));
            });
        }
        container.appendChild(entries);
        return;
    }

    if (view === "resources") {
        container.appendChild(createElement("p", "workspace-help", "Learning topics already documented in this workspace."));
        const resources = [
            { title: "HTML and CSS", description: "Page structure, styling, layout and visual presentation." },
            { title: "Bootstrap and responsive design", description: "Bootstrap components, layout utilities and mobile-first thinking." },
            { title: "JavaScript", description: "Programming logic, functions, conditions, DOM manipulation and practical projects." }
        ];
        resources.forEach(function (resource) {
            const item = createElement("article", "workspace-entry-card");
            item.append(createElement("h3", "", resource.title), createElement("p", "workspace-entry-description", resource.description));
            container.appendChild(item);
        });
        return;
    }

    if (view === "commands") {
        container.append(
            createElement("p", "workspace-help", "A safe command panel with a fixed set of workspace actions. It does not execute shell commands or user-provided code."),
            createElement("pre", "workspace-command-output", "Type help to see the available commands.")
        );
        const form = createElement("form", "workspace-command-form");
        form.dataset.commandForm = "true";
        const input = createElement("input", "form-control");
        input.type = "text";
        input.name = "command";
        input.autocomplete = "off";
        input.setAttribute("aria-label", "Workspace command");
        input.placeholder = "help";
        form.append(input);
        const submit = createElement("button", "primary-button", "Run");
        submit.type = "submit";
        form.appendChild(submit);
        container.appendChild(form);
    }
}

function formatNoteDate(timestamp) {
    if (!timestamp) {
        return "Unknown";
    }
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) {
        return "Unknown";
    }
    return date.toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
}

function makeNotesContent() {
    const content = createElement("div", "notes-app");
    const sidebar = createElement("aside", "notes-sidebar");
    const sidebarHeader = createElement("div", "notes-sidebar-header");
    const newButton = createElement("button", "primary-button notes-new-button", "New Note");
    newButton.type = "button";
    newButton.appendChild(createIcon("bi-plus-lg"));
    const search = createElement("input", "form-control notes-search");
    search.type = "search";
    search.placeholder = "Search notes";
    search.setAttribute("aria-label", "Search notes");
    sidebarHeader.append(newButton, search);

    const noteList = createElement("div", "notes-list");
    noteList.setAttribute("role", "list");
    sidebar.append(sidebarHeader, noteList);

    const editor = createElement("main", "notes-editor");
    const editorToolbar = createElement("div", "notes-editor-toolbar");
    const saveStatus = createElement("span", "notes-save-status", "Saved");
    saveStatus.setAttribute("role", "status");
    saveStatus.setAttribute("aria-live", "polite");
    const deleteButton = createElement("button", "notes-delete-button");
    deleteButton.type = "button";
    deleteButton.title = "Delete note";
    deleteButton.setAttribute("aria-label", "Delete note");
    deleteButton.appendChild(createIcon("bi-trash3"));
    editorToolbar.append(saveStatus, deleteButton);

    const titleInput = createElement("input", "notes-title");
    titleInput.type = "text";
    titleInput.maxLength = 200;
    titleInput.placeholder = "Untitled note";
    titleInput.setAttribute("aria-label", "Note title");
    const bodyInput = createElement("textarea", "notes-body");
    bodyInput.placeholder = "Start writing...";
    bodyInput.setAttribute("aria-label", "Note content");
    const dates = createElement("div", "notes-dates");
    const createdDate = createElement("span", "", "Created");
    const updatedDate = createElement("span", "", "Updated");
    dates.append(createdDate, updatedDate);
    editor.append(editorToolbar, titleInput, bodyInput, dates);
    content.append(sidebar, editor);

    let selectedId = null;
    let saveTimer = null;

    function persistNotes() {
        writeStoredJson(storageKeys.notes, notesRecords);
        saveStatus.textContent = "Saved";
    }

    function updateNoteFromEditor(field, value) {
        const note = notesRecords.find(function (item) { return item.id === selectedId; });
        if (!note) {
            return;
        }
        note[field] = value;
        note.updatedAt = new Date().toISOString();
        saveStatus.textContent = "Saving...";
        persistNotes();
        window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(function () {
            saveStatus.textContent = "Saved";
            updatedDate.textContent = "Last edited: " + formatNoteDate(note.updatedAt);
        }, 350);
        renderNoteList(search.value);
    }

    function selectNote(note) {
        selectedId = note ? note.id : null;
        titleInput.disabled = !note;
        bodyInput.disabled = !note;
        deleteButton.disabled = !note;
        if (!note) {
            titleInput.value = "";
            bodyInput.value = "";
            createdDate.textContent = "Created";
            updatedDate.textContent = "Updated";
            saveStatus.textContent = "Ready";
            renderNoteList(search.value);
            return;
        }
        titleInput.value = note.title || "";
        bodyInput.value = note.content || "";
        createdDate.textContent = "Created: " + formatNoteDate(note.createdAt);
        updatedDate.textContent = "Last edited: " + formatNoteDate(note.updatedAt);
        saveStatus.textContent = "Saved";
        renderNoteList(search.value);
    }

    function createNote() {
        const now = new Date().toISOString();
        const note = {
            id: "note-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
            title: "",
            content: "",
            createdAt: now,
            updatedAt: now
        };
        notesRecords.unshift(note);
        persistNotes();
        selectNote(note);
        titleInput.focus();
    }

    function renderNoteList(query) {
        const normalized = (query || "").trim().toLowerCase();
        const visible = notesRecords.filter(function (note) {
            const haystack = ((note.title || "") + " " + (note.content || "")).toLowerCase();
            return !normalized || haystack.includes(normalized);
        }).sort(function (a, b) {
            return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
        });

        noteList.replaceChildren();
        if (visible.length === 0) {
            noteList.appendChild(createElement("p", "notes-empty", normalized ? "No matching notes." : "No notes yet."));
            return;
        }

        visible.forEach(function (note) {
            const item = createElement("button", "notes-list-item" + (note.id === selectedId ? " is-selected" : ""));
            item.type = "button";
            item.dataset.noteId = note.id;
            item.setAttribute("role", "listitem");
            const title = createElement("strong", "", (note.title || "").trim() || "Untitled note");
            const previewText = (note.content || "").replace(/\s+/g, " ").trim();
            const preview = createElement("span", "notes-list-preview", previewText || "Empty note");
            const date = createElement("small", "", formatNoteDate(note.updatedAt));
            item.append(title, preview, date);
            item.addEventListener("click", function () {
                selectNote(note);
            });
            noteList.appendChild(item);
        });
    }

    newButton.addEventListener("click", createNote);
    search.addEventListener("input", function () {
        renderNoteList(search.value);
    });
    titleInput.addEventListener("input", function () {
        updateNoteFromEditor("title", titleInput.value);
    });
    bodyInput.addEventListener("input", function () {
        updateNoteFromEditor("content", bodyInput.value);
    });
    deleteButton.addEventListener("click", function () {
        const note = notesRecords.find(function (item) { return item.id === selectedId; });
        if (!note) {
            return;
        }
        if (!window.confirm("Delete this note? This cannot be undone.")) {
            return;
        }
        const index = notesRecords.findIndex(function (item) { return item.id === selectedId; });
        if (index >= 0) {
            notesRecords.splice(index, 1);
        }
        persistNotes();
        selectNote(notesRecords[0] || null);
    });

    renderNoteList("");
    if (notesRecords.length > 0) {
        selectNote(notesRecords.slice().sort(function (a, b) {
            return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
        })[0]);
    } else {
        selectNote(null);
    }
    return content;
}

function makeFilesContent() {
    const content = createElement("div", "files-app-content");
    content.append(
        createElement("p", "app-kicker", "My Files"),
        createElement("h2", "", "Workspace files"),
        createElement("p", "", "Browse projects, organise your coursework, review learning resources or use safe workspace commands.")
    );

    const tabs = createElement("div", "workspace-tabs");
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", "Workspace file categories");
    [
        { id: "projects", title: "Projects" },
        { id: "coursework", title: "Coursework" },
        { id: "resources", title: "Resources" },
        { id: "commands", title: "Commands" }
    ].forEach(function (view, index) {
        const button = createElement("button", "workspace-tab" + (index === 0 ? " is-active" : ""), view.title);
        button.type = "button";
        button.dataset.filesView = view.id;
        button.setAttribute("aria-pressed", String(index === 0));
        tabs.appendChild(button);
    });
    const viewContent = createElement("section", "workspace-view-content");
    viewContent.dataset.filesContent = "true";
    content.append(tabs, viewContent);
    renderFilesView(viewContent, "projects");
    return content;
}

function makeContactContent() {
    const content = createElement("div", "contact-app-content");
    content.append(
        createElement("p", "app-kicker", "Contact"),
        createElement("h2", "", "Let’s connect"),
        createElement("p", "", "Choose the channel that works best for you. I look forward to hearing from you.")
    );
    const grid = createElement("div", "contact-grid");
    const contacts = [
        { title: "Email", value: "samuelojooladipupo@gmail.com", href: "mailto:samuelojooladipupo@gmail.com", icon: "bi-envelope", external: false },
        { title: "WhatsApp", value: "+234 816 793 5322", href: "https://wa.me/2348167935322?text=Hello%20Samuel%2C%20I%20found%20your%20JS%20Journal%20and%20would%20like%20to%20connect.", icon: "bi-whatsapp", external: true },
        { title: "LinkedIn", value: "Samuel O. Ojo", href: "https://ng.linkedin.com/in/samuel-ojo-679orchid", icon: "bi-linkedin", external: true },
        { title: "GitHub", value: "github.com/samuelojo679", href: "https://github.com/samuelojo679", icon: "bi-github", external: true },
        { title: "X", value: "x.com/samorchid02", href: "https://x.com/samorchid02?s=1", icon: "bi-twitter-x", external: true }
    ];

    contacts.forEach(function (contact) {
        const link = createElement("a", "contact-link");
        link.href = contact.href;
        if (contact.external) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                embedUrlInWindow(link, contact.href, contact.title);
            });
        }
        const label = createElement("span");
        label.append(createElement("strong", "", contact.title), createElement("small", "", contact.value));
        link.append(
            createIcon(contact.icon),
            label
        );
        grid.appendChild(link);
    });
    content.appendChild(grid);
    return content;
}

function makeSettingsContent() {
    const content = createElement("div", "settings-app-content");
    content.append(
        createElement("p", "app-kicker", "Settings"),
        createElement("h2", "", "Appearance"),
        createElement("p", "", "Choose a theme for the lock screen, desktop, taskbar, Start menu and application windows.")
    );
    const choices = createElement("div", "settings-group");
    [
        { theme: "light", title: "Light", detail: "Warm surfaces and charcoal text", icon: "bi-sun" },
        { theme: "dark", title: "Dark", detail: "Deep surfaces and soft text", icon: "bi-moon-stars" }
    ].forEach(function (choice) {
        const button = createElement("button", "theme-choice");
        button.type = "button";
        button.dataset.themeChoice = choice.theme;
        button.setAttribute("aria-pressed", "false");
        button.append(createIcon(choice.icon), createElement("strong", "", choice.title), createElement("small", "", choice.detail));
        choices.appendChild(button);
    });
    content.appendChild(choices);

    const workspaceSection = createElement("section", "settings-admin-section");
    workspaceSection.append(
        createElement("h3", "", "Workspace management"),
        createElement("p", "", "Manage projects, assignments and workspace content.")
    );
    const manageWorkspaceLink = createElement("a", "settings-admin-link", "Manage Workspace");
    manageWorkspaceLink.href = "admin.html";
    manageWorkspaceLink.appendChild(createIcon("bi-arrow-right"));
    workspaceSection.appendChild(manageWorkspaceLink);
    content.appendChild(workspaceSection);

    return content;
}

function createWindowContent(appId) {
    if (projects[appId]) {
        return makeProjectContent(projects[appId]);
    }
    if (appId === "notes") {
        return makeNotesContent();
    }
    if (appId === "journal") {
        return makeJournalContent();
    }
    if (appId === "github") {
        return makeGithubContent();
    }
    if (appId === "recycle") {
        return makeRecycleContent();
    }
    if (appId === "about") {
        return makeAboutContent();
    }
    if (appId === "files") {
        return makeFilesContent();
    }
    if (appId === "contact") {
        return makeContactContent();
    }
    if (appId === "settings") {
        return makeSettingsContent();
    }
    throw new Error("No application content is registered for " + appId + ".");
}

function embedUrlInWindow(trigger, url, title) {
    const windowElement = trigger.closest(".app-window");
    const content = windowElement && windowElement.querySelector(".window-content");
    if (!content) {
        window.location.href = url;
        return;
    }

    const appId = windowElement.dataset.windowApp;
    content.replaceChildren();
    content.classList.add("window-content-embedded");

    const toolbar = createElement("div", "embedded-window-toolbar");
    const backButton = createElement("button", "secondary-button", "Back");
    backButton.type = "button";
    backButton.appendChild(createIcon("bi-arrow-left"));
    toolbar.append(createElement("strong", "", title), backButton);

    const frame = document.createElement("iframe");
    frame.className = "embedded-window-frame";
    frame.title = title;
    frame.src = url;
    frame.loading = "eager";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.setAttribute("allowfullscreen", "");

    backButton.addEventListener("click", function () {
        content.classList.remove("window-content-embedded");
        content.replaceChildren(createWindowContent(appId));
    });

    content.append(toolbar, frame);
}

function createWindow(app) {
    const windowElement = createElement("section", "app-window");
    windowElement.dataset.windowApp = app.id;
    windowElement.setAttribute("role", "dialog");
    windowElement.setAttribute("aria-modal", "false");

    const titlebar = createElement("header", "window-titlebar");
    titlebar.tabIndex = -1;
    const title = createElement("span", "window-title");
    title.append(createAppImage(app, "app-icon-image window-title-icon"), createElement("span", "window-title-text", app.title));
    const controls = createElement("div", "window-controls");
    const titleId = "window-title-" + app.id;
    title.id = titleId;
    windowElement.setAttribute("aria-labelledby", titleId);

    [
        { action: "minimize", label: "Minimize " + app.title, icon: "bi-dash-lg" },
        { action: "maximize", label: "Maximize " + app.title, icon: "bi-square" },
        { action: "close", label: "Close " + app.title, icon: "bi-x-lg", close: true }
    ].forEach(function (control) {
        const button = createElement("button", "window-control" + (control.close ? " window-control-close" : ""));
        button.type = "button";
        button.dataset.windowAction = control.action;
        button.setAttribute("aria-label", control.label);
        button.appendChild(createIcon(control.icon));
        controls.appendChild(button);
    });

    titlebar.append(title, controls);
    const content = createElement("div", "window-content");
    content.appendChild(createWindowContent(app.id));
    const resizeHandle = createElement("button", "window-resize-handle");
    resizeHandle.type = "button";
    resizeHandle.setAttribute("aria-label", "Resize " + app.title + " window");
    resizeHandle.title = "Resize window";
    resizeHandle.appendChild(createIcon("bi-chevron-expand"));
    windowElement.append(titlebar, content, resizeHandle);

    return {
        element: windowElement,
        titlebar: titlebar,
        resizeHandle: resizeHandle,
        app: app,
        minimized: false,
        maximized: false,
        snapped: null,
        geometry: null
    };
}

function createTaskbarButton(app) {
    const button = createElement("button", "taskbar-window");
    button.type = "button";
    button.dataset.taskbarApp = app.id;
    button.setAttribute("aria-label", app.title);
    button.setAttribute("aria-pressed", "false");
    button.append(createAppImage(app, "app-icon-image taskbar-app-icon"), createElement("span", "taskbar-window-label", app.title));
    return button;
}

function positionNewWindow(windowElement) {
    const layerWidth = windowLayer.clientWidth;
    const layerHeight = windowLayer.clientHeight;
    if (window.innerWidth <= 560) {
        windowElement.classList.add("is-mobile-fullscreen");
        windowElement.style.left = "";
        windowElement.style.top = "";
        windowElement.style.width = "";
        windowElement.style.height = "";
        return;
    }

    const width = Math.min(790, Math.max(0, layerWidth - 24));
    const height = Math.min(640, Math.max(0, layerHeight - 24));
    const openCount = windows.size;
    const left = Math.max(8, Math.min(Math.round((layerWidth - width) / 2) + (openCount % 4) * 24, layerWidth - width - 8));
    const top = Math.max(8, Math.min(30 + (openCount % 4) * 22, layerHeight - height - 8));
    windowElement.style.left = left + "px";
    windowElement.style.top = top + "px";
}

function bringToFront(record) {
    if (record.minimized) {
        restoreWindow(record);
    }
    nextWindowZ += 1;
    record.element.style.zIndex = String(nextWindowZ);
    activeWindowId = record.app.id;
    updateTaskbarButtons();
}

function updateTaskbarButtons() {
    runningWindows.querySelectorAll("[data-taskbar-app]").forEach(function (button) {
        const record = windows.get(button.dataset.taskbarApp);
        const active = Boolean(record && !record.minimized && record.app.id === activeWindowId);
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    if (!appSwitcher.hidden) {
        renderAppSwitcher();
    }
}

function renderAppSwitcher() {
    appSwitcherList.replaceChildren();
    const records = Array.from(windows.values()).sort(function (a, b) {
        return Number(b.element.style.zIndex) - Number(a.element.style.zIndex);
    });
    records.forEach(function (record, index) {
        const button = createElement("button", "app-switcher-item");
        button.type = "button";
        button.dataset.switcherApp = record.app.id;
        button.classList.toggle("is-selected", index === appSwitcherIndex);
        button.append(
            createAppImage(record.app, "app-switcher-icon"),
            createElement("span", "", record.app.title)
        );
        appSwitcherList.appendChild(button);
    });
    return records;
}

function showAppSwitcher(reverse) {
    if (windows.size === 0) {
        return;
    }
    const records = renderAppSwitcher();
    const activeIndex = records.findIndex(function (record) { return record.app.id === activeWindowId; });
    if (appSwitcher.hidden) {
        appSwitcherIndex = activeIndex === -1
            ? 0
            : (activeIndex + (reverse ? -1 : 1) + records.length) % records.length;
        appSwitcher.hidden = false;
        appSwitcher.inert = false;
    } else {
        appSwitcherIndex = (appSwitcherIndex + (reverse ? -1 : 1) + records.length) % records.length;
    }
    renderAppSwitcher();
}

function closeAppSwitcher(activateSelection) {
    if (appSwitcher.hidden) {
        return;
    }
    const records = Array.from(windows.values()).sort(function (a, b) {
        return Number(b.element.style.zIndex) - Number(a.element.style.zIndex);
    });
    const selected = records[appSwitcherIndex];
    appSwitcher.hidden = true;
    appSwitcher.inert = true;
    appSwitcherIndex = -1;
    if (activateSelection && selected) {
        bringToFront(selected);
        focusWindow(selected);
    }
}

function focusWindow(record) {
    window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
            if (!record.minimized && record.element.isConnected && !record.element.closest("[inert]")) {
                record.titlebar.focus();
            }
        });
    });
}

function rememberRecentApp(appId) {
    const index = recentlyUsedApplicationIds.indexOf(appId);
    if (index !== -1) {
        recentlyUsedApplicationIds.splice(index, 1);
    }
    recentlyUsedApplicationIds.unshift(appId);
    recentlyUsedApplicationIds.splice(4);
    renderRecentlyUsedApps();
}

function openApplication(appId) {
    const app = applications.find(function (item) { return item.id === appId; });
    if (!app) {
        throw new Error("Unknown desktop application: " + appId);
    }
    rememberRecentApp(appId);

    const existing = windows.get(appId);
    if (existing) {
        bringToFront(existing);
        focusWindow(existing);
        return existing;
    }

    const record = createWindow(app);
    positionNewWindow(record.element);
    windowLayer.appendChild(record.element);
    const taskbarButton = createTaskbarButton(app);
    runningWindows.appendChild(taskbarButton);
    record.taskbarButton = taskbarButton;
    windows.set(appId, record);
    bringToFront(record);
    enableWindowInteractions(record);
    focusWindow(record);
    return record;
}

function minimizeWindow(record) {
    record.minimized = true;
    record.element.hidden = true;
    if (activeWindowId === record.app.id) {
        activeWindowId = null;
        const nextRecord = Array.from(windows.values())
            .filter(function (item) { return item !== record && !item.minimized; })
            .sort(function (a, b) {
                return Number(b.element.style.zIndex) - Number(a.element.style.zIndex);
            })[0];
        if (nextRecord) {
            bringToFront(nextRecord);
            focusWindow(nextRecord);
        }
    }
    updateTaskbarButtons();
}

function maximizeWindow(record) {
    if (!record.maximized) {
        record.geometry = {
            left: record.element.style.left,
            top: record.element.style.top,
            width: record.element.style.width,
            height: record.element.style.height,
            snapped: record.snapped
        };
        record.element.classList.remove("is-snapped-left", "is-snapped-right");
        record.snapped = null;
        record.element.classList.add("is-maximized");
        record.element.style.left = "";
        record.element.style.top = "";
        record.element.style.width = "";
        record.element.style.height = "";
        record.maximized = true;
    } else {
        record.element.classList.remove("is-maximized");
        record.maximized = false;
        restoreWindow(record);
        record.element.style.left = record.geometry.left;
        record.element.style.top = record.geometry.top;
        record.element.style.width = record.geometry.width;
        record.element.style.height = record.geometry.height;
        record.snapped = record.geometry.snapped;
        if (record.snapped) {
            record.element.classList.add("is-snapped-" + record.snapped);
        }
    }

    const button = record.element.querySelector('[data-window-action="maximize"]');
    button.setAttribute("aria-label", (record.maximized ? "Restore " : "Maximize ") + record.app.title);
    button.firstElementChild.className = "bi " + (record.maximized ? "bi-copy" : "bi-square");
    bringToFront(record);
}

function restoreWindow(record) {
    record.minimized = false;
    record.element.hidden = false;
}

function closeWindow(record) {
    const wasActive = activeWindowId === record.app.id;
    record.element.remove();
    record.taskbarButton.remove();
    windows.delete(record.app.id);
    if (wasActive) {
        activeWindowId = null;
        const remaining = Array.from(windows.values())
            .filter(function (item) { return !item.minimized; })
            .sort(function (a, b) {
                return Number(b.element.style.zIndex) - Number(a.element.style.zIndex);
            })[0];
        if (remaining) {
            bringToFront(remaining);
            focusWindow(remaining);
        } else {
            focusAfterTransition(desktopIcons.querySelector("[data-app]"));
        }
    }
    updateTaskbarButtons();
}

function enableWindowInteractions(record) {
    const titlebar = record.titlebar;
    const resizeHandle = record.resizeHandle;
    let dragState = null;
    let resizeState = null;

    record.element.addEventListener("pointerdown", function () {
        bringToFront(record);
    });

    titlebar.addEventListener("dblclick", function (event) {
        if (!event.target.closest(".window-controls")) {
            maximizeWindow(record);
        }
    });

    titlebar.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 || event.target.closest(".window-controls") || record.maximized) {
            return;
        }
        const rect = record.element.getBoundingClientRect();
        dragState = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            left: rect.left,
            top: rect.top,
            moved: false
        };
        titlebar.setPointerCapture(event.pointerId);
    });

    titlebar.addEventListener("pointermove", function (event) {
        if (!dragState || dragState.pointerId !== event.pointerId) {
            return;
        }
        const maxLeft = Math.max(0, windowLayer.clientWidth - 120);
        const maxTop = Math.max(0, windowLayer.clientHeight - 48);
        const left = Math.max(0, Math.min(dragState.left + event.clientX - dragState.startX, maxLeft));
        const top = Math.max(0, Math.min(dragState.top + event.clientY - dragState.startY, maxTop));
        dragState.moved = dragState.moved || Math.abs(event.clientX - dragState.startX) > 3 || Math.abs(event.clientY - dragState.startY) > 3;
        record.element.style.left = left + "px";
        record.element.style.top = top + "px";
    });

    titlebar.addEventListener("pointerup", function (event) {
        if (dragState && dragState.moved) {
            snapWindow(record, event.clientX, event.clientY);
        }
        dragState = null;
    });

    titlebar.addEventListener("pointercancel", function () {
        dragState = null;
    });

    resizeHandle.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 || record.maximized || record.snapped || window.innerWidth <= 560) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        const rect = record.element.getBoundingClientRect();
        resizeState = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            width: rect.width,
            height: rect.height,
            left: rect.left,
            top: rect.top
        };
        resizeHandle.setPointerCapture(event.pointerId);
    });

    resizeHandle.addEventListener("pointermove", function (event) {
        if (!resizeState || resizeState.pointerId !== event.pointerId) {
            return;
        }
        const maxWidth = Math.max(290, windowLayer.clientWidth - resizeState.left);
        const maxHeight = Math.max(220, windowLayer.clientHeight - resizeState.top);
        const width = Math.min(maxWidth, Math.max(290, resizeState.width + event.clientX - resizeState.startX));
        const height = Math.min(maxHeight, Math.max(220, resizeState.height + event.clientY - resizeState.startY));
        record.element.style.width = width + "px";
        record.element.style.height = height + "px";
    });

    resizeHandle.addEventListener("pointerup", function () {
        resizeState = null;
    });

    resizeHandle.addEventListener("pointercancel", function () {
        resizeState = null;
    });

    resizeHandle.addEventListener("keydown", function (event) {
        const directions = {
            ArrowRight: [1, 0],
            ArrowLeft: [-1, 0],
            ArrowDown: [0, 1],
            ArrowUp: [0, -1]
        };
        const direction = directions[event.key];
        if (!direction || record.maximized || record.snapped) {
            return;
        }
        event.preventDefault();
        const step = event.shiftKey ? 30 : 10;
        const rect = record.element.getBoundingClientRect();
        const width = Math.max(290, Math.min(windowLayer.clientWidth - rect.left, rect.width + direction[0] * step));
        const height = Math.max(220, Math.min(windowLayer.clientHeight - rect.top, rect.height + direction[1] * step));
        record.element.style.width = width + "px";
        record.element.style.height = height + "px";
    });
}

function snapWindow(record, clientX, clientY) {
    if (window.innerWidth <= 560) {
        return;
    }
    const bounds = windowLayer.getBoundingClientRect();
    if (clientY <= bounds.top + 16) {
        maximizeWindow(record);
        return;
    }
    const side = clientX <= bounds.left + 16 ? "left" : clientX >= bounds.right - 16 ? "right" : null;
    if (!side || record.maximized) {
        return;
    }
    if (!record.snapped) {
        record.geometry = {
            left: record.element.style.left,
            top: record.element.style.top,
            width: record.element.style.width,
            height: record.element.style.height,
            snapped: null
        };
    }
    record.element.classList.remove("is-snapped-left", "is-snapped-right");
    record.element.classList.add("is-snapped-" + side);
    record.element.style.left = "";
    record.element.style.top = "";
    record.element.style.width = "";
    record.element.style.height = "";
    record.snapped = side;
    bringToFront(record);
}

function reflowWindows() {
    const mobile = window.innerWidth <= 560;
    windows.forEach(function (record) {
        const wasMobile = record.element.classList.contains("is-mobile-fullscreen");
        record.element.classList.toggle("is-mobile-fullscreen", mobile);
        if (mobile) {
            record.element.style.left = "";
            record.element.style.top = "";
            record.element.style.width = "";
            record.element.style.height = "";
            return;
        }
        if (wasMobile) {
            record.element.style.left = "";
            record.element.style.top = "";
            record.element.style.width = "";
            record.element.style.height = "";
            if (!record.maximized && !record.snapped) {
                positionNewWindow(record.element);
            }
        }
        if (record.maximized || record.snapped) {
            return;
        }
        const rect = record.element.getBoundingClientRect();
        const left = Math.max(0, Math.min(rect.left, windowLayer.clientWidth - 120));
        const top = Math.max(0, Math.min(rect.top, windowLayer.clientHeight - 48));
        record.element.style.left = left + "px";
        record.element.style.top = top + "px";
    });
}

function toggleStartMenu(forceOpen) {
    const shouldOpen = forceOpen === undefined ? startMenu.hidden : forceOpen;
    if (shouldOpen) {
        closeDesktopPanels();
        closeAppSwitcher(false);
    }
    startMenu.hidden = !shouldOpen;
    startMenu.inert = !shouldOpen;
    startButton.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) {
        window.requestAnimationFrame(function () {
            startSearch.focus();
        });
    } else if (document.activeElement && startMenu.contains(document.activeElement)) {
        startButton.focus();
    }
}

function closeStartMenu() {
    if (!startMenu.hidden) {
        toggleStartMenu(false);
    }
    if (startSearch.value) {
        startSearch.value = "";
        updateStartSearch();
    }
}

function updateThemeButtons() {
    document.querySelectorAll("[data-theme-choice]").forEach(function (button) {
        const active = button.dataset.themeChoice === document.body.dataset.theme;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}

function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") {
        throw new Error("Unsupported desktop theme: " + theme);
    }
    document.body.dataset.theme = theme;
    document.querySelectorAll("[data-theme-choice]").forEach(function (button) {
        const active = button.dataset.themeChoice === theme;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}

desktopIcons.addEventListener("dblclick", function (event) {
    const button = event.target.closest("[data-app]");
    if (button) {
        event.preventDefault();
        openApplication(button.dataset.app);
    }
});
desktopIcons.addEventListener("keydown", moveDesktopFocus);

startButton.addEventListener("click", function () {
    toggleStartMenu();
});
taskbarSearch.addEventListener("click", function () {
    toggleStartMenu(true);
    startSearch.focus();
});
startSearch.addEventListener("input", updateStartSearch);

function handleAppShortcutClick(event) {
    const button = event.target.closest("[data-app]");
    if (!button) {
        return;
    }
    if (button.closest("#start-menu")) {
        closeStartMenu();
    }
    openApplication(button.dataset.app);
}

startMenuPinned.addEventListener("click", handleAppShortcutClick);
startRecentApps.addEventListener("click", handleAppShortcutClick);
startSearchResults.addEventListener("click", handleAppShortcutClick);
taskbarPinned.addEventListener("click", handleAppShortcutClick);

trayButton.addEventListener("click", function () {
    toggleDesktopPanel(trayPanel, trayButton);
});
wifiToggle.addEventListener("click", function () {
    wifiEnabled = !wifiEnabled;
    updateQuickSettings();
    addDesktopNotification("Network setting changed", wifiEnabled ? "Wi-Fi is on." : "Wi-Fi is off.");
});
volumeLevel.addEventListener("input", updateQuickSettings);
volumeMute.addEventListener("click", function () {
    volumeMuted = !volumeMuted;
    updateQuickSettings();
    addDesktopNotification("Sound setting changed", volumeMuted ? "Sound is muted." : "Sound is unmuted.");
});

notificationsButton.addEventListener("click", function () {
    toggleDesktopPanel(notificationPanel, notificationsButton);
});
clearNotifications.addEventListener("click", function () {
    desktopNotifications.length = 0;
    renderNotifications();
});
calendarButton.addEventListener("click", function () {
    toggleDesktopPanel(calendarPanel, calendarButton);
});
calendarPanel.addEventListener("click", function (event) {
    const monthButton = event.target.closest("[data-calendar-change]");
    if (monthButton) {
        calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + Number(monthButton.dataset.calendarChange), 1);
        renderCalendar();
        return;
    }
    const dayButton = event.target.closest("[data-calendar-date]");
    if (dayButton) {
        selectedCalendarDate = dayButton.dataset.calendarDate;
        renderCalendar();
    }
});

unlockButton.addEventListener("click", unlockDesktop);
lockButton.addEventListener("click", lockDesktop);
startLockButton.addEventListener("click", lockDesktop);

lockScreen.addEventListener("dblclick", function (event) {
    if (!event.target.closest("button, a")) {
        unlockDesktop();
    }
});

let lastLockTapAt = 0;
lockScreen.addEventListener("pointerup", function (event) {
    if (event.pointerType !== "touch" || event.target.closest("button, a")) {
        return;
    }

    const now = Date.now();
    if (now - lastLockTapAt < 420) {
        unlockDesktop();
    }
    lastLockTapAt = now;
});

windowLayer.addEventListener("click", function (event) {
    const control = event.target.closest("[data-window-action]");
    if (control) {
        const record = windows.get(control.closest(".app-window").dataset.windowApp);
        if (!record) {
            return;
        }
        if (control.dataset.windowAction === "minimize") {
            minimizeWindow(record);
        } else if (control.dataset.windowAction === "maximize") {
            maximizeWindow(record);
        } else if (control.dataset.windowAction === "close") {
            closeWindow(record);
        }
        return;
    }

    const openButton = event.target.closest("[data-open-app]");
    if (openButton) {
        openApplication(openButton.dataset.openApp);
        return;
    }

    const themeButton = event.target.closest("[data-theme-choice]");
    if (themeButton) {
        setTheme(themeButton.dataset.themeChoice);
    }
});

windowLayer.addEventListener("submit", function (event) {
    const form = event.target.closest("form[data-journal-form]");
    if (!form) {
        return;
    }
    event.preventDefault();

    const titleInput = form.querySelector("#journal-title");
    const notesInput = form.querySelector("#journal-notes");
    titleInput.setCustomValidity(titleInput.value.trim() ? "" : "Enter a title.");
    notesInput.setCustomValidity(notesInput.value.trim() ? "" : "Enter some notes.");
    if (!form.reportValidity()) {
        return;
    }

    const now = new Date().toISOString();
    journalEntries.unshift({
        id: "journal-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        title: titleInput.value.trim(),
        category: form.querySelector("#journal-category").value,
        notes: notesInput.value.trim(),
        date: form.querySelector("#journal-date").value,
        createdAt: now
    });
    writeStoredJson(storageKeys.journal, journalEntries);
    form.reset();
    renderJournalEntries(form.closest(".window-content"));
});

runningWindows.addEventListener("click", function (event) {
    const button = event.target.closest("[data-taskbar-app]");
    if (!button) {
        return;
    }
    const record = windows.get(button.dataset.taskbarApp);
    if (!record) {
        return;
    }
    if (record.app.id === activeWindowId && !record.minimized) {
        minimizeWindow(record);
    } else {
        bringToFront(record);
        focusWindow(record);
    }
});

appSwitcherList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-switcher-app]");
    if (!button) {
        return;
    }
    const record = windows.get(button.dataset.switcherApp);
    closeAppSwitcher(false);
    if (record) {
        bringToFront(record);
        focusWindow(record);
    }
});

document.addEventListener("pointerdown", function (event) {
    if (!startMenu.hidden && !startMenu.contains(event.target) && !startButton.contains(event.target) && !taskbarSearch.contains(event.target)) {
        closeStartMenu();
    }
    const panels = [
        [trayPanel, trayButton],
        [notificationPanel, notificationsButton],
        [calendarPanel, calendarButton]
    ];
    const clickedInsidePanel = panels.some(function (item) {
        return !item[0].hidden && (item[0].contains(event.target) || item[1].contains(event.target));
    });
    if (!clickedInsidePanel) {
        closeDesktopPanels();
    }
    if (!appSwitcher.hidden && !appSwitcher.contains(event.target)) {
        closeAppSwitcher(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.altKey && event.key === "Tab") {
        event.preventDefault();
        showAppSwitcher(event.shiftKey);
        return;
    }
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "f") {
        event.preventDefault();
        closeAppSwitcher(false);
        toggleStartMenu(true);
        startSearch.focus();
        return;
    }
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === "l") {
        event.preventDefault();
        lockDesktop();
        return;
    }
    if (event.key === "Escape") {
        if (!appSwitcher.hidden) {
            closeAppSwitcher(false);
        } else if (!startMenu.hidden) {
            closeStartMenu();
        } else if ([trayPanel, notificationPanel, calendarPanel].some(function (panel) { return !panel.hidden; })) {
            closeDesktopPanels();
        } else if (document.body.classList.contains("is-unlocked")) {
            lockDesktop();
        }
    }
});

document.addEventListener("keyup", function (event) {
    if (event.key === "Alt" && !appSwitcher.hidden) {
        closeAppSwitcher(true);
    }
});

window.addEventListener("resize", reflowWindows);

let deferredInstallPrompt = null;

function createPwaStatus(message, actionLabel, action) {
    let status = document.querySelector(".pwa-status");
    if (!status) {
        status = createElement("div", "pwa-status");
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        document.body.appendChild(status);
    }
    status.replaceChildren(createElement("span", "", message));
    if (actionLabel && typeof action === "function") {
        const button = createElement("button", "pwa-status-action", actionLabel);
        button.type = "button";
        button.addEventListener("click", action);
        status.appendChild(button);
    }
    status.hidden = false;
    return status;
}

function requestAppInstall() {
    closeStartMenu();
    if (deferredInstallPrompt) {
        const status = document.querySelector(".pwa-status");
        if (status) {
            status.hidden = true;
        }
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(function () {
            deferredInstallPrompt = null;
        });
        return;
    }

    if (isAppleMobile) {
        if (unlockHint) {
            unlockHint.textContent = "Install: tap Share, then Add to Home Screen.";
        }
        const status = document.querySelector(".pwa-status");
        if (status) {
            status.hidden = true;
        }
        return;
    }

    createPwaStatus("Open Chrome menu (⋮), then choose Install app or Add to Home screen.");
}

window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (startInstallButton) {
        startInstallButton.hidden = false;
    }
    if (lockInstallButton) {
        lockInstallButton.hidden = false;
    }
    createPwaStatus("Install ORCHIDEV on this device.", "Install", function () {
        const status = document.querySelector(".pwa-status");
        if (status) {
            status.hidden = true;
        }
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(function () {
            deferredInstallPrompt = null;
        });
    });
});

window.addEventListener("appinstalled", function () {
    deferredInstallPrompt = null;
    if (startInstallButton) {
        startInstallButton.hidden = true;
    }
    if (lockInstallButton) {
        lockInstallButton.hidden = true;
    }
    const status = document.querySelector(".pwa-status");
    if (status) {
        status.hidden = true;
    }
});

window.addEventListener("offline", function () {
    if (!document.body.classList.contains("is-unlocked")) {
        createPwaStatus("You are offline. Locally saved data remains available.");
    }
});

window.addEventListener("online", function () {
    const status = document.querySelector(".pwa-status");
    if (status) {
        status.hidden = true;
    }
});

if (!navigator.onLine) {
    createPwaStatus("You are offline. Locally saved data remains available.");
}

const isAppleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

if (startInstallButton) {
    startInstallButton.hidden = window.navigator.standalone === true ||
        (window.matchMedia("(display-mode: standalone)").matches);
    startInstallButton.addEventListener("click", requestAppInstall);
}

if (lockInstallButton) {
    lockInstallButton.hidden = window.navigator.standalone === true ||
        (window.matchMedia("(display-mode: standalone)").matches);
    lockInstallButton.addEventListener("click", requestAppInstall);
}

if (isAppleMobile && !window.navigator.standalone) {
    if (unlockHint) {
        unlockHint.textContent = "Installation: tap Share, then Add to Home Screen.";
    }
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js").then(function (registration) {
            if (registration.waiting) {
                createPwaStatus("A workspace update is ready.", "Update", function () {
                    registration.waiting.postMessage({ type: "SKIP_WAITING" });
                });
            }
            registration.addEventListener("updatefound", function () {
                const worker = registration.installing;
                if (!worker) {
                    return;
                }
                worker.addEventListener("statechange", function () {
                    if (worker.state === "installed" && navigator.serviceWorker.controller) {
                        createPwaStatus("A workspace update is ready.", "Update", function () {
                            worker.postMessage({ type: "SKIP_WAITING" });
                        });
                    }
                });
            });
        }).catch(function (error) {
            console.warn("ORCHIDEV service worker registration failed:", error);
        });
    });

    let hasController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (hasController) {
            window.location.reload();
        }
        hasController = true;
    });
}

updateLocalDateTime();
window.setInterval(updateLocalDateTime, 15000);
renderDesktopApps();
startPublishedProjectSync();
updateQuickSettings();
renderCalendar();
renderNotifications();
updateThemeButtons();

if (document.activeElement === document.body) {
    unlockButton.focus();
}
