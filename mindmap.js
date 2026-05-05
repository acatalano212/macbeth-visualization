// Mind Map visualization — interactive click-to-expand
class MindMap {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.currentAct = null;
        this.expandedNode = null; // which branch is expanded (0-3 or null)
        this.branchPositions = []; // clickable areas
        this.resize();
        window.addEventListener('resize', () => {
            this.resize();
            if (this.currentAct) this.draw();
        });
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        this.canvas.style.cursor = 'pointer';
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const w = rect.width - 32;
        const h = 500;
        this.canvas.width = w * dpr;
        this.canvas.height = h * dpr;
        this.canvas.style.width = w + 'px';
        this.canvas.style.height = h + 'px';
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.width = w;
        this.height = h;
    }

    drawAct(actNum) {
        this.currentAct = actNum;
        this.expandedNode = null;
        this.draw();
    }

    draw() {
        const ctx = this.ctx;
        const data = mindmapData[this.currentAct];
        if (!data) return;

        ctx.clearRect(0, 0, this.width, this.height);
        this.branchPositions = [];

        const centerX = this.width / 2;
        const centerY = this.height / 2;
        const nodes = data.nodes;

        if (this.expandedNode === null) {
            // Show center + 4 branch nodes (no children)
            this.drawCenterNode(ctx, centerX, centerY, data.center);

            const radius = Math.min(this.width, this.height) * 0.3;
            const quadrantAngles = [-Math.PI / 4, Math.PI / 4, (3 * Math.PI) / 4, -(3 * Math.PI) / 4];

            nodes.forEach((node, i) => {
                const angle = quadrantAngles[i];
                const nx = centerX + Math.cos(angle) * radius;
                const ny = centerY + Math.sin(angle) * radius;

                // Dashed connector
                ctx.strokeStyle = node.color;
                ctx.lineWidth = 2;
                ctx.globalAlpha = 0.4;
                ctx.setLineDash([4, 4]);
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(nx, ny);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.globalAlpha = 1;

                this.drawBranchNode(ctx, nx, ny, node.label, node.color, false);
                this.branchPositions.push({ x: nx, y: ny, index: i, radius: 70 });
            });

            // Instruction
            ctx.fillStyle = COLORS.textDim;
            ctx.font = '12px Georgia';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('Click a theme to explore its details', centerX, this.height - 30);
        } else {
            // Show expanded view: selected branch in center with 3 children
            const node = nodes[this.expandedNode];
            this.drawExpandedView(ctx, centerX, centerY, node, data.center);
        }
    }

    drawExpandedView(ctx, centerX, centerY, node, actTitle) {
        // Draw the selected branch node prominently in center
        const actLabel = actTitle.split('\n')[1] || actTitle;

        // Back button area (top-left)
        ctx.fillStyle = COLORS.textDim;
        ctx.font = '12px Courier New';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('← Back (click anywhere empty)', 16, 16);
        this.backBtnArea = { x: 0, y: 0, w: 260, h: 40 };

        // Act label (subtle, top-center)
        ctx.fillStyle = COLORS.textDim;
        ctx.font = '11px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText(actLabel, centerX, 16);

        // Center: the theme node (larger)
        const nodeY = centerY - 40;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 20;
        ctx.fillStyle = '#1c2128';
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 3;

        const labelW = ctx.measureText(node.label).width;
        const boxW = Math.max(labelW + 40, 160);
        const boxH = 44;
        this.roundRect(ctx, centerX - boxW / 2, nodeY - boxH / 2, boxW, boxH, 22);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = node.color;
        ctx.font = 'bold 14px Georgia';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.label, centerX, nodeY);

        // Children spread below in a clean row/arc
        const children = node.children;
        const count = children.length;
        const childY = nodeY + 120;
        const totalWidth = Math.min(this.width - 80, count * 220);
        const spacing = totalWidth / (count - 1 || 1);
        const startX = centerX - totalWidth / 2;

        children.forEach((child, ci) => {
            const cx = count === 1 ? centerX : startX + ci * spacing;
            const cy = childY;

            // Connector from center node to child
            ctx.strokeStyle = node.color;
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.4;
            ctx.beginPath();
            ctx.moveTo(centerX, nodeY + boxH / 2);
            ctx.quadraticCurveTo(centerX, (nodeY + boxH / 2 + cy) / 2, cx, cy - 30);
            ctx.stroke();
            ctx.globalAlpha = 1;

            // Child card
            const cardW = 180;
            const cardH = 60;
            ctx.fillStyle = '#21262d';
            ctx.strokeStyle = node.color;
            ctx.lineWidth = 1.5;
            this.roundRect(ctx, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 8);
            ctx.fill();
            ctx.stroke();

            // Child text (wrapped)
            ctx.font = '11px Courier New';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = COLORS.text;

            const lines = this.wrapText(ctx, child, cardW - 20);
            const lineH = 15;
            lines.forEach((line, li) => {
                const ly = cy + (li - (lines.length - 1) / 2) * lineH;
                ctx.fillText(line, cx, ly);
            });

            // Number badge
            ctx.fillStyle = node.color;
            ctx.globalAlpha = 0.7;
            ctx.font = 'bold 10px Courier New';
            ctx.textAlign = 'center';
            ctx.fillText((ci + 1).toString(), cx, cy - cardH / 2 - 10);
            ctx.globalAlpha = 1;
        });
    }

    drawCenterNode(ctx, x, y, text) {
        const r = 45;
        ctx.shadowColor = COLORS.guilt;
        ctx.shadowBlur = 15;
        ctx.fillStyle = '#1c2128';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = COLORS.guilt;
        ctx.lineWidth = 2;
        ctx.stroke();

        const lines = text.split('\n');
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        lines.forEach((line, i) => {
            ctx.font = i === 0 ? 'bold 12px Georgia' : '10px Georgia';
            ctx.fillStyle = i === 0 ? COLORS.text : COLORS.textDim;
            ctx.fillText(line, x, y + (i - (lines.length - 1) / 2) * 16);
        });
    }

    drawBranchNode(ctx, x, y, label, color, isActive) {
        const padding = 14;
        ctx.font = 'bold 12px Georgia';
        const textW = ctx.measureText(label).width;
        const boxW = textW + padding * 2;
        const boxH = 34;

        ctx.fillStyle = isActive ? color : '#1c2128';
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        this.roundRect(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, 17);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isActive ? '#fff' : color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x, y);
    }

    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (this.expandedNode !== null) {
            // Check if clicking back button or empty space → go back
            this.expandedNode = null;
            this.draw();
            return;
        }

        // Check if clicked on a branch node
        for (const bp of this.branchPositions) {
            const dx = x - bp.x;
            const dy = y - bp.y;
            if (Math.sqrt(dx * dx + dy * dy) < bp.radius) {
                this.expandedNode = bp.index;
                this.draw();
                return;
            }
        }
    }

    wrapText(ctx, text, maxWidth) {
        if (ctx.measureText(text).width <= maxWidth) return [text];
        const words = text.split(' ');
        const lines = [];
        let current = '';
        words.forEach(word => {
            const test = current ? current + ' ' + word : word;
            if (ctx.measureText(test).width <= maxWidth) {
                current = test;
            } else {
                if (current) lines.push(current);
                current = word;
            }
        });
        if (current) lines.push(current);
        return lines;
    }

    roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }
}
