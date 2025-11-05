document.addEventListener('DOMContentLoaded', () => {
    const colorPicker = document.getElementById('colorPicker');
    const schemeMode = document.getElementById('schemeMode');
    const getColorInfoBtn = document.getElementById('getColorInfo');
    const colorDisplay = document.querySelector('.color-display');
    const hexValue = document.getElementById('hexValue');
    const rgbValue = document.getElementById('rgbValue');
    const hslValue = document.getElementById('hslValue');
    const cmykValue = document.getElementById('cmykValue');

    // Function to create color boxes
    const createColorBoxes = colors => {
        colorDisplay.innerHTML = colors.map(color => `
            <div class="color-box" style="background-color: ${color.hex.value}">
                <div class="hex-value">${color.hex.value}</div>
            </div>
        `).join('');

        // Add click-to-copy functionality
        document.querySelectorAll('.color-box').forEach(box => {
            box.addEventListener('click', () => {
                const hexValue = box.querySelector('.hex-value').textContent;
                navigator.clipboard.writeText(hexValue);
                
                // Show feedback
                const originalText = box.querySelector('.hex-value').textContent;
                box.querySelector('.hex-value').textContent = 'Copied!';
                setTimeout(() => {
                    box.querySelector('.hex-value').textContent = originalText;
                }, 1000);
            });
        });

        // Update color information panel with the first color
        if (colors.length > 0) {
            const mainColor = colors[0];
            hexValue.textContent = mainColor.hex.value;
            rgbValue.textContent = mainColor.rgb.value;
            hslValue.textContent = mainColor.hsl.value;
            cmykValue.textContent = mainColor.cmyk.value;
        }
    };

    // Get color scheme when button is clicked
    getColorInfoBtn.addEventListener('click', async () => {
        const color = colorPicker.value.substring(1); // Remove the # from hex
        const mode = schemeMode.value;
        
        try {
            const response = await fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}&count=5`);
            const data = await response.json();
            createColorBoxes(data.colors);
        } catch (error) {
            console.error('Error fetching color scheme:', error);
            alert('Error fetching color scheme. Please try again.');
        }
    });

    // Trigger initial color scheme fetch
    getColorInfoBtn.click();
});