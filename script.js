// CYBER RETRO 2000 - EPIC ANIMATIONS
// Early 2000s style website with no scrolling and epic retro effects

class MatrixRain {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.matrixBg = document.getElementById('matrixBg');
        this.characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';
        this.fontSize = 16;
        this.columns = 0;
        this.drops = [];
        this.init();
    }

    init() {
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        
        this.matrixBg.appendChild(this.canvas);
        this.resize();
        this.createDrops();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.createDrops();
    }

    createDrops() {
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.random() * -100;
        }
    }

    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#0F0';
        this.ctx.font = this.fontSize + 'px monospace';

        for (let i = 0; i < this.drops.length; i++) {
            const text = this.characters.charAt(Math.floor(Math.random() * this.characters.length));
            this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);

            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }

        requestAnimationFrame(() => this.animate());
    }
}

class FloatingParticles {
    constructor() {
        this.particles = [];
        this.maxParticles = 50;
        this.init();
    }

    init() {
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 2,
                speedY: (Math.random() - 0.5) * 2,
                opacity: Math.random() * 0.5 + 0.2,
                color: this.getRandomColor()
            });
        }
        this.animate();
    }

    getRandomColor() {
        const colors = ['#00ffff', '#ff00ff', '#00ff00', '#ffff00', '#ff8800'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animate() {
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > window.innerWidth) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > window.innerHeight) particle.speedY *= -1;

            // Create particle element if it doesn't exist
            if (!particle.element) {
                particle.element = document.createElement('div');
                particle.element.style.position = 'absolute';
                particle.element.style.pointerEvents = 'none';
                particle.element.style.zIndex = '3';
                particle.element.style.borderRadius = '50%';
                particle.element.style.boxShadow = `0 0 ${particle.size * 2}px ${particle.color}`;
                document.body.appendChild(particle.element);
            }

            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
            particle.element.style.width = particle.size + 'px';
            particle.element.style.height = particle.size + 'px';
            particle.element.style.backgroundColor = particle.color;
            particle.element.style.opacity = particle.opacity;
        });

        requestAnimationFrame(() => this.animate());
    }
}

class RetroEffects {
    constructor() {
        this.init();
    }

    init() {
        this.createGlitchEffect();
        this.createScanLines();
        this.createCornerAnimations();
        this.addInteractiveEffects();
    }

    createGlitchEffect() {
        const title = document.querySelector('.main-title');
        if (!title) return;

        setInterval(() => {
            if (Math.random() > 0.95) {
                title.style.textShadow = '0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 60px #ff0000';
                setTimeout(() => {
                    title.style.textShadow = '0 0 20px #00ffff, 0 0 40px #00ffff, 0 0 60px #00ffff';
                }, 100);
            }
        }, 2000);
    }

    createScanLines() {
        const scanLine = document.querySelector('.scan-line');
        if (!scanLine) return;

        // Add multiple scan lines with different speeds
        for (let i = 1; i <= 3; i++) {
            const newScanLine = scanLine.cloneNode(true);
            newScanLine.style.animationDelay = (i * 1.5) + 's';
            newScanLine.style.opacity = 0.3;
            document.body.appendChild(newScanLine);
        }
    }

    createCornerAnimations() {
        const corners = document.querySelectorAll('.corner-decoration');
        corners.forEach((corner, index) => {
            setInterval(() => {
                corner.style.borderColor = '#00ffff';
                setTimeout(() => {
                    corner.style.borderColor = '#00ff00';
                }, 200);
            }, 3000 + (index * 500));
        });
    }

    addInteractiveEffects() {
        // Add mouse trail effect
        let mouseTrail = [];
        const maxTrailLength = 20;

        document.addEventListener('mousemove', (e) => {
            const trailDot = document.createElement('div');
            trailDot.style.position = 'absolute';
            trailDot.style.left = e.clientX + 'px';
            trailDot.style.top = e.clientY + 'px';
            trailDot.style.width = '4px';
            trailDot.style.height = '4px';
            trailDot.style.backgroundColor = '#00ffff';
            trailDot.style.borderRadius = '50%';
            trailDot.style.pointerEvents = 'none';
            trailDot.style.zIndex = '1000';
            trailDot.style.boxShadow = '0 0 10px #00ffff';
            document.body.appendChild(trailDot);

            mouseTrail.push(trailDot);

            if (mouseTrail.length > maxTrailLength) {
                const oldDot = mouseTrail.shift();
                if (oldDot && oldDot.parentNode) {
                    oldDot.parentNode.removeChild(oldDot);
                }
            }

            // Fade out trail dots
            setTimeout(() => {
                if (trailDot.parentNode) {
                    trailDot.style.transition = 'opacity 0.5s ease';
                    trailDot.style.opacity = '0';
                    setTimeout(() => {
                        if (trailDot.parentNode) {
                            trailDot.parentNode.removeChild(trailDot);
                        }
                    }, 500);
                }
            }, 100);
        });

        // Add click explosion effect
        document.addEventListener('click', (e) => {
            this.createExplosion(e.clientX, e.clientY);
        });
    }

