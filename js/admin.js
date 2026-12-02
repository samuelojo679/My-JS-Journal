const ADMIN_USER_ID = "ba995cfb-1a46-4d5b-b0f2-3cb388951737";

const loginScreen = document.querySelector("#login-screen");
const dashboard = document.querySelector("#admin-dashboard");
const loginForm = document.querySelector("#admin-login-form");
const loginMessage = document.querySelector("#login-message");
const loginSubmit = document.querySelector("#login-submit");
const emailInput = document.querySelector("#admin-email-input");
const passwordInput = document.querySelector("#admin-password-input");
const accountEmail = document.querySelector("#admin-account-email");
const dashboardNotice = document.querySelector("#dashboard-notice");
const projectsManager = document.querySelector("#projects-manager");
const projectsFeedback = document.querySelector("#content-feedback");
const projectsList = document.querySelector("#content-list");
const projectsEmpty = document.querySelector("#content-empty");
const contentTypeFilter = document.querySelector("#content-type-filter");
const contentStatusFilter = document.querySelector("#content-status-filter");
const contentFormType = document.querySelector("#content-form-type");
const contentFormNote = document.querySelector("#content-form-note");
const contentTitleLabel = document.querySelector("#content-title-label");
const contentDescriptionLabel = document.querySelector("#content-description-label");
const contentBodyLabel = document.querySelector("#content-body-label");
const contentEmptyTitle = document.querySelector("#content-empty-title");
const contentEmptyDescription = document.querySelector("#content-empty-description");
const projectFormPanel = document.querySelector("#project-form-panel");
const projectForm = document.querySelector("#project-form");
const projectFormHeading = document.querySelector("#project-form-heading");
const projectRecordId = document.querySelector("#project-record-id");
const projectFormFeedback = document.querySelector("#project-form-feedback");
const projectIconFileInput = document.querySelector("#project-icon-file");
const projectIconPreviewImage = document.querySelector("#project-icon-preview-image");
const projectIconPreviewEmpty = document.querySelector("#project-icon-preview-empty");
const projectIconFeedback = document.querySelector("#project-icon-feedback");
const saveProjectButton = document.querySelector("#save-project-button");
const cancelProjectButton = document.querySelector("#cancel-project-button");
const sectionTitle = document.querySelector("#section-title");
const navigationLinks = [...document.querySelectorAll(".admin-nav-link")];
const contentPanels = [...document.querySelectorAll("[data-section-panel]")];
const sectionNames = {
    overview: "Overview",
    content: "Content Management"
};
const PRIVATE_ICON_BUCKET = "orchidev-icons-private";
const PROJECT_ICON_MAX_BYTES = 2 * 1024 * 1024;
const PROJECT_ICON_FORMATS = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp"
};

let supabase;
let rejectedUserId = null;
let authenticatedAdminId = null;
let projectLoadSequence = 0;
let projectPrivateIconPath = null;
let projectIconPreviewUrl = null;
let selectedProjectIconUrl = null;
let selectedProjectIconFile = null;
let projectIconPreviewSequence = 0;
let projectIconValidationPromise = Promise.resolve();

function setLoginMessage(message, state = "error") {
    loginMessage.textContent = message;
    loginMessage.dataset.state = state;
}

function showLogin(message = "", state = "error") {
    authenticatedAdminId = null;
    projectLoadSequence += 1;
    projectsList.replaceChildren();
    projectsList.hidden = true;
    projectsEmpty.hidden = true;
    setProjectFeedback("");
    resetProjectForm();
    projectFormPanel.hidden = true;
    projectsManager.hidden = false;
    loginScreen.hidden = false;
    dashboard.hidden = true;
    dashboardNotice.hidden = true;
    if (message) {
        setLoginMessage(message, state);
    }
}

function showDashboard(session) {
    authenticatedAdminId = session.user.id;
    loginScreen.hidden = true;
    dashboard.hidden = false;
    accountEmail.textContent = session.user.email || "Administrator";
    dashboardNotice.hidden = true;
    setLoginMessage("");
    if (!document.querySelector('[data-section-panel="content"]').hidden) {
        void loadProjects();
    }
}

