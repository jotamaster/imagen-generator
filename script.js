class ImageGenerator {
    constructor() {
        this.canvas = document.getElementById('previewCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentConfig = this.getDefaultConfig();
        
        this.initializeEventListeners();
        this.generateImage();
        this.createGallery();
    }

    getDefaultConfig() {
        return {
            name: 'mi-avatar',
            width: 256,
            height: 256,
            format: 'png',
            style: 'initials',
            text: 'JD',
            backgroundColor: '#3B82F6',
            textColor: '#FFFFFF',
            fontSize: 50,
            borderRadius: 12,
            shadow: true,
            gradientType: 'linear'
        };
    }

    initializeEventListeners() {
        // Basic controls
        document.getElementById('imageName').addEventListener('input', (e) => {
            this.currentConfig.name = e.target.value;
            this.updatePreviewInfo();
        });

        document.getElementById('imageWidth').addEventListener('input', (e) => {
            this.currentConfig.width = parseInt(e.target.value) || 256;
            this.resizeCanvas();
            this.generateImage();
            this.updatePreviewInfo();
        });

        document.getElementById('imageHeight').addEventListener('input', (e) => {
            this.currentConfig.height = parseInt(e.target.value) || 256;
            this.resizeCanvas();
            this.generateImage();
            this.updatePreviewInfo();
        });

        document.getElementById('imageFormat').addEventListener('change', (e) => {
            this.currentConfig.format = e.target.value;
            this.updatePreviewInfo();
        });

        // Style controls
        document.getElementById('avatarStyle').addEventListener('change', (e) => {
            this.currentConfig.style = e.target.value;
            this.generateImage();
        });

        document.getElementById('avatarText').addEventListener('input', (e) => {
            this.currentConfig.text = e.target.value.toUpperCase();
            this.generateImage();
        });

        document.getElementById('backgroundColor').addEventListener('input', (e) => {
            this.currentConfig.backgroundColor = e.target.value;
            this.generateImage();
        });

        document.getElementById('textColor').addEventListener('input', (e) => {
            this.currentConfig.textColor = e.target.value;
            this.generateImage();
        });

        document.getElementById('fontSize').addEventListener('input', (e) => {
            this.currentConfig.fontSize = parseInt(e.target.value);
            document.getElementById('fontSizeValue').textContent = e.target.value + '%';
            this.generateImage();
        });

        // Advanced controls
        document.getElementById('borderRadius').addEventListener('input', (e) => {
            this.currentConfig.borderRadius = parseInt(e.target.value);
            document.getElementById('borderRadiusValue').textContent = e.target.value + 'px';
            this.generateImage();
        });

        document.getElementById('shadow').addEventListener('change', (e) => {
            this.currentConfig.shadow = e.target.checked;
            this.generateImage();
        });

        document.getElementById('gradientType').addEventListener('change', (e) => {
            this.currentConfig.gradientType = e.target.value;
            this.generateImage();
        });

        // Action buttons
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateImage();
        });

        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadImage();
        });

        document.getElementById('randomBtn').addEventListener('click', () => {
            this.generateRandomConfig();
        });
    }

    resizeCanvas() {
        this.canvas.width = this.currentConfig.width;
        this.canvas.height = this.currentConfig.height;
    }

    generateImage() {
        const { width, height, style, text, backgroundColor, textColor, fontSize, borderRadius, shadow, gradientType } = this.currentConfig;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, width, height);
        
        // Apply border radius
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.roundRect(0, 0, width, height, borderRadius);
        this.ctx.clip();
        
        // Generate background based on style
        this.generateBackground(style, backgroundColor, gradientType);
        
        // Add shadow if enabled
        if (shadow) {
            this.ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            this.ctx.shadowBlur = 10;
            this.ctx.shadowOffsetX = 2;
            this.ctx.shadowOffsetY = 2;
        }
        
        // Generate content based on style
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
                // Solid color for initials style
                this.ctx.fillStyle = backgroundColor;
                this.ctx.fillRect(0, 0, width, height);
                break;
        }
    }

    createGradient(baseColor, gradientType) {
        const { width, height } = this.currentConfig;
        
        // Create complementary colors for gradient
        const color1 = baseColor;
        const color2 = this.getComplementaryColor(baseColor);
        const color3 = this.getTriadicColor(baseColor);
        
        let gradient;
        
        switch (gradientType) {
            case 'radial':
                gradient = this.ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height)/2);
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
        
        // Create a subtle pattern
        this.ctx.fillStyle = baseColor;
        this.ctx.fillRect(0, 0, width, height);
        
        // Add pattern overlay
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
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
        
        // Add geometric shapes
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        
        // Triangles
        this.ctx.beginPath();
        this.ctx.moveTo(width * 0.2, height * 0.8);
        this.ctx.lineTo(width * 0.4, height * 0.6);
        this.ctx.lineTo(width * 0.6, height * 0.8);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Circles
        this.ctx.beginPath();
        this.ctx.arc(width * 0.8, height * 0.2, Math.min(width, height) * 0.1, 0, Math.PI * 2);
        this.ctx.fill();
    }

    createMinimalBackground(baseColor) {
        const { width, height } = this.currentConfig;
        
        // Create a subtle gradient
        const gradient = this.ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, baseColor);
        gradient.addColorStop(1, this.lightenColor(baseColor, 20));
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);
        
        // Add minimal accent
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.fillRect(width * 0.1, height * 0.1, width * 0.8, height * 0.8);
    }

    generateContent(style, text, textColor, fontSize) {
        const { width, height } = this.currentConfig;
        
        switch (style) {
            case 'initials':
                this.drawText(text, textColor, fontSize);
                break;
            case 'geometric':
                this.drawText(text, textColor, fontSize);
                break;
            case 'gradient':
                this.drawText(text, textColor, fontSize);
                break;
            case 'pattern':
                this.drawText(text, textColor, fontSize);
                break;
            case 'minimal':
                this.drawText(text, textColor, fontSize);
                break;
        }
    }

    drawText(text, textColor, fontSize) {
        const { width, height } = this.currentConfig;
        
        this.ctx.fillStyle = textColor;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        // Calculate font size based on percentage of the smaller dimension
        const minDimension = Math.min(width, height);
        let fontSizePixels = (minDimension * fontSize) / 100;
        
        // Adjust font size for longer text
        const textLength = text.length;
        if (textLength > 3) {
            fontSizePixels = fontSizePixels * (3 / textLength);
        }
        
        this.ctx.font = `bold ${fontSizePixels}px Inter, Arial, sans-serif`;
        
        // Check if text fits, if not, reduce font size further
        const textMetrics = this.ctx.measureText(text);
        const maxWidth = width * 0.8; // 80% of width
        const maxHeight = height * 0.8; // 80% of height
        
        if (textMetrics.width > maxWidth || fontSizePixels > maxHeight) {
            fontSizePixels = Math.min(maxWidth / textMetrics.width * fontSizePixels, maxHeight);
            this.ctx.font = `bold ${fontSizePixels}px Inter, Arial, sans-serif`;
        }
        
        // Draw text
        this.ctx.fillText(text, width / 2, height / 2);
    }

    getComplementaryColor(hex) {
        // Convert hex to RGB, invert, and convert back
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        return `#${(255 - r).toString(16).padStart(2, '0')}${(255 - g).toString(16).padStart(2, '0')}${(255 - b).toString(16).padStart(2, '0')}`;
    }

    getTriadicColor(hex) {
        // Convert hex to HSL, rotate 120 degrees, convert back
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        // Simple triadic color generation
        return `#${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}${r.toString(16).padStart(2, '0')}`;
    }

    lightenColor(hex, percent) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        const factor = 1 + percent / 100;
        const newR = Math.min(255, Math.round(r * factor));
        const newG = Math.min(255, Math.round(g * factor));
        const newB = Math.min(255, Math.round(b * factor));
        
        return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    }

    updatePreviewInfo() {
        const { width, height, format, name } = this.currentConfig;
        document.getElementById('previewSize').textContent = `${width}x${height}`;
        document.getElementById('previewFormat').textContent = format.toUpperCase();
        document.getElementById('previewFilename').textContent = `${name}.${format}`;
    }

    downloadImage() {
        const { name, format } = this.currentConfig;
        
        let dataURL;
        if (format === 'svg') {
            dataURL = this.canvasToSVG();
        } else {
            dataURL = this.canvas.toDataURL(`image/${format}`);
        }
        
        const link = document.createElement('a');
        link.download = `${name}.${format}`;
        link.href = dataURL;
        link.click();
    }

    canvasToSVG() {
        const { width, height } = this.currentConfig;
        const svgData = this.canvas.toDataURL('image/svg+xml');
        return svgData;
    }

    generateRandomConfig() {
        const colors = [
            '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
            '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
        ];
        
        const styles = ['initials', 'geometric', 'gradient', 'pattern', 'minimal'];
        const texts = ['JD', 'AB', 'CD', 'EF', 'GH', 'IJ', 'KL', 'MN', 'HELLO', 'WORLD', 'AVATAR', 'DESIGN', 'CREATIVE', 'STUDIO', 'ART', 'LOVE'];
        
        this.currentConfig.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        this.currentConfig.textColor = '#FFFFFF';
        this.currentConfig.style = styles[Math.floor(Math.random() * styles.length)];
        this.currentConfig.text = texts[Math.floor(Math.random() * texts.length)];
        this.currentConfig.fontSize = Math.floor(Math.random() * 40) + 30;
        this.currentConfig.borderRadius = Math.floor(Math.random() * 30) + 5;
        this.currentConfig.gradientType = ['linear', 'radial', 'diagonal'][Math.floor(Math.random() * 3)];
        
        // Update UI
        document.getElementById('backgroundColor').value = this.currentConfig.backgroundColor;
        document.getElementById('textColor').value = this.currentConfig.textColor;
        document.getElementById('avatarStyle').value = this.currentConfig.style;
        document.getElementById('avatarText').value = this.currentConfig.text;
        document.getElementById('fontSize').value = this.currentConfig.fontSize;
        document.getElementById('fontSizeValue').textContent = this.currentConfig.fontSize + '%';
        document.getElementById('borderRadius').value = this.currentConfig.borderRadius;
        document.getElementById('borderRadiusValue').textContent = this.currentConfig.borderRadius + 'px';
        document.getElementById('gradientType').value = this.currentConfig.gradientType;
        
        this.generateImage();
    }

    createGallery() {
        const galleryGrid = document.getElementById('galleryGrid');
        const examples = [
            { text: 'JD', bg: '#3B82F6', style: 'initials' },
            { text: 'HELLO', bg: '#EF4444', style: 'geometric' },
            { text: 'WORLD', bg: '#10B981', style: 'gradient' },
            { text: 'DESIGN', bg: '#F59E0B', style: 'pattern' },
            { text: 'CREATIVE', bg: '#8B5CF6', style: 'minimal' },
            { text: 'STUDIO', bg: '#EC4899', style: 'initials' }
        ];
        
        examples.forEach((example, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            const canvas = document.createElement('canvas');
            canvas.width = 80;
            canvas.height = 80;
            const ctx = canvas.getContext('2d');
            
            // Generate example image
            ctx.fillStyle = example.bg;
            ctx.fillRect(0, 0, 80, 80);
            
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 24px Inter, Arial, sans-serif';
            ctx.fillText(example.text, 40, 40);
            
            const label = document.createElement('p');
            label.textContent = `${example.text} - ${example.style}`;
            
            item.appendChild(canvas);
            item.appendChild(label);
            
            // Add click handler to load this example
            item.addEventListener('click', () => {
                this.currentConfig.text = example.text;
                this.currentConfig.backgroundColor = example.bg;
                this.currentConfig.style = example.style;
                
                document.getElementById('avatarText').value = example.text;
                document.getElementById('backgroundColor').value = example.bg;
                document.getElementById('avatarStyle').value = example.style;
                
                this.generateImage();
            });
            
            galleryGrid.appendChild(item);
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageGenerator();
});

// Add roundRect polyfill for older browsers
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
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