    createExplosion(x, y) {
        const colors = ['#00ffff', '#ff00ff', '#00ff00', '#ffff00', '#ff8800'];
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1001';
            particle.style.boxShadow = '0 0 15px currentColor';
            document.body.appendChild(particle);

            const angle = (i / 12) * Math.PI * 2;
            const velocity = 100 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            let posX = x;
            let posY = y;
            let opacity = 1;

            const animate = () => {
                posX += vx * 0.016;
                posY += vy * 0.016;
                opacity -= 0.02;

                particle.style.left = posX + 'px';
                particle.style.top = posY + 'px';
                particle.style.opacity = opacity;

                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }
            };

            animate();
        }
    }
}

class ContentAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.animateContentBoxes();
        this.addTypingEffect();
        this.createFloatingIcons();
    }

    animateContentBoxes() {
        const boxes = document.querySelectorAll('.content-box');
        boxes.forEach((box, index) => {
            // Add staggered entrance animation
            box.style.opacity = '0';
            box.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                box.style.transition = 'all 1s ease';
                box.style.opacity = '1';
                box.style.transform = 'translateY(0)';
            }, index * 200);

            // Add hover effects
            box.addEventListener('mouseenter', () => {
                box.style.transform = 'scale(1.05) translateY(-5px)';
                box.style.boxShadow = '0 0 40px rgba(0, 255, 255, 0.8)';
            });

            box.addEventListener('mouseleave', () => {
                box.style.transform = 'scale(1) translateY(0)';
                box.style.boxShadow = 'none';
            });
        });
    }

    addTypingEffect() {
        const titles = document.querySelectorAll('.box-title');
        titles.forEach(title => {
            const originalText = title.textContent;
            title.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < originalText.length) {
                    title.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            };
            
            setTimeout(typeWriter, 1000);
        });
    }

    createFloatingIcons() {
        const icons = ['🚀', '⚡', '🌟', '💻', '🎮', '🔥'];
        const container = document.querySelector('.main-container');
        
        icons.forEach((icon, index) => {
            const iconElement = document.createElement('div');
            iconElement.textContent = icon;
            iconElement.style.position = 'absolute';
            iconElement.style.fontSize = '2rem';
            iconElement.style.opacity = '0.3';
            iconElement.style.pointerEvents = 'none';
            iconElement.style.zIndex = '4';
            iconElement.style.animation = `floatAround ${8 + index}s linear infinite`;
            iconElement.style.left = (20 + index * 15) + '%';
            iconElement.style.top = (30 + index * 10) + '%';
            
            document.body.appendChild(iconElement);
        });
    }
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 CYBER RETRO 2000 - EPIC LANDING ZONE INITIALIZED! 🚀');
    
    // Initialize all animation classes
    new MatrixRain();
    new FloatingParticles();
    new RetroEffects();
    new ContentAnimations();
    
    // Add some retro console styling
    console.log('%cWelcome to the future of yesterday!', 'color: #00ffff; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #00ffff;');
    console.log('%cThis website is powered by pure retro energy!', 'color: #ff00ff; font-size: 16px;');
    
    // Add keyboard shortcuts for extra retro fun
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case '1':
                document.body.style.filter = 'hue-rotate(0deg)';
                break;
            case '2':
                document.body.style.filter = 'hue-rotate(90deg)';
                break;
            case '3':
                document.body.style.filter = 'hue-rotate(180deg)';
                break;
            case '4':
                document.body.style.filter = 'hue-rotate(270deg)';
                break;
            case '0':
                document.body.style.filter = 'none';
                break;
            case ' ':
                e.preventDefault();
                document.body.classList.toggle('paused');
                break;
        }
    });
    
    // Add retro easter egg
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.code);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            this.activateRetroMode();
        }
    });
});

// Retro mode activation
function activateRetroMode() {
    console.log('%c🎮 RETRO MODE ACTIVATED! 🎮', 'color: #ff00ff; font-size: 24px; font-weight: bold;');
    
    // Create retro mode visual effects
    const retroOverlay = document.createElement('div');
    retroOverlay.style.position = 'fixed';
    retroOverlay.style.top = '0';
    retroOverlay.style.left = '0';
    retroOverlay.style.width = '100%';
    retroOverlay.style.height = '100%';
    retroOverlay.style.background = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%23000000\'/%3E%3C/svg%3E")';
    retroOverlay.style.opacity = '0.1';
    retroOverlay.style.pointerEvents = 'none';
    retroOverlay.style.zIndex = '9999';
    retroOverlay.style.animation = 'scanMove 0.5s linear infinite';
    
    document.body.appendChild(retroOverlay);
    
    setTimeout(() => {
        if (retroOverlay.parentNode) {
            retroOverlay.parentNode.removeChild(retroOverlay);
        }
    }, 5000);
}

// Add some retro CSS animations that weren't in the HTML
const style = document.createElement('style');
style.textContent = `
    @keyframes scanMove {
        0% { transform: translateY(-100vh); }
        100% { transform: translateY(100vh); }
    }
    
    .paused * {
        animation-play-state: paused !important;
    }
    
    .content-box:hover .box-title {
        animation: glitch 0.3s ease-in-out infinite;
    }
    
    @keyframes glitch {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-2px); }
        75% { transform: translateX(2px); }
    }
`;
document.head.appendChild(style);