function showSection(section) {
    if (!Object.hasOwn(sectionNames, section)) {
        return;
    }

    sectionTitle.textContent = sectionNames[section];
    navigationLinks.forEach((link) => {
        const isActive = link.dataset.section === section;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
    contentPanels.forEach((panel) => {
        panel.hidden = panel.dataset.sectionPanel !== section;
    });
    if (section === "content" && projectFormPanel.hidden) {
        void loadProjects();
    }
}

function assertAdministratorSession() {
    if (!supabase || authenticatedAdminId !== ADMIN_USER_ID) {
        throw new Error("Your administrator session is not available. Please sign in again.");
    }
}

function getErrorMessage(error) {
    return error && typeof error.message === "string"
        ? error.message
        : "An unexpected error occurred.";
}

function setProjectFeedback(message, state = "info") {
    projectsFeedback.textContent = message;
    projectsFeedback.dataset.state = state;
    projectsFeedback.hidden = !message;
}

function getContentTypeLabel(contentType) {
    return contentType === "assignment" ? "Assignment" : "Project";
}

function setProjectFormFeedback(message, state = "error") {
    projectFormFeedback.textContent = message;
    projectFormFeedback.dataset.state = state;
    projectFormFeedback.hidden = !message;
}

function setProjectIconFeedback(message, state = "info") {
    projectIconFeedback.textContent = message;
    projectIconFeedback.dataset.state = state;
    projectIconFeedback.hidden = !message;
}

function renderProjectIconPreview(url, alt) {
    projectIconPreviewImage.src = url;
    projectIconPreviewImage.alt = alt;
    projectIconPreviewImage.hidden = false;
    projectIconPreviewEmpty.hidden = true;
}

function renderEmptyProjectIconPreview() {
    projectIconPreviewImage.removeAttribute("src");
    projectIconPreviewImage.hidden = true;
    projectIconPreviewEmpty.textContent = projectPrivateIconPath
        ? "Existing icon preview unavailable"
        : "No icon selected";
    projectIconPreviewEmpty.hidden = false;
}

function revokeProjectIconPreviewUrls() {
    if (projectIconPreviewUrl) {
        URL.revokeObjectURL(projectIconPreviewUrl);
        projectIconPreviewUrl = null;
    }
    if (selectedProjectIconUrl) {
        URL.revokeObjectURL(selectedProjectIconUrl);
        selectedProjectIconUrl = null;
    }
}

function resetProjectIconState() {
    projectIconPreviewSequence += 1;
    projectPrivateIconPath = null;
    selectedProjectIconFile = null;
    projectIconValidationPromise = Promise.resolve();
    projectIconFileInput.value = "";
    revokeProjectIconPreviewUrls();
    renderEmptyProjectIconPreview();
    setProjectIconFeedback("");
}

function getProjectIconFormat(file) {
    if (file.size > PROJECT_ICON_MAX_BYTES) {
        throw new Error("Choose an image no larger than 2 MB.");
    }

    const extension = file.name.split(".").pop().toLowerCase();
    const mimeType = PROJECT_ICON_FORMATS[extension];
    if (!Object.hasOwn(PROJECT_ICON_FORMATS, extension)) {
        throw new Error("Choose a PNG, JPG, JPEG or WebP image.");
    }

    const fileType = file.type.toLowerCase();
    if (fileType && fileType !== mimeType && fileType !== "application/octet-stream") {
        throw new Error("The selected file type does not match its filename.");
    }

    return { extension, mimeType };
}

function waitForImagePreview(url) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = () => reject(new Error("The selected file is not a readable image."));
        image.src = url;
    });
}

async function handleProjectIconFileChange() {
    const file = projectIconFileInput.files[0] || null;
    const previewSequence = ++projectIconPreviewSequence;
    selectedProjectIconFile = null;
    if (selectedProjectIconUrl) {
        URL.revokeObjectURL(selectedProjectIconUrl);
        selectedProjectIconUrl = null;
    }
    renderEmptyProjectIconPreview();
    if (projectIconPreviewUrl) {
        renderProjectIconPreview(projectIconPreviewUrl, "Current private content icon");
    }
    setProjectIconFeedback("");

    if (!file) {
        projectIconValidationPromise = Promise.resolve();
        return;
    }

    let format;
    try {
        format = getProjectIconFormat(file);
    } catch (error) {
        projectIconFileInput.value = "";
        projectIconValidationPromise = Promise.resolve();
        setProjectIconFeedback(getErrorMessage(error), "error");
        return;
    }

    setProjectIconFeedback("Checking image…", "pending");
    const previewUrl = URL.createObjectURL(file);
    projectIconValidationPromise = (async () => {
        try {
            await waitForImagePreview(previewUrl);
            if (
                previewSequence !== projectIconPreviewSequence
                || projectIconFileInput.files[0] !== file
            ) {
                URL.revokeObjectURL(previewUrl);
                return;
            }

            selectedProjectIconUrl = previewUrl;
            selectedProjectIconFile = file;
            renderProjectIconPreview(previewUrl, "Selected content icon preview");
            setProjectIconFeedback("Image ready to upload privately.", "success");
        } catch (error) {
            URL.revokeObjectURL(previewUrl);
            if (previewSequence !== projectIconPreviewSequence) {
                return;
            }
            projectIconFileInput.value = "";
            renderEmptyProjectIconPreview();
            if (projectIconPreviewUrl) {
                renderProjectIconPreview(projectIconPreviewUrl, "Current private content icon");
            }
            setProjectIconFeedback(getErrorMessage(error), "error");
        }
    })();

    await projectIconValidationPromise;
    if (selectedProjectIconFile === file) {
        setProjectIconFeedback(
            `${format.extension.toUpperCase()} image ready. It will remain private.`,
            "success"
        );
    }
}

