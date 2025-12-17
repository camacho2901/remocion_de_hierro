// ===== DASHBOARD PRINCIPAL FE²⁺ =====
class Fe2Dashboard {
  constructor() {
    this.currentSection = 'hero';
    this.data = null;
    this.charts = {};
    this.startTime = Date.now();
    this.sections = ['hero', 'problema', 'caracterizacion', 'optimizacion', 'modelado', 'columna', 'economico', 'roadmap'];
    this.themes = {
      dark: { active: true },
      light: { active: false },
      highContrast: { active: false }
    };
    this.initialize();
  }

  // ===== INICIALIZACIÓN =====
  async initialize() {
    console.log('🚀 Inicializando Dashboard Fe²⁺...');
    
    try {
      // Cargar datos externos
      this.data = await this.loadExperimentalData();
      
      // Asegurar que todas las secciones sean visibles
      this.ensureSectionsVisible();
      
      // Inicializar componentes
      this.initNavigation();
      this.initCharts();
      this.initInteractiveElements();
      this.setupEventListeners();
      this.startAnimations();
      
      console.log('✅ Dashboard inicializado correctamente');
    } catch (error) {
      console.error('❌ Error inicializando dashboard:', error);
      this.showErrorMessage('Error cargando el dashboard');
    }
  }
  
