// Main initialization
document.addEventListener('DOMContentLoaded', () => {
    // Section tab navigation
    const sectionTabs = document.querySelectorAll('.section-tab');
    const tabPanels = document.querySelectorAll('.tab-panel');

    function switchSection(targetId) {
        tabPanels.forEach(panel => {
            panel.classList.toggle('hidden-section', panel.id !== targetId);
        });
        sectionTabs.forEach(tab => {
            const isActive = tab.dataset.section === targetId;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        // Trigger resize on canvas when switching to timeline or mindmap
        if (targetId === 'timeline-section') {
            timeline.resize();
        } else if (targetId === 'mindmap-section') {
            mindmap.resize();
            if (mindmap.currentAct) mindmap.drawAct(mindmap.currentAct);
        }
    }

    sectionTabs.forEach(tab => {
        tab.addEventListener('click', () => switchSection(tab.dataset.section));

        // Arrow key navigation between section tabs
        tab.addEventListener('keydown', (e) => {
            const tabs = Array.from(sectionTabs);
            const idx = tabs.indexOf(tab);
            let target = null;

            if (e.key === 'ArrowRight') {
                target = tabs[(idx + 1) % tabs.length];
            } else if (e.key === 'ArrowLeft') {
                target = tabs[(idx - 1 + tabs.length) % tabs.length];
            }

            if (target) {
                e.preventDefault();
                target.focus();
                target.click();
            }
        });
    });

    // Initialize timeline
    const timeline = new Timeline('timelineCanvas');

    // Initialize mind map
    const mindmap = new MindMap('mindmapCanvas');

    // Act buttons with keyboard support
    const actButtons = document.querySelectorAll('.act-btn');
    actButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            actButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            mindmap.drawAct(parseInt(btn.dataset.act));

            // Update canvas aria-label for screen readers
            const act = btn.dataset.act;
            const actData = mindmapData[act];
            if (actData) {
                const themes = actData.nodes.map(n => n.label).join(', ');
                document.getElementById('mindmapCanvas').setAttribute('aria-label',
                    `Mind map for ${actData.center.replace('\n', ' ')}: themes include ${themes}`);
            }
        });

        // Arrow key navigation between tabs
        btn.addEventListener('keydown', (e) => {
            const buttons = Array.from(actButtons);
            const idx = buttons.indexOf(btn);
            let target = null;

            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                target = buttons[(idx + 1) % buttons.length];
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                target = buttons[(idx - 1 + buttons.length) % buttons.length];
            }

            if (target) {
                e.preventDefault();
                target.focus();
                target.click();
            }
        });
    });

    // Default to Act 1
    actButtons[0].click();

    // Initialize panels
    const panels = new Panels('panels-container');

    // Announce page loaded for screen readers
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
});