async function loadExistingProjectIcon(path, projectId) {
    const previewSequence = ++projectIconPreviewSequence;
    setProjectIconFeedback("Loading existing private icon…", "pending");
    const { data, error } = await supabase.storage
        .from(PRIVATE_ICON_BUCKET)
        .download(path);
    if (error) {
        throw error;
    }

    const previewUrl = URL.createObjectURL(data);
    try {
        await waitForImagePreview(previewUrl);
    } catch (error) {
        URL.revokeObjectURL(previewUrl);
        throw error;
    }

    if (
        previewSequence !== projectIconPreviewSequence
        || projectRecordId.value !== projectId
    ) {
        URL.revokeObjectURL(previewUrl);
        return;
    }

    if (projectIconPreviewUrl) {
        URL.revokeObjectURL(projectIconPreviewUrl);
    }
    projectIconPreviewUrl = previewUrl;
    renderProjectIconPreview(previewUrl, "Current private content icon");
    setProjectIconFeedback("");
}

function createUniqueIconFileName(extension) {
    const randomBytes = new Uint8Array(16);
    window.crypto.getRandomValues(randomBytes);
    const uniqueName = Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return `${uniqueName}.${extension}`;
}

function createProjectIconObjectPath(projectId, file) {
    const { extension } = getProjectIconFormat(file);
    return `projects/${projectId}/${createUniqueIconFileName(extension)}`;
}

function createPublishedProjectIconPath(projectId, extension) {
    return `published/${projectId}/${createUniqueIconFileName(extension)}`;
}

function validateVercelDeploymentUrl(value) {
    let url;
    try {
        url = new URL(value);
    } catch {
        throw new Error("Add a valid HTTPS Vercel deployment URL before publishing.");
    }

    const hostname = url.hostname.toLowerCase();
    if (
        url.protocol !== "https:"
        || !hostname.endsWith(".vercel.app")
        || url.username
        || url.password
    ) {
        throw new Error("Add a valid HTTPS Vercel deployment URL ending in .vercel.app before publishing.");
    }
}

function getPrivateProjectIconFormat(path, blob) {
    const filename = path.split("/").pop() || "";
    const extension = filename.split(".").pop().toLowerCase();
    if (!Object.hasOwn(PROJECT_ICON_FORMATS, extension)) {
        throw new Error("The private icon must be a PNG, JPG, JPEG or WebP image.");
    }
    if (blob.size > PROJECT_ICON_MAX_BYTES) {
        throw new Error("The private icon is larger than 2 MB and cannot be published.");
    }

    const mimeType = PROJECT_ICON_FORMATS[extension];
    const blobType = blob.type.toLowerCase();
    if (blobType && blobType !== mimeType && blobType !== "application/octet-stream") {
        throw new Error("The private icon content type does not match its file extension.");
    }

    return { extension, mimeType };
}

function isPublishedIconPathForRecord(path, projectId) {
    const prefix = `published/${projectId}/`;
    if (typeof path !== "string" || !path.startsWith(prefix)) {
        return false;
    }
    const filename = path.slice(prefix.length);
    return /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(filename);
}

function setProjectRowActionsDisabled(button, disabled) {
    const actions = button.closest(".project-list-actions");
    if (!actions) {
        button.disabled = disabled;
        return;
    }
    actions.querySelectorAll("button").forEach((action) => {
        action.disabled = disabled;
    });
}

async function uploadPrivateProjectIcon(projectId, file) {
    const path = createProjectIconObjectPath(projectId, file);
    const { mimeType } = getProjectIconFormat(file);
    const { error } = await supabase.storage
        .from(PRIVATE_ICON_BUCKET)
        .upload(path, file, {
            cacheControl: "3600",
            contentType: mimeType,
            upsert: false
        });
    if (error) {
        throw error;
    }
    return path;
}

async function removePrivateProjectIcon(path) {
    const { error } = await supabase.storage
        .from(PRIVATE_ICON_BUCKET)
        .remove([path]);
    if (error) {
        throw error;
    }
}

function formatProjectUpdatedAt(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return "Unknown date";
    }
    return new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
    }).format(date);
}

function createProjectListItem(project) {
    const item = document.createElement("article");
    item.className = "project-list-item";

    const details = document.createElement("div");
    details.className = "project-list-details";
    const titleRow = document.createElement("div");
    titleRow.className = "project-title-row";
    const title = document.createElement("h3");
    title.textContent = project.title;
    const status = document.createElement("span");
    status.className = "project-status-badge";
    status.dataset.status = project.status;
    status.textContent = project.status;
    titleRow.append(title, status);

    const metadata = document.createElement("div");
    metadata.className = "project-metadata";
    const category = document.createElement("span");
    category.textContent = project.category || "Uncategorized";
    const type = document.createElement("span");
    type.textContent = getContentTypeLabel(project.content_type);
    const updated = document.createElement("span");
    const updatedTime = document.createElement("time");
    updatedTime.dateTime = project.updated_at;
    updatedTime.textContent = formatProjectUpdatedAt(project.updated_at);
    updated.append("Updated ", updatedTime);
    metadata.append(type, category, updated);
    details.append(titleRow, metadata);

    const actions = document.createElement("div");
    actions.className = "project-list-actions";
    const editButton = document.createElement("button");
    editButton.className = "project-action-button";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
        void editProject(project.id, project.content_type, editButton);
    });
    const deleteButton = document.createElement("button");
    deleteButton.className = "project-action-button is-danger";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
        void deleteProject(project, deleteButton);
    });
    actions.append(editButton);
    if (project.status === "draft" && project.visibility === "private") {
        const publishButton = document.createElement("button");
        publishButton.className = "project-action-button is-publish";
        publishButton.type = "button";
        publishButton.textContent = "Publish";
        publishButton.addEventListener("click", () => {
            void publishProject(project.id, project.content_type, project.title, publishButton);
        });
        actions.append(publishButton);
    } else if (project.status === "published" && project.visibility === "public") {
        const unpublishButton = document.createElement("button");
        unpublishButton.className = "project-action-button is-unpublish";
        unpublishButton.type = "button";
        unpublishButton.textContent = "Unpublish";
        unpublishButton.addEventListener("click", () => {
            void unpublishProject(project.id, project.content_type, project.title, unpublishButton);
        });
        actions.append(unpublishButton);
    }
    actions.append(deleteButton);

    item.append(details, actions);
    return item;
}

