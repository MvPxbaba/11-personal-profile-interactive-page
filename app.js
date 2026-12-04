"use strict";

// Profile Data And Arrays Keep Content Separate From Ui Logic
const profile = {
    name: "Abdul Rehman Yousafe",
    role: "Junior Full-Stack Developer",
    location: "Lahore, Pakistan",
    bio: "I enjoy building practical and user-friendly web applications that solve real-world problems and improve everyday workflows.",
    experienceYears: 1.5,
    contact: {
        linkedin: "https://www.linkedin.com/in/abdul-rehman-yousafe",
        linkedinLabel: "LinkedIn Profile"
    },
    skills: [
        { name: "HTML", level: "Advanced", score: 90 },
        { name: "CSS", level: "Advanced", score: 85 },
        { name: "JavaScript", level: "Intermediate", score: 80 },
        { name: "React", level: "Intermediate", score: 75 },
        { name: "Node.js", level: "Beginner", score: 65 }
    ]
};

const education = [
    {
        degree: "BS Information Technology",
        institution: "Government Islamia Graduate College, Civil Lines, Lahore",
        period: "2022 - 2026"
    }
];

const projects = [
    {
        title: "Personal Profile Interactive Page",
        tech: "HTML, CSS, JavaScript",
        summary: "Dynamic profile page with live skill filtering, score calculation, and validated contact form."
    },
    {
        title: "Task Tracker Prototype",
        tech: "JavaScript, DOM API",
        summary: "Lightweight workflow helper for organizing daily study and coding tasks."
    }
];

// Escape Html Special Characters Before Inserting Strings Into Markup
function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Return Greeting Based On Current Hour
function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
        return "Good morning";
    } else if (hour < 18) {
        return "Good afternoon";
    }
    return "Good evening";
}

// Build Experience Status Line Based On Years And Skill Count
function getExperienceMessage(years, skillCount) {
    if (years >= 3) {
        return `Experienced builder (${years} yrs) across ${skillCount} core technologies.`;
    } else if (years >= 1) {
        return `Growing developer (${years} yrs) actively building with ${skillCount} technologies.`;
    }
    return `Early-career learner exploring ${skillCount} foundational technologies.`;
}

// Sum Skill Scores And Return Total, Average, And Count
function calculateSkillStats(skillsList) {
    const clonedSkills = [...skillsList];
    const count = clonedSkills.length;

    if (count === 0) {
        return { totalScore: 0, averageScore: 0, count: 0 };
    }

    const totalScore = clonedSkills.reduce((sum, skill) => sum + skill.score, 0);
    const averageScore = Math.round(totalScore / count);

    return { totalScore, averageScore, count };
}

// Filter Skills By Matching Name Or Level Against Search Text
function filterSkills(skillsList, query) {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
        return [...skillsList];
    }

    return skillsList.filter(({ name, level }) => {
        return (
            name.toLowerCase().includes(normalizedQuery) ||
            level.toLowerCase().includes(normalizedQuery)
        );
    });
}

// Find Exact Skill Match For Highlighting Search Results
function findMatchingSkill(skillsList, query) {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
        return undefined;
    }

    return skillsList.find((skill) => skill.name.toLowerCase() === normalizedQuery);
}

// Check Contact Inputs And Throw Friendly Error If Anything Is Missing
function validateContactData({ fullName, email, password, date, age, gender, message }) {
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanDate = date.trim();
    const cleanMessage = message.trim();
    const numericAge = Number(age);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (cleanName.length < 2) {
        throw new Error("Please enter your full name (at least 2 characters).");
    }

    if (!emailPattern.test(cleanEmail)) {
        throw new Error("Please enter a valid email address.");
    }

    if (cleanPassword.length < 6) {
        throw new Error("Password must be at least 6 characters long.");
    }

    if (!cleanDate) {
        throw new Error("Please select a date.");
    }

    if (Number.isNaN(numericAge) || numericAge < 18 || numericAge > 70) {
        throw new Error("Age must be a number between 18 and 70.");
    }

    if (!gender) {
        throw new Error("Please select your gender.");
    }

    if (cleanMessage.length < 10) {
        throw new Error("Please write a message of at least 10 characters.");
    }

    return {
        fullName: cleanName,
        email: cleanEmail,
        date: cleanDate,
        age: numericAge,
        gender,
        message: cleanMessage
    };
}

const formatSkillItem = ({ name, level, score }) =>
    `<li><span>${escapeHtml(name)}</span> <span class="skill-badge">${escapeHtml(level)} (${Number(score)}%)</span></li>`;

const formatEducationItem = ({ degree, institution, period }) =>
    `<li><strong>${escapeHtml(degree)}</strong> — ${escapeHtml(institution)} (${escapeHtml(period)})</li>`;

const formatProjectItem = ({ title, tech, summary }) =>
    `<li><strong>${escapeHtml(title)}</strong> <em>[${escapeHtml(tech)}]</em>: ${escapeHtml(summary)}</li>`;

