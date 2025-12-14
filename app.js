// AI Avatar Generator - Dave the Diver Style
// Generates customized prompts for AI image generators

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const uploadBox = document.getElementById('uploadBox');
    const photoInput = document.getElementById('photoInput');
    const previewContainer = document.getElementById('previewContainer');
    const previewImage = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removeBtn');
    const uploadContent = document.querySelector('.upload-content');
    const styleCards = document.querySelectorAll('.style-card');
    const promptText = document.getElementById('promptText');
    const copyBtn = document.getElementById('copyBtn');

    // State
    let selectedStyle = 'diver';
    let hasPhoto = false;

    // Prompt Templates for Dave the Diver Style
    const promptTemplates = {
        base: `Create a character portrait in the style of "Dave the Diver" video game. The art style should feature:
- Soft pixel art aesthetic with smooth color gradients and subtle shading
- Chunky, rounded character design with chibi-like proportions (larger head relative to body)
- Big, expressive round eyes with simple but charming details and visible highlights
- Warm, vibrant color palette inspired by underwater/ocean themes
- Clean outlines with a slight retro gaming feel
- Friendly, approachable character expression
- Semi-realistic pixel art style (not pure 8-bit, more like 16-bit to modern pixel art hybrid)`,

        styles: {
            diver: {
                name: 'Deep Sea Diver',
                prompt: `
Theme: Deep sea diving adventure
- Character wearing a diving suit or wetsuit
- Diving goggles or mask pushed up on forehead or around neck
- Perhaps holding diving equipment or a harpoon
- Background: Deep blue ocean depths with subtle light rays from above
- Small fish or bubbles floating around
- Color palette: Deep blues, teals, and warm skin tones
- Confident, adventurous expression`
            },
            sushi: {
                name: 'Sushi Chef',
                prompt: `
Theme: Expert sushi chef / restaurant owner
- Character wearing traditional chef's outfit (white chef coat or happi coat)
- Hachimaki (headband) tied around head
- Perhaps holding a chef's knife or presenting sushi
- Background: Warm restaurant interior with wooden elements
- Sushi-related decorative elements (fish, rice, nori)
- Color palette: Warm oranges, reds, whites, and wood tones
- Proud, skilled craftsman expression`
            },
            explorer: {
                name: 'Ocean Explorer',
                prompt: `
Theme: Marine biologist / ocean explorer
- Character wearing explorer vest with many pockets
- Perhaps a cap or bandana
- Holding a notebook, camera, or specimen jar
- Background: Coral reef with colorful marine life
- Tropical fish and sea creatures around
- Color palette: Vibrant corals, turquoise water, greens
- Curious, wonder-filled expression`
            },
            casual: {
                name: 'Casual Beach',
                prompt: `
Theme: Relaxed beach day / coastal life
- Character in casual beach attire (Hawaiian shirt, tank top, or sundress)
- Perhaps sunglasses on head or holding a tropical drink
- Relaxed, vacation-mode pose
- Background: Sunny beach with palm trees and ocean
- Seashells, starfish, or beach items around
- Color palette: Warm sunset oranges, sky blues, sandy beiges
- Happy, relaxed, carefree expression`
            }
        },

        photoNote: `
IMPORTANT - Base this character on the uploaded reference photo:
- Match the person's face shape, hairstyle, and hair color
- Capture their unique facial features and expression style
- Maintain their skin tone in the stylized version
- Keep any distinctive features (glasses, beard, freckles, etc.)
- The result should be clearly recognizable as this person in the Dave the Diver art style`,

        technicalSpecs: `

Technical specifications:
- Square aspect ratio (1:1)
- High quality, detailed pixel art
- Clean, game-ready character portrait
- Suitable for use as a profile avatar
- Professional digital art quality`
    };

    // Generate the full prompt based on selected style and photo status
    function generatePrompt() {
        const style = promptTemplates.styles[selectedStyle];
        let fullPrompt = promptTemplates.base;
        fullPrompt += '\n' + style.prompt;

        if (hasPhoto) {
            fullPrompt += '\n' + promptTemplates.photoNote;
        } else {
            fullPrompt += `

Note: Upload a photo to personalize this prompt with your likeness!`;
        }

        fullPrompt += promptTemplates.technicalSpecs;

        promptText.value = fullPrompt;
    }

    // Handle file upload
    function handleFile(file) {
        if (!file || !file.type.startsWith('image/')) {
            showToast('Please upload an image file');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            uploadContent.hidden = true;
            previewContainer.hidden = false;
            hasPhoto = true;
            generatePrompt();
            showToast('Photo uploaded! Prompt updated.');
        };
        reader.readAsDataURL(file);
    }

    // Remove uploaded photo
    function removePhoto() {
        previewImage.src = '';
        uploadContent.hidden = false;
        previewContainer.hidden = true;
        hasPhoto = false;
        photoInput.value = '';
        generatePrompt();
    }

    // Copy prompt to clipboard
    async function copyPrompt() {
        try {
            await navigator.clipboard.writeText(promptText.value);
            copyBtn.textContent = '✓ Copied!';
            copyBtn.classList.add('copied');
            showToast('Prompt copied to clipboard!');

            setTimeout(() => {
                copyBtn.textContent = '📋 Copy';
                copyBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            promptText.select();
            document.execCommand('copy');
            showToast('Prompt copied!');
        }
    }

    // Show toast notification
    function showToast(message) {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after delay
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Event Listeners

    // Upload box click
    uploadBox.addEventListener('click', (e) => {
        if (e.target !== removeBtn && !removeBtn.contains(e.target)) {
            photoInput.click();
        }
    });

    // File input change
    photoInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Drag and drop
    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.classList.add('dragover');
    });

    uploadBox.addEventListener('dragleave', () => {
        uploadBox.classList.remove('dragover');
    });

    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadBox.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    // Remove button
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        removePhoto();
    });

    // Style selection
    styleCards.forEach(card => {
        card.addEventListener('click', () => {
            // Update active state
            styleCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            // Update selected style
            selectedStyle = card.dataset.style;
            generatePrompt();

            showToast(`Style changed to: ${promptTemplates.styles[selectedStyle].name}`);
        });
    });

    // Copy button
    copyBtn.addEventListener('click', copyPrompt);

    // Initialize with default prompt
    generatePrompt();

    // Add some interactive flair
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) rotate(1deg)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotate(0)';
        });
    });

    console.log('🐟 AI Avatar Generator loaded! Ready to create Dave the Diver style avatars.');
});
