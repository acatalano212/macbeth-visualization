// Timeline visualization using Canvas
class Timeline {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.tooltip = document.getElementById('timeline-tooltip');
        this.points = [];
        this.animationProgress = 0;
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.canvas.addEventListener('mousemove', (e) => this.handleHover(e));
        this.canvas.addEventListener('mouseleave', () => this.hideTooltip());
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = (rect.width - 48) * dpr;
        this.canvas.height = 350 * dpr;
        this.canvas.style.width = (rect.width - 48) + 'px';
        this.canvas.style.height = '350px';
        this.ctx.scale(dpr, dpr);
        this.width = rect.width - 48;
        this.height = 350;
        this.draw();
    }

    draw() {
        const ctx = this.ctx;
        const padding = { top: 40, right: 30, bottom: 60, left: 50 };
        const chartW = this.width - padding.left - padding.right;
        const chartH = this.height - padding.top - padding.bottom;

        ctx.clearRect(0, 0, this.width, this.height);

        const data = timelineData;
        const n = data.length;
        const stepX = chartW / (n - 1);

        // Draw grid lines
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(padding.left + chartW, y);
            ctx.stroke();
        }

        // Y-axis labels
        ctx.fillStyle = COLORS.textDim;
        ctx.font = '11px Courier New';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            ctx.fillText((100 - i * 25).toString(), padding.left - 10, y + 4);
        }

        // X-axis labels
        ctx.textAlign = 'center';
        data.forEach((d, i) => {
            const x = padding.left + i * stepX;
            ctx.fillText(d.label, x, this.height - padding.bottom + 20);
        });

        // Store point positions for hover
        this.points = [];

        // Draw lines for each emotion
        const emotions = ['ambition', 'guilt', 'paranoia', 'decay'];
        const colors = [COLORS.ambition, COLORS.guilt, COLORS.paranoia, COLORS.decay];

        emotions.forEach((emotion, ei) => {
            ctx.strokeStyle = colors[ei];
            ctx.lineWidth = 2.5;
            ctx.beginPath();

            data.forEach((d, i) => {
                const x = padding.left + i * stepX;
                const y = padding.top + chartH - (d[emotion] / 100) * chartH;

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);

                if (ei === 0) {
                    this.points.push({ x, y: padding.top, width: stepX, height: chartH, data: d, index: i });
                }
            });
            ctx.stroke();

            // Draw area fill
            ctx.globalAlpha = 0.05;
            ctx.fillStyle = colors[ei];
            ctx.lineTo(padding.left + (n - 1) * stepX, padding.top + chartH);
            ctx.lineTo(padding.left, padding.top + chartH);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        // Draw dots
        emotions.forEach((emotion, ei) => {
            data.forEach((d, i) => {
                const x = padding.left + i * stepX;
                const y = padding.top + chartH - (d[emotion] / 100) * chartH;
                ctx.fillStyle = colors[ei];
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, Math.PI * 2);
                ctx.fill();
            });
        });

        // Title
        ctx.fillStyle = COLORS.text;
        ctx.font = '13px Georgia';
        ctx.textAlign = 'left';
        ctx.fillText('Intensity (0–100)', padding.left, padding.top - 15);
    }

    handleHover(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const padding = { left: 50, right: 30 };
        const chartW = this.width - padding.left - padding.right;
        const n = timelineData.length;
        const stepX = chartW / (n - 1);

        let closest = null;
        let minDist = Infinity;

        timelineData.forEach((d, i) => {
            const px = padding.left + i * stepX;
            const dist = Math.abs(x - px);
            if (dist < minDist && dist < stepX / 2) {
                minDist = dist;
                closest = d;
            }
        });

        if (closest) {
            this.tooltip.classList.remove('hidden');
            this.tooltip.innerHTML = `
                <strong>${closest.label}</strong><br>
                <span style="color:${COLORS.ambition}">Ambition: ${closest.ambition}</span><br>
                <span style="color:${COLORS.guilt}">Guilt: ${closest.guilt}</span><br>
                <span style="color:${COLORS.paranoia}">Paranoia: ${closest.paranoia}</span><br>
                <span style="color:${COLORS.decay}">Decay: ${closest.decay}</span><br>
                <em style="color:${COLORS.textDim};font-size:0.8rem">${closest.event}</em>
            `;
            this.tooltip.style.left = Math.min(e.clientX - rect.left + 10, this.width - 290) + 'px';
            this.tooltip.style.top = (e.clientY - rect.top - 10) + 'px';
        } else {
            this.hideTooltip();
        }
    }

    hideTooltip() {
        this.tooltip.classList.add('hidden');
    }
}
