/* ==========================================================================
   STATE
   ========================================================================== */

let currentState   = 'active';   // 'active' | 'no-claims'
let activeTab      = 2;          // default to "Good to know" (index 2)
let currentClaim   = {
    lob:       'auto',
    claimType: 'accident',
    stage:     'review'
};

let userPolicies = ['auto', 'health'];

/* ==========================================================================
   INIT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    bindNavigation();
    bindContentTabs();
    bindModals();
    bindKeyboardShortcuts();
    bindSwipe();

    renderInactiveContent();
    bindAccordions();

    showState(currentState);
    renderContentLayer();
});

/* ==========================================================================
   NAVIGATION
   ========================================================================== */

function bindNavigation() {
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

/* ==========================================================================
   STATE SWITCHING
   ========================================================================== */

function showState(state) {
    currentState = state;
    document.getElementById('state-active').classList.toggle('active', state === 'active');
    document.getElementById('state-no-claims').classList.toggle('active', state === 'no-claims');
}

/* ==========================================================================
   CONTENT TABS + CAROUSEL
   ========================================================================== */

function bindContentTabs() {
    document.querySelectorAll('.content-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const idx = parseInt(tab.dataset.tab, 10);
            switchPane(idx);
        });
    });

    document.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.dataset.dot, 10);
            switchPane(idx);
        });
    });
}

function switchPane(index) {
    activeTab = index;

    document.querySelectorAll('.content-tab').forEach(t => t.classList.toggle('active', parseInt(t.dataset.tab, 10) === index));
    document.querySelectorAll('.content-pane').forEach(p => p.classList.toggle('active', parseInt(p.dataset.pane, 10) === index));
    document.querySelectorAll('.dot').forEach(d => d.classList.toggle('active', parseInt(d.dataset.dot, 10) === index));
}

/* ==========================================================================
   RENDER CONTENT FROM SCHEMA
   ========================================================================== */

function renderContentLayer() {
    const data = getContent(currentClaim.lob, currentClaim.claimType, currentClaim.stage);
    if (!data) return;

    const titleEl = document.querySelector('.content-layer__title');
    if (titleEl) titleEl.textContent = data.sectionTitle;

    const stageBadge = document.querySelector('.content-layer .badge--stage');
    if (stageBadge) stageBadge.textContent = currentClaim.stage.toUpperCase() + ' STAGE';

    const panesContainer = document.getElementById('content-panes');
    if (!panesContainer) return;

    panesContainer.innerHTML = '';

    data.tabs.forEach((tab, i) => {
        const pane = document.createElement('div');
        pane.className = 'content-pane' + (i === activeTab ? ' active' : '');
        pane.dataset.pane = i;

        let html = '';
        if (tab.heading) html += `<h4>${tab.heading}</h4>`;
        if (tab.body) html += `<p>${tab.body}</p>`;

        if (tab.steps && tab.steps.length) {
            html += '<ol class="step-list">';
            tab.steps.forEach(s => { html += `<li>${s}</li>`; });
            html += '</ol>';
        }

        if (tab.callout) {
            html += `<div class="callout"><p>${tab.callout}</p></div>`;
        }

        pane.innerHTML = html;
        panesContainer.appendChild(pane);
    });
}

/* ==========================================================================
   RENDER INACTIVE (NO-CLAIMS) CONTENT FROM SCHEMA
   ========================================================================== */

