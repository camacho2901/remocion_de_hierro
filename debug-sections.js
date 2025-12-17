// Debug script to force all sections visible
document.addEventListener('DOMContentLoaded', function() {
  console.log('🔍 Debug: Forcing all sections visible');
  
  // Wait for page load
  setTimeout(() => {
    const sections = document.querySelectorAll('section[id]');
    console.log(`Found ${sections.length} sections:`, Array.from(sections).map(s => s.id));
    
    sections.forEach((section, index) => {
      console.log(`Section ${index + 1}: ${section.id}`);
      
      // Force visibility
      section.style.display = 'block !important';
      section.style.visibility = 'visible !important';
      section.style.opacity = '1 !important';
      section.style.position = 'relative !important';
      section.style.zIndex = 'auto';
      section.style.transform = 'none';
      
      // Remove problematic classes
      section.classList.remove('section-transition', 'hidden', 'd-none');
      
      // Check computed styles
      const computed = window.getComputedStyle(section);
      console.log(`${section.id} - display: ${computed.display}, visibility: ${computed.visibility}, opacity: ${computed.opacity}`);
    });
    
    // Force main dashboard visible
    const dashboard = document.getElementById('main-dashboard');
    if (dashboard) {
      dashboard.style.display = 'block !important';
      dashboard.style.opacity = '1 !important';
      dashboard.classList.add('active');
    }
    
  }, 1000);
});