const contentSections = document.querySelectorAll(".content-section");
const navGrid = document.querySelector(".navigation-grid");

// Scroll Logic for Content Reveal (Right Pane)
window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight * 0.8;

    contentSections.forEach(section => {
        const boxTop = section.getBoundingClientRect().top;
        if(boxTop < triggerBottom) {
            section.classList.add('visible');
        }
    });
});

// Initial Reveal
window.dispatchEvent(new Event('scroll'));

// Configuration
const frameCount = 125;
const currentFrame = index => {
    // Construct 3-digit frame number: 001, 002, ..., 125
    const frameIndex = (index + 1).toString().padStart(3, '0');
    return `image/ezgif-frame-${frameIndex}.jpg`;
}

// Preload images
const images = [];
let imagesLoaded = 0;

// Set canvas dimensions
canvas.width = 1920; 
canvas.height = 1080; 

// Initial resize to fit screen while maintaining aspect ratio
function resizeCanvas() {
    // We want the canvas to cover the screen
    // It is handled by CSS (object-fit/fixed), but we can adjust logic if needed.
    // For now, drawing the full image to canvas 1920x1080 is fine, 
    // CSS scales it visually.
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const preloadImages = () => {
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === 1) {
            // Draw first frame ASAP
            render();
        }
    };
    images.push(img);
  }
};

const img = new Image();
img.src = currentFrame(0);
img.onload = function(){
  context.drawImage(img, 0, 0);
}

const updateImage = index => {
  if (images[index] && images[index].complete) {
    // Clear canvas
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw image - Scale to fill/cover logic could be here, 
    // but drawing full size 1920x1080 and letting CSS object-fit cover works for "video" feel.
    // However, canvas object-fit doesn't exist.
    // We need to simulate object-fit: cover manually or just rely on CSS scaling the canvas element safely.
    // Let's rely on standard draw for now.
    context.drawImage(images[index], 0, 0, 1920, 1080);
  }
}

window.addEventListener('scroll', () => {  
  const scrollTop = document.documentElement.scrollTop;
  const maxScrollTop = scrollContainer.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScrollTop;
  
  // Map scroll to frame index
  // We want the animation to finish when we reach the nav-grid
  // The nav-grid is at the bottom of the 300vh container? 
  // Wait, I set .navigation-grid to be AFTER the .scroll-container logic effectively?
  // Let's refine.
  
  // Actually, let's treat the .scroll-container as the "scrubbable" area.
  // The .navigation-grid comes AFTER it naturally in flow?
  // No, I set .scroll-container to 300vh. The nav grid is inside/after it.
  
  // Logic:
  // Scroll 0 to (300vh - 100vh) -> Plays 0 to 125 frames.
  
  const scrubLength = scrollContainer.clientHeight - window.innerHeight; // Total scrollable pixels
  
  // Clamp frame index
  const frameIndex = Math.min(
    frameCount - 1,
    Math.ceil(scrollFraction * frameCount)
  );
  
  requestAnimationFrame(() => updateImage(frameIndex));
  
  // Fade out text on scroll
  if (scrollFraction > 0.1) {
      header.style.opacity = 0;
      header.style.transition = 'opacity 0.5s';
  } else {
      header.style.opacity = 1;
  }
});

preloadImages();