function renderInactiveContent() {
    const container = document.getElementById('inactive-content-container');
    if (!container) return;

    container.innerHTML = '';

    const policyMeta = {
        auto:       { icon: '🚗', policyName: 'Honda City · Motor Insurance' },
        health:     { icon: '🏥', policyName: 'Family Floater · Health Insurance' },
        travel:     { icon: '✈️', policyName: 'Annual Multi-Trip · Travel Insurance' },
        twowheeler: { icon: '🛵', policyName: 'Hero Scooter · Two-Wheeler Insurance' }
    };

    const iconStyleClasses = {
        default: '',
        warn:    ' accordion-card__icon-wrap--warn',
        success: ' accordion-card__icon-wrap--success'
    };

    const typeIcons = {
        accident:           '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        theft:              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        parts_theft:        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        cashless:           '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        reimbursement:      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
        medical_emergency:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        trip_cancellation:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        baggage_loss:       '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>'
    };

    const defaultIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

    userPolicies.forEach(lob => {
        const data = getInactiveContent(lob);
        if (!data) return;

        const meta = policyMeta[lob] || { icon: '📋', policyName: data.lobLabel };

        let groupHtml = `
            <div class="lob-group">
                <div class="lob-group__header">
                    <span class="lob-group__icon">${meta.icon}</span>
                    <strong>${meta.policyName}</strong>
                </div>`;

        data.claimTypes.forEach(ct => {
            const icon = typeIcons[ct.id] || defaultIcon;
            const styleClass = iconStyleClasses[ct.iconStyle] || '';

            let bodyHtml = `<p class="type-desc">${ct.description}</p>`;

            bodyHtml += '<h5>How it works</h5><ol class="step-list">';
            ct.steps.forEach(s => { bodyHtml += `<li>${s}</li>`; });
            bodyHtml += '</ol>';

            if (ct.faqs && ct.faqs.length) {
                bodyHtml += '<h5>Common questions</h5><div class="faq-mini">';
                ct.faqs.forEach(f => {
                    bodyHtml += `<details><summary>${f.q}</summary><p>${f.a}</p></details>`;
                });
                bodyHtml += '</div>';
            }

            if (ct.goodToKnow) {
                bodyHtml += `<h5>Good to know</h5><div class="callout"><p>${ct.goodToKnow}</p></div>`;
            }

            groupHtml += `
                <div class="claim-type-card" data-type="${ct.id}">
                    <button class="accordion-card__header" aria-expanded="false">
                        <div class="accordion-card__icon-wrap${styleClass}">${icon}</div>
                        <span>${ct.label}</span>
                        <svg class="accordion-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    <div class="accordion-card__body">${bodyHtml}</div>
                </div>`;
        });

        groupHtml += '</div>';
        container.insertAdjacentHTML('beforeend', groupHtml);
    });
}

/* ==========================================================================
   SWIPE SUPPORT
   ========================================================================== */

function bindSwipe() {
    const panes = document.getElementById('content-panes');
    if (!panes) return;

    let startX = 0;
    let startY = 0;

    panes.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    panes.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;

        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
            if (dx < 0 && activeTab < 2) switchPane(activeTab + 1);
            if (dx > 0 && activeTab > 0) switchPane(activeTab - 1);
        }
    }, { passive: true });
}

/* ==========================================================================
   ACCORDIONS
   ========================================================================== */

function bindAccordions() {
    document.addEventListener('click', e => {
        const header = e.target.closest('.accordion-card__header');
        if (!header) return;
        const expanded = header.getAttribute('aria-expanded') === 'true';
        header.setAttribute('aria-expanded', String(!expanded));
        header.nextElementSibling.classList.toggle('open', !expanded);
    });
}

/* ==========================================================================
   MODALS
   ========================================================================== */

function bindModals() {
    const overlay = document.getElementById('policy-modal');

    document.getElementById('file-claim-btn')?.addEventListener('click', () => openModal());
    document.getElementById('file-another-btn')?.addEventListener('click', () => openModal());

    overlay?.addEventListener('click', e => {
        if (e.target === overlay) closeModal();
    });

    document.querySelectorAll('.policy-row').forEach(row => {
        row.addEventListener('click', () => {
            closeModal();
            setTimeout(() => {
                showState('active');
                window.scrollTo(0, 0);
            }, 350);
        });
    });
}

function openModal() {
    document.getElementById('policy-modal')?.classList.add('open');
}

function closeModal() {
    document.getElementById('policy-modal')?.classList.remove('open');
}

/* ==========================================================================
   KEYBOARD SHORTCUTS (DEMO)
   ========================================================================== */

