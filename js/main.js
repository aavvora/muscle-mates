// Main initialization & global interactions
document.addEventListener('DOMContentLoaded', () => {
    // Scroll to tools button
    const scrollBtn = document.getElementById('scrollToToolsBtn');
    const toolsSection = document.getElementById('tools');
    
    if (scrollBtn && toolsSection) {
        scrollBtn.addEventListener('click', () => {
            toolsSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    console.log('Muscle Mates — All tools ready! 💪');
});