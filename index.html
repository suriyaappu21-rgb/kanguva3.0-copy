<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KANGUVA 3.0 — Code Vault</title>
    <link rel="icon" type="image/jpeg" href="lion-logo.jpg">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Animated Background -->
    <div class="bg-effects" aria-hidden="true">
        <div class="bg-aurora"></div>
        <div class="bg-orb orb-gold"></div>
        <div class="bg-orb orb-red"></div>
        <div class="bg-orb orb-blue"></div>
        <div class="bg-orb orb-violet"></div>
        <div class="bg-orb orb-emerald"></div>
        <div class="bg-grid"></div>
        <canvas id="bgCanvas"></canvas>
    </div>

    <div class="app-shell">
        <!-- Header -->
        <header class="topbar">
            <div class="topbar-left">
                <button type="button" class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle sidebar" aria-expanded="false">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
                <a href="index.php" class="brand" id="brandHome">
                    <img src="lion-logo.jpg" alt="Kanguva 3.0 lion logo" class="brand-logo">
                    <div class="brand-text">
                        <span class="brand-name">KANGUVA <span class="accent">3.0</span></span>
                        <span class="brand-sub">Personal Code Vault</span>
                    </div>
                </a>
            </div>

            <div class="topbar-search">
                <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                    type="search"
                    id="searchInput"
                    placeholder="Search titles, code, tags, or language..."
                    autocomplete="off"
                    aria-label="Search saved codes"
                >
                <kbd class="kbd-hint" id="searchKbd">/</kbd>
                <button type="button" class="clear-search-btn hidden" id="clearSearchBtn" aria-label="Clear search">&times;</button>
            </div>

            <div class="topbar-actions">
                <nav class="top-nav" aria-label="Primary">
                    <button type="button" class="nav-btn" id="openBackupBtn" title="Import or Export codes">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        <span>Backup</span>
                    </button>
                    <button type="button" class="nav-btn" id="openAboutBtn" title="About & Shortcuts">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        <span>About</span>
                    </button>
                </nav>
                <button type="button" class="btn btn-primary" id="newCodeBtn">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    <span>New Code</span>
                </button>
            </div>
        </header>

        <!-- Body Layout -->
        <div class="workspace">
            <div class="sidebar-backdrop" id="sidebarBackdrop"></div>

            <!-- Sidebar -->
            <aside class="sidebar" id="sidebar" aria-label="Filters">
                <section class="sidebar-section">
                    <h3 class="sidebar-title">Views</h3>
                    <div class="sidebar-list" id="viewFilters">
                        <button type="button" class="sidebar-item active" data-view="all">
                            <span class="item-label">
                                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="16 18 22 12 16 6"></polyline>
                                    <polyline points="8 6 2 12 8 18"></polyline>
                                </svg>
                                All Codes
                            </span>
                            <span class="item-count" id="countAll">0</span>
                        </button>
                        <button type="button" class="sidebar-item" data-view="pinned">
                            <span class="item-label">
                                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                </svg>
                                Pinned
                            </span>
                            <span class="item-count" id="countPinned">0</span>
                        </button>
                        <button type="button" class="sidebar-item" data-view="copied">
                            <span class="item-label">
                                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                </svg>
                                Most Copied
                            </span>
                            <span class="item-count" id="countCopied">0</span>
                        </button>
                    </div>
                </section>

                <section class="sidebar-section">
                    <h3 class="sidebar-title">Categories</h3>
                    <div class="sidebar-list" id="categoryFilters"></div>
                </section>

                <section class="sidebar-section">
                    <h3 class="sidebar-title">Languages</h3>
                    <div class="sidebar-list" id="languageFilters"></div>
                </section>

                <div class="sidebar-footer">
                    <div class="vault-stats">
                        <div class="stat-box">
                            <span class="stat-num" id="statTotal">0</span>
                            <span class="stat-lbl">Saved</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-num" id="statCopies">0</span>
                            <span class="stat-lbl">Copies</span>
                        </div>
                    </div>
                    <p class="vault-note">Saved locally in this browser. Use <strong>Backup</strong> to export anytime.</p>
                </div>
            </aside>

            <!-- Main Content -->
            <main class="content">
                <div class="toolbar">
                    <div class="toolbar-heading">
                        <h1 id="viewTitle">All Codes</h1>
                        <span class="result-pill" id="resultCount">0 snippets</span>
                    </div>

                    <div class="toolbar-controls">
                        <button type="button" class="btn btn-secondary" id="copyAllBtn" title="Copy every visible code snippet">
                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                            <span>Copy All</span>
                        </button>

                        <button type="button" class="btn btn-ghost" id="selectModeBtn" title="Select multiple snippets">
                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="9 11 12 14 22 4"></polyline>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                            </svg>
                            <span>Select</span>
                        </button>

                        <select id="sortSelect" class="select-control" aria-label="Sort snippets">
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                            <option value="title">Title A–Z</option>
                            <option value="language">Language</option>
                            <option value="copies">Most Copied</option>
                        </select>

                        <div class="segmented" role="group" aria-label="Layout mode">
                            <button type="button" class="seg-btn active" id="gridViewBtn" title="Grid view" aria-pressed="true">
                                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="3" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="14" width="7" height="7"></rect>
                                    <rect x="3" y="14" width="7" height="7"></rect>
                                </svg>
                            </button>
                            <button type="button" class="seg-btn" id="listViewBtn" title="List view" aria-pressed="false">
                                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="8" y1="6" x2="21" y2="6"></line>
                                    <line x1="8" y1="12" x2="21" y2="12"></line>
                                    <line x1="8" y1="18" x2="21" y2="18"></line>
                                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Active Filter Chips -->
                <div class="active-filters hidden" id="activeFilters"></div>

                <!-- Bulk Action Bar -->
                <div class="bulk-bar hidden" id="bulkBar">
                    <span class="bulk-count" id="bulkCount">0 selected</span>
                    <div class="bulk-actions">
                        <button type="button" class="btn btn-sm btn-secondary" id="bulkSelectAllBtn">Select All Visible</button>
                        <button type="button" class="btn btn-sm btn-primary" id="bulkCopyBtn">Copy Selected</button>
                        <button type="button" class="btn btn-sm btn-danger" id="bulkDeleteBtn">Delete</button>
                        <button type="button" class="btn btn-sm btn-ghost" id="bulkCancelBtn">Done</button>
                    </div>
                </div>

                <!-- Snippets Grid / List -->
                <section class="snippets-grid" id="snippetsContainer" aria-live="polite"></section>

                <!-- Empty State -->
                <div class="empty-state hidden" id="emptyState">
                    <div class="empty-icon">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="16 18 22 12 16 6"></polyline>
                            <polyline points="8 6 2 12 8 18"></polyline>
                        </svg>
                    </div>
                    <h2 id="emptyTitle">No matching codes</h2>
                    <p id="emptyMessage">Try clearing your filters or save a new code snippet.</p>
                    <div class="empty-actions">
                        <button type="button" class="btn btn-secondary hidden" id="resetFiltersBtn">Clear Filters</button>
                        <button type="button" class="btn btn-primary" id="emptyNewBtn">+ Save New Code</button>
                    </div>
                </div>

                <footer class="app-footer">
                    <div class="footer-info">
                        <span>© 2026 KANGUVA 3.0</span>
                        <span class="dot">•</span>
                        <span>Save once, copy any code in one click</span>
                    </div>

                    <div class="social-links" aria-label="Social media links">
                        <a
                            href="https://www.instagram.com/_adithyn_s_?knvt=MTIzNmZieDhybHNwdg=="
                            class="social-link social-instagram"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram profile (opens in a new tab)"
                            title="Instagram"
                        >
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                            <span>Instagram</span>
                        </a>

                        <a
                            href="https://youtu.be/_Vp-jCG7gno?si=eALoWGgymqRlC6-C"
                            class="social-link social-youtube"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube link (opens in a new tab)"
                            title="YouTube"
                        >
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                                <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"/>
                            </svg>
                            <span>YouTube</span>
                        </a>
                    </div>
                </footer>
            </main>
        </div>
    </div>

    <!-- Modal: Create / Edit Snippet -->
    <div class="modal-overlay hidden" id="editorModal" role="dialog" aria-modal="true" aria-labelledby="editorModalTitle">
        <div class="modal modal-lg">
            <div class="modal-header">
                <h2 id="editorModalTitle">New Code Snippet</h2>
                <button type="button" class="icon-btn" data-close-modal="editorModal" aria-label="Close modal">&times;</button>
            </div>
            <form id="snippetForm" class="modal-body" novalidate>
                <input type="hidden" id="snippetId">

                <div class="form-row">
                    <div class="form-group flex-2">
                        <label for="snippetTitle">Title <span class="req">*</span></label>
                        <input type="text" id="snippetTitle" placeholder="e.g., Fetch API with Error Handling" maxlength="100" required>
                    </div>
                    <div class="form-group flex-1">
                        <label for="snippetLanguage">Language</label>
                        <select id="snippetLanguage">
                            <option value="javascript">JavaScript</option>
                            <option value="typescript">TypeScript</option>
                            <option value="html">HTML</option>
                            <option value="css">CSS</option>
                            <option value="php">PHP</option>
                            <option value="python">Python</option>
                            <option value="java">Java</option>
                            <option value="c">C</option>
                            <option value="cpp">C++</option>
                            <option value="csharp">C#</option>
                            <option value="sql">SQL</option>
                            <option value="json">JSON</option>
                            <option value="bash">Bash / Shell</option>
                            <option value="markdown">Markdown</option>
                            <option value="plaintext">Plain Text</option>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group flex-1">
                        <label for="snippetCategory">Category</label>
                        <input type="text" id="snippetCategory" list="categorySuggestions" placeholder="Frontend, Backend, Utilities..." maxlength="40">
                        <datalist id="categorySuggestions">
                            <option value="Frontend"></option>
                            <option value="Backend"></option>
                            <option value="Database"></option>
                            <option value="Utilities"></option>
                            <option value="Scripts"></option>
                            <option value="General"></option>
                        </datalist>
                    </div>
                    <div class="form-group flex-1">
                        <label for="snippetTags">Tags <span class="label-hint">(comma separated)</span></label>
                        <input type="text" id="snippetTags" placeholder="api, async, helper" maxlength="140">
                    </div>
                </div>

                <div class="form-group">
                    <label for="snippetDescription">Notes / Description <span class="label-hint">(optional)</span></label>
                    <input type="text" id="snippetDescription" placeholder="Short note about what this code does..." maxlength="240">
                </div>

                <div class="form-group">
                    <div class="code-label-row">
                        <label for="snippetCode">Code <span class="req">*</span></label>
                        <div class="code-meta-badges">
                            <span id="editorLineCount">0 lines</span>
                            <span id="editorCharCount">0 chars</span>
                            <span class="tab-tip">Tab = 4 spaces</span>
                        </div>
                    </div>
                    <textarea id="snippetCode" class="code-textarea" spellcheck="false" placeholder="Paste or write your code here..." required></textarea>
                </div>

                <label class="checkbox-inline">
                    <input type="checkbox" id="snippetPinned">
                    <span>Pin this snippet to the top</span>
                </label>

                <p class="form-error hidden" id="formError" role="alert"></p>

                <div class="modal-footer">
                    <button type="button" class="btn btn-ghost" data-close-modal="editorModal">Cancel</button>
                    <button type="submit" class="btn btn-primary" id="saveSnippetBtn">Save Code</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal: Full Code Viewer -->
    <div class="modal-overlay hidden" id="viewerModal" role="dialog" aria-modal="true" aria-labelledby="viewerTitle">
        <div class="modal modal-xl">
            <div class="modal-header viewer-header">
                <div class="viewer-title-wrap">
                    <div class="viewer-badges">
                        <span class="lang-badge" id="viewerLang">JS</span>
                        <span class="cat-badge" id="viewerCategory">General</span>
                        <span class="meta-text" id="viewerCopies">0 copies</span>
                    </div>
                    <h2 id="viewerTitle">Snippet Title</h2>
                    <p class="viewer-desc" id="viewerDescription"></p>
                </div>
                <button type="button" class="icon-btn" data-close-modal="viewerModal" aria-label="Close viewer">&times;</button>
            </div>

            <div class="modal-body viewer-body">
                <div class="viewer-toolbar">
                    <span class="viewer-hint">Click any line number to copy that line</span>
                    <div class="viewer-actions">
                        <button type="button" class="btn btn-primary btn-sm" id="viewerCopyBtn">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                            <span>Copy Code</span>
                        </button>
                        <button type="button" class="btn btn-secondary btn-sm" id="viewerDownloadBtn">Download</button>
                        <button type="button" class="btn btn-ghost btn-sm" id="viewerPinBtn">Pin</button>
                        <button type="button" class="btn btn-ghost btn-sm" id="viewerDuplicateBtn">Duplicate</button>
                        <button type="button" class="btn btn-ghost btn-sm" id="viewerEditBtn">Edit</button>
                        <button type="button" class="btn btn-danger-ghost btn-sm" id="viewerDeleteBtn">Delete</button>
                    </div>
                </div>

                <div class="code-viewer-wrap">
                    <div class="code-viewer" id="viewerCodeContainer"></div>
                </div>

                <div class="viewer-meta-footer">
                    <div class="tag-list" id="viewerTags"></div>
                    <span class="meta-text" id="viewerTimestamp"></span>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal: Import / Export Backup -->
    <div class="modal-overlay hidden" id="backupModal" role="dialog" aria-modal="true" aria-labelledby="backupModalTitle">
        <div class="modal modal-md">
            <div class="modal-header">
                <h2 id="backupModalTitle">Backup & Export</h2>
                <button type="button" class="icon-btn" data-close-modal="backupModal" aria-label="Close modal">&times;</button>
            </div>
            <div class="modal-body backup-body">
                <div class="backup-card">
                    <div>
                        <h3>Copy Every Saved Code</h3>
                        <p>Copy all saved snippets into your clipboard as formatted Markdown blocks.</p>
                    </div>
                    <button type="button" class="btn btn-primary btn-sm" id="copyAllVaultBtn">Copy All</button>
                </div>

                <div class="backup-card">
                    <div>
                        <h3>Export JSON Backup</h3>
                        <p>Download a complete <code>.json</code> backup of your codes to keep or move to another device.</p>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" id="exportJsonBtn">Export JSON</button>
                </div>

                <div class="backup-card">
                    <div>
                        <h3>Export Markdown File</h3>
                        <p>Download all codes as a single readable <code>.md</code> document with fenced code blocks.</p>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" id="exportMdBtn">Export MD</button>
                </div>

                <div class="backup-card backup-import">
                    <div>
                        <h3>Import JSON Backup</h3>
                        <p>Restore codes from a previously exported file. Duplicates with matching titles and code are skipped.</p>
                        <div class="import-mode">
                            <label><input type="radio" name="importMode" value="merge" checked> Merge with existing</label>
                            <label><input type="radio" name="importMode" value="replace"> Replace all</label>
                        </div>
                    </div>
                    <label class="btn btn-secondary btn-sm file-btn">
                        Choose File
                        <input type="file" id="importJsonInput" accept=".json,application/json" hidden>
                    </label>
                </div>

                <div class="backup-danger-zone">
                    <span class="meta-text">Need a fresh start?</span>
                    <div class="danger-btns">
                        <button type="button" class="btn btn-ghost btn-sm" id="restoreStartersBtn">Add Starter Samples</button>
                        <button type="button" class="btn btn-danger-ghost btn-sm" id="clearAllBtn">Delete All Codes</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal: About & Shortcuts -->
    <div class="modal-overlay hidden" id="aboutModal" role="dialog" aria-modal="true" aria-labelledby="aboutModalTitle">
        <div class="modal modal-md">
            <div class="modal-header">
                <h2 id="aboutModalTitle">About KANGUVA 3.0</h2>
                <button type="button" class="icon-btn" data-close-modal="aboutModal" aria-label="Close modal">&times;</button>
            </div>
            <div class="modal-body about-body">
                <div class="about-brand">
                    <img src="lion-logo.jpg" alt="Kanguva 3.0 lion logo" class="about-logo">
                    <div>
                        <h3>Your Personal Code Vault</h3>
                        <p>Save, organize, search, and copy any code snippet in one click — or copy every snippet together when you need them all.</p>
                    </div>
                </div>

                <div class="shortcuts-box">
                    <h4>Keyboard Shortcuts</h4>
                    <div class="shortcut-row"><span>Search codes</span><kbd>/</kbd></div>
                    <div class="shortcut-row"><span>Quick search focus</span><kbd>Ctrl + K</kbd></div>
                    <div class="shortcut-row"><span>New code snippet</span><kbd>N</kbd></div>
                    <div class="shortcut-row"><span>Save while editing</span><kbd>Ctrl + S</kbd></div>
                    <div class="shortcut-row"><span>Close modal / dialog</span><kbd>Esc</kbd></div>
                </div>

                <p class="meta-text">All snippets are stored locally inside your browser (<code>localStorage</code>) with zero account required. Export a JSON backup anytime from the <strong>Backup</strong> menu.</p>
            </div>
        </div>
    </div>

    <!-- Toast Notifications -->
    <div class="toast-container" id="toastContainer" aria-live="polite" aria-atomic="true"></div>

    <script src="script.js"></script>
</body>
</html>
