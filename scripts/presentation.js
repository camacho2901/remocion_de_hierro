// ===== FUNCIONES DE PRESENTACIÓN =====
function startPresentation() {
  const splash = document.getElementById('splash-screen');
  const dashboard = document.getElementById('main-dashboard');
  
  splash.style.opacity = '0';
  setTimeout(() => {
    splash.style.display = 'none';
    dashboard.style.display = 'block';
    
    // Force all sections to be visible
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      section.style.display = 'block';
      section.style.visibility = 'visible';
      section.style.opacity = '1';
      section.style.position = 'relative';
      section.classList.remove('section-transition');
    });
    
    setTimeout(() => {
      dashboard.classList.add('active');
      initPresentationNav();
      adjustContainerSizes();
    }, 100);
  }, 800);
}

function adjustContainerSizes() {
  // Fix container overflow issues
  const containers = document.querySelectorAll('.container-fluid, .container');
  containers.forEach(container => {
    container.style.maxWidth = '100vw';
    container.style.overflowX = 'hidden';
  });
  
  // Adjust chart containers
  const chartContainers = document.querySelectorAll('.chart-container, .chart-container-3d, .chart-container-small');
  chartContainers.forEach(container => {
    const parentWidth = container.parentElement.offsetWidth;
    container.style.width = Math.min(parentWidth - 40, container.offsetWidth) + 'px';
  });
}

function showSplashScreen() {
  const splash = document.getElementById('splash-screen');
  const dashboard = document.getElementById('main-dashboard');
  
  dashboard.classList.remove('active');
  setTimeout(() => {
    dashboard.style.display = 'none';
    splash.style.display = 'flex';
    splash.style.opacity = '1';
  }, 800);
}

function initPresentationNav() {
  const nav = document.createElement('div');
  nav.className = 'presentation-nav';
  nav.innerHTML = `
    <button class="nav-btn" onclick="navigateSection('prev')">
      <i class="fas fa-chevron-left"></i>
    </button>
    <div class="section-counter">
      <span id="current-section">1</span> / <span id="total-sections">8</span>
    </div>
    <button class="nav-btn" onclick="navigateSection('next')">
      <i class="fas fa-chevron-right"></i>
    </button>
  `;
  document.body.appendChild(nav);
  updateSectionCounter();
}

function navigateSection(direction) {
  if (!window.fe2Dashboard) return;
  
  const sections = window.fe2Dashboard.sections;
  const currentIndex = sections.indexOf(window.fe2Dashboard.currentSection);
  
  let newIndex;
  if (direction === 'next') {
    newIndex = (currentIndex + 1) % sections.length;
  } else {
    newIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1;
  }
  
  window.fe2Dashboard.scrollToSection(sections[newIndex]);
  updateSectionCounter();
  
  // Resize charts after navigation
  setTimeout(() => {
    if (window.fe2Dashboard && window.fe2Dashboard.resizeAllCharts) {
      window.fe2Dashboard.resizeAllCharts();
    }
  }, 200);
}

function updateSectionCounter() {
  if (!window.fe2Dashboard) return;
  
  const sections = window.fe2Dashboard.sections;
  const currentIndex = sections.indexOf(window.fe2Dashboard.currentSection) + 1;
  
  const currentSpan = document.getElementById('current-section');
  const totalSpan = document.getElementById('total-sections');
  
  if (currentSpan) currentSpan.textContent = currentIndex;
  if (totalSpan) totalSpan.textContent = sections.length;
}

// Atajos de teclado para presentación
document.addEventListener('keydown', (e) => {
  // Solo funcionar si el dashboard está activo
  const dashboard = document.getElementById('main-dashboard');
  if (!dashboard || dashboard.style.display === 'none') return;
  
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    navigateSection('next');
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    navigateSection('prev');
  }
  if (e.key === 'Escape') {
    e.preventDefault();
    showSplashScreen();
  }
});