// Render Array Items Inside A List Element Using A Formatter Callback
function renderList(container, items, formatter) {
    if (!container) {
        return;
    }
    container.innerHTML = items.map(formatter).join("");
}

// Fill Header And About Section From Profile Object
function renderProfile(profileData) {
    const { name, role, location, bio, experienceYears, contact, skills } = profileData;

    const nameEl = document.getElementById("profile-name");
    const introEl = document.getElementById("profile-intro");
    const contactEl = document.getElementById("profile-contact");
    const statusEl = document.getElementById("profile-status");
    const aboutEl = document.getElementById("about-text");

    if (nameEl) {
        nameEl.textContent = name;
    }

    if (introEl) {
        introEl.textContent = `${role} from ${location} (${experienceYears} yrs experience).`;
    }

    if (contactEl) {
        const linkedinUrl = escapeHtml(contact?.linkedin ?? "#");
        const linkedinLabel = escapeHtml(contact?.linkedinLabel ?? "LinkedIn");
        contactEl.innerHTML = `<a href="${linkedinUrl}" target="_blank" rel="noopener noreferrer">${linkedinLabel}</a>`;
    }

    if (statusEl) {
        statusEl.textContent = `${getTimeGreeting()}! ${getExperienceMessage(experienceYears, skills.length)}`;
    }

    if (aboutEl) {
        aboutEl.textContent = bio;
    }
}

// Refresh Skills List, Score Summary, And Search Status Message
function updateSkillsView(skillsList, query = "") {
    const listEl = document.getElementById("skills-list");
    const summaryEl = document.getElementById("skill-score-summary");
    const feedbackEl = document.getElementById("skills-feedback");

    const filtered = filterSkills(skillsList, query);
    const stats = calculateSkillStats(filtered);
    const exactMatch = findMatchingSkill(skillsList, query);

    renderList(listEl, filtered, formatSkillItem);

    if (summaryEl) {
        summaryEl.textContent =
            stats.count > 0
                ? `Displayed Skills: ${stats.count} | Total Score: ${stats.totalScore} | Average Score: ${stats.averageScore}%`
                : "No skills to score for the current filter.";
    }

    if (feedbackEl) {
        const trimmed = query.trim();
        if (!trimmed) {
            feedbackEl.textContent = `Showing all ${skillsList.length} skills.`;
        } else if (filtered.length === 0) {
            feedbackEl.textContent = `No skills matched "${trimmed}". Try HTML, CSS, JavaScript, React, or Node.js.`;
        } else if (exactMatch) {
            feedbackEl.textContent = `Exact match found: ${exactMatch.name} — ${exactMatch.level} (${exactMatch.score}%).`;
        } else {
            feedbackEl.textContent = `Found ${filtered.length} of ${skillsList.length} skills matching "${trimmed}".`;
        }
    }
}

// Show Error Or Success Text In The Contact Feedback Box
function showFormFeedback(message, type) {
    const feedbackEl = document.getElementById("form-feedback");
    if (!feedbackEl) {
        return;
    }
    feedbackEl.textContent = message;
    feedbackEl.className = `feedback-message ${type}`;
}

// Validate Form On Submit And Catch Any Input Errors
function handleContactSubmit(event) {
    event.preventDefault();

    try {
        const fullName = document.getElementById("name")?.value ?? "";
        const email = document.getElementById("email")?.value ?? "";
        const password = document.getElementById("password")?.value ?? "";
        const date = document.getElementById("date")?.value ?? "";
        const age = document.getElementById("age")?.value ?? "";
        const gender = document.querySelector('input[name="gender"]:checked')?.value ?? "";
        const message = document.getElementById("message")?.value ?? "";

        const validated = validateContactData({ fullName, email, password, date, age, gender, message });
        showFormFeedback(
            `Thank you, ${validated.fullName}! Your message has been validated and is ready to send.`,
            "success"
        );
    } catch (error) {
        showFormFeedback(error.message, "error");
    }
}

// Set Up Initial Page Content And Attach Event Listeners
function initApp() {
    try {
        renderProfile(profile);
        updateSkillsView(profile.skills);
        renderList(document.getElementById("education-list"), education, formatEducationItem);
        renderList(document.getElementById("projects-list"), projects, formatProjectItem);

        const skillSearchEl = document.getElementById("skill-search");
        if (skillSearchEl) {
            skillSearchEl.addEventListener("input", (event) => {
                updateSkillsView(profile.skills, event.target.value);
            });
        }

        const contactFormEl = document.getElementById("contact-form");
        if (contactFormEl) {
            contactFormEl.addEventListener("submit", handleContactSubmit);
            contactFormEl.addEventListener("reset", () => {
                showFormFeedback("", "");
            });
        }
    } catch (error) {
        showFormFeedback(`Unable to initialize page: ${error.message}`, "error");
    }
}

initApp();