async function loadProjects() {
    const requestSequence = ++projectLoadSequence;
    projectsList.replaceChildren();
    projectsList.hidden = true;
    projectsEmpty.hidden = true;
    setProjectFeedback("Loading content…", "pending");

    try {
        assertAdministratorSession();
        let query = supabase
            .from("orchidev_admin_content")
            .select("id,content_type,title,category,status,visibility,updated_at")
            .order("updated_at", { ascending: false });
        if (contentTypeFilter.value !== "all") {
            query = query.eq("content_type", contentTypeFilter.value);
        }
        if (contentStatusFilter.value !== "all") {
            query = query.eq("status", contentStatusFilter.value);
        }
        const { data, error } = await query;
        if (error) {
            throw error;
        }
        if (requestSequence !== projectLoadSequence) {
            return null;
        }

        if (!data || data.length === 0) {
            projectsEmpty.hidden = false;
            const typeLabel = contentTypeFilter.value === "project"
                ? "projects"
                : contentTypeFilter.value === "assignment"
                    ? "assignments"
                    : "content";
            contentEmptyTitle.textContent = contentStatusFilter.value === "all"
                ? `No ${typeLabel} found`
                : `No ${contentStatusFilter.value} ${typeLabel} found`;
            contentEmptyDescription.textContent = "Try different filters, or use New Content to create a private draft.";
        } else {
            data.forEach((project) => projectsList.appendChild(createProjectListItem(project)));
            projectsList.hidden = false;
        }
        setProjectFeedback("");
        return null;
    } catch (error) {
        if (requestSequence !== projectLoadSequence) {
            return null;
        }
        setProjectFeedback(`Could not load content. ${getErrorMessage(error)}`, "error");
        return error;
    }
}

function updateContentFormType() {
    const isProject = contentFormType.value === "project";
    document.querySelectorAll("[data-project-only]").forEach((field) => {
        field.hidden = !isProject;
    });
    contentTitleLabel.textContent = `${isProject ? "Project" : "Assignment"} title`;
    contentDescriptionLabel.textContent = isProject ? "Short description" : "Assignment summary";
    contentBodyLabel.textContent = isProject ? "Detailed project information" : "Assignment details";
    contentFormNote.textContent = isProject
        ? "New projects are saved as private drafts. Original icons stay private; publishing creates a separate public copy."
        : "New assignments are saved as private drafts. Icons stay private until the assignment is published.";
    projectFormHeading.textContent = projectRecordId.value
        ? `Edit ${isProject ? "project" : "assignment"}`
        : `New ${isProject ? "project" : "assignment"}`;
}

function resetProjectForm(contentType = contentTypeFilter.value === "all" ? "project" : contentTypeFilter.value) {
    projectForm.reset();
    projectRecordId.value = "";
    contentFormType.disabled = false;
    contentFormType.value = contentType;
    updateContentFormType();
    saveProjectButton.textContent = "Save as Draft";
    resetProjectIconState();
    setProjectFormFeedback("");
}

function showProjectsManager() {
    resetProjectForm();
    projectFormPanel.hidden = true;
    projectsManager.hidden = false;
}

function cancelProjectForm() {
    const hasSavedRecord = Boolean(projectRecordId.value);
    showProjectsManager();
    if (hasSavedRecord) {
        void loadProjects();
    }
}

function openNewProjectForm() {
    try {
        assertAdministratorSession();
        resetProjectForm();
        projectsManager.hidden = true;
        projectFormPanel.hidden = false;
        document.querySelector("#project-title").focus();
    } catch (error) {
        setProjectFeedback(getErrorMessage(error), "error");
    }
}