function bindKeyboardShortcuts() {
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();

        if (e.altKey && e.key === 'a') { showState('active');    e.preventDefault(); }
        if (e.altKey && e.key === 'n') { showState('no-claims'); e.preventDefault(); }

        // Switch claim stage
        if (e.altKey && e.key === '1') { setStage('filed');      e.preventDefault(); }
        if (e.altKey && e.key === '2') { setStage('documents');  e.preventDefault(); }
        if (e.altKey && e.key === '3') { setStage('review');     e.preventDefault(); }
        if (e.altKey && e.key === '4') { setStage('survey');     e.preventDefault(); }
        if (e.altKey && e.key === '5') { setStage('settlement'); e.preventDefault(); }

        // Switch LOB context for active claim
        if (e.altKey && e.key === 'q') { setClaim('auto',   'accident', currentClaim.stage);  e.preventDefault(); }
        if (e.altKey && e.key === 'w') { setClaim('auto',   'theft',    currentClaim.stage);  e.preventDefault(); }
        if (e.altKey && e.key === 'e') { setClaim('health', 'cashless', currentClaim.stage);  e.preventDefault(); }
        if (e.altKey && e.key === 'r') { setClaim('travel', '_default', currentClaim.stage);  e.preventDefault(); }

        // Switch user policy profiles for no-claims state
        if (e.altKey && e.key === 'p') { cycleUserProfile(); e.preventDefault(); }
    });
}

const USER_PROFILES = [
    { name: 'Auto + Health',                policies: ['auto', 'health'] },
    { name: 'Auto only',                    policies: ['auto'] },
    { name: 'Health only',                  policies: ['health'] },
    { name: 'Travel only',                  policies: ['travel'] },
    { name: 'Two-Wheeler only',             policies: ['twowheeler'] },
    { name: 'Auto + Health + Travel',       policies: ['auto', 'health', 'travel'] },
    { name: 'All policies',                 policies: ['auto', 'health', 'travel', 'twowheeler'] }
];
let currentProfileIndex = 0;

function cycleUserProfile() {
    currentProfileIndex = (currentProfileIndex + 1) % USER_PROFILES.length;
    const profile = USER_PROFILES[currentProfileIndex];
    setUserPolicies(profile.policies);
    showState('no-claims');
}

function setStage(stage) {
    currentClaim.stage = stage;
    renderContentLayer();
    updateTimeline(stage);
    switchPane(0);
}

function updateTimeline(stage) {
    const stages = ['filed', 'documents', 'review', 'survey', 'settlement'];
    const currentIdx = stages.indexOf(stage);
    const steps = document.querySelectorAll('.progress-timeline__steps .step');
    const fill = document.querySelector('.progress-timeline__fill');

    steps.forEach((step, i) => {
        step.classList.remove('completed', 'current', 'pending');
        if (i < currentIdx)      step.classList.add('completed');
        else if (i === currentIdx) step.classList.add('current');
        else                       step.classList.add('pending');
    });

    if (fill) {
        const pct = currentIdx / (stages.length - 1) * 100;
        fill.style.width = pct + '%';
    }

    const badge = document.querySelector('.status-card .badge--review');
    if (badge) {
        const labels = { filed: 'FILED', documents: 'DOCUMENTS', review: 'IN REVIEW', survey: 'SURVEY', settlement: 'SETTLED' };
        badge.textContent = labels[stage] || stage.toUpperCase();
    }
}

/* ==========================================================================
   DEMO: SWITCH LOB + CLAIM TYPE FOR ACTIVE CLAIM
   ========================================================================== */

function setClaim(lob, claimType, stage) {
    currentClaim.lob = lob || 'auto';
    currentClaim.claimType = claimType || 'accident';
    currentClaim.stage = stage || 'filed';
    renderContentLayer();
    updateTimeline(currentClaim.stage);
    switchPane(0);
}

/* ==========================================================================
   DEMO: SWITCH USER POLICY PROFILE FOR NO-CLAIMS STATE
   ========================================================================== */

function setUserPolicies(policies) {
    userPolicies = policies;
    renderInactiveContent();
}

/* ==========================================================================
   PUBLIC API (CONSOLE)
   ========================================================================== */

window.switchToActive   = () => showState('active');
window.switchToNoClaims = () => showState('no-claims');
window.setStage         = setStage;
window.setClaim         = setClaim;
window.setUserPolicies  = setUserPolicies;
