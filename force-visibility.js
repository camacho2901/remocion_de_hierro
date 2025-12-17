// Force all sections visible immediately
(function() {
    'use strict';
    
    function forceAllVisible() {
        // Force all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            section.style.display = 'block';
            section.style.visibility = 'visible';
            section.style.opacity = '1';
            section.style.position = 'relative';
            section.style.minHeight = '100vh';
        });
        
        // Force main dashboard
        const dashboard = document.getElementById('main-dashboard');
        if (dashboard) {
            dashboard.style.display = 'block';
            dashboard.style.visibility = 'visible';
            dashboard.style.opacity = '1';
        }
        
        console.log('✅ Forzada visibilidad de todas las secciones');
    }
    
    // Execute immediately
    forceAllVisible();
    
    // Execute on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', forceAllVisible);
    }
    
    // Execute after a delay to ensure everything is loaded
    setTimeout(forceAllVisible, 100);
    setTimeout(forceAllVisible, 500);
    setTimeout(forceAllVisible, 1000);
})();