async function editProject(projectId, contentType, button) {
    button.disabled = true;
    setProjectFeedback("Loading content…", "pending");

    try {
        assertAdministratorSession();
        const { data, error } = await supabase
            .from("orchidev_admin_content")
            .select("id,content_type,title,category,description,body,technologies,features,deployment_url,github_url,private_icon_path")
            .eq("id", projectId)
            .eq("content_type", contentType)
            .single();
        if (error) {
            throw error;
        }

        resetProjectForm(contentType);
        projectRecordId.value = data.id;
        contentFormType.disabled = true;
        document.querySelector("#project-title").value = data.title || "";
        document.querySelector("#project-category").value = data.category || "";
        document.querySelector("#project-description").value = data.description || "";
        document.querySelector("#project-body").value = data.body || "";
        document.querySelector("#project-technologies").value = Array.isArray(data.technologies)
            ? data.technologies.join("\n")
            : "";
        document.querySelector("#project-features").value = Array.isArray(data.features)
            ? data.features.join("\n")
            : "";
        document.querySelector("#project-deployment-url").value = data.deployment_url || "";
        document.querySelector("#project-github-url").value = data.github_url || "";
        projectPrivateIconPath = data.private_icon_path || null;
        updateContentFormType();
        saveProjectButton.textContent = "Save Changes";
        projectsManager.hidden = true;
        projectFormPanel.hidden = false;
        setProjectFeedback("");
        if (projectPrivateIconPath) {
            try {
                await loadExistingProjectIcon(projectPrivateIconPath, data.id);
            } catch (iconError) {
                renderEmptyProjectIconPreview();
                setProjectIconFeedback(
                    `Could not load the existing private icon preview. ${getErrorMessage(iconError)}`,
                    "error"
                );
            }
        }
        document.querySelector("#project-title").focus();
    } catch (error) {
        setProjectFeedback(`Could not load content. ${getErrorMessage(error)}`, "error");
    } finally {
        button.disabled = false;
    }
}

function parseProjectList(value) {
    return value.split(/\r?\n/).map((entry) => entry.trim()).filter(Boolean);
}

async function getProjectPublicationState(projectId, contentType) {
    const { data, error } = await supabase
        .from("orchidev_admin_content")
        .select("id,status,visibility,public_icon_path")
        .eq("id", projectId)
        .eq("content_type", contentType)
        .maybeSingle();
    if (error) {
        throw error;
    }
    return data;
}

async function removePublicProjectIcon(path) {
    const { error } = await supabase.storage
        .from("orchidev-icons-public")
        .remove([path]);
    if (error) {
        throw error;
    }
}

async function publishProject(projectId, contentType, title, button) {
    const confirmed = window.confirm(
        `Publish "${title}"? Its content details and copied icon will become publicly accessible.`
    );
    if (!confirmed) {
        return;
    }

    setProjectRowActionsDisabled(button, true);
    setProjectFeedback(`Preparing "${title}" for publishing…`, "pending");

    let publicIconPath = null;
    let publicObjectMayExist = false;
    let publishOutcomeUnknown = false;
    let published = false;

    try {
        assertAdministratorSession();
        const { data: project, error: projectError } = await supabase
            .from("orchidev_admin_content")
            .select("id,title,status,visibility,deployment_url,private_icon_path")
            .eq("id", projectId)
            .eq("content_type", contentType)
            .single();
        if (projectError) {
            throw projectError;
        }
        if (project.status !== "draft" || project.visibility !== "private") {
            throw new Error("This content is no longer a private draft. Refresh the list and try again.");
        }
        if (!project.private_icon_path) {
            throw new Error("Add a private content icon before publishing.");
        }
        if (contentType === "project") {
            validateVercelDeploymentUrl(project.deployment_url);
        }

        setProjectFeedback("Loading the private icon…", "pending");
        const { data: privateIcon, error: downloadError } = await supabase.storage
            .from(PRIVATE_ICON_BUCKET)
            .download(project.private_icon_path);
        if (downloadError) {
            throw new Error(`Could not read the private content icon: ${getErrorMessage(downloadError)}`);
        }
        const { extension, mimeType } = getPrivateProjectIconFormat(
            project.private_icon_path,
            privateIcon
        );
        publicIconPath = createPublishedProjectIconPath(project.id, extension);

        setProjectFeedback("Copying the icon to public storage…", "pending");
        publicObjectMayExist = true;
        const { error: uploadError } = await supabase.storage
            .from("orchidev-icons-public")
            .upload(publicIconPath, privateIcon, {
                cacheControl: "3600",
                contentType: mimeType,
                upsert: false
            });
        if (uploadError) {
            throw new Error(`Could not upload the public icon: ${getErrorMessage(uploadError)}`);
        }

        setProjectFeedback("Publishing content details…", "pending");
        const { error: publishError } = await supabase
            .from("orchidev_admin_content")
            .update({
                public_icon_path: publicIconPath,
                status: "published",
                visibility: "public"
            })
            .eq("id", project.id)
            .eq("content_type", contentType)
            .eq("status", "draft")
            .eq("visibility", "private")
            .select("id")
            .single();

        if (publishError) {
            let currentState;
            try {
                currentState = await getProjectPublicationState(project.id, contentType);
            } catch (verificationError) {
                publishOutcomeUnknown = true;
                throw new Error(
                    `The database reported an error (${getErrorMessage(publishError)}), and the publish result could not be verified (${getErrorMessage(verificationError)}). The public icon copy was retained to avoid breaking a possible successful publish.`
                );
            }

            if (
                currentState
                && currentState.status === "published"
                && currentState.visibility === "public"
                && currentState.public_icon_path === publicIconPath
            ) {
                published = true;
            } else {
                throw publishError;
            }
        } else {
            published = true;
        }

        publicObjectMayExist = false;
    } catch (error) {
        let cleanupError = null;
        if (publicObjectMayExist && publicIconPath && !publishOutcomeUnknown) {
            try {
                await removePublicProjectIcon(publicIconPath);
            } catch (removeError) {
                cleanupError = removeError;
            }
        }

        let message = `Could not publish "${title}". ${getErrorMessage(error)}`;
        if (cleanupError) {
            message += ` The public icon copy could not be cleaned up: ${getErrorMessage(cleanupError)}`;
        }
        setProjectFeedback(message, "error");
        if (publicObjectMayExist && !publishOutcomeUnknown) {
            const refreshError = await loadProjects();
            if (refreshError) {
                setProjectFeedback(
                    `${message} The project list could not be refreshed: ${getErrorMessage(refreshError)}`,
                    "error"
                );
            }
        }
        return;
    } finally {
        setProjectRowActionsDisabled(button, false);
    }

    if (published) {
        const refreshError = await loadProjects();
        if (refreshError) {
            setProjectFeedback(
                `Content published successfully, but the list could not be refreshed. ${getErrorMessage(refreshError)}`,
                "error"
            );
        } else {
            setProjectFeedback(`"${title}" was published successfully.`, "success");
        }
    }
}

