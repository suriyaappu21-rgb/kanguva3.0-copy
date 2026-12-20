(() => {
    "use strict";

    /* =========================================================
       Constants & Metadata
       ========================================================= */

    const STORAGE_KEY = "bhandaram_v3_snippets";
    const LAYOUT_KEY = "bhandaram_v3_layout";

    const LANGUAGES = {
        javascript: { label: "JavaScript", short: "JS", ext: "js", color: "#f5c542" },
        typescript: { label: "TypeScript", short: "TS", ext: "ts", color: "#60a5fa" },
        html: { label: "HTML", short: "HTML", ext: "html", color: "#fb7185" },
        css: { label: "CSS", short: "CSS", ext: "css", color: "#38bdf8" },
        php: { label: "PHP", short: "PHP", ext: "php", color: "#a78bfa" },
        python: { label: "Python", short: "PY", ext: "py", color: "#4ade80" },
        java: { label: "Java", short: "JAVA", ext: "java", color: "#fb923c" },
        c: { label: "C", short: "C", ext: "c", color: "#94a3b8" },
        cpp: { label: "C++", short: "C++", ext: "cpp", color: "#818cf8" },
        csharp: { label: "C#", short: "C#", ext: "cs", color: "#c084fc" },
        sql: { label: "SQL", short: "SQL", ext: "sql", color: "#2dd4bf" },
        json: { label: "JSON", short: "JSON", ext: "json", color: "#facc15" },
        bash: { label: "Bash / Shell", short: "SH", ext: "sh", color: "#86efac" },
        markdown: { label: "Markdown", short: "MD", ext: "md", color: "#cbd5e1" },
        plaintext: { label: "Plain Text", short: "TXT", ext: "txt", color: "#64748b" }
    };

    const COMMON_KEYWORDS = new Set([
        "async", "await", "break", "case", "catch", "class", "const", "continue",
        "default", "delete", "do", "echo", "else", "elif", "enum", "export", "extends",
        "false", "finally", "for", "foreach", "from", "function", "def", "global",
        "if", "implements", "import", "in", "include", "instanceof", "interface",
        "lambda", "let", "match", "namespace", "new", "nil", "none", "None", "null",
        "of", "or", "and", "not", "package", "pass", "private", "protected", "public",
        "require", "require_once", "return", "static", "struct", "super", "switch",
        "this", "self", "throw", "throws", "true", "True", "False", "try", "typeof",
        "undefined", "use", "using", "var", "void", "while", "with", "yield", "as",
        "array", "int", "float", "double", "char", "bool", "boolean", "string", "long"
    ]);

    const SQL_KEYWORDS = new Set([
        "SELECT", "FROM", "WHERE", "INSERT", "INTO", "VALUES", "UPDATE", "SET",
        "DELETE", "CREATE", "TABLE", "ALTER", "DROP", "JOIN", "INNER", "LEFT",
        "RIGHT", "FULL", "ON", "AND", "OR", "NOT", "NULL", "IS", "ORDER", "BY",
        "GROUP", "HAVING", "LIMIT", "OFFSET", "AS", "DISTINCT", "COUNT", "SUM",
        "AVG", "MIN", "MAX", "INDEX", "PRIMARY", "KEY", "FOREIGN", "REFERENCES",
        "AUTO_INCREMENT", "DEFAULT", "VARCHAR", "INT", "TEXT", "TIMESTAMP", "IF", "EXISTS"
    ]);

    const STARTER_SNIPPETS = [
        {
            title: "HTML5 Starter Template",
            language: "html",
            category: "Frontend",
            tags: ["html", "boilerplate", "starter"],
            description: "Clean responsive HTML5 page structure ready to paste into any new project.",
            pinned: true,
            code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Website</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="container">
        <h1>Hello, World!</h1>
    </main>
    <script src="script.js"></script>
</body>
</html>`
        },
        {
            title: "Fetch JSON API (Async/Await)",
            language: "javascript",
            category: "Frontend",
            tags: ["fetch", "api", "async"],
            description: "Reusable async fetch helper with HTTP error checking and JSON parsing.",
            pinned: true,
            code: `async function fetchJSON(url, options = {}) {
    const response = await fetch(url, {
        headers: { "Content-Type": "application/json", ...options.headers },
        ...options
    });

    if (!response.ok) {
        throw new Error(\`Request failed: \${response.status} \${response.statusText}\`);
    }

    return response.json();
}

// Example usage
fetchJSON("https://api.example.com/users")
    .then(users => console.log(users))
    .catch(err => console.error(err));`
        },
        {
            title: "CSS Perfect Center (Flexbox)",
            language: "css",
            category: "Frontend",
            tags: ["css", "flexbox", "layout"],
            description: "Center any child element both vertically and horizontally.",
            pinned: false,
            code: `.center-box {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 24px;
    background: #0b0e14;
    color: #e6ebf5;
}`
        },
        {
            title: "PHP PDO Database Connection",
            language: "php",
            category: "Backend",
            tags: ["php", "mysql", "pdo"],
            description: "Safe MySQL connection using PDO with exceptions and UTF-8 charset.",
            pinned: false,
            code: `<?php
$host = "localhost";
$db   = "my_database";
$user = "root";
$pass = "";
$charset = "utf8mb4";

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    exit("Database connection failed: " . $e->getMessage());
}`
        },
        {
            title: "Python Read & Write JSON File",
            language: "python",
            category: "Utilities",
            tags: ["python", "json", "file"],
            description: "Helper functions to load and save formatted UTF-8 JSON files.",
            pinned: false,
            code: `import json
from pathlib import Path

def save_json(path: str, data: dict) -> None:
    Path(path).write_text(
        json.dumps(data, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )

def load_json(path: str) -> dict:
    return json.loads(Path(path).read_text(encoding="utf-8"))`
        }
    ];

    /* =========================================================
       Application State
       ========================================================= */

    const state = {
        snippets: [],
        view: "all",        // all | pinned | copied
        category: "all",
        language: "all",
        tag: null,
        search: "",
        sort: "newest",
        layout: "grid",     // grid | list
        selectMode: false,
        selectedIds: new Set(),
        activeViewerId: null,
        lastDeleted: null
    };

    /* =========================================================
       DOM References
       ========================================================= */

    const $ = (id) => document.getElementById(id);

    const els = {
        mobileMenuBtn: $("mobileMenuBtn"),
        sidebar: $("sidebar"),
        sidebarBackdrop: $("sidebarBackdrop"),
        brandHome: $("brandHome"),

        searchInput: $("searchInput"),
        searchKbd: $("searchKbd"),
        clearSearchBtn: $("clearSearchBtn"),

        openBackupBtn: $("openBackupBtn"),
        openAboutBtn: $("openAboutBtn"),
        newCodeBtn: $("newCodeBtn"),

        viewFilters: $("viewFilters"),
        categoryFilters: $("categoryFilters"),
        languageFilters: $("languageFilters"),
        countAll: $("countAll"),
        countPinned: $("countPinned"),
        countCopied: $("countCopied"),
        statTotal: $("statTotal"),
        statCopies: $("statCopies"),

        viewTitle: $("viewTitle"),
        resultCount: $("resultCount"),
        copyAllBtn: $("copyAllBtn"),
        selectModeBtn: $("selectModeBtn"),
        sortSelect: $("sortSelect"),
        gridViewBtn: $("gridViewBtn"),
        listViewBtn: $("listViewBtn"),

        activeFilters: $("activeFilters"),
        bulkBar: $("bulkBar"),
        bulkCount: $("bulkCount"),
        bulkSelectAllBtn: $("bulkSelectAllBtn"),
        bulkCopyBtn: $("bulkCopyBtn"),
        bulkDeleteBtn: $("bulkDeleteBtn"),
        bulkCancelBtn: $("bulkCancelBtn"),

        snippetsContainer: $("snippetsContainer"),
        emptyState: $("emptyState"),
        emptyTitle: $("emptyTitle"),
        emptyMessage: $("emptyMessage"),
        resetFiltersBtn: $("resetFiltersBtn"),
        emptyNewBtn: $("emptyNewBtn"),

        // Editor modal
        editorModal: $("editorModal"),
        editorModalTitle: $("editorModalTitle"),
        snippetForm: $("snippetForm"),
        snippetId: $("snippetId"),
        snippetTitle: $("snippetTitle"),
        snippetLanguage: $("snippetLanguage"),
        snippetCategory: $("snippetCategory"),
        snippetTags: $("snippetTags"),
        snippetDescription: $("snippetDescription"),
        snippetCode: $("snippetCode"),
        snippetPinned: $("snippetPinned"),
        editorLineCount: $("editorLineCount"),
        editorCharCount: $("editorCharCount"),
        formError: $("formError"),
        saveSnippetBtn: $("saveSnippetBtn"),
        categorySuggestions: $("categorySuggestions"),

        // Viewer modal
        viewerModal: $("viewerModal"),
        viewerLang: $("viewerLang"),
        viewerCategory: $("viewerCategory"),
        viewerCopies: $("viewerCopies"),
        viewerTitle: $("viewerTitle"),
        viewerDescription: $("viewerDescription"),
        viewerCopyBtn: $("viewerCopyBtn"),
        viewerDownloadBtn: $("viewerDownloadBtn"),
        viewerPinBtn: $("viewerPinBtn"),
        viewerDuplicateBtn: $("viewerDuplicateBtn"),
        viewerEditBtn: $("viewerEditBtn"),
        viewerDeleteBtn: $("viewerDeleteBtn"),
        viewerCodeContainer: $("viewerCodeContainer"),
        viewerTags: $("viewerTags"),
        viewerTimestamp: $("viewerTimestamp"),

        // Backup modal
        backupModal: $("backupModal"),
        copyAllVaultBtn: $("copyAllVaultBtn"),
        exportJsonBtn: $("exportJsonBtn"),
        exportMdBtn: $("exportMdBtn"),
        importJsonInput: $("importJsonInput"),
        restoreStartersBtn: $("restoreStartersBtn"),
        clearAllBtn: $("clearAllBtn"),

        // About modal
        aboutModal: $("aboutModal"),

        toastContainer: $("toastContainer")
    };

    /* =========================================================
       Utility Helpers
       ========================================================= */

    function generateId() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }
        return "snip_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function getLangMeta(lang) {
        return LANGUAGES[lang] || LANGUAGES.plaintext;
    }

    function normalizeSnippet(raw) {
        const now = Date.now();
        return {
            id: typeof raw.id === "string" && raw.id ? raw.id : generateId(),
            title: String(raw.title || "Untitled Snippet").trim().slice(0, 100),
            language: LANGUAGES[raw.language] ? raw.language : "plaintext",
            category: String(raw.category || "General").trim().slice(0, 40) || "General",
            tags: Array.isArray(raw.tags)
                ? raw.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 12)
                : String(raw.tags || "")
                    .split(",")
                    .map((t) => t.trim().toLowerCase())
                    .filter(Boolean)
                    .slice(0, 12),
            description: String(raw.description || "").trim().slice(0, 240),
            code: String(raw.code || ""),
            pinned: Boolean(raw.pinned),
            copyCount: Number.isFinite(raw.copyCount) && raw.copyCount >= 0 ? Math.floor(raw.copyCount) : 0,
            createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : now,
            updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : now
        };
    }

    function formatDate(ts) {
        try {
            return new Intl.DateTimeFormat(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }).format(new Date(ts));
        } catch {
            return new Date(ts).toLocaleString();
        }
    }

    function slugifyFilename(title) {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 60) || "code-snippet";
    }

    function formatSnippetBundle(snippets) {
        return snippets
            .map((s) => {
                const header = `## ${s.title} (${getLangMeta(s.language).label})`;
                const desc = s.description ? `\n${s.description}\n` : "\n";
                const fence = s.code.includes("```") ? "````" : "```";
                return `${header}${desc}${fence}${s.language}\n${s.code}\n${fence}`;
            })
            .join("\n\n---\n\n");
    }

    /* =========================================================
       Safe Syntax Highlighter (Tokenizes raw text first)
       ========================================================= */

    function applyTokenHighlighter(rawCode, pattern, mapMatch) {
        let out = "";
        let lastIndex = 0;
        let match;
        pattern.lastIndex = 0;

        while ((match = pattern.exec(rawCode)) !== null) {
            if (match.index > lastIndex) {
                out += escapeHtml(rawCode.slice(lastIndex, match.index));
            }
            const token = mapMatch(match);
            if (token) {
                out += `<span class="${token.cls}">${escapeHtml(token.text)}</span>${token.suffix ? escapeHtml(token.suffix) : ""}`;
            } else {
                out += escapeHtml(match[0]);
            }
            lastIndex = pattern.lastIndex;
            if (match[0].length === 0) {
                pattern.lastIndex++;
            }
        }

        if (lastIndex < rawCode.length) {
            out += escapeHtml(rawCode.slice(lastIndex));
        }
        return out;
    }

    function highlightCode(rawCode, language) {
        if (!rawCode) return "";
        if (language === "plaintext" || language === "markdown") {
            return escapeHtml(rawCode);
        }

        let pattern;
        if (language === "html") {
            pattern = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][\w:-]*)|(\s[a-zA-Z_:][\w:.-]*)(?=\s*=)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\/?>)/g;
            return applyTokenHighlighter(rawCode, pattern, (m) => {
                if (m[1]) return { cls: "tok-comment", text: m[1] };
                if (m[2]) return { cls: "tok-tag", text: m[2] };
                if (m[3]) return { cls: "tok-attr", text: m[3] };
                if (m[4]) return { cls: "tok-string", text: m[4] };
                if (m[5]) return { cls: "tok-punct", text: m[5] };
                return null;
            });
        }

        if (language === "json") {
            pattern = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
            return applyTokenHighlighter(rawCode, pattern, (m) => {
                if (m[1] && m[2]) return { cls: "tok-prop", text: m[1], suffix: m[2] };
                if (m[1]) return { cls: "tok-string", text: m[1] };
                if (m[3]) return { cls: "tok-keyword", text: m[3] };
                if (m[4]) return { cls: "tok-number", text: m[4] };
                return null;
            });
        }

        if (language === "sql") {
            pattern = /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*'|"(?:""|[^"])*")|\b(\d+(?:\.\d+)?)\b|\b([a-zA-Z_]\w*)\b/g;
            return applyTokenHighlighter(rawCode, pattern, (m) => {
                if (m[1]) return { cls: "tok-comment", text: m[1] };
                if (m[2]) return { cls: "tok-string", text: m[2] };
                if (m[3]) return { cls: "tok-number", text: m[3] };
                if (m[4] && SQL_KEYWORDS.has(m[4].toUpperCase())) return { cls: "tok-keyword", text: m[4] };
                return null;
            });
        }

        if (language === "css") {
            pattern = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([.#]?[a-zA-Z_-][\w-]*)(?=\s*\{)|([a-zA-Z-]+)(?=\s*:)|(#(?:[0-9a-fA-F]{3,8})\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?\b)/g;
            return applyTokenHighlighter(rawCode, pattern, (m) => {
                if (m[1]) return { cls: "tok-comment", text: m[1] };
                if (m[2]) return { cls: "tok-string", text: m[2] };
                if (m[3]) return { cls: "tok-tag", text: m[3] };
                if (m[4]) return { cls: "tok-prop", text: m[4] };
                if (m[5]) return { cls: "tok-number", text: m[5] };
                return null;
            });
        }

        // General C-like / JS / TS / PHP / Python / Bash tokenizer
        const hashComment = language === "python" || language === "bash" || language === "php";
        const commentGroup = hashComment
            ? "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|#[^\\n]*)"
            : "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)";

        const source =
            commentGroup +
            "|(`(?:\\\\.|[^`\\\\])*`|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')" +
            "|(\\$[a-zA-Z_]\\w*)" +
            "|\\b(\\d+(?:\\.\\d+)?)\\b" +
            "|\\b([a-zA-Z_]\\w*)(?=\\s*\\()" +
            "|\\b([a-zA-Z_]\\w*)\\b";

        pattern = new RegExp(source, "g");

        return applyTokenHighlighter(rawCode, pattern, (m) => {
            if (m[1]) return { cls: "tok-comment", text: m[1] };
            if (m[2]) return { cls: "tok-string", text: m[2] };
            if (m[3]) return { cls: "tok-var", text: m[3] };
            if (m[4]) return { cls: "tok-number", text: m[4] };
            if (m[5]) return { cls: COMMON_KEYWORDS.has(m[5]) ? "tok-keyword" : "tok-func", text: m[5] };
            if (m[6] && COMMON_KEYWORDS.has(m[6])) return { cls: "tok-keyword", text: m[6] };
            return null;
        });
    }

    function highlightLines(rawCode, language) {
        const html = highlightCode(rawCode, language);
        const lines = [];
        let openTag = null;

        html.split("\n").forEach((segment) => {
            let line = openTag ? `<span class="${openTag}">${segment}` : segment;
            const tagRegex = /<span class="([^"]+)">|<\/span>/g;
            let match;
            while ((match = tagRegex.exec(segment)) !== null) {
                openTag = match[1] || null;
            }
            if (openTag) {
                line += "</span>";
            }
            lines.push(line);
        });

        return lines;
    }

    /* =========================================================
       Storage
       ========================================================= */

    function loadState() {
        try {
            const rawLayout = localStorage.getItem(LAYOUT_KEY);
            if (rawLayout === "grid" || rawLayout === "list") {
                state.layout = rawLayout;
            }

            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw === null) {
                const now = Date.now();
                state.snippets = STARTER_SNIPPETS.map((s, idx) =>
                    normalizeSnippet({
                        ...s,
                        createdAt: now - (STARTER_SNIPPETS.length - idx) * 60000,
                        updatedAt: now - (STARTER_SNIPPETS.length - idx) * 60000
                    })
                );
                saveSnippets();
                return;
            }

            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                state.snippets = parsed.map(normalizeSnippet);
            } else {
                state.snippets = [];
            }
        } catch (err) {
            console.error("Failed to load saved snippets:", err);
            state.snippets = [];
            showToast("Could not read saved data from browser storage.", "error");
        }
    }

    function saveSnippets() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.snippets));
        } catch (err) {
            console.error("Failed to save snippets:", err);
            showToast("Storage full or blocked. Export a JSON backup!", "error");
        }
    }

    /* =========================================================
       Clipboard Copy (Modern + Fallback)
       ========================================================= */

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {
                // Fall through to execCommand fallback
            }
        }

        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.style.top = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();

        let copied = false;
        try {
            copied = document.execCommand("copy");
        } catch {
            copied = false;
        }
        document.body.removeChild(textarea);
        return copied;
    }

    async function copySnippet(snippet, triggerBtn = null) {
        const ok = await copyToClipboard(snippet.code);
        if (!ok) {
            showToast("Copy failed. Please open the code and copy manually.", "error");
            return;
        }

        snippet.copyCount = (snippet.copyCount || 0) + 1;
        saveSnippets();
        updateSidebarStats();

        if (triggerBtn) {
            const originalHtml = triggerBtn.dataset.origHtml || triggerBtn.innerHTML;
            triggerBtn.dataset.origHtml = originalHtml;
            triggerBtn.classList.add("copied");
            triggerBtn.innerHTML = `${icons.check}<span>Copied!</span>`;
            setTimeout(() => {
                triggerBtn.classList.remove("copied");
                triggerBtn.innerHTML = originalHtml;
            }, 1600);
        }

        // Update copy count labels without wiping active button animation
        const counterEl = document.querySelector(`[data-copy-count="${CSS.escape(snippet.id)}"]`);
        if (counterEl) {
            counterEl.textContent = snippet.copyCount > 0 ? `${snippet.copyCount}×` : "";
        }
        if (state.activeViewerId === snippet.id) {
            els.viewerCopies.textContent = `${snippet.copyCount} ${snippet.copyCount === 1 ? "copy" : "copies"}`;
        }

        showToast(`Copied "${snippet.title}"`, "success");
    }

    /* =========================================================
       Filtering & Sorting
       ========================================================= */

    function getFilteredSnippets() {
        const q = state.search.trim().toLowerCase();

        const filtered = state.snippets.filter((s) => {
            if (state.view === "pinned" && !s.pinned) return false;
            if (state.view === "copied" && s.copyCount <= 0) return false;
            if (state.category !== "all" && s.category !== state.category) return false;
            if (state.language !== "all" && s.language !== state.language) return false;
            if (state.tag && !s.tags.includes(state.tag)) return false;

            if (q) {
                const haystack = [
                    s.title,
                    s.language,
                    getLangMeta(s.language).label,
                    s.category,
                    s.description,
                    s.tags.join(" "),
                    s.code
                ].join(" ").toLowerCase();
                if (!haystack.includes(q)) return false;
            }
            return true;
        });

        filtered.sort((a, b) => {
            // Pinned items stay first in default views
            if (state.view !== "copied" && state.sort !== "copies") {
                if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
            }
            switch (state.sort) {
                case "oldest":
                    return a.createdAt - b.createdAt;
                case "title":
                    return a.title.localeCompare(b.title);
                case "language":
                    return getLangMeta(a.language).label.localeCompare(getLangMeta(b.language).label)
                        || a.title.localeCompare(b.title);
                case "copies":
                    return (b.copyCount - a.copyCount) || (b.updatedAt - a.updatedAt);
                case "newest":
                default:
                    return b.updatedAt - a.updatedAt;
            }
        });

        return filtered;
    }

    /* =========================================================
       SVG Icons
       ========================================================= */

    const icons = {
        copy: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
        check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
        star: (filled) => `<svg viewBox="0 0 24 24" width="14" height="14" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
        expand: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`,
        edit: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`,
        trash: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`
    };

    /* =========================================================
       Rendering
       ========================================================= */

    function updateSidebarStats() {
        const total = state.snippets.length;
        const pinned = state.snippets.filter((s) => s.pinned).length;
        const copiedItems = state.snippets.filter((s) => s.copyCount > 0).length;
        const totalCopies = state.snippets.reduce((acc, s) => acc + (s.copyCount || 0), 0);

        els.countAll.textContent = total;
        els.countPinned.textContent = pinned;
        els.countCopied.textContent = copiedItems;
        els.statTotal.textContent = total;
        els.statCopies.textContent = totalCopies;
    }

    function renderSidebar() {
        updateSidebarStats();

        // Active state for view buttons
        els.viewFilters.querySelectorAll(".sidebar-item").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.view === state.view);
        });

        // Categories
        const catCounts = new Map();
        state.snippets.forEach((s) => {
            catCounts.set(s.category, (catCounts.get(s.category) || 0) + 1);
        });
        const sortedCats = Array.from(catCounts.entries()).sort((a, b) => a[0].localeCompare(b[0]));

        let catHtml = `
            <button type="button" class="sidebar-item ${state.category === "all" ? "active" : ""}" data-category="all">
                <span class="item-label">All Categories</span>
                <span class="item-count">${state.snippets.length}</span>
            </button>`;
        sortedCats.forEach(([cat, count]) => {
            const active = state.category === cat ? "active" : "";
            catHtml += `
            <button type="button" class="sidebar-item ${active}" data-category="${escapeHtml(cat)}">
                <span class="item-label">${escapeHtml(cat)}</span>
                <span class="item-count">${count}</span>
            </button>`;
        });
        els.categoryFilters.innerHTML = catHtml;

        // Category datalist suggestions
        const defaultCats = ["Frontend", "Backend", "Database", "Utilities", "Scripts", "General"];
        const allCatNames = new Set([...defaultCats, ...catCounts.keys()]);
        els.categorySuggestions.innerHTML = Array.from(allCatNames)
            .sort((a, b) => a.localeCompare(b))
            .map((c) => `<option value="${escapeHtml(c)}"></option>`)
            .join("");

        // Languages
        const langCounts = new Map();
        state.snippets.forEach((s) => {
            langCounts.set(s.language, (langCounts.get(s.language) || 0) + 1);
        });
        const sortedLangs = Array.from(langCounts.entries()).sort((a, b) => b[1] - a[1]);

        let langHtml = `
            <button type="button" class="sidebar-item ${state.language === "all" ? "active" : ""}" data-language="all">
                <span class="item-label">All Languages</span>
                <span class="item-count">${state.snippets.length}</span>
            </button>`;
        sortedLangs.forEach(([lang, count]) => {
            const meta = getLangMeta(lang);
            const active = state.language === lang ? "active" : "";
            langHtml += `
            <button type="button" class="sidebar-item ${active}" data-language="${escapeHtml(lang)}">
                <span class="item-label">
                    <span class="lang-dot" style="background:${meta.color}"></span>
                    ${escapeHtml(meta.label)}
                </span>
                <span class="item-count">${count}</span>
            </button>`;
        });
        els.languageFilters.innerHTML = langHtml;
    }

    function renderActiveFilters() {
        const chips = [];
        if (state.search.trim()) {
            chips.push({ label: `Search: "${state.search.trim()}"`, type: "search" });
        }
        if (state.category !== "all") {
            chips.push({ label: `Category: ${state.category}`, type: "category" });
        }
        if (state.language !== "all") {
            chips.push({ label: `Language: ${getLangMeta(state.language).label}`, type: "language" });
        }
        if (state.tag) {
            chips.push({ label: `#${state.tag}`, type: "tag" });
        }

        if (chips.length === 0) {
            els.activeFilters.classList.add("hidden");
            els.activeFilters.innerHTML = "";
            return false;
        }

        els.activeFilters.classList.remove("hidden");
        els.activeFilters.innerHTML =
            chips
                .map(
                    (c) => `<span class="filter-chip">${escapeHtml(c.label)}<button type="button" data-clear-filter="${c.type}" aria-label="Remove filter">&times;</button></span>`
                )
                .join("") + `<button type="button" class="clear-all-link" id="clearFiltersInlineBtn">Clear all</button>`;
        return true;
    }

    function renderBulkBar() {
        if (!state.selectMode) {
            els.bulkBar.classList.add("hidden");
            els.selectModeBtn.classList.remove("active");
            return;
        }
        els.selectModeBtn.classList.add("active");
        els.bulkBar.classList.remove("hidden");
        const count = state.selectedIds.size;
        els.bulkCount.textContent = `${count} selected`;
        els.bulkCopyBtn.disabled = count === 0;
        els.bulkDeleteBtn.disabled = count === 0;
    }

    function renderSnippets() {
        const items = getFilteredSnippets();
        const hasFilters = renderActiveFilters();

        // Update heading
        const viewLabels = { all: "All Codes", pinned: "Pinned Codes", copied: "Most Copied" };
        els.viewTitle.textContent = state.language !== "all"
            ? getLangMeta(state.language).label
            : state.category !== "all"
                ? state.category
                : viewLabels[state.view] || "All Codes";

        els.resultCount.textContent = `${items.length} ${items.length === 1 ? "snippet" : "snippets"}`;

        // Layout class
        els.snippetsContainer.classList.toggle("list-view", state.layout === "list");
        els.gridViewBtn.classList.toggle("active", state.layout === "grid");
        els.gridViewBtn.setAttribute("aria-pressed", String(state.layout === "grid"));
        els.listViewBtn.classList.toggle("active", state.layout === "list");
        els.listViewBtn.setAttribute("aria-pressed", String(state.layout === "list"));

        els.copyAllBtn.disabled = items.length === 0;

        renderBulkBar();

        if (items.length === 0) {
            els.snippetsContainer.innerHTML = "";
            els.emptyState.classList.remove("hidden");
            if (state.snippets.length === 0) {
                els.emptyTitle.textContent = "Your vault is empty";
                els.emptyMessage.textContent = "Save your first code snippet to access and copy it anytime.";
                els.resetFiltersBtn.classList.add("hidden");
            } else {
                els.emptyTitle.textContent = "No matching codes";
                els.emptyMessage.textContent = "Try adjusting your search or clearing the active filters.";
                els.resetFiltersBtn.classList.toggle("hidden", !hasFilters && state.view === "all");
            }
            return;
        }

        els.emptyState.classList.add("hidden");

        els.snippetsContainer.innerHTML = items.map((s) => {
            const meta = getLangMeta(s.language);
            const previewCode = s.code.split("\n").slice(0, state.layout === "list" ? 3 : 8).join("\n");
            const highlighted = highlightCode(previewCode, s.language);
            const isSelected = state.selectedIds.has(s.id);
            const tagsHtml = s.tags
                .slice(0, 3)
                .map((tag) => `<button type="button" class="tag-chip" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`)
                .join("");

            return `
            <article class="snippet-card ${isSelected ? "selected" : ""}" data-id="${escapeHtml(s.id)}">
                <div class="card-header">
                    <div class="card-title-wrap">
                        ${state.selectMode ? `<input type="checkbox" class="select-checkbox" data-select-id="${escapeHtml(s.id)}" ${isSelected ? "checked" : ""} aria-label="Select ${escapeHtml(s.title)}">` : ""}
                        <div class="card-heading">
                            <h3 class="card-title" data-action="view" title="${escapeHtml(s.title)}">${escapeHtml(s.title)}</h3>
                            <div class="card-submeta">
                                <span class="lang-badge">
                                    <span class="lang-dot" style="background:${meta.color}"></span>
                                    ${escapeHtml(meta.short)}
                                </span>
                                <span class="cat-badge">${escapeHtml(s.category)}</span>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="card-copy-btn" data-action="copy" title="Copy code">
                        ${icons.copy}<span>Copy</span>
                    </button>
                </div>

                ${s.description ? `<p class="card-desc">${escapeHtml(s.description)}</p>` : ""}

                <div class="card-code-preview" data-action="view" title="Click to expand full code">
                    <pre><code>${highlighted}</code></pre>
                </div>

                <div class="card-footer">
                    <div class="tag-list">${tagsHtml}</div>
                    <div class="card-actions">
                        <span class="copy-counter" data-copy-count="${escapeHtml(s.id)}" title="Times copied">${s.copyCount > 0 ? `${s.copyCount}×` : ""}</span>
                        <button type="button" class="card-icon-btn ${s.pinned ? "pinned" : ""}" data-action="pin" title="${s.pinned ? "Unpin" : "Pin to top"}" aria-label="${s.pinned ? "Unpin" : "Pin"}">
                            ${icons.star(s.pinned)}
                        </button>
                        <button type="button" class="card-icon-btn" data-action="view" title="Expand code" aria-label="Expand code">
                            ${icons.expand}
                        </button>
                        <button type="button" class="card-icon-btn" data-action="edit" title="Edit code" aria-label="Edit code">
                            ${icons.edit}
                        </button>
                        <button type="button" class="card-icon-btn delete" data-action="delete" title="Delete code" aria-label="Delete code">
                            ${icons.trash}
                        </button>
                    </div>
                </div>
            </article>`;
        }).join("");
    }

    function renderAll() {
        renderSidebar();
        renderSnippets();
    }

    /* =========================================================
       Modals
       ========================================================= */

    function openModal(id) {
        const modal = $(id);
        if (!modal) return;
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }

    function closeModal(id) {
        const modal = $(id);
        if (!modal) return;
        modal.classList.add("hidden");
        if (id === "viewerModal") state.activeViewerId = null;

        const anyOpen = document.querySelector(".modal-overlay:not(.hidden)");
        if (!anyOpen) document.body.style.overflow = "";
    }

    function closeTopModal() {
        const open = Array.from(document.querySelectorAll(".modal-overlay:not(.hidden)"));
        if (open.length > 0) {
            closeModal(open[open.length - 1].id);
            return true;
        }
        return false;
    }

    /* Editor Modal */
    function updateEditorCounters() {
        const val = els.snippetCode.value;
        const lines = val.length === 0 ? 0 : val.split("\n").length;
        els.editorLineCount.textContent = `${lines} ${lines === 1 ? "line" : "lines"}`;
        els.editorCharCount.textContent = `${val.length} chars`;
    }

    function openEditor(snippet = null) {
        els.formError.classList.add("hidden");
        els.formError.textContent = "";

        if (snippet) {
            els.editorModalTitle.textContent = "Edit Code Snippet";
            els.saveSnippetBtn.textContent = "Update Code";
            els.snippetId.value = snippet.id;
            els.snippetTitle.value = snippet.title;
            els.snippetLanguage.value = snippet.language;
            els.snippetCategory.value = snippet.category;
            els.snippetTags.value = snippet.tags.join(", ");
            els.snippetDescription.value = snippet.description;
            els.snippetCode.value = snippet.code;
            els.snippetPinned.checked = snippet.pinned;
        } else {
            els.editorModalTitle.textContent = "New Code Snippet";
            els.saveSnippetBtn.textContent = "Save Code";
            els.snippetId.value = "";
            els.snippetTitle.value = "";
            els.snippetLanguage.value = state.language !== "all" ? state.language : "javascript";
            els.snippetCategory.value = state.category !== "all" ? state.category : "General";
            els.snippetTags.value = "";
            els.snippetDescription.value = "";
            els.snippetCode.value = "";
            els.snippetPinned.checked = state.view === "pinned";
        }

        updateEditorCounters();
        openModal("editorModal");
        setTimeout(() => els.snippetTitle.focus(), 40);
    }

    function handleSaveSnippet(event) {
        event.preventDefault();
        const title = els.snippetTitle.value.trim();
        const code = els.snippetCode.value;

        if (!title) {
            els.formError.textContent = "Please enter a title for your code snippet.";
            els.formError.classList.remove("hidden");
            els.snippetTitle.focus();
            return;
        }
        if (!code.trim()) {
            els.formError.textContent = "Please paste or write some code before saving.";
            els.formError.classList.remove("hidden");
            els.snippetCode.focus();
            return;
        }

        const existingId = els.snippetId.value;
        const now = Date.now();
        const tags = els.snippetTags.value
            .split(",")
            .map((t) => t.trim().toLowerCase().replace(/^#+/, ""))
            .filter(Boolean)
            .slice(0, 12);

        if (existingId) {
            const idx = state.snippets.findIndex((s) => s.id === existingId);
            if (idx !== -1) {
                state.snippets[idx] = {
                    ...state.snippets[idx],
                    title,
                    language: els.snippetLanguage.value,
                    category: els.snippetCategory.value.trim() || "General",
                    tags,
                    description: els.snippetDescription.value.trim(),
                    code,
                    pinned: els.snippetPinned.checked,
                    updatedAt: now
                };
                saveSnippets();
                closeModal("editorModal");
                renderAll();
                if (state.activeViewerId === existingId) {
                    openViewer(state.snippets[idx]);
                }
                showToast(`Updated "${title}"`, "success");
            }
        } else {
            const created = normalizeSnippet({
                title,
                language: els.snippetLanguage.value,
                category: els.snippetCategory.value.trim() || "General",
                tags,
                description: els.snippetDescription.value.trim(),
                code,
                pinned: els.snippetPinned.checked,
                copyCount: 0,
                createdAt: now,
                updatedAt: now
            });
            state.snippets.unshift(created);
            saveSnippets();
            closeModal("editorModal");
            renderAll();
            showToast(`Saved "${title}"`, "success");
        }
    }

    /* Viewer Modal */
    function openViewer(snippet) {
        if (!snippet) return;
        state.activeViewerId = snippet.id;
        const meta = getLangMeta(snippet.language);

        els.viewerLang.innerHTML = `<span class="lang-dot" style="background:${meta.color}"></span>${escapeHtml(meta.label)}`;
        els.viewerCategory.textContent = snippet.category;
        els.viewerCopies.textContent = `${snippet.copyCount} ${snippet.copyCount === 1 ? "copy" : "copies"}`;
        els.viewerTitle.textContent = snippet.title;
        els.viewerDescription.textContent = snippet.description;
        els.viewerDescription.classList.toggle("hidden", !snippet.description);
        els.viewerPinBtn.textContent = snippet.pinned ? "Unpin" : "Pin";

        const lines = snippet.code.split("\n");
        const highlightedLines = highlightLines(snippet.code, snippet.language);
        els.viewerCodeContainer.innerHTML = lines
            .map((_, idx) => {
                const lineNum = idx + 1;
                const lineHtml = highlightedLines[idx] ?? "";
                return `<div class="code-line"><span class="line-num" data-line-index="${idx}" title="Copy line ${lineNum}">${lineNum}</span><span class="line-code">${lineHtml || " "}</span></div>`;
            })
            .join("");

        els.viewerTags.innerHTML = snippet.tags
            .map((t) => `<span class="tag-chip">#${escapeHtml(t)}</span>`)
            .join("");

        els.viewerTimestamp.textContent = `Updated ${formatDate(snippet.updatedAt)}`;
        openModal("viewerModal");
    }

    /* Delete & Undo */
    function deleteSnippets(ids) {
        const idSet = new Set(ids);
        const removed = state.snippets.filter((s) => idSet.has(s.id));
        if (removed.length === 0) return;

        state.lastDeleted = removed;
        state.snippets = state.snippets.filter((s) => !idSet.has(s.id));
        ids.forEach((id) => state.selectedIds.delete(id));
        saveSnippets();

        if (state.activeViewerId && idSet.has(state.activeViewerId)) {
            closeModal("viewerModal");
        }
        renderAll();

        const msg = removed.length === 1
            ? `Deleted "${removed[0].title}"`
            : `Deleted ${removed.length} snippets`;

        showToast(msg, "info", {
            label: "Undo",
            onClick: () => {
                if (!state.lastDeleted || state.lastDeleted.length === 0) return;
                const existing = new Set(state.snippets.map((s) => s.id));
                const restore = state.lastDeleted.filter((s) => !existing.has(s.id));
                state.snippets = [...restore, ...state.snippets];
                state.lastDeleted = null;
                saveSnippets();
                renderAll();
                showToast(`Restored ${restore.length} ${restore.length === 1 ? "snippet" : "snippets"}`, "success");
            }
        });
    }

    /* Download Helper */
    function downloadFile(content, filename, mimeType = "text/plain;charset=utf-8") {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    /* Toasts */
    function showToast(message, type = "info", action = null) {
        const toast = document.createElement("div");
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;

        if (action) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "toast-action";
            btn.textContent = action.label;
            btn.addEventListener("click", () => {
                action.onClick();
                toast.remove();
            });
            toast.appendChild(btn);
        }

        els.toastContainer.appendChild(toast);
        const timeout = action ? 5500 : 2800;
        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transition = "opacity 0.2s";
            setTimeout(() => toast.remove(), 220);
        }, timeout);
    }

    /* Sidebar mobile drawer */
    function toggleSidebar(force) {
        const open = typeof force === "boolean" ? force : !els.sidebar.classList.contains("open");
        els.sidebar.classList.toggle("open", open);
        els.sidebarBackdrop.classList.toggle("open", open);
        els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    }

    function clearAllFilters() {
        state.view = "all";
        state.category = "all";
        state.language = "all";
        state.tag = null;
        state.search = "";
        els.searchInput.value = "";
        els.clearSearchBtn.classList.add("hidden");
        els.searchKbd.classList.remove("hidden");
        renderAll();
    }

    /* =========================================================
       Event Wiring
       ========================================================= */

    function bindEvents() {
        // Mobile drawer
        els.mobileMenuBtn.addEventListener("click", () => toggleSidebar());
        els.sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

        // Brand reset
        els.brandHome.addEventListener("click", (e) => {
            e.preventDefault();
            clearAllFilters();
        });

        // Top actions
        els.newCodeBtn.addEventListener("click", () => openEditor(null));
        els.emptyNewBtn.addEventListener("click", () => openEditor(null));
        els.openBackupBtn.addEventListener("click", () => openModal("backupModal"));
        els.openAboutBtn.addEventListener("click", () => openModal("aboutModal"));

        // Search
        els.searchInput.addEventListener("input", () => {
            state.search = els.searchInput.value;
            const hasVal = state.search.length > 0;
            els.clearSearchBtn.classList.toggle("hidden", !hasVal);
            els.searchKbd.classList.toggle("hidden", hasVal);
            renderSnippets();
        });

        els.clearSearchBtn.addEventListener("click", () => {
            state.search = "";
            els.searchInput.value = "";
            els.clearSearchBtn.classList.add("hidden");
            els.searchKbd.classList.remove("hidden");
            els.searchInput.focus();
            renderSnippets();
        });

        // Sidebar filters
        els.viewFilters.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-view]");
            if (!btn) return;
            state.view = btn.dataset.view;
            toggleSidebar(false);
            renderAll();
        });

        els.categoryFilters.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-category]");
            if (!btn) return;
            state.category = btn.dataset.category;
            toggleSidebar(false);
            renderAll();
        });

        els.languageFilters.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-language]");
            if (!btn) return;
            state.language = btn.dataset.language;
            toggleSidebar(false);
            renderAll();
        });

        // Toolbar controls
        els.sortSelect.addEventListener("change", () => {
            state.sort = els.sortSelect.value;
            renderSnippets();
        });

        els.gridViewBtn.addEventListener("click", () => {
            state.layout = "grid";
            localStorage.setItem(LAYOUT_KEY, "grid");
            renderSnippets();
        });

        els.listViewBtn.addEventListener("click", () => {
            state.layout = "list";
            localStorage.setItem(LAYOUT_KEY, "list");
            renderSnippets();
        });

        els.copyAllBtn.addEventListener("click", async () => {
            const visible = getFilteredSnippets();
            if (visible.length === 0) return;
            const ok = await copyToClipboard(formatSnippetBundle(visible));
            if (ok) {
                showToast(`Copied all ${visible.length} visible ${visible.length === 1 ? "code" : "codes"}!`, "success");
            } else {
                showToast("Copy failed.", "error");
            }
        });

        // Select mode & bulk bar
        els.selectModeBtn.addEventListener("click", () => {
            state.selectMode = !state.selectMode;
            if (!state.selectMode) state.selectedIds.clear();
            renderSnippets();
        });

        els.bulkCancelBtn.addEventListener("click", () => {
            state.selectMode = false;
            state.selectedIds.clear();
            renderSnippets();
        });

        els.bulkSelectAllBtn.addEventListener("click", () => {
            const visible = getFilteredSnippets();
            const allSelected = visible.length > 0 && visible.every((s) => state.selectedIds.has(s.id));
            if (allSelected) {
                visible.forEach((s) => state.selectedIds.delete(s.id));
            } else {
                visible.forEach((s) => state.selectedIds.add(s.id));
            }
            renderSnippets();
        });

        els.bulkCopyBtn.addEventListener("click", async () => {
            const picked = state.snippets.filter((s) => state.selectedIds.has(s.id));
            if (picked.length === 0) return;
            const ok = await copyToClipboard(formatSnippetBundle(picked));
            if (ok) {
                showToast(`Copied ${picked.length} selected ${picked.length === 1 ? "code" : "codes"}!`, "success");
            } else {
                showToast("Copy failed.", "error");
            }
        });

        els.bulkDeleteBtn.addEventListener("click", () => {
            if (state.selectedIds.size === 0) return;
            const ids = Array.from(state.selectedIds);
            deleteSnippets(ids);
            if (state.selectedIds.size === 0) {
                state.selectMode = false;
                renderBulkBar();
            }
        });

        // Active filter chips
        els.activeFilters.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-clear-filter]");
            if (btn) {
                const t = btn.dataset.clearFilter;
                if (t === "search") {
                    state.search = "";
                    els.searchInput.value = "";
                    els.clearSearchBtn.classList.add("hidden");
                    els.searchKbd.classList.remove("hidden");
                } else if (t === "category") {
                    state.category = "all";
                } else if (t === "language") {
                    state.language = "all";
                } else if (t === "tag") {
                    state.tag = null;
                }
                renderAll();
                return;
            }
            if (e.target.id === "clearFiltersInlineBtn") {
                clearAllFilters();
            }
        });

        els.resetFiltersBtn.addEventListener("click", clearAllFilters);

        // Snippet card interactions (delegated)
        els.snippetsContainer.addEventListener("click", (e) => {
            const checkbox = e.target.closest("[data-select-id]");
            if (checkbox) {
                const id = checkbox.dataset.selectId;
                if (checkbox.checked) state.selectedIds.add(id);
                else state.selectedIds.delete(id);
                const card = checkbox.closest(".snippet-card");
                if (card) card.classList.toggle("selected", checkbox.checked);
                renderBulkBar();
                return;
            }

            const tagBtn = e.target.closest("[data-tag]");
            if (tagBtn) {
                state.tag = tagBtn.dataset.tag;
                renderAll();
                return;
            }

            const actionEl = e.target.closest("[data-action]");
            if (!actionEl) return;

            const card = actionEl.closest(".snippet-card");
            if (!card) return;
            const snippet = state.snippets.find((s) => s.id === card.dataset.id);
            if (!snippet) return;

            const action = actionEl.dataset.action;
            if (action === "copy") {
                copySnippet(snippet, actionEl);
            } else if (action === "view") {
                openViewer(snippet);
            } else if (action === "edit") {
                openEditor(snippet);
            } else if (action === "delete") {
                deleteSnippets([snippet.id]);
            } else if (action === "pin") {
                snippet.pinned = !snippet.pinned;
                snippet.updatedAt = Date.now();
                saveSnippets();
                renderAll();
                showToast(snippet.pinned ? `Pinned "${snippet.title}"` : `Unpinned "${snippet.title}"`, "info");
            }
        });

        // Editor form
        els.snippetForm.addEventListener("submit", handleSaveSnippet);
        els.snippetCode.addEventListener("input", updateEditorCounters);
        els.snippetCode.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                e.preventDefault();
                const start = els.snippetCode.selectionStart;
                const end = els.snippetCode.selectionEnd;
                const value = els.snippetCode.value;
                els.snippetCode.value = value.slice(0, start) + "    " + value.slice(end);
                els.snippetCode.selectionStart = els.snippetCode.selectionEnd = start + 4;
                updateEditorCounters();
            }
        });

        // Viewer actions
        els.viewerCopyBtn.addEventListener("click", () => {
            const snippet = state.snippets.find((s) => s.id === state.activeViewerId);
            if (snippet) copySnippet(snippet, els.viewerCopyBtn);
        });

        els.viewerDownloadBtn.addEventListener("click", () => {
            const snippet = state.snippets.find((s) => s.id === state.activeViewerId);
            if (!snippet) return;
            const ext = getLangMeta(snippet.language).ext;
            downloadFile(snippet.code, `${slugifyFilename(snippet.title)}.${ext}`);
            showToast(`Downloaded ${slugifyFilename(snippet.title)}.${ext}`, "success");
        });

        els.viewerPinBtn.addEventListener("click", () => {
            const snippet = state.snippets.find((s) => s.id === state.activeViewerId);
            if (!snippet) return;
            snippet.pinned = !snippet.pinned;
            saveSnippets();
            els.viewerPinBtn.textContent = snippet.pinned ? "Unpin" : "Pin";
            renderAll();
        });

        els.viewerDuplicateBtn.addEventListener("click", () => {
            const snippet = state.snippets.find((s) => s.id === state.activeViewerId);
            if (!snippet) return;
            const now = Date.now();
            const copy = normalizeSnippet({
                ...snippet,
                id: generateId(),
                title: `${snippet.title} (Copy)`,
                copyCount: 0,
                pinned: false,
                createdAt: now,
                updatedAt: now
            });
            state.snippets.unshift(copy);
            saveSnippets();
            renderAll();
            openViewer(copy);
            showToast("Duplicated snippet", "success");
        });

        els.viewerEditBtn.addEventListener("click", () => {
            const snippet = state.snippets.find((s) => s.id === state.activeViewerId);
            if (snippet) openEditor(snippet);
        });

        els.viewerDeleteBtn.addEventListener("click", () => {
            if (!state.activeViewerId) return;
            deleteSnippets([state.activeViewerId]);
        });

        // Click line number to copy single line
        els.viewerCodeContainer.addEventListener("click", async (e) => {
            const numEl = e.target.closest("[data-line-index]");
            if (!numEl) return;
            const snippet = state.snippets.find((s) => s.id === state.activeViewerId);
            if (!snippet) return;
            const idx = Number(numEl.dataset.lineIndex);
            const lines = snippet.code.split("\n");
            if (idx >= 0 && idx < lines.length) {
                const ok = await copyToClipboard(lines[idx]);
                if (ok) showToast(`Copied line ${idx + 1}`, "success");
            }
        });

        // Backup modal actions
        els.copyAllVaultBtn.addEventListener("click", async () => {
            if (state.snippets.length === 0) {
                showToast("No saved codes to copy yet.", "info");
                return;
            }
            const ok = await copyToClipboard(formatSnippetBundle(state.snippets));
            if (ok) {
                showToast(`Copied every saved code (${state.snippets.length} snippets)!`, "success");
            }
        });

        els.exportJsonBtn.addEventListener("click", () => {
            const payload = JSON.stringify(state.snippets, null, 2);
            const date = new Date().toISOString().slice(0, 10);
            downloadFile(payload, `kanguva-codes-${date}.json`, "application/json;charset=utf-8");
            showToast("Exported JSON backup", "success");
        });

        els.exportMdBtn.addEventListener("click", () => {
            if (state.snippets.length === 0) {
                showToast("No saved codes to export.", "info");
                return;
            }
            const md = `# KANGUVA 3.0 — Saved Codes\n\n` + formatSnippetBundle(state.snippets) + "\n";
            const date = new Date().toISOString().slice(0, 10);
            downloadFile(md, `kanguva-codes-${date}.md`, "text/markdown;charset=utf-8");
            showToast("Exported Markdown file", "success");
        });

        els.importJsonInput.addEventListener("change", (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;

            const mode = document.querySelector('input[name="importMode"]:checked')?.value || "merge";
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const parsed = JSON.parse(String(reader.result));
                    if (!Array.isArray(parsed)) {
                        throw new Error("Expected a JSON array of snippets.");
                    }
                    const imported = parsed.map(normalizeSnippet).filter((s) => s.code.trim().length > 0);
                    if (mode === "replace") {
                        state.snippets = imported;
                        showToast(`Replaced vault with ${imported.length} snippets`, "success");
                    } else {
                        const existingKeys = new Set(
                            state.snippets.map((s) => `${s.title.toLowerCase()}::${s.code}`)
                        );
                        let added = 0;
                        imported.forEach((item) => {
                            const key = `${item.title.toLowerCase()}::${item.code}`;
                            if (!existingKeys.has(key)) {
                                item.id = generateId();
                                state.snippets.unshift(item);
                                existingKeys.add(key);
                                added++;
                            }
                        });
                        showToast(`Imported ${added} new ${added === 1 ? "snippet" : "snippets"}`, "success");
                    }
                    saveSnippets();
                    renderAll();
                } catch (err) {
                    console.error(err);
                    showToast("Invalid backup JSON file.", "error");
                } finally {
                    els.importJsonInput.value = "";
                }
            };
            reader.readAsText(file);
        });

        els.restoreStartersBtn.addEventListener("click", () => {
            const existingKeys = new Set(state.snippets.map((s) => `${s.title.toLowerCase()}::${s.code}`));
            const now = Date.now();
            let added = 0;
            STARTER_SNIPPETS.forEach((s) => {
                const key = `${s.title.toLowerCase()}::${s.code}`;
                if (!existingKeys.has(key)) {
                    state.snippets.push(normalizeSnippet({ ...s, createdAt: now, updatedAt: now }));
                    added++;
                }
            });
            saveSnippets();
            renderAll();
            showToast(added > 0 ? `Added ${added} starter snippets` : "Starter samples already present", "success");
        });

        els.clearAllBtn.addEventListener("click", () => {
            if (state.snippets.length === 0) {
                showToast("Vault is already empty.", "info");
                return;
            }
            const confirmed = window.confirm(`Delete all ${state.snippets.length} saved code snippets? You can undo right after.`);
            if (!confirmed) return;
            deleteSnippets(state.snippets.map((s) => s.id));
            closeModal("backupModal");
        });

        // Close modal buttons & backdrop clicks
        document.querySelectorAll("[data-close-modal]").forEach((btn) => {
            btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
        });

        document.querySelectorAll(".modal-overlay").forEach((overlay) => {
            overlay.addEventListener("click", (e) => {
                if (e.target === overlay) closeModal(overlay.id);
            });
        });

        // Keyboard shortcuts
        document.addEventListener("keydown", (e) => {
            const activeTag = document.activeElement?.tagName;
            const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                els.searchInput.focus();
                els.searchInput.select();
                return;
            }

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
                if (!els.editorModal.classList.contains("hidden")) {
                    e.preventDefault();
                    els.snippetForm.requestSubmit();
                }
                return;
            }

            if (e.key === "Escape") {
                if (closeTopModal()) return;
                if (state.selectMode) {
                    state.selectMode = false;
                    state.selectedIds.clear();
                    renderSnippets();
                }
                return;
            }

            if (isTyping) return;

            if (e.key === "/") {
                e.preventDefault();
                els.searchInput.focus();
            } else if (e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();
                openEditor(null);
            }
        });
    }

    /* =========================================================
       Animated Background Particle Constellation
       ========================================================= */

    function initBackgroundAnimation() {
        const canvas = document.getElementById("bgCanvas");
        if (!canvas || !canvas.getContext) return;
        const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        const ctx = canvas.getContext("2d");
        const palette = [
            "245, 197, 66",  // amber gold
            "255, 46, 98",   // neon crimson
            "255, 0, 170",   // electric magenta
            "168, 85, 247",  // neon violet
            "56, 165, 255",  // electric blue
            "0, 235, 255",   // bright cyan
            "16, 235, 168"   // emerald glow
        ];

        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let particles = [];
        let shootingStars = [];
        let frameCount = 0;
        const mouse = { x: -9999, y: -9999, active: false };

        function createParticles() {
            const count = width < 640 ? 34 : width < 1100 ? 54 : 76;
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.55,
                vy: (Math.random() - 0.5) * 0.55,
                r: Math.random() * 2.2 + 1.0,
                color: palette[Math.floor(Math.random() * palette.length)],
                alpha: Math.random() * 0.45 + 0.42,
                pulsePhase: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.03 + 0.012
            }));
        }

        function spawnShootingStar() {
            const fromLeft = Math.random() > 0.35;
            shootingStars.push({
                x: fromLeft ? -40 : width + 40,
                y: Math.random() * height * 0.65,
                vx: (fromLeft ? 1 : -1) * (Math.random() * 5 + 5),
                vy: Math.random() * 2.2 + 1.2,
                len: Math.random() * 90 + 70,
                life: 1,
                color: palette[Math.floor(Math.random() * palette.length)]
            });
        }

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            createParticles();
        }

        function step() {
            ctx.clearRect(0, 0, width, height);
            frameCount++;

            if (frameCount % 160 === 0 && shootingStars.length < 3) {
                spawnShootingStar();
            }

            // Colorful shooting streaks
            for (let s = shootingStars.length - 1; s >= 0; s--) {
                const st = shootingStars[s];
                st.x += st.vx;
                st.y += st.vy;
                st.life -= 0.011;
                if (st.life <= 0 || st.x < -200 || st.x > width + 200 || st.y > height + 200) {
                    shootingStars.splice(s, 1);
                    continue;
                }
                const tailX = st.x - st.vx * (st.len / 7);
                const tailY = st.y - st.vy * (st.len / 7);
                const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
                grad.addColorStop(0, `rgba(${st.color}, ${st.life * 0.9})`);
                grad.addColorStop(1, `rgba(${st.color}, 0)`);
                ctx.beginPath();
                ctx.moveTo(st.x, st.y);
                ctx.lineTo(tailX, tailY);
                ctx.strokeStyle = grad;
                ctx.lineWidth = 2.2;
                ctx.lineCap = "round";
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(st.x, st.y, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${st.life})`;
                ctx.fill();
            }

            const maxDist = width < 640 ? 105 : 145;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.pulsePhase += p.pulseSpeed;
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < -12) p.x = width + 12;
                else if (p.x > width + 12) p.x = -12;
                if (p.y < -12) p.y = height + 12;
                else if (p.y > height + 12) p.y = -12;

                // Subtle cursor constellation interaction
                if (mouse.active) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 185 && dist > 1) {
                        const pull = (1 - dist / 185) * 0.018;
                        p.x += dx * pull;
                        p.y += dy * pull;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(${p.color}, ${(1 - dist / 185) * 0.42})`;
                        ctx.lineWidth = 1.1;
                        ctx.stroke();
                    }
                }

                // Rainbow gradient lines between nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < maxDist) {
                        const lineAlpha = (1 - dist / maxDist) * 0.28;
                        const lg = ctx.createLinearGradient(p.x, p.y, q.x, q.y);
                        lg.addColorStop(0, `rgba(${p.color}, ${lineAlpha})`);
                        lg.addColorStop(1, `rgba(${q.color}, ${lineAlpha})`);
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = lg;
                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }

                // Glowing colorful particle halo + core
                const glowAlpha = p.alpha + Math.sin(p.pulsePhase) * 0.22;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${Math.max(0.08, glowAlpha * 0.26)})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${Math.max(0.28, glowAlpha)})`;
                ctx.fill();
            }

            requestAnimationFrame(step);
        }

        let resizeTimer;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resize, 150);
        });

        window.addEventListener("pointermove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.active = true;
        }, { passive: true });

        window.addEventListener("pointerleave", () => {
            mouse.active = false;
        });

        resize();
        spawnShootingStar();
        requestAnimationFrame(step);
    }

    /* =========================================================
       Bootstrap
       ========================================================= */

    function init() {
        loadState();
        bindEvents();
        renderAll();
        initBackgroundAnimation();
    }

    init();
})();
