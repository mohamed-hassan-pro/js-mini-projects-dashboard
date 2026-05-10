/**
 * Color Palette Generator
 * An interactive tool for generating random hex color palettes.
 */

const paletteContainer = document.getElementById('paletteContainer');
const generateBtn = document.getElementById('generateBtn');

// Configuration: Number of color pills to generate
const NUM_COLORS = 10;

/**
 * Event Listener for the main generation button
 */
generateBtn.addEventListener('click', generatePalette);

/**
 * Generates a new set of random color boxes
 */
function generatePalette() {
    // Clear existing palette
    paletteContainer.innerHTML = '';
    
    // Create new color elements
    for (let i = 0; i < NUM_COLORS; i++) {
        const color = getRandomColor();
        const box = createColorBox(color);
        paletteContainer.appendChild(box);
    }
}

/**
 * Generates a random RGB color and converts it to Hex
 * @returns {string} Hex color string
 */
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return rgbToHex(r, g, b);
}

/**
 * Helper to convert RGB values to Hex format
 */
function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}

/**
 * Creates a DOM element representing a color pill
 * @param {string} color - The hex color code
 * @returns {HTMLElement} The styled color box
 */
function createColorBox(color) {
    const box = document.createElement('div');
    box.style.background = color;
    box.textContent = color;
    box.className = 'color-box';

    // Click to copy functionality
    box.addEventListener('click', () => {
        navigator.clipboard.writeText(color);
        
        // Visual feedback animation
        box.classList.add('copied');
        setTimeout(() => {
            box.classList.remove('copied');
        }, 1000);
    });

    return box;
}

// Initial generation on load
generatePalette();