async function unpublishProject(projectId, contentType, title, button) {
    const confirmed = window.confirm(
        `Unpublish "${title}"? It will return to private drafts and its public icon copy will be removed.`
    );
    if (!confirmed) {
        return;
    }

    setProjectRowActionsDisabled(button, true);
    setProjectFeedback(`Unpublishing "${title}"…`, "pending");

    let publicIconPath = null;
    let unpublished = false;
    try {
        assertAdministratorSession();
        const { data: project, error: projectError } = await supabase
            .from("orchidev_admin_content")
            .select("id,status,visibility,public_icon_path")
            .eq("id", projectId)
            .eq("content_type", contentType)
            .single();
        if (projectError) {
            throw projectError;
        }
        if (project.status !== "published" || project.visibility !== "public") {
            throw new Error("This content is no longer published. Refresh the list and try again.");
        }

        publicIconPath = project.public_icon_path;
        const { error: unpublishError } = await supabase
            .from("orchidev_admin_content")
            .update({
                public_icon_path: null,
                status: "draft",
                visibility: "private"
            })
            .eq("id", project.id)
            .eq("content_type", contentType)
            .eq("status", "published")
            .eq("visibility", "public")
            .select("id")
            .single();

        if (unpublishError) {
            let currentState;
            try {
                currentState = await getProjectPublicationState(project.id, contentType);
            } catch (verificationError) {
                throw new Error(
                    `The database reported an error (${getErrorMessage(unpublishError)}), and the unpublish result could not be verified (${getErrorMessage(verificationError)}). The public icon was left untouched.`
                );
            }
            if (
                currentState
                && currentState.status === "draft"
                && currentState.visibility === "private"
                && currentState.public_icon_path === null
            ) {
                unpublished = true;
            } else {
                throw unpublishError;
            }
        } else {
            unpublished = true;
        }
    } catch (error) {
        setProjectFeedback(`Could not unpublish "${title}". ${getErrorMessage(error)}`, "error");
        return;
    } finally {
        setProjectRowActionsDisabled(button, false);
    }

    let cleanupWarning = "";
    if (unpublished && publicIconPath) {
        if (!isPublishedIconPathForRecord(publicIconPath, projectId)) {
            cleanupWarning = " The content is private, but its stored public icon path was invalid, so no Storage object was removed.";
        } else {
            try {
                await removePublicProjectIcon(publicIconPath);
            } catch (error) {
                cleanupWarning = ` The content is private, but its public icon copy could not be removed from Storage: ${getErrorMessage(error)}`;
            }
        }
    }

    const refreshError = await loadProjects();
    if (refreshError) {
        setProjectFeedback(
            `Content returned to private drafts. The list could not be refreshed: ${getErrorMessage(refreshError)}${cleanupWarning}`,
            "error"
        );
    } else if (cleanupWarning) {
        setProjectFeedback(`Content returned to private drafts.${cleanupWarning}`, "error");
    } else {
        setProjectFeedback(`"${title}" was returned to private drafts.`, "success");
    }
}

