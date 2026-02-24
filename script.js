class ImageGenerator {
    constructor() {
        this.canvas = document.getElementById('previewCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentConfig = this.getDefaultConfig();

        this.initializeEventListeners();
        this.initializeExtrasToggle();
        this.generateImage();
        this.createGallery();
        this.updatePreviewInfo();
    }

    getDefaultConfig() {
        return {
            name: 'mi-avatar',
            width: 256,
            height: 256,
            format: 'jpeg',
            style: 'initials',
            text: 'JD',
            backgroundColor: '#1A1A2E',
            textColor: '#FFFFFF',
            fontSize: 50,
            borderRadius: 0,
            shadow: false,
            gradientType: 'linear'
        };
    }

    initializeExtrasToggle() {
        const toggle = document.getElementById('extrasToggle');
        const body = document.getElementById('extrasBody');

        if (!toggle || !body) return;

        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
            body.classList.toggle('is-open', !expanded);
        });
    }

    initializeEventListeners() {
        // Dimensiones
        const widthInput = document.getElementById('imageWidth');
        const heightInput = document.getElementById('imageHeight');

        widthInput?.addEventListener('input', (e) => {
            this.currentConfig.width = parseInt(e.target.value) || 256;
            this.resizeCanvas();
            this.generateImage();
            this.updatePreviewInfo();
            this.updateActivePreset();
        });

        heightInput?.addEventListener('input', (e) => {
            this.currentConfig.height = parseInt(e.target.value) || 256;
            this.resizeCanvas();
            this.generateImage();
            this.updatePreviewInfo();
            this.updateActivePreset();
        });

        // Presets de tamaño
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const w = parseInt(btn.dataset.w);
                const h = parseInt(btn.dataset.h);
                this.currentConfig.width = w;
                this.currentConfig.height = h;
                if (widthInput) widthInput.value = w;
                if (heightInput) heightInput.value = h;
                this.resizeCanvas();
                this.generateImage();
                this.updatePreviewInfo();
                this.updateActivePreset();
            });
        });

        // Formato (radio buttons)
        document.querySelectorAll('input[name="imageFormat"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.currentConfig.format = e.target.value;
                this.updatePreviewInfo();
            });
        });

        // Texto
        document.getElementById('avatarText')?.addEventListener('input', (e) => {
            this.currentConfig.text = e.target.value.toUpperCase();
            this.generateImage();
        });

        // Color de fondo
        document.getElementById('backgroundColor')?.addEventListener('input', (e) => {
            this.currentConfig.backgroundColor = e.target.value;
            const el = document.getElementById('bgColorValue');
            if (el) el.textContent = e.target.value;
            this.generateImage();
        });

        // Color de texto
        document.getElementById('textColor')?.addEventListener('input', (e) => {
            this.currentConfig.textColor = e.target.value;
            const el = document.getElementById('textColorValue');
            if (el) el.textContent = e.target.value;
            this.generateImage();
        });

        // --- EXTRAS ---

        // Nombre del archivo
        document.getElementById('imageName')?.addEventListener('input', (e) => {
            this.currentConfig.name = e.target.value;
            this.updatePreviewInfo();
        });

        // Estilo de fondo
        document.getElementById('avatarStyle')?.addEventListener('change', (e) => {
            this.currentConfig.style = e.target.value;
            this.generateImage();
        });

        // Tamaño de fuente
        document.getElementById('fontSize')?.addEventListener('input', (e) => {
            this.currentConfig.fontSize = parseInt(e.target.value);
            const el = document.getElementById('fontSizeValue');
            if (el) el.textContent = e.target.value + '%';
            this.generateImage();
        });

        // Bordes redondeados
        document.getElementById('borderRadius')?.addEventListener('input', (e) => {
            this.currentConfig.borderRadius = parseInt(e.target.value);
            const el = document.getElementById('borderRadiusValue');
            if (el) el.textContent = e.target.value + 'px';
            this.generateImage();
        });

        // Tipo de gradiente
        document.getElementById('gradientType')?.addEventListener('change', (e) => {
            this.currentConfig.gradientType = e.target.value;
            this.generateImage();
        });

        // Sombra
        document.getElementById('shadow')?.addEventListener('change', (e) => {
            this.currentConfig.shadow = e.target.checked;
            this.generateImage();
        });

        // Botones de acción
        document.getElementById('generateBtn')?.addEventListener('click', () => {
            this.generateImage();
        });

        document.getElementById('downloadBtn')?.addEventListener('click', () => {
            this.downloadImage();
        });

        document.getElementById('randomBtn')?.addEventListener('click', () => {
            this.generateRandomConfig();
        });
    }

    updateActivePreset() {
        const { width, height } = this.currentConfig;
        document.querySelectorAll('.preset-btn').forEach(btn => {
            const match = parseInt(btn.dataset.w) === width && parseInt(btn.dataset.h) === height;
            btn.classList.toggle('is-active', match);
        });
    }

    resizeCanvas() {
        this.canvas.width = this.currentConfig.width;
        this.canvas.height = this.currentConfig.height;
    }

    generateImage() {
        const { width, height, style, text, backgroundColor, textColor, fontSize, borderRadius, shadow, gradientType } = this.currentConfig;

        this.ctx.clearRect(0, 0, width, height);

        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.roundRect(0, 0, width, height, borderRadius);
        this.ctx.clip();

        this.generateBackground(style, backgroundColor, gradientType);

        if (shadow) {
            this.ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
            this.ctx.shadowBlur = 12;
            this.ctx.shadowOffsetX = 2;
            this.ctx.shadowOffsetY = 2;
        }

        this.generateContent(style, text, textColor, fontSize);

        this.ctx.restore();
    }

    generateBackground(style, backgroundColor, gradientType) {
        const { width, height } = this.currentConfig;

        switch (style) {
            case 'gradient':
                this.createGradient(backgroundColor, gradientType);
                break;
            case 'pattern':
                this.createPattern(backgroundColor);
                break;
            case 'geometric':
                this.createGeometricPattern(backgroundColor);
                break;
            case 'minimal':
                this.createMinimalBackground(backgroundColor);
                break;
            default:
                this.ctx.fillStyle = backgroundColor;
                this.ctx.fillRect(0, 0, width, height);
                break;
        }
    }

    createGradient(baseColor, gradientType) {
        const { width, height } = this.currentConfig;
        const color1 = baseColor;
        const color2 = this.getComplementaryColor(baseColor);
        const color3 = this.getTriadicColor(baseColor);

        let gradient;
        switch (gradientType) {
            case 'radial':
                gradient = this.ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) / 2);
                break;
            case 'diagonal':
                gradient = this.ctx.createLinearGradient(0, 0, width, height);
                break;
            default:
                gradient = this.ctx.createLinearGradient(0, 0, 0, height);
                break;
        }

        gradient.addColorStop(0, color1);
        gradient.addColorStop(0.5, color2);
        gradient.addColorStop(1, color3);

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);
    }

    createPattern(baseColor) {
        const { width, height } = this.currentConfig;
        this.ctx.fillStyle = baseColor;
        this.ctx.fillRect(0, 0, width, height);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        for (let i = 0; i < width; i += 20) {
            for (let j = 0; j < height; j += 20) {
                if ((i + j) % 40 === 0) {
                    this.ctx.fillRect(i, j, 10, 10);
                }
            }
        }
    }

    createGeometricPattern(baseColor) {
        const { width, height } = this.currentConfig;
        this.ctx.fillStyle = baseColor;
        this.ctx.fillRect(0, 0, width, height);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        this.ctx.beginPath();
        this.ctx.moveTo(width * 0.2, height * 0.8);
        this.ctx.lineTo(width * 0.4, height * 0.5);
        this.ctx.lineTo(width * 0.6, height * 0.8);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.arc(width * 0.78, height * 0.22, Math.min(width, height) * 0.12, 0, Math.PI * 2);
        this.ctx.fill();
    }

    createMinimalBackground(baseColor) {
        const { width, height } = this.currentConfig;
        const gradient = this.ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, baseColor);
        gradient.addColorStop(1, this.lightenColor(baseColor, 18));
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        this.ctx.fillRect(width * 0.08, height * 0.08, width * 0.84, height * 0.84);
    }

    generateContent(style, text, textColor, fontSize) {
        this.drawText(text, textColor, fontSize);
    }

    drawText(text, textColor, fontSize) {
        const { width, height } = this.currentConfig;
        this.ctx.fillStyle = textColor;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        const minDimension = Math.min(width, height);
        let fontSizePixels = (minDimension * fontSize) / 100;

        const textLength = text.length;
        if (textLength > 3) {
            fontSizePixels = fontSizePixels * (3 / textLength);
        }

        this.ctx.font = `600 ${fontSizePixels}px Inter, -apple-system, Arial, sans-serif`;

        const textMetrics = this.ctx.measureText(text);
        const maxWidth = width * 0.82;
        if (textMetrics.width > maxWidth) {
            fontSizePixels = fontSizePixels * (maxWidth / textMetrics.width);
            this.ctx.font = `600 ${fontSizePixels}px Inter, -apple-system, Arial, sans-serif`;
        }

        this.ctx.fillText(text, width / 2, height / 2);
    }

    getComplementaryColor(hex) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `#${(255 - r).toString(16).padStart(2, '0')}${(255 - g).toString(16).padStart(2, '0')}${(255 - b).toString(16).padStart(2, '0')}`;
    }

    getTriadicColor(hex) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `#${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}${r.toString(16).padStart(2, '0')}`;
    }

    lightenColor(hex, percent) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        const factor = 1 + percent / 100;
        return `#${Math.min(255, Math.round(r * factor)).toString(16).padStart(2, '0')}${Math.min(255, Math.round(g * factor)).toString(16).padStart(2, '0')}${Math.min(255, Math.round(b * factor)).toString(16).padStart(2, '0')}`;
    }

    updatePreviewInfo() {
        const { width, height, format, name } = this.currentConfig;
        const sizeEl = document.getElementById('previewSize');
        const formatEl = document.getElementById('previewFormat');
        const filenameEl = document.getElementById('previewFilename');
        if (sizeEl) sizeEl.textContent = `${width} × ${height}`;
        if (formatEl) formatEl.textContent = format.toUpperCase();
        if (filenameEl) filenameEl.textContent = `${name}.${format}`;
    }

    downloadImage() {
        const { name, format } = this.currentConfig;
        const mimeMap = { jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
        const mime = mimeMap[format] || 'image/jpeg';
        const quality = format === 'jpeg' ? 0.92 : undefined;
        const dataURL = this.canvas.toDataURL(mime, quality);

        const link = document.createElement('a');
        link.download = `${name}.${format}`;
        link.href = dataURL;
        link.click();
    }

    generateRandomConfig() {
        const colors = [
            '#1A1A2E', '#16213E', '#0F3460', '#533483',
            '#1B262C', '#0D7377', '#14BDAC', '#E94560',
            '#08D9D6', '#252A34'
        ];
        const styles = ['initials', 'geometric', 'gradient', 'pattern', 'minimal'];
        const texts = ['JD', 'AB', 'CD', 'MN', 'XY', 'AK', 'ZR', 'HELLO', 'WORLD', 'LOGO'];

        this.currentConfig.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        this.currentConfig.textColor = '#FFFFFF';
        this.currentConfig.style = styles[Math.floor(Math.random() * styles.length)];
        this.currentConfig.text = texts[Math.floor(Math.random() * texts.length)];
        this.currentConfig.fontSize = Math.floor(Math.random() * 40) + 30;
        this.currentConfig.borderRadius = 0;
        this.currentConfig.gradientType = ['linear', 'radial', 'diagonal'][Math.floor(Math.random() * 3)];

        // Sync UI
        const bgEl = document.getElementById('backgroundColor');
        const textColorEl = document.getElementById('textColor');
        const styleEl = document.getElementById('avatarStyle');
        const textEl = document.getElementById('avatarText');
        const fontEl = document.getElementById('fontSize');
        const fontValEl = document.getElementById('fontSizeValue');
        const radiusEl = document.getElementById('borderRadius');
        const radiusValEl = document.getElementById('borderRadiusValue');
        const gradientEl = document.getElementById('gradientType');
        const bgValEl = document.getElementById('bgColorValue');
        const textColorValEl = document.getElementById('textColorValue');

        if (bgEl) bgEl.value = this.currentConfig.backgroundColor;
        if (bgValEl) bgValEl.textContent = this.currentConfig.backgroundColor;
        if (textColorEl) textColorEl.value = this.currentConfig.textColor;
        if (textColorValEl) textColorValEl.textContent = this.currentConfig.textColor;
        if (styleEl) styleEl.value = this.currentConfig.style;
        if (textEl) textEl.value = this.currentConfig.text;
        if (fontEl) fontEl.value = this.currentConfig.fontSize;
        if (fontValEl) fontValEl.textContent = this.currentConfig.fontSize + '%';
        if (radiusEl) radiusEl.value = this.currentConfig.borderRadius;
        if (radiusValEl) radiusValEl.textContent = this.currentConfig.borderRadius + 'px';
        if (gradientEl) gradientEl.value = this.currentConfig.gradientType;

        this.generateImage();
    }

    createGallery() {
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) return;

        const examples = [
            { text: 'JD', bg: '#1A1A2E', style: 'initials', label: 'Iniciales' },
            { text: 'AB', bg: '#0F3460', style: 'gradient', label: 'Gradiente' },
            { text: 'CD', bg: '#533483', style: 'geometric', label: 'Geométrico' },
            { text: 'LOGO', bg: '#0D7377', style: 'pattern', label: 'Patrón' },
            { text: 'MN', bg: '#16213E', style: 'minimal', label: 'Minimalista' },
            { text: 'XY', bg: '#1B262C', style: 'initials', label: 'Sólido' }
        ];

        examples.forEach((example) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';

            const canvas = document.createElement('canvas');
            canvas.width = 80;
            canvas.height = 80;
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = example.bg;
            ctx.fillRect(0, 0, 80, 80);
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const isLong = example.text.length > 3;
            ctx.font = `600 ${isLong ? 14 : 22}px Inter, Arial, sans-serif`;
            ctx.fillText(example.text, 40, 40);

            const label = document.createElement('p');
            label.textContent = example.label;

            item.appendChild(canvas);
            item.appendChild(label);

            item.addEventListener('click', () => {
                this.currentConfig.text = example.text;
                this.currentConfig.backgroundColor = example.bg;
                this.currentConfig.style = example.style;

                const bgEl = document.getElementById('backgroundColor');
                const textEl = document.getElementById('avatarText');
                const styleEl = document.getElementById('avatarStyle');
                const bgValEl = document.getElementById('bgColorValue');

                if (bgEl) bgEl.value = example.bg;
                if (bgValEl) bgValEl.textContent = example.bg;
                if (textEl) textEl.value = example.text;
                if (styleEl) styleEl.value = example.style;

                this.generateImage();
            });

            galleryGrid.appendChild(item);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ImageGenerator();
});

// Polyfill roundRect para navegadores antiguos
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, width, height, radius) {
        if (width < 2 * radius) radius = width / 2;
        if (height < 2 * radius) radius = height / 2;
        this.beginPath();
        this.moveTo(x + radius, y);
        this.arcTo(x + width, y, x + width, y + height, radius);
        this.arcTo(x + width, y + height, x, y + height, radius);
        this.arcTo(x, y + height, x, y, radius);
        this.arcTo(x, y, x + width, y, radius);
        this.closePath();
        return this;
    };
}
