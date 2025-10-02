// DOM Elements
const imageUpload = document.getElementById('imageUpload');
const processBtn = document.getElementById('processBtn');
const beforeImage = document.getElementById('beforeImage');
const afterImage = document.getElementById('afterImage');
const metadataOutput = document.getElementById('metadataOutput');

// Canvas elements for image processing
const beforeCanvas = document.createElement('canvas');
const afterCanvas = document.createElement('canvas');
const beforeCtx = beforeCanvas.getContext('2d');
const afterCtx = afterCanvas.getContext('2d');

// Event Listeners
imageUpload.addEventListener('change', handleImageUpload);
processBtn.addEventListener('click', processImage);

// Handle image upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            beforeImage.src = e.target.result;
            beforeImage.onload = function() {
                // Set up canvas with image dimensions
                beforeCanvas.width = beforeImage.naturalWidth;
                beforeCanvas.height = beforeImage.naturalHeight;
                beforeCtx.drawImage(beforeImage, 0, 0);
                
                processBtn.disabled = false;
            };
        };
        reader.readAsDataURL(file);
    }
}

// Process image to add Deckoviz units
function processImage() {
    if (!beforeImage.src) return;
    
    // Show processing message
    afterImage.alt = "Processing...";
    afterImage.src = "";
    
    // Copy the original image to the after canvas
    afterCanvas.width = beforeCanvas.width;
    afterCanvas.height = beforeCanvas.height;
    afterCtx.drawImage(beforeCanvas, 0, 0);
    
    // Add Deckoviz units to the image
    addDeckovizUnits();
    
    // Convert canvas to image
    afterImage.src = afterCanvas.toDataURL('image/jpeg');
    afterImage.alt = "Room with Deckoviz installed";
    
    // Generate placement metadata
    generatePlacementMetadata();
}

// Add Deckoviz units to the image
function addDeckovizUnits() {
    const width = afterCanvas.width;
    const height = afterCanvas.height;
    
    // Add a Deckoviz frame (wooden curved edges, minimal bezel, halo backlight)
    addDeckovizFrame(
        width * 0.1,  // x position
        height * 0.2, // y position
        width * 0.3,  // width
        height * 0.4  // height
    );
    
    // Add a Deckoviz wall (modular, bezel-less immersive wall panels)
    addDeckovizWall(
        width * 0.6,  // x position
        height * 0.1, // y position
        width * 0.35, // width
        height * 0.6  // height
    );
}

// Add a Deckoviz frame to the image
function addDeckovizFrame(x, y, width, height) {
    // Draw wooden frame with curved edges
    afterCtx.fillStyle = '#8B4513'; // Wood color
    drawRoundedRect(afterCtx, x, y, width, height, 15);
    afterCtx.fill();
    
    // Draw screen area (minimal bezel)
    const bezelSize = Math.min(width, height) * 0.05;
    afterCtx.fillStyle = '#1a1a1a'; // Screen color
    drawRoundedRect(afterCtx, x + bezelSize, y + bezelSize, 
                   width - bezelSize * 2, height - bezelSize * 2, 10);
    afterCtx.fill();
    
    // Draw screen content (vibrant artwork)
    afterCtx.fillStyle = '#4A90E2'; // Vibrant blue
    drawRoundedRect(afterCtx, x + bezelSize * 2, y + bezelSize * 2, 
                   width - bezelSize * 4, height - bezelSize * 4, 8);
    afterCtx.fill();
    
    // Add halo backlight effect
    addHaloBacklight(x, y, width, height);
}

// Add a Deckoviz wall to the image
function addDeckovizWall(x, y, width, height) {
    // Draw modular wall panels
    const panelRows = 3;
    const panelCols = 4;
    const panelWidth = width / panelCols;
    const panelHeight = height / panelRows;
    
    for (let row = 0; row < panelRows; row++) {
        for (let col = 0; col < panelCols; col++) {
            const panelX = x + col * panelWidth;
            const panelY = y + row * panelHeight;
            
            // Draw bezel-less panel
            afterCtx.fillStyle = '#000';
            afterCtx.fillRect(panelX, panelY, panelWidth, panelHeight);
            
            // Draw content (dynamic storytelling visuals)
            const contentMargin = panelWidth * 0.1;
            afterCtx.fillStyle = getRandomContentColor();
            afterCtx.fillRect(
                panelX + contentMargin, 
                panelY + contentMargin, 
                panelWidth - contentMargin * 2, 
                panelHeight - contentMargin * 2
            );
        }
    }
    
    // Add subtle glow around the wall
    addWallGlow(x, y, width, height);
}

// Add halo backlight effect
function addHaloBacklight(x, y, width, height) {
    const gradient = afterCtx.createRadialGradient(
        x + width/2, y + height/2, 0,
        x + width/2, y + height/2, width * 0.8
    );
    
    gradient.addColorStop(0, 'rgba(100, 180, 255, 0.6)');
    gradient.addColorStop(1, 'rgba(100, 180, 255, 0)');
    
    afterCtx.globalCompositeOperation = 'screen';
    afterCtx.fillStyle = gradient;
    afterCtx.beginPath();
    afterCtx.arc(x + width/2, y + height/2, width * 0.7, 0, Math.PI * 2);
    afterCtx.fill();
    afterCtx.globalCompositeOperation = 'source-over';
}

// Add glow effect around wall
function addWallGlow(x, y, width, height) {
    const gradient = afterCtx.createLinearGradient(x, y, x + width, y + height);
    gradient.addColorStop(0, 'rgba(0, 100, 200, 0.3)');
    gradient.addColorStop(0.5, 'rgba(0, 150, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(0, 100, 200, 0.3)');
    
    afterCtx.globalCompositeOperation = 'overlay';
    afterCtx.fillStyle = gradient;
    afterCtx.fillRect(x - 20, y - 20, width + 40, height + 40);
    afterCtx.globalCompositeOperation = 'source-over';
}

// Draw rounded rectangle
function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

// Get random content color for dynamic visuals
function getRandomContentColor() {
    const colors = [
        '#FF6B6B', // Coral
        '#4ECDC4', // Turquoise
        '#FFE66D', // Yellow
        '#6A0572', // Purple
        '#1A936F'  // Green
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Generate placement metadata
function generatePlacementMetadata() {
    const width = afterCanvas.width;
    const height = afterCanvas.height;
    
    const metadata = {
        "devices": [
            {
                "id": "frame_001",
                "type": "Deckoviz Frame",
                "position": {
                    "x": Math.round(width * 0.1),
                    "y": Math.round(height * 0.2),
                    "width": Math.round(width * 0.3),
                    "height": Math.round(height * 0.4)
                },
                "features": {
                    "wooden_edges": true,
                    "minimal_bezel": true,
                    "halo_backlight": true
                }
            },
            {
                "id": "wall_001",
                "type": "Deckoviz Wall",
                "position": {
                    "x": Math.round(width * 0.6),
                    "y": Math.round(height * 0.1),
                    "width": Math.round(width * 0.35),
                    "height": Math.round(height * 0.6)
                },
                "features": {
                    "modular": true,
                    "bezel_less": true,
                    "immersive_panels": true
                }
            }
        ],
        "image_dimensions": {
            "width": width,
            "height": height
        }
    };
    
    metadataOutput.textContent = JSON.stringify(metadata, null, 2);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Deckoviz Visualization Tool Loaded');
});