async function deleteProject(project, button) {
    const confirmed = window.confirm(
        `Delete "${project.title}"? Its record and any published copy will be removed. The original private icon file will be kept.`
    );
    if (!confirmed) {
        return;
    }

    button.disabled = true;
    setProjectFeedback(`Deleting "${project.title}"…`, "pending");
    try {
        assertAdministratorSession();
        const currentState = await getProjectPublicationState(project.id, project.content_type);
        if (!currentState) {
            throw new Error("This content no longer exists. Refresh the list and try again.");
        }

        const publicIconPath = currentState.public_icon_path;
        const { error: deleteError } = await supabase
            .from("orchidev_admin_content")
            .delete()
            .eq("id", project.id)
            .eq("content_type", project.content_type)
            .select("id")
            .single();
        if (deleteError) {
            const { data: remainingProject, error: verificationError } = await supabase
                .from("orchidev_admin_content")
                .select("id")
                .eq("id", project.id)
                .eq("content_type", project.content_type)
                .maybeSingle();
            if (verificationError) {
                throw new Error(
                    `The delete result could not be verified: ${getErrorMessage(deleteError)} ${getErrorMessage(verificationError)}`
                );
            }
            if (remainingProject) {
                throw deleteError;
            }
        }

        let cleanupWarning = "";
        if (publicIconPath) {
            if (!isPublishedIconPathForRecord(publicIconPath, project.id)) {
                cleanupWarning = " The content was deleted, but its public icon path was invalid, so no Storage object was removed.";
            } else {
                try {
                    await removePublicProjectIcon(publicIconPath);
                } catch (error) {
                    cleanupWarning = ` The content was deleted, but its public icon copy could not be removed from Storage: ${getErrorMessage(error)}`;
                }
            }
        }

        const refreshError = await loadProjects();
        if (refreshError) {
            setProjectFeedback(
                `Content deleted, but the list could not be refreshed. ${getErrorMessage(refreshError)}${cleanupWarning}`,
                "error"
            );
        } else if (cleanupWarning) {
            setProjectFeedback(`Content deleted.${cleanupWarning}`, "error");
        } else {
            setProjectFeedback("Content deleted successfully.", "success");
        }
    } catch (error) {
        setProjectFeedback(`Could not delete content. ${getErrorMessage(error)}`, "error");
    } finally {
        button.disabled = false;
    }
}

async function validateSession(session) {
    if (!session) {
        showLogin();
        return;
    }

    if (session.user.id === ADMIN_USER_ID) {
        rejectedUserId = null;
        showDashboard(session);
        return;
    }

    showLogin("This account is not authorized to use the admin console.");
    if (rejectedUserId === session.user.id) {
        return;
    }

    rejectedUserId = session.user.id;
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) {
        rejectedUserId = null;
        setLoginMessage(
            `This account is not authorized. The session could not be cleared: ${error.message}`
        );
    }
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabase) {
        setLoginMessage("Supabase authentication is not available. Check the local configuration and reload.");
        return;
    }

    loginSubmit.disabled = true;
    setLoginMessage("Signing in…", "info");

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: emailInput.value.trim(),
            password: passwordInput.value
        });
        if (error) {
            throw error;
        }

        await validateSession(data.session);
    } catch (error) {
        setLoginMessage(error instanceof Error ? error.message : "Sign-in failed. Please try again.");
    } finally {
        loginSubmit.disabled = false;
    }
});

document.querySelector("#admin-sign-out").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    dashboardNotice.hidden = true;

    try {
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) {
            throw error;
        }
        rejectedUserId = null;
        showLogin("You have signed out.", "info");
        passwordInput.value = "";
        emailInput.focus();
    } catch (error) {
        dashboardNotice.textContent = error instanceof Error ? error.message : "Sign-out failed. Please try again.";
        dashboardNotice.hidden = false;
    } finally {
        button.disabled = false;
    }
});

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => showSection(link.dataset.section));
});

document.querySelectorAll("[data-go-to]").forEach((button) => {
    button.addEventListener("click", () => showSection(button.dataset.goTo));
});

document.querySelector("#new-content-button").addEventListener("click", openNewProjectForm);
contentTypeFilter.addEventListener("change", () => {
    void loadProjects();
});
contentStatusFilter.addEventListener("change", () => {
    void loadProjects();
});
contentFormType.addEventListener("change", updateContentFormType);
cancelProjectButton.addEventListener("click", cancelProjectForm);
projectIconFileInput.addEventListener("change", () => {
    void handleProjectIconFileChange();
});

projectForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const titleInput = document.querySelector("#project-title");
    const title = titleInput.value.trim();
    if (!title) {
        titleInput.value = "";
        titleInput.reportValidity();
        return;
    }

    const projectId = projectRecordId.value;
    const contentType = contentFormType.value;
    const fileAtSubmit = projectIconFileInput.files[0] || null;
    const contentData = {
        title,
        category: document.querySelector("#project-category").value.trim(),
        description: document.querySelector("#project-description").value.trim(),
        body: document.querySelector("#project-body").value.trim()
    };
    if (contentType === "project") {
        Object.assign(contentData, {
            technologies: parseProjectList(document.querySelector("#project-technologies").value),
            features: parseProjectList(document.querySelector("#project-features").value),
            deployment_url: document.querySelector("#project-deployment-url").value.trim() || null,
            github_url: document.querySelector("#project-github-url").value.trim() || null
        });
    }

    saveProjectButton.disabled = true;
    cancelProjectButton.disabled = true;
    projectIconFileInput.disabled = true;
    setProjectFormFeedback(projectId ? "Saving content changes…" : "Saving private draft…", "pending");

    let activeProjectId = projectId;
    let createdProject = false;
    let uploadedIconPath = null;
    let uploadedIconSaved = false;
    const previousIconPath = projectPrivateIconPath;

    try {
        assertAdministratorSession();
        if (fileAtSubmit) {
            await projectIconValidationPromise;
            if (
                projectIconFileInput.files[0] !== fileAtSubmit
                || selectedProjectIconFile !== fileAtSubmit
            ) {
                throw new Error("The selected icon could not be validated. Choose a valid image and try again.");
            }
        }

        const selectedIconFile = selectedProjectIconFile;
        if (activeProjectId) {
            if (selectedIconFile) {
                setProjectFormFeedback("Uploading icon to private storage…", "pending");
                uploadedIconPath = await uploadPrivateProjectIcon(activeProjectId, selectedIconFile);
            }

            const projectUpdate = selectedIconFile
                ? { ...contentData, private_icon_path: uploadedIconPath }
                : contentData;
            if (selectedIconFile) {
                setProjectFormFeedback("Saving content details…", "pending");
            }
            const { error } = await supabase
                .from("orchidev_admin_content")
                .update(projectUpdate)
                .eq("id", activeProjectId)
                .eq("content_type", contentType)
                .select("id")
                .single();
            if (error) {
                throw error;
            }
            uploadedIconSaved = Boolean(selectedIconFile);
        } else {
            const { data, error } = await supabase
                .from("orchidev_admin_content")
                .insert({
                    ...contentData,
                    content_type: contentType,
                    status: "draft",
                    visibility: "private"
                })
                .select("id")
                .single();
            if (error) {
                throw error;
            }

            activeProjectId = data.id;
            createdProject = true;
            projectRecordId.value = activeProjectId;
            contentFormType.disabled = true;
            updateContentFormType();
            saveProjectButton.textContent = "Save Changes";

            if (selectedIconFile) {
                setProjectFormFeedback("Uploading icon to private storage…", "pending");
                uploadedIconPath = await uploadPrivateProjectIcon(activeProjectId, selectedIconFile);
                setProjectFormFeedback("Saving private icon path…", "pending");
                const { error: iconPathError } = await supabase
                    .from("orchidev_admin_content")
                    .update({ private_icon_path: uploadedIconPath })
                    .eq("id", activeProjectId)
                    .eq("content_type", contentType)
                    .select("id")
                    .single();
                if (iconPathError) {
                    throw iconPathError;
                }
                uploadedIconSaved = true;
            }
        }

    } catch (error) {
        let cleanupError = null;
        if (uploadedIconPath && !uploadedIconSaved) {
            try {
                await removePrivateProjectIcon(uploadedIconPath);
            } catch (removeError) {
                cleanupError = removeError;
            }
        }

        let errorMessage;
        const contentLabel = getContentTypeLabel(contentType);
        if (createdProject) {
            errorMessage = `${contentLabel} draft was created, but its icon could not be saved: ${getErrorMessage(error)} The draft is still saved; retry to attach the icon without creating another record.`;
        } else {
            errorMessage = `Could not save ${contentLabel.toLowerCase()}. ${getErrorMessage(error)}`;
        }
        if (cleanupError) {
            errorMessage += ` The new private upload could not be cleaned up: ${getErrorMessage(cleanupError)}`;
        }
        setProjectFormFeedback(errorMessage, "error");
        return;
    } finally {
        saveProjectButton.disabled = false;
        cancelProjectButton.disabled = false;
        projectIconFileInput.disabled = false;
    }

    let cleanupWarning = "";
    if (uploadedIconSaved && previousIconPath && previousIconPath !== uploadedIconPath) {
        try {
            await removePrivateProjectIcon(previousIconPath);
        } catch (error) {
            cleanupWarning = ` The previous private icon could not be removed: ${getErrorMessage(error)}`;
        }
    }

    const contentLabel = getContentTypeLabel(contentType);
    const successMessage = createdProject
        ? (uploadedIconSaved
            ? `${contentLabel} saved as a private draft with its private icon.`
            : `${contentLabel} saved as a private draft.`)
        : (uploadedIconSaved
            ? `${contentLabel} updated successfully with its private icon.`
            : `${contentLabel} updated successfully.`);
    if (createdProject) {
        contentStatusFilter.value = "draft";
    }
    showProjectsManager();
    const refreshError = await loadProjects();
    if (refreshError) {
        setProjectFeedback(
            `${successMessage} The project list could not be refreshed. ${getErrorMessage(refreshError)}${cleanupWarning}`,
            "error"
        );
    } else if (cleanupWarning) {
        setProjectFeedback(`${successMessage}${cleanupWarning}`, "error");
    } else {
        setProjectFeedback(successMessage, "success");
    }
});

async function initializeAdminConsole() {
    try {
        ({ supabase } = await import("./supabase-client.js"));
        const { data, error } = await supabase.auth.getSession();
        if (error) {
            throw error;
        }

        supabase.auth.onAuthStateChange((_event, session) => {
            window.setTimeout(() => {
                void validateSession(session).catch((error) => {
                    showLogin(error instanceof Error ? error.message : "Unable to verify the current session.");
                });
            }, 0);
        });

        await validateSession(data.session);
    } catch (error) {
        loginSubmit.disabled = true;
        setLoginMessage(
            `Could not initialize Supabase authentication. Check the local configuration and connection. ${
                error instanceof Error ? error.message : ""
            }`.trim()
        );
    }
}

initializeAdminConsole();
