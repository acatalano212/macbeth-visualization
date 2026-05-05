// Sequential Panels renderer
class Panels {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.render();
    }

    render() {
        this.container.innerHTML = panelsData.map(panel => `
            <div class="panel ${panel.theme}" role="listitem">
                <div class="panel-number">Panel ${panel.number} of ${panelsData.length}</div>
                <h3>${panel.title}</h3>
                <div class="quote">"${panel.quote}"</div>
                <div class="analysis">${panel.analysis}</div>
                <div class="emotion-bar" role="img" aria-label="Emotion mix: ambition ${panel.emotions.ambition}%, guilt ${panel.emotions.guilt}%, paranoia ${panel.emotions.paranoia}%, decay ${panel.emotions.decay}%">
                    ${this.renderEmotionBar(panel.emotions)}
                </div>
            </div>
        `).join('');
    }

    renderEmotionBar(emotions) {
        const total = emotions.ambition + emotions.guilt + emotions.paranoia + emotions.decay;
        if (total === 0) return '';

        const segments = [
            { value: emotions.ambition, color: COLORS.ambition },
            { value: emotions.guilt, color: COLORS.guilt },
            { value: emotions.paranoia, color: COLORS.paranoia },
            { value: emotions.decay, color: COLORS.decay }
        ];

        return segments
            .filter(s => s.value > 0)
            .map(s => `<span style="flex:${s.value};background:${s.color}"></span>`)
            .join('');
    }
}