  ensureSectionsVisible() {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      section.style.display = 'block';
      section.style.visibility = 'visible';
      section.style.opacity = '1';
      section.style.position = 'relative';
    });
  }

  // ===== CARGA DE DATOS EXTERNOS =====
  async loadExperimentalData() {
    // Para desarrollo local, usar datos embebidos directamente
    if (window.location.protocol === 'file:') {
      console.log('📁 Modo local detectado, usando datos embebidos');
      return this.getDefaultData();
    }
    
    try {
      const response = await fetch('./data/experimental-data.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      
      if (!this.validateData(data)) {
        throw new Error('Datos inválidos');
      }
      
      console.log('✅ Datos externos cargados correctamente');
      return data;
    } catch (error) {
      console.warn('Error cargando datos externos, usando datos por defecto:', error);
      return this.getDefaultData();
    }
  }
  
  validateData(data) {
    const required = ['waterCharacterization', 'optimization', 'kinetics', 'isotherms', 'columnDesign'];
    return data && typeof data === 'object' && 
           required.every(field => data.hasOwnProperty(field));
  }
  
  getDefaultData() {
    return {
      waterCharacterization: {
        initial: {
          parameters: [
            { name: 'Fe²⁺', value: 4.35, unit: 'mg/L', normLimit: 0.3, exceeds: true },
            { name: 'pH', value: 7.1, unit: '', normMin: 6.5, normMax: 9.0, withinNorm: true },
            { name: 'Turbidez', value: 17.4, unit: 'NTU', normLimit: 5, exceeds: true },
            { name: 'Sulfatos', value: 480, unit: 'mg/L', normLimit: 400, exceeds: true },
            { name: 'SDT', value: 888, unit: 'mg/L', normLimit: 1000, withinNorm: true },
            { name: 'Cloruros', value: 83.6, unit: 'mg/L', normLimit: 250, withinNorm: true },
            { name: 'Calcio', value: 54.55, unit: 'mg/L', normLimit: 200, withinNorm: true },
            { name: 'Conductividad', value: 915, unit: 'μS/cm', normLimit: 1500, withinNorm: true }
          ]
        },
        final: {
          parameters: [
            { name: 'Fe²⁺', value: 0.804, unit: 'mg/L', reduction: 81.5 },
            { name: 'pH', value: 6.8, unit: '', change: -0.3 },
            { name: 'Turbidez', value: 42, unit: 'NTU', change: 141 }
          ]
        }
      },
      
      optimization: {
        optimalConditions: {
          pH: 6.15,
          particleSize: 3.0,
          contactTime: 49.7
        },
        modelEquation: "Conc Fe²⁺ = 0.90 + 0.40A + 0.294B - 0.361C + 0.206AC - 0.334BC + 1.16A² + 0.194B² + 0.395C²",
        statistics: {
          rSquared: 0.9231,
          fValue: 23.69,
          pValue: "< 0.0001"
        }
      },
      
      kinetics: {
        timePoints: [0, 5, 10, 15, 20, 25, 30, 40, 50, 60],
        concentrations: [4.35, 4.079, 3.803, 3.519, 3.227, 2.932, 2.637, 2.039, 1.441, 0.842],
        adsorptionCapacities: [0, 8.01, 16.18, 24.60, 33.22, 41.95, 50.67, 68.37, 86.06, 103.78],
        pseudoSecondOrder: {
          k2: 1.028e-6,
          qe: 119.61,
          rSquared: 0.9206
        }
      },
      
      isotherms: {
        experimentalData: [
          { Ce: 0.122, qe: 11.18 },
          { Ce: 0.198, qe: 23.72 },
          { Ce: 0.245, qe: 37.13 },
          { Ce: 0.403, qe: 47.25 },
          { Ce: 0.527, qe: 73.16 },
          { Ce: 0.782, qe: 95.20 },
          { Ce: 0.957, qe: 119.61 },
          { Ce: 1.240, qe: 140.82 },
          { Ce: 1.894, qe: 180.65 },
          { Ce: 3.123, qe: 203.46 }
        ],
        freundlich: {
          Kf: 105.26,
          n: 1.125,
          rSquared: 0.9494
        }
      },
      
      columnDesign: {
        dimensions: {
          diameter: 0.1,
          totalHeight: 0.56,
          bedHeight: 0.465,
          mass: 476.1
        },
        operational: {
          flowRate: 15,
          breakthroughTime: 2.048,
          usefulCapacity: 62.73
        }
      }
    };
  }

  // ===== NAVEGACIÓN =====
  initNavigation() {
    // Navegación por secciones
    document.querySelectorAll('.nav-link, .nav-dot').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('href')?.substring(1) || 
                        item.getAttribute('data-target');
        if (targetId) {
          this.scrollToSection(targetId);
        }
      });
    });

    // Navegación por teclado
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        this.navigateToNextSection();
      } else if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        this.navigateToPreviousSection();
      }
    });

    // Actualizar navegación al scroll con throttling
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => this.updateNavigation(), 50);
    });
  }

  scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      this.currentSection = sectionId;
      this.updateActiveNavigation();
    }
  }

  updateNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + window.innerHeight / 2;
    let newSection = this.currentSection;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const sectionBottom = sectionTop + rect.height;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        newSection = sectionId;
      }
    });

    if (newSection !== this.currentSection) {
      this.currentSection = newSection;
      this.updateActiveNavigation();
    }
  }

  updateActiveNavigation() {
    // Actualizar navegación principal
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${this.currentSection}`) {
        link.classList.add('active');
      }
    });

    // Actualizar puntos de navegación flotante
    document.querySelectorAll('.nav-dot').forEach(dot => {
      dot.classList.remove('active');
      const target = dot.getAttribute('data-target');
      if (target === this.currentSection) {
        dot.classList.add('active');
      }
    });
  }

  navigateToNextSection() {
    const currentIndex = this.sections.indexOf(this.currentSection);
    const nextIndex = (currentIndex + 1) % this.sections.length;
    this.scrollToSection(this.sections[nextIndex]);
  }

  navigateToPreviousSection() {
    const currentIndex = this.sections.indexOf(this.currentSection);
    const prevIndex = currentIndex === 0 ? this.sections.length - 1 : currentIndex - 1;
    this.scrollToSection(this.sections[prevIndex]);
  }

  // ===== GRÁFICOS =====
  initCharts() {
    if (!this.data) {
      console.warn('Datos no disponibles para gráficos');
      return;
    }
    
    // Crear gráficos con delay para mejor rendimiento
    setTimeout(() => {
      if (typeof Plotly !== 'undefined') {
        try {
          this.createRadarChart();
          this.createComplianceChart();
          this.createKineticChart();
          this.createIsothermChart();
          this.createBreakthroughChart();
          this.createCostChart();
          // 3D chart al final por ser más pesado
          setTimeout(() => this.create3DSurfaceChart(), 500);
        } catch (error) {
          console.error('Error creando gráficos:', error);
        }
      }
    }, 200);

    // Hacer gráficos responsivos
    window.addEventListener('resize', () => {
      clearTimeout(this.resizeTimeout);
      this.resizeTimeout = setTimeout(() => {
        this.resizeAllCharts();
      }, 250);
    });
  }
  
  resizeAllCharts() {
    if (typeof Plotly === 'undefined') return;
    
    const chartContainers = [
      'radar-chart', 'compliance-chart', '3d-surface', 
      'kinetic-chart', 'isotherm-chart', 'breakthrough-chart', 'cost-chart'
    ];
    
    chartContainers.forEach(id => {
      const element = document.getElementById(id);
      if (element && element.data) {
        try {
          Plotly.Plots.resize(element);
        } catch (error) {
          console.warn(`Error resizing chart ${id}:`, error);
        }
      }
    });
  }

  createRadarChart() {
    const params = this.data.waterCharacterization.initial.parameters;
    
    // Normalizar valores para el radar
    const normalizedValues = params.map(p => {
      if (p.normLimit) {
        return (p.value / p.normLimit) * 100;
      } else if (p.normMin && p.normMax) {
        return ((p.value - p.normMin) / (p.normMax - p.normMin)) * 100;
      }
      return p.value;
    });

    const trace = {
      type: 'scatterpolar',
      r: normalizedValues,
      theta: params.map(p => p.name),
      fill: 'toself',
      name: 'Agua inicial',
      line: { color: '#ff6b35', width: 4 },
      fillcolor: 'rgba(255, 107, 53, 0.15)'
    };

    const layout = {
      polar: {
        radialaxis: {
          visible: true,
          range: [0, Math.max(...normalizedValues) * 1.2],
          gridcolor: 'rgba(255, 255, 255, 0.4)',
          linecolor: 'rgba(255, 255, 255, 0.6)',
          tickfont: { color: 'white', size: 14 }
        },
        angularaxis: {
          gridcolor: 'rgba(255, 255, 255, 0.4)',
          linecolor: 'rgba(255, 255, 255, 0.6)',
          tickfont: { color: 'white', size: 14, family: 'Montserrat' }
        }
      },
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: 'white', size: 14, family: 'Source Sans Pro' },
      showlegend: false,
      margin: { t: 40, b: 40, l: 40, r: 40 },
      autosize: true
    };

    const config = {
      responsive: true,
      displayModeBar: false,
      staticPlot: false
    };

    Plotly.newPlot('radar-chart', [trace], layout, config);
  }

  createComplianceChart() {
    const params = this.data.waterCharacterization.initial.parameters;
    
    const compliantParams = params.filter(p => p.withinNorm).length;
    const nonCompliantParams = params.filter(p => p.exceeds).length;

    const data = [{
      values: [compliantParams, nonCompliantParams],
      labels: ['Cumple Norma', 'Excede Norma'],
      type: 'pie',
      hole: 0.5,
      marker: {
        colors: ['#00a86b', '#ff6b35'],
        line: { color: 'white', width: 2 }
      },
      textinfo: 'label+percent',
      textposition: 'outside',
      textfont: { color: 'white', size: 16, family: 'Montserrat' }
    }];

    const layout = {
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: 'white', family: 'Source Sans Pro' },
      showlegend: false,
      margin: { t: 20, b: 20, l: 20, r: 20 },
      annotations: [{
        text: `${params.length}<br><b>Parámetros</b><br><b>Analizados</b>`,
        showarrow: false,
        font: { size: 16, color: 'white', family: 'Montserrat' }
      }],
      autosize: true
    };

    const config = {
      responsive: true,
      displayModeBar: false,
      staticPlot: false
    };

    Plotly.newPlot('compliance-chart', data, layout, config);
  }

  create3DSurfaceChart() {
    // Simplificar datos 3D para mejor rendimiento
    const pH_vals = [5.5, 6.0, 6.15, 6.5, 7.0, 7.5];
    const size_vals = [2.5, 3.0, 3.5, 4.0];
    const z_data = [];
    
    for (let i = 0; i < pH_vals.length; i++) {
      const row = [];
      for (let j = 0; j < size_vals.length; j++) {
        row.push(this.calculateFeConcentration(pH_vals[i], size_vals[j], 45));
      }
      z_data.push(row);
    }

    const data = [{
      type: 'surface',
      x: size_vals,
      y: pH_vals,
      z: z_data,
      colorscale: 'Viridis',
      showscale: true,
      colorbar: {
        title: 'Fe²⁺ (mg/L)',
        titlefont: { color: 'white', size: 14 },
        tickfont: { color: 'white', size: 12 }
      }
    }];

    const layout = {
      scene: {
        xaxis: { title: 'Tamaño (mm)', titlefont: { color: 'white' }, tickfont: { color: 'white' } },
        yaxis: { title: 'pH', titlefont: { color: 'white' }, tickfont: { color: 'white' } },
        zaxis: { title: 'Fe²⁺ (mg/L)', titlefont: { color: 'white' }, tickfont: { color: 'white' } },
        bgcolor: 'rgba(0,0,0,0)'
      },
      paper_bgcolor: 'transparent',
      margin: { t: 20, b: 20, l: 20, r: 20 }
    };

    const config = {
      responsive: true,
      displayModeBar: false
    };

    Plotly.newPlot('3d-surface', data, layout, config);
  }

  calculateFeConcentration(pH, size, time) {
    // Implementar ecuación del modelo
    const A = (pH - 6.5) / 1.5; // Normalizar
    const B = (size - 3) / 1;
    const C = (time - 45) / 15;
    
    return Math.max(0.1, 0.90 + 
           0.40 * A + 
           0.294 * B - 
           0.361 * C + 
           0.206 * A * C - 
           0.334 * B * C + 
           1.16 * A * A + 
           0.194 * B * B + 
           0.395 * C * C);
  }

  createKineticChart() {
    const kinetics = this.data.kinetics;
    
    const trace1 = {
      x: kinetics.timePoints,
      y: kinetics.concentrations,
      type: 'scatter',
      mode: 'lines+markers',
      name: 'Concentración Fe²⁺',
      line: { color: '#ff6b35', width: 4 },
      marker: { size: 12, color: '#ff6b35', line: { color: 'white', width: 3 } },
      yaxis: 'y1'
    };

    const trace2 = {
      x: kinetics.timePoints,
      y: kinetics.adsorptionCapacities,
      type: 'scatter',
      mode: 'lines+markers',
      name: 'Capacidad adsorción',
      line: { color: '#57c5b6', width: 4 },
      marker: { size: 12, color: '#57c5b6', line: { color: 'white', width: 3 } },
      yaxis: 'y2'
    };

    const layout = {
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: 'white', size: 14, family: 'Source Sans Pro' },
      legend: { 
        font: { color: 'white', size: 16, family: 'Montserrat' },
        x: 0.02,
        y: 0.98,
        bgcolor: 'rgba(0,0,0,0.8)',
        bordercolor: 'rgba(255,255,255,0.5)',
        borderwidth: 2
      },
      xaxis: {
        title: { text: 'Tiempo (min)', font: { size: 16, color: 'white', family: 'Montserrat' } },
        gridcolor: 'rgba(255,255,255,0.4)',
        tickfont: { color: 'white', size: 14 }
      },
      yaxis: {
        title: { text: 'Concentración Fe²⁺ (mg/L)', font: { size: 16, color: '#ff6b35', family: 'Montserrat' } },
        gridcolor: 'rgba(255,255,255,0.3)',
        tickfont: { color: '#ff6b35', size: 14 },
        side: 'left'
      },
      yaxis2: {
        title: { text: 'Capacidad adsorción (mg/g)', font: { size: 16, color: '#57c5b6', family: 'Montserrat' } },
        overlaying: 'y',
        side: 'right',
        tickfont: { color: '#57c5b6', size: 14 }
      },
      margin: { t: 40, b: 60, l: 60, r: 60 },
      autosize: true
    };

    const config = {
      responsive: true,
      displayModeBar: false,
      staticPlot: false
    };

    Plotly.newPlot('kinetic-chart', [trace1, trace2], layout, config);
  }

  createIsothermChart() {
    const isotherms = this.data.isotherms;
    
    // Datos experimentales
    const trace1 = {
      x: isotherms.experimentalData.map(d => d.Ce),
      y: isotherms.experimentalData.map(d => d.qe),
      type: 'scatter',
      mode: 'markers',
      name: 'Datos experimentales',
      marker: {
        size: 12,
        color: '#ff6b35',
        line: { width: 3, color: 'white' }
      }
    };

    // Modelo de Freundlich
    const Ce_model = [];
    const qe_model = [];
    for (let i = 0.1; i <= 3.5; i += 0.1) {
      Ce_model.push(i);
      qe_model.push(isotherms.freundlich.Kf * Math.pow(i, 1/isotherms.freundlich.n));
    }

    const trace2 = {
      x: Ce_model,
      y: qe_model,
      type: 'scatter',
      mode: 'lines',
      name: 'Modelo Freundlich',
      line: {
        color: '#57c5b6',
        width: 4
      }
    };

    const layout = {
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: 'white', size: 14, family: 'Source Sans Pro' },
      legend: { 
        font: { color: 'white', size: 16, family: 'Montserrat' },
        x: 0.02,
        y: 0.98,
        bgcolor: 'rgba(0,0,0,0.3)',
        bordercolor: 'rgba(255,255,255,0.3)',
        borderwidth: 1
      },
      xaxis: {
        title: { text: 'Cₑ (mg/L)', font: { size: 16, color: 'white', family: 'Montserrat' } },
        gridcolor: 'rgba(255,255,255,0.3)',
        tickfont: { color: 'white', size: 14 }
      },
      yaxis: {
        title: { text: 'qₑ (mg/g)', font: { size: 16, color: 'white', family: 'Montserrat' } },
        gridcolor: 'rgba(255,255,255,0.3)',
        tickfont: { color: 'white', size: 14 }
      },
      margin: { t: 60, b: 80, l: 80, r: 60 }
    };

    const config = {
      responsive: true,
      displayModeBar: false,
      staticPlot: false
    };

    Plotly.newPlot('isotherm-chart', [trace1, trace2], layout, config);
  }

  createBreakthroughChart() {
    // Generar curva de ruptura teórica
    const times = [];
    const ratios = [];
    
    for (let t = 0; t <= 4; t += 0.1) {
      times.push(t);
      if (t < 1.5) {
        ratios.push(0.05);
      } else if (t < 2.048) {
        ratios.push(0.05 + (t - 1.5) * 0.1);
      } else {
        ratios.push(Math.min(1.0, 0.1 + (t - 2.048) * 0.5));
      }
    }

    const trace = {
      x: times,
      y: ratios,
      type: 'scatter',
      mode: 'lines',
      line: { color: '#57c5b6', width: 4 },
      fill: 'tozeroy',
      fillcolor: 'rgba(87, 197, 182, 0.2)',
      name: 'Curva de ruptura'
    };

    const layout = {
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: 'white', size: 14, family: 'Source Sans Pro' },
      showlegend: false,
      xaxis: {
        title: { text: 'Tiempo (h)', font: { size: 16, color: 'white', family: 'Montserrat' } },
        gridcolor: 'rgba(255,255,255,0.3)',
        tickfont: { color: 'white', size: 14 }
      },
      yaxis: {
        title: { text: 'C/C₀', font: { size: 16, color: 'white', family: 'Montserrat' } },
        gridcolor: 'rgba(255,255,255,0.3)',
        tickfont: { color: 'white', size: 14 }
      },
      shapes: [
        {
          type: 'line',
          x0: 2.048,
          y0: 0,
          x1: 2.048,
          y1: 0.1,
          line: {
            color: 'white',
            width: 2,
            dash: 'dash'
          }
        },
        {
          type: 'line',
          x0: 0,
          y0: 0.1,
          x1: 2.048,
          y1: 0.1,
          line: {
            color: 'white',
            width: 2,
            dash: 'dash'
          }
        }
      ],
      annotations: [
        {
          x: 2.048,
          y: 0.15,
          text: '<b>Punto ruptura: 2.048 h</b>',
          showarrow: true,
          arrowhead: 2,
          ax: 0,
          ay: -40,
          font: { color: 'white', size: 16, family: 'Montserrat' },
          bgcolor: 'rgba(0,0,0,0.5)',
          bordercolor: 'white',
          borderwidth: 1
        }
      ],
      margin: { t: 60, b: 80, l: 80, r: 60 }
    };

    const config = {
      responsive: true,
      displayModeBar: false,
      staticPlot: false
    };

    Plotly.newPlot('breakthrough-chart', [trace], layout, config);
  }

  createCostChart() {
    const data = [{
      values: [35, 25, 15, 25],
      labels: ['Pirolusita', 'Aireación', 'Intercambio iónico', 'Oxidación química'],
      type: 'pie',
      hole: 0.4,
      marker: {
        colors: ['#57c5b6', '#ff6b35', '#00a86b', '#1a5f7a'],
        line: { color: 'white', width: 2 }
      },
      textinfo: 'label+percent',
      textposition: 'outside',
      textfont: { color: 'white', size: 16, family: 'Montserrat' }
    }];

    const layout = {
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: 'white', family: 'Source Sans Pro' },
      showlegend: false,
      annotations: [{
        text: '<b>Costo</b><br><b>Relativo</b><br><b>(%)</b>',
        showarrow: false,
        font: { size: 18, color: 'white', family: 'Montserrat' }
      }],
      margin: { t: 60, b: 60, l: 60, r: 60 }
    };

    const config = {
      responsive: true,
      displayModeBar: false,
      staticPlot: false
    };

    try {
      Plotly.newPlot('cost-chart', data, layout, config);
      this.charts['cost-chart'] = document.getElementById('cost-chart');
    } catch (error) {
      console.error('Error creating cost chart:', error);
      this.showChartError('cost-chart', 'Error al cargar gráfico de costos');
    }
  }
  
  showChartError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
      element.innerHTML = `
        <div class="chart-error">
          <i class="fas fa-exclamation-triangle"></i>
          <p>${message}</p>
        </div>
      `;
    }
  }
  
  showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'dashboard-error';
    errorDiv.innerHTML = `
      <div class="error-content">
        <i class="fas fa-exclamation-circle"></i>
        <h3>Error de Carga</h3>
        <p>${message}</p>
        <button onclick="location.reload()">Reintentar</button>
      </div>
    `;
    document.body.appendChild(errorDiv);
  }

  // ===== ELEMENTOS INTERACTIVOS =====
  initInteractiveElements() {
    // Animaciones de contadores
    this.animateCounters();
    
    // Efectos hover en cards
    this.initCardEffects();
    
    // Tooltips mejorados
    this.initEnhancedTooltips();
    
    // Controles de tema
    this.initThemeControls();
  }

  animateCounters() {
    const counters = document.querySelectorAll('.kpi-value');
    
    const animateCounter = (element, target, duration = 2000) => {
      const start = 0;
      const increment = target / (duration / 16);
      let current = start;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        if (element.textContent.includes('%')) {
          element.textContent = `${current.toFixed(1)}%`;
        } else if (element.textContent.includes('→')) {
          element.textContent = `4.35 → ${current.toFixed(3)}`;
        } else if (element.textContent.includes('pH')) {
          element.textContent = `pH ${current.toFixed(2)}`;
        }
      }, 16);
    };

    // Observar cuando los elementos entran en viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const text = element.textContent;
          
          if (text.includes('81.5%')) {
            animateCounter(element, 81.5);
          } else if (text.includes('0.804')) {
            animateCounter(element, 0.804);
          } else if (text.includes('6.15')) {
            animateCounter(element, 6.15);
          }
          
          observer.unobserve(element);
        }
      });
    });

    counters.forEach(counter => observer.observe(counter));
  }

  initCardEffects() {
    const cards = document.querySelectorAll('.glass-card, .kpi-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
      });
    });
  }

  initEnhancedTooltips() {
    // Crear tooltip único reutilizable
    this.tooltip = document.createElement('div');
    this.tooltip.className = 'enhanced-tooltip';
    document.body.appendChild(this.tooltip);
    
    // Añadir tooltips a elementos técnicos
    const tooltipData = {
      '.kpi-value': 'Valor clave de rendimiento del proceso',
      '.condition-content h3': 'Condición óptima determinada experimentalmente',
      '.stat-value': 'Estadística del modelo matemático',
      '.parameter-content': 'Parámetro de diseño de la columna'
    };
    
    Object.entries(tooltipData).forEach(([selector, text]) => {
      document.querySelectorAll(selector).forEach(element => {
        this.addTooltip(element, text);
      });
    });
  }
  
  addTooltip(element, text) {
    element.addEventListener('mouseenter', (e) => {
      this.tooltip.textContent = text;
      this.tooltip.classList.add('show');
      this.updateTooltipPosition(e);
    });
    
    element.addEventListener('mouseleave', () => {
      this.tooltip.classList.remove('show');
    });
    
    element.addEventListener('mousemove', (e) => {
      this.updateTooltipPosition(e);
    });
  }
  
  updateTooltipPosition(e) {
    const rect = this.tooltip.getBoundingClientRect();
    let left = e.pageX - rect.width / 2;
    let top = e.pageY - rect.height - 15;
    
    // Ajustar si se sale de la pantalla
    if (left < 10) left = 10;
    if (left + rect.width > window.innerWidth - 10) {
      left = window.innerWidth - rect.width - 10;
    }
    if (top < 10) top = e.pageY + 15;
    
    this.tooltip.style.left = left + 'px';
    this.tooltip.style.top = top + 'px';
  }
  
  showLoadingIndicators() {
    const chartIds = ['radar-chart', 'compliance-chart', '3d-surface', 'kinetic-chart', 'isotherm-chart', 'breakthrough-chart', 'cost-chart'];
    
    chartIds.forEach(id => {
      const element = document.getElementById(id);
      if (element && !element.data) {
        element.innerHTML = `
          <div class="chart-loading">
            <div class="spinner"></div>
            <p>Cargando...</p>
          </div>
        `;
      }
    });
  }
  
  hideLoadingIndicators() {
    // Los indicadores se ocultan automáticamente cuando se crean los gráficos
  }
  
  initThemeControls() {
    const themeControls = document.createElement('div');
    themeControls.className = 'theme-controls';
    themeControls.innerHTML = `
      <button class="theme-btn active" data-theme="dark">
        <i class="fas fa-moon"></i> Oscuro
      </button>
      <button class="theme-btn" data-theme="light">
        <i class="fas fa-sun"></i> Claro
      </button>
      <button class="theme-btn" data-theme="highContrast">
        <i class="fas fa-eye"></i> Alto Contraste
      </button>
    `;
    
    document.body.appendChild(themeControls);
    
    // Event listeners para cambio de tema
    themeControls.addEventListener('click', (e) => {
      if (e.target.classList.contains('theme-btn')) {
        const theme = e.target.dataset.theme;
        this.switchTheme(theme);
        
        // Actualizar botones activos
        themeControls.querySelectorAll('.theme-btn').forEach(btn => {
          btn.classList.remove('active');
        });
        e.target.classList.add('active');
      }
    });
  }
  
  switchTheme(theme) {
    document.body.classList.remove('high-contrast', 'light-theme');
    
    switch(theme) {
      case 'light':
        document.body.classList.add('light-theme');
        break;
      case 'highContrast':
        document.body.classList.add('high-contrast');
        break;
      default:
        // Dark theme (default)
        break;
    }
    
    // Actualizar gráficos si es necesario
    setTimeout(() => this.resizeAllCharts(), 100);
  }

  // ===== EVENT LISTENERS =====
  setupEventListeners() {
    // Eventos globales
    window.addEventListener('beforeunload', this.saveSession.bind(this));
    
    // Atajos de teclado
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        this.printDashboard();
      }
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        this.downloadData();
      }
    });
    
    // Botones de acción
    const printBtn = document.querySelector('[onclick="window.print()"]');
    if (printBtn) {
      printBtn.onclick = () => this.printDashboard();
    }
    
    const downloadBtn = document.querySelector('[onclick="downloadData()"]');
    if (downloadBtn) {
      downloadBtn.onclick = () => this.downloadData();
    }
    
    // Añadir botón de exportar PDF
    const pdfBtn = document.createElement('button');
    pdfBtn.className = 'btn btn-outline-light btn-sm me-2';
    pdfBtn.innerHTML = '<i class="fas fa-file-pdf me-1"></i> Exportar PDF';
    pdfBtn.onclick = () => this.exportToPDF();
    
    const footerButtons = document.querySelector('.footer-buttons');
    if (footerButtons && downloadBtn) {
      footerButtons.insertBefore(pdfBtn, downloadBtn);
    }
  }

  // ===== UTILIDADES =====
  saveSession() {
    const sessionData = {
      currentSection: this.currentSection,
      lastVisit: new Date().toISOString(),
      viewTime: Date.now() - this.startTime
    };
    
    localStorage.setItem('fe2-dashboard-session', JSON.stringify(sessionData));
  }

  printDashboard() {
    // Configurar estilos para impresión
    const printStyles = `
      @media print {
        .floating-nav, .navbar { display: none !important; }
        .glass-card { background: white; color: black; border: 1px solid #ddd; }
        .section-title { color: #333; }
        .kpi-card { background: #f8f9fa; color: #333; }
        body { background: white !important; }
      }
    `;
    
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = printStyles;
    document.head.appendChild(styleSheet);
    
    window.print();
    
    setTimeout(() => {
      document.head.removeChild(styleSheet);
    }, 1000);
  }

  downloadData() {
    const dataToDownload = {
      projectInfo: {
        title: "Remoción de Fe²⁺ con Pirolusita",
        author: "Vladimir Miguel Paco Capusiri",
        institution: "Universidad Técnica de Oruro",
        date: new Date().toISOString()
      },
      experimentalData: this.data,
      metadata: {
        downloadDate: new Date().toISOString(),
        version: "2.0"
      }
    };

    const blob = new Blob([JSON.stringify(dataToDownload, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fe2-dashboard-data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  
  async exportToPDF() {
    try {
      // Verificar si html2pdf está disponible
      if (typeof html2pdf === 'undefined') {
        // Cargar html2pdf dinámicamente
        await this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');
      }
      
      const element = document.getElementById('main-dashboard');
      const opt = {
        margin: 0.5,
        filename: 'dashboard-fe2-pirolusita.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          letterRendering: true
        },
        jsPDF: { 
          unit: 'in', 
          format: 'a4', 
          orientation: 'portrait' 
        }
      };
      
      // Ocultar elementos no deseados temporalmente
      const hideElements = document.querySelectorAll('.floating-nav, .navbar, .theme-controls, .presentation-nav');
      hideElements.forEach(el => el.style.display = 'none');
      
      await html2pdf().set(opt).from(element).save();
      
      // Restaurar elementos
      hideElements.forEach(el => el.style.display = '');
      
    } catch (error) {
      console.error('Error exportando PDF:', error);
      alert('Error al exportar PDF. Intente usar Ctrl+P para imprimir.');
    }
  }
  
  loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  startAnimations() {
    // Inicializar AOS si está disponible
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        once: false,
        mirror: true,
        offset: 100,
        easing: 'ease-out-cubic'
      });
    }
    
    // Animación de entrada para el hero
    this.animateHeroEntry();
    
    // Efectos de partículas de fondo
    this.initBackgroundEffects();
  }

  animateHeroEntry() {
    const heroElements = document.querySelectorAll('#hero .kpi-card');
    
    heroElements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(50px)';
      
      setTimeout(() => {
        element.style.transition = 'all 0.8s ease-out';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, index * 200);
    });
  }

  initBackgroundEffects() {
    // Crear efecto de partículas sutiles
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.1';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    // Crear partículas
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1
      });
    }
    
    // Animar partículas
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#57c5b6';
      
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    // Redimensionar canvas
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
}

// ===== FUNCIONES GLOBALES =====
function downloadData() {
  if (window.fe2Dashboard) {
    window.fe2Dashboard.downloadData();
  }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
  // Registrar tiempo de inicio
  const startTime = Date.now();
  
  // Crear instancia del dashboard
  const dashboard = new Fe2Dashboard();
  dashboard.startTime = startTime;
  
  // Exponer al ámbito global para depuración
  window.fe2Dashboard = dashboard;
  
  // Mostrar mensaje de bienvenida en consola
  console.log(`
    🧪 Dashboard Fe²⁺ - Remoción con Pirolusita
    👨‍🎓 Autor: Vladimir Miguel Paco Capusiri
    🏛️ Universidad Técnica de Oruro
    📊 Dashboard inicializado correctamente
    
    Atajos de teclado:
    • Ctrl + ↑/↓: Navegar secciones
    • Ctrl + P: Imprimir
    • Ctrl + S: Descargar datos
  `);
});

// ===== ESTILOS DINÁMICOS =====
const dynamicStyles = `
  .custom-tooltip {
    position: absolute;
    background: rgba(0, 0, 0, 0.9);
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 12px;
    pointer-events: none;
    z-index: 10000;
    display: none;
    max-width: 200px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  
  .loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: #57c5b6;
    animation: spin 1s ease-in-out infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .fade-in {
    animation: fadeIn 0.8s ease-out;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// Inyectar estilos dinámicos
const styleElement = document.createElement('style');
styleElement.textContent = dynamicStyles;
document.head.appendChild(styleElement);