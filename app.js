/**
 * ==========================================================================
 * SMARTMINE AI - Core Application Architecture & Reactive Engine
 * ==========================================================================
 */

class SmartMineApp {
  constructor() {
    this.activeView = 'dashboard';
    this.userRole = 'Mine Manager';
    this.audioAlarmEnabled = true;
    this.audioCtx = null;
    this.simulationState = 'NOMINAL'; // 'NOMINAL', 'GAS_LEAK', 'DUST_STORM', 'PPE_VIOLATION', 'RESTRICTED_BREACH', 'COMPOUND_DISASTER'
    
    // Core Telemetry & State
    this.state = {
      complianceScore: 87.4,
      systemHealth: 98.4,
      workersTotal: 124,
      vehiclesTotal: 18,
      sensors: {
        ch4: { name: 'Methane Gas (CH4)', value: 0.18, unit: '%', status: 'SAFE', normal: '0.0 - 0.5%', warn: '0.5%', crit: '0.75%', zone: 'Zone C', icon: 'flame', lastUpdated: 'Just now' },
        co: { name: 'Carbon Monoxide (CO)', value: 12, unit: 'ppm', status: 'SAFE', normal: '< 25 ppm', warn: '25 ppm', crit: '50 ppm', zone: 'Zone A', icon: 'wind', lastUpdated: '1s ago' },
        dust: { name: 'Coal Dust (PM2.5/10)', value: 48, unit: 'µg/m³', status: 'SAFE', normal: '< 100 µg/m³', warn: '100 µg/m³', crit: '150 µg/m³', zone: 'Zone B', icon: 'cloud-fog', lastUpdated: 'Just now' },
        temp: { name: 'Face Temperature', value: 34.2, unit: '°C', status: 'SAFE', normal: '22 - 38 °C', warn: '38 °C', crit: '45 °C', zone: 'Zone A', icon: 'thermometer', lastUpdated: '2s ago' },
        vibration: { name: 'Slope Vibration', value: 0.28, unit: 'g', status: 'SAFE', normal: '< 0.50 g', warn: '0.50 g', crit: '0.80 g', zone: 'Zone D', icon: 'activity', lastUpdated: 'Just now' },
        tilt: { name: 'High-Wall Tilt', value: 1.4, unit: '°', status: 'SAFE', normal: '< 3.0°', warn: '3.0°', crit: '5.0°', zone: 'Zone D', icon: 'compass', lastUpdated: '3s ago' },
        aqi: { name: 'Mine Air Quality (AQI)', value: 42, unit: 'AQI', status: 'SAFE', normal: '< 50 AQI', warn: '100 AQI', crit: '150 AQI', zone: 'Zone E', icon: 'gauge', lastUpdated: 'Just now' }
      },
      zones: [
        { id: 'zone-a', name: 'Zone A – Active Mining Face', status: 'SAFE', workers: 38, vehicles: 4, compliance: 92, temp: '34.2°C', ch4: '0.18%', dust: '52 µg/m³', desc: 'Continuous shearer extraction sector' },
        { id: 'zone-b', name: 'Zone B – Haulage Transit Road', status: 'SAFE', workers: 22, vehicles: 8, compliance: 89, temp: '29.8°C', ch4: '0.05%', dust: '68 µg/m³', desc: 'Main underground haulage corridor' },
        { id: 'zone-c', name: 'Zone C – Restricted Extraction Vault', status: 'SAFE', workers: 14, vehicles: 2, compliance: 81, temp: '36.5°C', ch4: '0.22%', dust: '74 µg/m³', desc: 'High gas seam zone with restricted entry' },
        { id: 'zone-d', name: 'Zone D – Heavy Equipment Yard', status: 'SAFE', workers: 26, vehicles: 4, compliance: 94, temp: '31.0°C', ch4: '0.08%', dust: '42 µg/m³', desc: 'Excavators and shuttle car maintenance' },
        { id: 'zone-e', name: 'Zone E – Shaft & Worker Entry Gate', status: 'SAFE', workers: 24, vehicles: 0, compliance: 96, temp: '27.4°C', ch4: '0.02%', dust: '28 µg/m³', desc: 'Personnel intake hoist & PPE scanner' }
      ],
      alerts: [
        { id: 'ALT-1092', type: 'High Dust Incline', severity: 'WARNING', zone: 'Zone B', source: 'PMS5003 Laser Node #4', time: '14:42:10', value: '112 µg/m³', status: 'ACKNOWLEDGED', escalation: 'Level 1 (Supervisor)', action: 'Activate mist suppression cannon' },
        { id: 'ALT-1093', type: 'Restricted Zone Vehicle Proximity', severity: 'WARNING', zone: 'Zone C', source: 'AI Cam 02 (YOLOv8)', time: '14:38:04', value: 'Distance < 5m', status: 'IN_PROGRESS', escalation: 'Level 2 (Safety Officer)', action: 'Audio chime broadcasted to vehicle cab' },
        { id: 'ALT-1094', type: 'PPE Inspection Warning', severity: 'INFO', zone: 'Zone E', source: 'Entry AI Gate Cam 03', time: '14:20:15', value: 'Vest Misalignment', status: 'RESOLVED', escalation: 'Level 1', action: 'Corrected at turnstile' },
        { id: 'ALT-1095', type: 'Sensor Heartbeat Latency', severity: 'INFO', zone: 'Zone D', source: 'ESP32 Gateway #5', time: '14:05:00', value: '420ms ping', status: 'RESOLVED', escalation: 'Level 1', action: 'Switched to backup mesh route' }
      ],
      violations: [
        { id: 'V-1024', type: 'Restricted Zone Entry', zone: 'Zone C', time: '14:35:21', date: '2026-08-24', severity: 'HIGH', detectedBy: 'AI Camera 02 (YOLOv8)', confidence: '94.2%', status: 'OPEN', assignee: 'S. Verma (Safety Eng)', evidenceId: 'EVD-904' },
        { id: 'V-1023', type: 'PPE Helmet Displaced', zone: 'Zone E', time: '13:14:02', date: '2026-08-24', severity: 'MEDIUM', detectedBy: 'AI Camera 03 (Entry Gate)', confidence: '91.8%', status: 'RESOLVED', assignee: 'Auto-Gate Interlock', evidenceId: 'EVD-903' },
        { id: 'V-1022', type: 'Haulage Speed Exceedance (32 km/h)', zone: 'Zone B', time: '11:42:50', date: '2026-08-24', severity: 'MEDIUM', detectedBy: 'Speed Radar & AI Cam 01', confidence: '96.5%', status: 'ACKNOWLEDGED', assignee: 'Haulage Dispatch', evidenceId: 'EVD-902' },
        { id: 'V-1021', type: 'Ventilation Damper Obstructed', zone: 'Zone A', time: '09:18:33', date: '2026-08-24', severity: 'HIGH', detectedBy: 'Differential Pressure Node', confidence: '99.0%', status: 'RESOLVED', assignee: 'M. Rao (Ventilation Head)', evidenceId: 'EVD-901' }
      ],
      evidenceVault: [
        { id: 'EVD-904', title: 'Hauler Entering Red Polygon Zone C', type: 'RESTRICTED_ZONE', zone: 'Zone C', time: '14:35:21', camera: 'CAM-02', confidence: '94.2%', violationId: 'V-1024', ch4: '0.22%', temp: '36.5°C' },
        { id: 'EVD-903', title: 'Worker Tag #408 Helmet Not Detected', type: 'PPE_VIOLATION', zone: 'Zone E', time: '13:14:02', camera: 'CAM-03', confidence: '91.8%', violationId: 'V-1023', ch4: '0.02%', temp: '27.4°C' },
        { id: 'EVD-902', title: 'Dump Truck Speeding in Haulage Way', type: 'HAZARD', zone: 'Zone B', time: '11:42:50', camera: 'CAM-01', confidence: '96.5%', violationId: 'V-1022', ch4: '0.05%', temp: '29.8°C' },
        { id: 'EVD-901', title: 'Ventilation Pressure Differential Spike', type: 'GAS_SPIKE', zone: 'Zone A', time: '09:18:33', camera: 'IoT Telemetry Frame', confidence: '99.0%', violationId: 'V-1021', ch4: '0.19%', temp: '34.8°C' }
      ],
      notifications: [
        { id: 'N-1', title: 'Shift A Mid-Day Audit Generated', time: '10m ago', severity: 'INFO', read: false },
        { id: 'N-2', title: 'Restricted Zone Perimeter Alert logged in Zone C', time: '25m ago', severity: 'HIGH', read: false },
        { id: 'N-3', title: 'Automated Dust Sprayers cycled in Zone B', time: '48m ago', severity: 'INFO', read: false },
        { id: 'N-4', title: 'ESP32 Telemetry Gateway #2 Self-Test Passed', time: '1h ago', severity: 'INFO', read: true }
      ],
      workers: [
        { id: 'WRK-401', name: 'Rajesh Kumar', role: 'Shearer Operator', zone: 'Zone A', helmet: true, vest: true, score: 98, hr: 82 },
        { id: 'WRK-402', name: 'Amitabh Sen', role: 'Safety Inspector', zone: 'Zone C', helmet: true, vest: true, score: 100, hr: 74 },
        { id: 'WRK-403', name: 'Vikas Deep', role: 'Haulage Driver', zone: 'Zone B', helmet: true, vest: true, score: 94, hr: 79 },
        { id: 'WRK-404', name: 'Sunil Soren', role: 'Drill Specialist', zone: 'Zone A', helmet: true, vest: true, score: 96, hr: 88 },
        { id: 'WRK-405', name: 'Manoj Tirkey', role: 'Ventilation Tech', zone: 'Zone D', helmet: true, vest: true, score: 99, hr: 71 },
        { id: 'WRK-406', name: 'Praveen Yadav', role: 'Electrical Eng', zone: 'Zone E', helmet: true, vest: true, score: 97, hr: 76 }
      ]
    };

    // Chart instances
    this.charts = {
      liveOscillo: null,
      historical: null,
      compliance: null
    };

    // Rolling telemetry history buffer
    this.telemetryBuffer = {
      labels: [],
      ch4: [],
      dust: [],
      temp: [],
      vibration: []
    };

    // Initialize rolling points
    const now = new Date();
    for (let i = 20; i >= 0; i--) {
      const t = new Date(now.getTime() - i * 3000);
      this.telemetryBuffer.labels.push(t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      this.telemetryBuffer.ch4.push(0.18 + (Math.random() * 0.04 - 0.02));
      this.telemetryBuffer.dust.push(48 + Math.floor(Math.random() * 8 - 4));
      this.telemetryBuffer.temp.push(34.2 + (Math.random() * 0.6 - 0.3));
      this.telemetryBuffer.vibration.push(0.28 + (Math.random() * 0.06 - 0.03));
    }
  }

  init() {
    this.renderSidebarShiftTime();
    this.renderDashboardZones();
    this.renderDashboardSensors();
    this.renderDashboardIncidents();
    this.renderDetailedSensors();
    this.renderSensorRegistryTable();
    this.renderMineZonesFull();
    this.renderEmployeesTable();
    this.renderAlertsList();
    this.renderViolationsTable();
    this.renderEvidenceGrid();
    this.renderReportsGrid();
    this.renderAIInsights();
    this.renderNotificationDrawer();
    
    // Initialize Canvases
    this.initCameraVisionCanvases();
    this.initDigitalTwinCanvas();
    
    // Initialize Charts
    this.initLiveOscillograph();
    this.renderHistoricalChart();
    this.renderComplianceTrendChart();

    // Start Real-Time Simulation Loops
    this.startTelemetryLoop();
    this.startCameraAnimationLoop();
    this.startTimeLoop();

    // Refresh Lucide icons
    lucide.createIcons();
  }

  // ==========================================
  // NAVIGATION & VIEW SWITCHING
  // ==========================================
  switchView(viewId) {
    this.activeView = viewId;
    
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.remove('bg-blue-600', 'text-white');
      btn.classList.add('text-slate-300', 'hover:text-white', 'hover:bg-navy-800/60');
    });
    
    const targetNav = document.getElementById(`nav-${viewId}`);
    if (targetNav) {
      targetNav.classList.add('bg-blue-600', 'text-white');
      targetNav.classList.remove('text-slate-300', 'hover:bg-navy-800/60');
    }

    // Hide all view containers
    document.querySelectorAll('#main-view-container > section').forEach(sec => {
      sec.classList.add('hidden');
    });

    // Show selected view
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
      targetView.classList.remove('hidden');
    }

    // Update Header Title
    const titles = {
      'dashboard': 'Operational Command Center',
      'live-monitoring': 'Live Sensor Telemetry Array',
      'camera-vision': 'Edge AI Computer Vision & YOLOv8 Hub',
      'digital-twin': 'Mine Digital Twin & 2D Spatial Layout',
      'sensors': 'Hardware Sensor Inventory & Health',
      'mine-zones': 'Mine Zones Safety & Compliance Matrix',
      'employees': 'Worker Safety & PPE Compliance Registry',
      'alerts': 'Alert Center & SLA Escalation Manager',
      'violations': 'Compliance Violations Audit Log',
      'evidence': 'Evidence Vault & Visual Audit Records',
      'historical': 'Historical Telemetry & Shift Analytics',
      'reports': 'Regulatory Compliance & Safety Reports',
      'compliance': 'Smart Compliance Scoring Framework',
      'ai-insights': 'AI Multi-Sensor Correlation Intelligence',
      'hardware': 'System Hardware Architecture & Data Flow',
      'settings': 'System Parameters & Threshold Configuration'
    };
    document.getElementById('header-page-title').innerText = titles[viewId] || 'Command Center';

    // Chart redraw triggers if necessary
    if (viewId === 'historical' && this.charts.historical) {
      setTimeout(() => this.charts.historical.resize(), 100);
    }
    if (viewId === 'compliance' && this.charts.compliance) {
      setTimeout(() => this.charts.compliance.resize(), 100);
    }
    if (viewId === 'live-monitoring' && this.charts.liveOscillo) {
      setTimeout(() => this.charts.liveOscillo.resize(), 100);
    }

    lucide.createIcons();
  }

  // ==========================================
  // REAL-TIME AUDIO ALARM ENGINE (Web Audio API)
  // ==========================================
  playAudioBeep(type = 'warn') {
    if (!this.audioAlarmEnabled) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      if (type === 'critical') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, this.audioCtx.currentTime); // A5
        osc.frequency.exponentialRampToValueAtTime(440, this.audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.3);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(650, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.15);
      }
    } catch (e) {
      console.warn('Audio playback not supported or context blocked', e);
    }
  }

  toggleAudioAlarm() {
    this.audioAlarmEnabled = !this.audioAlarmEnabled;
    const icon = document.getElementById('icon-audio');
    if (this.audioAlarmEnabled) {
      icon.setAttribute('data-lucide', 'volume-2');
      this.playAudioBeep('warn');
    } else {
      icon.setAttribute('data-lucide', 'volume-x');
    }
    lucide.createIcons();
  }

  // ==========================================
  // DASHBOARD RENDERING
  // ==========================================
  renderDashboardZones() {
    const container = document.getElementById('dashboard-zones-grid');
    if (!container) return;

    container.innerHTML = this.state.zones.map(z => {
      let statusBadge = '';
      let borderClass = 'border-slate-200';
      let bgPill = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      let dotColor = 'bg-emerald-500';

      if (z.status === 'CRITICAL') {
        borderClass = 'border-red-300 bg-red-50/40';
        bgPill = 'bg-red-100 text-red-800 border-red-200';
        dotColor = 'bg-red-600';
      } else if (z.status === 'WARNING') {
        borderClass = 'border-amber-300 bg-amber-50/40';
        bgPill = 'bg-amber-100 text-amber-800 border-amber-200';
        dotColor = 'bg-amber-500';
      }

      return `
        <div class="p-3.5 rounded-xl border ${borderClass} bg-white flex flex-col justify-between card-shadow-hover cursor-pointer" onclick="app.inspectZone('${z.id}')">
          <div class="flex items-center justify-between">
            <span class="font-bold text-xs text-navy-900 truncate">${z.name}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${bgPill} flex items-center">
              <span class="w-1.5 h-1.5 rounded-full ${dotColor} mr-1.5"></span> ${z.status}
            </span>
          </div>
          <p class="text-[11px] text-slate-500 mt-1">${z.desc}</p>
          <div class="mt-3 pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-2 text-[11px] font-mono">
            <div>
              <span class="text-slate-400 block text-[9px]">CH4 GAS</span>
              <strong class="${parseFloat(z.ch4) > 0.5 ? 'text-red-600' : 'text-slate-700'}">${z.ch4}</strong>
            </div>
            <div>
              <span class="text-slate-400 block text-[9px]">WORKERS</span>
              <strong class="text-slate-700">${z.workers}</strong>
            </div>
            <div>
              <span class="text-slate-400 block text-[9px]">COMPLIANCE</span>
              <strong class="${z.compliance < 85 ? 'text-amber-600' : 'text-emerald-600'}">${z.compliance}%</strong>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  renderDashboardSensors() {
    const container = document.getElementById('dashboard-mini-sensors');
    if (!container) return;

    const sensorKeys = ['ch4', 'dust', 'temp', 'vibration', 'tilt', 'aqi'];
    container.innerHTML = sensorKeys.map(k => {
      const s = this.state.sensors[k];
      let valColor = 'text-navy-900';
      let badge = 'bg-slate-100 text-slate-600';
      
      if (s.status === 'CRITICAL') {
        valColor = 'text-red-600';
        badge = 'bg-red-100 text-red-700 font-bold animate-pulse';
      } else if (s.status === 'WARNING') {
        valColor = 'text-amber-600';
        badge = 'bg-amber-100 text-amber-700 font-bold';
      } else {
        badge = 'bg-emerald-50 text-emerald-700';
      }

      return `
        <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-500 text-[11px] font-medium truncate">${s.name}</span>
            <span class="px-1.5 py-0.5 rounded text-[9px] font-mono ${badge}">${s.status}</span>
          </div>
          <div class="mt-2 flex items-baseline justify-between">
            <span class="text-xl font-extrabold font-mono ${valColor}">${s.value} <span class="text-xs font-normal text-slate-500">${s.unit}</span></span>
            <span class="text-[10px] text-slate-400 font-mono">${s.zone}</span>
          </div>
          <div class="mt-1 text-[9px] text-slate-400 flex items-center justify-between">
            <span>Limit: ${s.crit}</span>
            <span>${s.lastUpdated}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  renderDashboardIncidents() {
    const container = document.getElementById('dashboard-incident-list');
    if (!container) return;

    container.innerHTML = this.state.alerts.map(a => {
      let iconColor = 'text-blue-500 bg-blue-50';
      if (a.severity === 'CRITICAL') iconColor = 'text-red-600 bg-red-50';
      if (a.severity === 'WARNING') iconColor = 'text-amber-600 bg-amber-50';

      return `
        <div class="p-2.5 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white transition flex items-start space-x-2.5 text-xs">
          <div class="p-1.5 rounded-lg ${iconColor} flex-shrink-0 mt-0.5">
            <i data-lucide="alert-circle" class="w-3.5 h-3.5"></i>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between">
              <span class="font-bold text-navy-900 truncate">${a.type}</span>
              <span class="font-mono text-[10px] text-slate-400">${a.time}</span>
            </div>
            <p class="text-[11px] text-slate-600 mt-0.5">${a.zone} • ${a.value}</p>
            <div class="mt-1 flex items-center justify-between text-[10px]">
              <span class="text-slate-400">${a.escalation}</span>
              <span class="font-semibold ${a.status === 'RESOLVED' ? 'text-emerald-600' : 'text-amber-600'}">${a.status}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // SENSORS VIEW & TELEMETRY
  // ==========================================
  renderDetailedSensors() {
    const container = document.getElementById('detailed-sensor-grid');
    if (!container) return;

    container.innerHTML = Object.entries(this.state.sensors).map(([k, s]) => {
      let statusColor = 'text-emerald-600 bg-emerald-50 border-emerald-200';
      let borderClass = 'border-slate-200';
      if (s.status === 'CRITICAL') {
        statusColor = 'text-red-700 bg-red-100 border-red-300 animate-pulse';
        borderClass = 'border-red-300 ring-2 ring-red-100';
      } else if (s.status === 'WARNING') {
        statusColor = 'text-amber-700 bg-amber-100 border-amber-300';
        borderClass = 'border-amber-300';
      }

      return `
        <div class="bg-white rounded-2xl p-5 border ${borderClass} card-shadow flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">${s.name}</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusColor}">
                ${s.status}
              </span>
            </div>
            <div class="mt-4 flex items-baseline space-x-2">
              <span class="text-4xl font-extrabold font-mono text-navy-900">${s.value}</span>
              <span class="text-base font-semibold text-slate-500 font-mono">${s.unit}</span>
            </div>
            <div class="mt-2 text-xs text-slate-500 font-mono flex items-center space-x-2">
              <span>Location: <strong>${s.zone}</strong></span>
              <span>•</span>
              <span>Updated: <strong>${s.lastUpdated}</strong></span>
            </div>
          </div>

          <div class="mt-5 pt-3 border-t border-slate-100 space-y-2 text-xs font-mono">
            <div class="flex justify-between text-slate-600">
              <span>Normal Operating Range:</span>
              <span class="text-emerald-600 font-semibold">${s.normal}</span>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Warning Threshold:</span>
              <span class="text-amber-600 font-semibold">${s.warn}</span>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Critical Alert Threshold:</span>
              <span class="text-red-600 font-semibold">${s.crit}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  renderSensorRegistryTable() {
    const table = document.getElementById('sensor-registry-table');
    if (!table) return;

    const sensorRegistry = [
      { id: 'SEN-CH4-01', type: 'Methane (CH4)', model: 'MQ-4 Calibrated / NDIR', zone: 'Zone C (Vault)', val: `${this.state.sensors.ch4.value}%`, limit: '0.75%', pwr: '100% (Line)', status: 'ONLINE', ping: '1.2s' },
      { id: 'SEN-DUST-02', type: 'Coal Dust', model: 'PMS5003 Optical Laser', zone: 'Zone B (Road)', val: `${this.state.sensors.dust.value} µg/m³`, limit: '150 µg/m³', pwr: '96% (Batt)', status: 'ONLINE', ping: '0.8s' },
      { id: 'SEN-TEMP-03', type: 'Face Climate', model: 'DHT22 / DS18B20 Rugged', zone: 'Zone A (Face)', val: `${this.state.sensors.temp.value} °C`, limit: '45.0 °C', pwr: '100% (Line)', status: 'ONLINE', ping: '2.1s' },
      { id: 'SEN-VIB-04', type: 'Seismic Incline', model: 'MPU-6050 6-DoF I2C', zone: 'Zone D (Slope)', val: `${this.state.sensors.vibration.value} g`, limit: '0.80 g', pwr: '88% (Solar/Batt)', status: 'ONLINE', ping: '1.5s' },
      { id: 'SEN-CO-05', type: 'Carbon Monoxide', model: 'MQ-7 Electrochemical', zone: 'Zone A (Airway)', val: `${this.state.sensors.co.value} ppm`, limit: '50 ppm', pwr: '100% (Line)', status: 'ONLINE', ping: '0.9s' },
      { id: 'SEN-AQI-06', type: 'Intake Multi-AQI', model: 'BME680 Sensor Hub', zone: 'Zone E (Shaft)', val: `${this.state.sensors.aqi.value} AQI`, limit: '150 AQI', pwr: '100% (Line)', status: 'ONLINE', ping: '1.0s' }
    ];

    table.innerHTML = sensorRegistry.map(r => `
      <tr class="hover:bg-slate-50 transition">
        <td class="p-3 font-bold text-navy-900">${r.id}</td>
        <td class="p-3 font-sans font-medium text-slate-700">${r.type}</td>
        <td class="p-3 text-slate-500">${r.model}</td>
        <td class="p-3 text-blue-600 font-semibold">${r.zone}</td>
        <td class="p-3 font-bold text-slate-800">${r.val}</td>
        <td class="p-3 text-red-600">${r.limit}</td>
        <td class="p-3 text-emerald-600">${r.pwr}</td>
        <td class="p-3"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">ONLINE</span></td>
        <td class="p-3 text-slate-400">${r.ping}</td>
      </tr>
    `).join('');
  }

  // ==========================================
  // MINE ZONES VIEW
  // ==========================================
  renderMineZonesFull() {
    const container = document.getElementById('mine-zones-full-grid');
    if (!container) return;

    container.innerHTML = this.state.zones.map(z => {
      let statusColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';
      if (z.status === 'CRITICAL') statusColor = 'bg-red-100 text-red-800 border-red-300 animate-pulse';
      if (z.status === 'WARNING') statusColor = 'bg-amber-100 text-amber-800 border-amber-300';

      return `
        <div class="bg-white rounded-2xl p-5 border border-slate-200 card-shadow flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 class="font-bold text-sm text-navy-900">${z.name}</h3>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusColor}">${z.status}</span>
            </div>
            <p class="text-xs text-slate-500 mt-2">${z.desc}</p>
            
            <div class="mt-4 grid grid-cols-2 gap-3 text-xs font-mono">
              <div class="p-2.5 bg-slate-50 rounded-xl">
                <span class="text-slate-400 block text-[10px]">WORKERS ASSIGNED</span>
                <span class="text-base font-bold text-navy-900">${z.workers} Personnel</span>
              </div>
              <div class="p-2.5 bg-slate-50 rounded-xl">
                <span class="text-slate-400 block text-[10px]">ACTIVE VEHICLES</span>
                <span class="text-base font-bold text-blue-600">${z.vehicles} Units</span>
              </div>
              <div class="p-2.5 bg-slate-50 rounded-xl">
                <span class="text-slate-400 block text-[10px]">CH4 CONCENTRATION</span>
                <span class="text-base font-bold text-slate-800">${z.ch4}</span>
              </div>
              <div class="p-2.5 bg-slate-50 rounded-xl">
                <span class="text-slate-400 block text-[10px]">SAFETY COMPLIANCE</span>
                <span class="text-base font-bold text-emerald-600">${z.compliance}%</span>
              </div>
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <button onclick="app.inspectZone('${z.id}')" class="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1">
              <span>View Sensor Cones</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
            </button>
            <span class="text-[11px] text-slate-400 font-mono">Sensors: 4 Active</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // EMPLOYEES VIEW
  // ==========================================
  renderEmployeesTable() {
    const table = document.getElementById('employees-table-body');
    if (!table) return;

    table.innerHTML = this.state.workers.map(w => `
      <tr class="hover:bg-slate-50 transition">
        <td class="p-3 font-bold text-navy-900">${w.id}</td>
        <td class="p-3 font-sans font-semibold text-slate-800">${w.name}</td>
        <td class="p-3 text-slate-500 font-sans">${w.role}</td>
        <td class="p-3 text-blue-600 font-medium">${w.zone}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center w-max">
            <i data-lucide="check" class="w-3 h-3 mr-1"></i> VERIFIED
          </span>
        </td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center w-max">
            <i data-lucide="check" class="w-3 h-3 mr-1"></i> VERIFIED
          </span>
        </td>
        <td class="p-3 text-emerald-600 font-bold">${w.score}%</td>
        <td class="p-3 text-slate-700 font-bold">${w.hr} bpm</td>
        <td class="p-3">
          <button class="text-blue-600 hover:text-blue-800 font-bold">Inspect Profile</button>
        </td>
      </tr>
    `).join('');
  }

  // ==========================================
  // ALERTS & VIOLATIONS VIEW
  // ==========================================
  renderAlertsList() {
    const container = document.getElementById('alerts-full-list');
    if (!container) return;

    container.innerHTML = this.state.alerts.map(a => {
      let sevClass = 'border-l-4 border-l-blue-500 bg-white';
      let sevBadge = 'bg-blue-100 text-blue-800';
      if (a.severity === 'CRITICAL') {
        sevClass = 'border-l-4 border-l-red-600 bg-red-50/30';
        sevBadge = 'bg-red-100 text-red-800 font-bold animate-pulse';
      } else if (a.severity === 'WARNING') {
        sevClass = 'border-l-4 border-l-amber-500 bg-amber-50/20';
        sevBadge = 'bg-amber-100 text-amber-800 font-bold';
      }

      return `
        <div class="p-5 rounded-2xl border border-slate-200 ${sevClass} card-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center space-x-3">
              <span class="px-2 py-0.5 rounded text-xs font-mono font-bold ${sevBadge}">${a.severity}</span>
              <h3 class="font-bold text-sm text-navy-900">${a.type}</h3>
              <span class="text-xs text-slate-400 font-mono">• ${a.id}</span>
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-mono">
              <span>Zone: <strong class="text-blue-600">${a.zone}</strong></span>
              <span>Source: <strong>${a.source}</strong></span>
              <span>Observed Value: <strong class="text-navy-900">${a.value}</strong></span>
              <span>Timestamp: <strong>${a.time}</strong></span>
            </div>
            <div class="mt-2 text-xs text-slate-700">
              <strong class="text-navy-900">Recommended Action:</strong> ${a.action}
            </div>
          </div>

          <div class="flex items-center space-x-2 flex-shrink-0">
            <span class="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 text-slate-700 font-semibold">${a.escalation}</span>
            <button onclick="app.resolveAlert('${a.id}')" class="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-bold transition">
              Acknowledge & Resolve
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  renderViolationsTable() {
    const table = document.getElementById('violations-table-body');
    if (!table) return;

    table.innerHTML = this.state.violations.map(v => `
      <tr class="hover:bg-slate-50 transition">
        <td class="p-3 font-bold text-navy-900">${v.id}</td>
        <td class="p-3 font-sans font-semibold text-slate-800">${v.type}</td>
        <td class="p-3 text-blue-600 font-medium">${v.zone}</td>
        <td class="p-3 text-slate-500">${v.date} ${v.time}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${v.severity === 'HIGH' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}">
            ${v.severity}
          </span>
        </td>
        <td class="p-3 text-slate-600">${v.detectedBy}</td>
        <td class="p-3 text-emerald-600 font-bold">${v.confidence}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${v.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
            ${v.status}
          </span>
        </td>
        <td class="p-3">
          <button onclick="app.inspectEvidence('${v.evidenceId}')" class="text-blue-600 hover:underline font-bold text-[11px] flex items-center space-x-1">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            <span>${v.evidenceId}</span>
          </button>
        </td>
        <td class="p-3">
          <button onclick="app.resolveViolation('${v.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-700 font-bold text-[10px]">
            Signoff
          </button>
        </td>
      </tr>
    `).join('');
  }

  // ==========================================
  // EVIDENCE CENTER
  // ==========================================
  renderEvidenceGrid() {
    const container = document.getElementById('evidence-grid');
    if (!container) return;

    container.innerHTML = this.state.evidenceVault.map(ev => `
      <div class="bg-white rounded-2xl border border-slate-200 card-shadow overflow-hidden flex flex-col justify-between">
        <div>
          <!-- Thumbnail Snapshot -->
          <div class="relative bg-navy-950 aspect-video flex items-center justify-center border-b border-slate-200 overflow-hidden group">
            <canvas id="evd-canvas-${ev.id}" width="320" height="180" class="w-full h-full object-cover"></canvas>
            <div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-cyan-300 font-mono text-[10px] backdrop-blur">
              ${ev.id} • ${ev.time}
            </div>
            <div class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-emerald-400 font-mono text-[10px] backdrop-blur">
              AI CONF: ${ev.confidence}
            </div>
          </div>

          <div class="p-4">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-navy-900">${ev.title}</span>
            </div>
            <div class="mt-2 text-xs text-slate-500 font-mono space-y-1">
              <div>Zone: <strong class="text-blue-600">${ev.zone}</strong> | Camera: <strong>${ev.camera}</strong></div>
              <div>Gas at Event: <strong>${ev.ch4}</strong> | Temp: <strong>${ev.temp}</strong></div>
            </div>
          </div>
        </div>

        <div class="p-4 pt-0 flex items-center justify-between">
          <button onclick="app.inspectEvidence('${ev.id}')" class="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-bold transition flex items-center space-x-1.5">
            <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
            <span>View Full Frame</span>
          </button>
          <button onclick="app.downloadEvidenceBundle('${ev.id}')" class="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100" title="Download ZIP package">
            <i data-lucide="download" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `).join('');

    // Draw evidence thumbnails on their canvases
    setTimeout(() => {
      this.state.evidenceVault.forEach(ev => {
        const c = document.getElementById(`evd-canvas-${ev.id}`);
        if (c) {
          const ctx = c.getContext('2d');
          this.drawCameraSimulationFrame(ctx, 320, 180, ev.type === 'RESTRICTED_ZONE' ? 'cam-2' : (ev.type === 'PPE_VIOLATION' ? 'cam-3' : 'cam-1'), true);
        }
      });
      lucide.createIcons();
    }, 100);
  }

  // ==========================================
  // REPORTS VIEW
  // ==========================================
  renderReportsGrid() {
    const container = document.getElementById('reports-grid');
    if (!container) return;

    const reports = [
      { id: 'REP-01', title: 'Daily Safety & DGMS Log', freq: 'Daily Shift A/B/C', pages: '4 Pages', date: '2026-08-24', format: 'PDF + XLSX', status: 'READY' },
      { id: 'REP-02', title: 'Weekly Environmental Audit', freq: 'Weekly (W-34)', pages: '12 Pages', date: '2026-08-22', format: 'PDF + CSV', status: 'READY' },
      { id: 'REP-03', title: 'Monthly Mine Compliance', freq: 'Monthly (August)', pages: '28 Pages', date: '2026-08-01', format: 'PDF', status: 'READY' },
      { id: 'REP-04', title: 'Worker PPE Adherence Audit', freq: 'Daily Auto-Batch', pages: '3 Pages', date: '2026-08-24', format: 'XLSX', status: 'READY' },
      { id: 'REP-05', title: 'IoT Sensors Calibration Log', freq: 'Bi-Weekly', pages: '6 Pages', date: '2026-08-18', format: 'PDF', status: 'READY' },
      { id: 'REP-06', title: 'Restricted Zone Incident Log', freq: 'Daily Event Log', pages: '2 Pages', date: '2026-08-24', format: 'PDF + Evidence', status: 'READY' },
      { id: 'REP-07', title: 'AI Predictive Equipment Wear', freq: 'Weekly Forecast', pages: '5 Pages', date: '2026-08-23', format: 'PDF', status: 'READY' },
      { id: 'REP-08', title: 'Emergency Dispatch & SLA Audit', freq: 'Incident-Driven', pages: '1 Page', date: '2026-08-20', format: 'PDF', status: 'ARCHIVED' }
    ];

    container.innerHTML = reports.map(r => `
      <div class="bg-white rounded-2xl p-4 border border-slate-200 card-shadow flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono text-[10px] text-slate-400">${r.id}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">${r.status}</span>
          </div>
          <h4 class="font-bold text-sm text-navy-900 mt-2">${r.title}</h4>
          <p class="text-xs text-slate-500 mt-1">${r.freq} • ${r.pages}</p>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span class="text-[11px] text-slate-400 font-mono">${r.date}</span>
          <div class="flex items-center space-x-1">
            <button onclick="app.downloadReportFile('${r.title}', 'pdf')" class="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 font-bold text-[11px]" title="Export PDF">
              PDF
            </button>
            <button onclick="app.downloadReportFile('${r.title}', 'csv')" class="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px]" title="Export CSV">
              CSV
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================
  // AI INSIGHTS & CORRELATION VIEW
  // ==========================================
  renderAIInsights() {
    const container = document.getElementById('ai-insights-grid');
    if (!container) return;

    const insights = [
      {
        title: '1. Multi-Sensor Environmental Cross-Correlation',
        risk: 'LOW RISK (Score 18/100)',
        riskClass: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        desc: 'Simultaneous analysis of Face Temperature (34.2°C), Dust plume density (48 µg/m³), and Methane level (0.18%) indicates healthy ventilation dynamics. Zero gas pocket accumulation detected.',
        rec: 'Maintain primary intake fan velocity at current 2.4 m/s baseline.'
      },
      {
        title: '2. Haulage Road Dust & Heavy Vehicle Correlation',
        risk: 'MODERATE CORRELATION',
        riskClass: 'text-amber-600 bg-amber-50 border-amber-200',
        desc: 'Over the last 40 minutes, vehicle frequency on Zone B increased by 28%, resulting in an instantaneous particulate spike from 32 µg/m³ to 84 µg/m³.',
        rec: 'Trigger automated road sprayers at 15-minute intervals during active shift haulage.'
      },
      {
        title: '3. Predictive Vibration Anomaly in Continuous Miner #03',
        risk: 'PREDICTIVE MAINTENANCE ALERT',
        riskClass: 'text-blue-600 bg-blue-50 border-blue-200',
        desc: 'Vibration Fourier transform analysis reveals a 12% rise in 120Hz harmonic frequency over 7 days on Mining Face Head #3, indicative of early roller bearing friction wear.',
        rec: 'Schedule non-disruptive bearing lubrication check during the next shift changeover (22:00).'
      },
      {
        title: '4. Worker PPE Adherence & Fatigue Pattern Recognition',
        risk: 'OPTIMAL COMPLIANCE (96.8%)',
        riskClass: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        desc: 'Vision AI scanned 1,420 worker camera crossings across all 4 sectors today. 99.1% helmet adherence and 96.8% high-visibility vest compliance recorded.',
        rec: 'Keep automated turnstile PPE enforcement active at Zone E.'
      }
    ];

    container.innerHTML = insights.map(ins => `
      <div class="bg-white rounded-2xl p-5 border border-slate-200 card-shadow flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-sm text-navy-900">${ins.title}</h3>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${ins.riskClass}">${ins.risk}</span>
          </div>
          <p class="text-xs text-slate-600 mt-2.5 leading-relaxed">${ins.desc}</p>
        </div>

        <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
          <strong class="text-navy-900 block mb-1">AI Recommendation:</strong>
          <span class="text-slate-600">${ins.rec}</span>
        </div>
      </div>
    `).join('');
  }

  // ==========================================
  // NOTIFICATION DRAWER & POPUP
  // ==========================================
  renderNotificationDrawer() {
    const list = document.getElementById('notification-list-container');
    if (!list) return;

    list.innerHTML = this.state.notifications.map(n => `
      <div class="p-2 ${n.read ? 'opacity-60' : 'bg-blue-50/40'} rounded-lg transition flex items-start space-x-2">
        <span class="w-2 h-2 rounded-full ${n.read ? 'bg-slate-300' : 'bg-blue-600'} mt-1.5 flex-shrink-0"></span>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-medium text-navy-900">${n.title}</p>
          <span class="text-[10px] text-slate-400 font-mono">${n.time}</span>
        </div>
      </div>
    `).join('');

    const unreadCount = this.state.notifications.filter(n => !n.read).length;
    const badge = document.getElementById('header-notif-count');
    if (badge) {
      badge.innerText = unreadCount;
      badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
  }

  toggleNotificationDrawer() {
    const drawer = document.getElementById('notification-drawer');
    drawer.classList.toggle('hidden');
  }

  markAllNotificationsRead() {
    this.state.notifications.forEach(n => n.read = true);
    this.renderNotificationDrawer();
  }

  // ==========================================
  // SIMULATOR CONTROLS (HACKATHON DEMO MODE)
  // ==========================================
  toggleSimulatorModal() {
    const modal = document.getElementById('simulator-modal');
    modal.classList.toggle('hidden');
    lucide.createIcons();
  }

  triggerSimulation(type) {
    this.simulationState = type;
    this.toggleSimulatorModal();
    this.playAudioBeep(type === 'COMPOUND_DISASTER' || type === 'GAS_LEAK' ? 'critical' : 'warn');

    if (type === 'GAS_LEAK') {
      this.state.sensors.ch4.value = 2.85;
      this.state.sensors.ch4.status = 'CRITICAL';
      this.state.zones[2].status = 'CRITICAL';
      this.state.zones[2].ch4 = '2.85%';
      this.state.complianceScore = 74.2;

      this.addAlert({
        id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'Methane Gas Spike (CH4 > 2.5%)',
        severity: 'CRITICAL',
        zone: 'Zone C',
        source: 'MQ-4 Calibrated Gas Node #01',
        time: new Date().toLocaleTimeString(),
        value: '2.85% (Critical Fire Damp Threshold Exceeded)',
        status: 'NEW',
        escalation: 'Level 3 (Mine Manager Evacuation Triggered)',
        action: 'Main emergency exhaust fans engaged. Auto-isolated circuit breaker.'
      });

      this.showCriticalBanner('🚨 CRITICAL METHANE HAZARD (2.85%) IN ZONE C! Automated ventilation booster relays active. Personnel withdrawal initiated.');
    } else if (type === 'DUST_STORM') {
      this.state.sensors.dust.value = 184;
      this.state.sensors.dust.status = 'CRITICAL';
      this.state.zones[1].status = 'WARNING';
      this.state.zones[1].dust = '184 µg/m³';
      this.state.complianceScore = 81.0;

      this.addAlert({
        id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'Excessive Coal Dust Particulate Storm',
        severity: 'WARNING',
        zone: 'Zone B',
        source: 'PMS5003 Laser Dust Node #02',
        time: new Date().toLocaleTimeString(),
        value: '184 µg/m³ (Explosion Risk Limit 150 µg/m³)',
        status: 'NEW',
        escalation: 'Level 1 (Supervisor)',
        action: 'Water mist suppression nozzles activated along 200m haulage tunnel.'
      });
    } else if (type === 'PPE_VIOLATION') {
      this.state.complianceScore = 84.5;
      const vId = `V-${Math.floor(1000 + Math.random() * 9000)}`;
      const evId = `EVD-${Math.floor(900 + Math.random() * 90)}`;

      this.state.violations.unshift({
        id: vId,
        type: 'PPE Violation: Worker Without Safety Helmet',
        zone: 'Zone E',
        time: new Date().toLocaleTimeString(),
        date: '2026-08-24',
        severity: 'HIGH',
        detectedBy: 'AI Camera 03 (YOLOv8-PPE)',
        confidence: '95.4%',
        status: 'OPEN',
        assignee: 'Safety Officer On-Duty',
        evidenceId: evId
      });

      this.state.evidenceVault.unshift({
        id: evId,
        title: 'Worker Detected Entering Without Safety Helmet',
        type: 'PPE_VIOLATION',
        zone: 'Zone E',
        time: new Date().toLocaleTimeString(),
        camera: 'CAM-03',
        confidence: '95.4%',
        violationId: vId,
        ch4: '0.02%',
        temp: '27.4°C'
      });

      this.addAlert({
        id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'AI Vision PPE Breach Detected',
        severity: 'HIGH',
        zone: 'Zone E',
        source: 'AI Camera 03 Entry Gate',
        time: new Date().toLocaleTimeString(),
        value: 'Worker No Helmet (Confidence 95.4%)',
        status: 'NEW',
        escalation: 'Level 1 (Supervisor)',
        action: 'Turnstile gate locked. Visual alarm displayed to worker.'
      });
    } else if (type === 'RESTRICTED_BREACH') {
      this.state.zones[2].status = 'CRITICAL';
      this.state.complianceScore = 79.8;
      const vId = `V-${Math.floor(1000 + Math.random() * 9000)}`;
      const evId = `EVD-${Math.floor(900 + Math.random() * 90)}`;

      this.state.violations.unshift({
        id: vId,
        type: 'Restricted Extraction Red Polygon Breach (Hauler Entry)',
        zone: 'Zone C',
        time: new Date().toLocaleTimeString(),
        date: '2026-08-24',
        severity: 'HIGH',
        detectedBy: 'AI Camera 02 (Polygon Ray-Cast)',
        confidence: '97.1%',
        status: 'OPEN',
        assignee: 'Haulage Master',
        evidenceId: evId
      });

      this.state.evidenceVault.unshift({
        id: evId,
        title: 'Unauthorized Hauler Incursion into Red Polygon Zone C',
        type: 'RESTRICTED_ZONE',
        zone: 'Zone C',
        time: new Date().toLocaleTimeString(),
        camera: 'CAM-02',
        confidence: '97.1%',
        violationId: vId,
        ch4: '0.22%',
        temp: '36.5°C'
      });

      this.addAlert({
        id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'Restricted Red Zone Breach',
        severity: 'HIGH',
        zone: 'Zone C',
        source: 'AI Camera 02 Geo-Fence',
        time: new Date().toLocaleTimeString(),
        value: 'Heavy Hauler #08 Crossing Boundary',
        status: 'NEW',
        escalation: 'Level 2 (Safety Officer)',
        action: 'In-cab radio warning issued. Vehicle throttle override signaled.'
      });
    } else if (type === 'COMPOUND_DISASTER') {
      this.state.sensors.ch4.value = 3.12;
      this.state.sensors.ch4.status = 'CRITICAL';
      this.state.sensors.temp.value = 46.8;
      this.state.sensors.temp.status = 'CRITICAL';
      this.state.sensors.vibration.value = 0.94;
      this.state.sensors.vibration.status = 'CRITICAL';
      this.state.zones[2].status = 'CRITICAL';
      this.state.zones[0].status = 'CRITICAL';
      this.state.complianceScore = 58.0;

      // Update AI Risk banner
      const bannerTitle = document.getElementById('ai-banner-title');
      const bannerDesc = document.getElementById('ai-banner-desc');
      const riskScore = document.getElementById('ai-banner-risk-score');
      if (bannerTitle) bannerTitle.innerText = '🚨 MULTI-SENSOR COMPOUND DISASTER PREDICTION: IMMINENT MINE INSTABILITY';
      if (bannerDesc) bannerDesc.innerText = '“Simultaneous Gas Outburst (CH4 3.12%), Thermal Surge (46.8°C), and Seismic High-Wall Vibration (0.94g) correlates to imminent coal seam combustion & strata failure. Evacuation mandatory.”';
      if (riskScore) {
        riskScore.innerText = '96 / 100';
        riskScore.className = 'text-2xl font-extrabold font-mono text-red-500 animate-pulse';
      }

      this.showCriticalBanner('🚨 COMPOUND CRITICAL DISASTER: Immediate Colliery Evacuation Sequence Initiated! SMS & Siren Relays Triggered!');
    }

    this.refreshAllUI();
  }

  resetSimulation() {
    this.simulationState = 'NOMINAL';
    this.state.complianceScore = 87.4;
    this.state.sensors.ch4.value = 0.18;
    this.state.sensors.ch4.status = 'SAFE';
    this.state.sensors.dust.value = 48;
    this.state.sensors.dust.status = 'SAFE';
    this.state.sensors.temp.value = 34.2;
    this.state.sensors.temp.status = 'SAFE';
    this.state.sensors.vibration.value = 0.28;
    this.state.sensors.vibration.status = 'SAFE';
    this.state.sensors.tilt.value = 1.4;
    this.state.sensors.tilt.status = 'SAFE';
    this.state.sensors.co.value = 12;
    this.state.sensors.co.status = 'SAFE';
    this.state.sensors.aqi.value = 42;
    this.state.sensors.aqi.status = 'SAFE';

    this.state.zones.forEach((z, i) => {
      z.status = 'SAFE';
    });

    const bannerTitle = document.getElementById('ai-banner-title');
    const bannerDesc = document.getElementById('ai-banner-desc');
    const riskScore = document.getElementById('ai-banner-risk-score');
    if (bannerTitle) bannerTitle.innerText = 'Multi-Sensor Environmental Correlation: Normal Operational Baseline';
    if (bannerDesc) bannerDesc.innerText = '“Real-time cross-correlation of Methane (CH4 0.18%), Working Face Temperature (34.2°C), and Dust levels (45 µg/m³) indicates safe working atmospheric stability across all main extraction tunnels.”';
    if (riskScore) {
      riskScore.innerText = '18 / 100';
      riskScore.className = 'text-2xl font-extrabold font-mono text-emerald-400';
    }

    this.dismissCriticalBanner();
    this.toggleSimulatorModal();
    this.refreshAllUI();
  }

  addAlert(alertObj) {
    this.state.alerts.unshift(alertObj);
    this.state.notifications.unshift({
      id: `N-${Math.floor(10 + Math.random() * 90)}`,
      title: `${alertObj.type} in ${alertObj.zone}`,
      time: 'Just now',
      severity: alertObj.severity,
      read: false
    });
  }

  showCriticalBanner(msg) {
    const banner = document.getElementById('critical-alert-banner');
    const text = document.getElementById('critical-banner-text');
    if (banner && text) {
      text.innerText = msg;
      banner.classList.remove('hidden');
    }
  }

  dismissCriticalBanner() {
    const banner = document.getElementById('critical-alert-banner');
    if (banner) banner.classList.add('hidden');
  }

  refreshAllUI() {
    // Re-render components
    this.renderDashboardZones();
    this.renderDashboardSensors();
    this.renderDashboardIncidents();
    this.renderDetailedSensors();
    this.renderSensorRegistryTable();
    this.renderMineZonesFull();
    this.renderEmployeesTable();
    this.renderAlertsList();
    this.renderViolationsTable();
    this.renderEvidenceGrid();
    this.renderReportsGrid();
    this.renderAIInsights();
    this.renderNotificationDrawer();

    // Update KPI Numbers
    const kpiComp = document.getElementById('kpi-compliance-val');
    const kpiCompBar = document.getElementById('kpi-compliance-bar');
    const kpiActive = document.getElementById('kpi-active-alerts');
    const kpiCrit = document.getElementById('kpi-critical-violations');
    const kpiSafe = document.getElementById('kpi-safe-zones');
    const kpiRisk = document.getElementById('kpi-risk-zones');
    const sideScore = document.getElementById('sidebar-compliance-score');

    if (kpiComp) kpiComp.innerText = `${Math.round(this.state.complianceScore)}%`;
    if (kpiCompBar) kpiCompBar.style.width = `${this.state.complianceScore}%`;
    if (sideScore) sideScore.innerText = `${Math.round(this.state.complianceScore)}%`;

    const activeCount = this.state.alerts.filter(a => a.status !== 'RESOLVED').length;
    const critCount = this.state.violations.filter(v => v.status === 'OPEN').length;
    const safeZoneCount = this.state.zones.filter(z => z.status === 'SAFE').length;
    const riskZoneCount = this.state.zones.filter(z => z.status !== 'SAFE').length;

    if (kpiActive) kpiActive.innerText = `0${activeCount}`;
    if (kpiCrit) kpiCrit.innerText = `0${critCount}`;
    if (kpiSafe) kpiSafe.innerText = `0${safeZoneCount}`;
    if (kpiRisk) kpiRisk.innerText = `0${riskZoneCount}`;

    lucide.createIcons();
  }

  // ==========================================
  // COMPUTER VISION HUD & CANVAS RENDERING
  // ==========================================
  initCameraVisionCanvases() {
    // Initial draw
    ['cam-feed-1', 'cam-feed-2', 'cam-feed-3', 'cam-feed-4', 'dashboard-cam-canvas'].forEach(id => {
      const c = document.getElementById(id);
      if (c) {
        const ctx = c.getContext('2d');
        this.drawCameraSimulationFrame(ctx, 640, 360, id);
      }
    });
  }

  startCameraAnimationLoop() {
    let tick = 0;
    const render = () => {
      tick++;
      const feeds = [
        { id: 'dashboard-cam-canvas', type: 'cam-2' },
        { id: 'cam-feed-1', type: 'cam-1' },
        { id: 'cam-feed-2', type: 'cam-2' },
        { id: 'cam-feed-3', type: 'cam-3' },
        { id: 'cam-feed-4', type: 'cam-4' }
      ];

      feeds.forEach(f => {
        const c = document.getElementById(f.id);
        if (c && c.offsetParent !== null) { // Only render if visible
          const ctx = c.getContext('2d');
          this.drawCameraSimulationFrame(ctx, 640, 360, f.type, false, tick);
        }
      });

      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }

  drawCameraSimulationFrame(ctx, width, height, type, isStatic = false, tick = 0) {
    // 1. Clear background (Underground Mine Ambience)
    ctx.fillStyle = '#0a1120';
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Mine Tunnel Perspective Lines & Coal Seam Walls
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Tunnel roof & floor vanishing lines
    ctx.moveTo(0, 0); ctx.lineTo(width * 0.45, height * 0.45);
    ctx.moveTo(width, 0); ctx.lineTo(width * 0.55, height * 0.45);
    ctx.moveTo(0, height); ctx.lineTo(width * 0.45, height * 0.55);
    ctx.moveTo(width, height); ctx.lineTo(width * 0.55, height * 0.55);
    ctx.stroke();

    // Mine Wall Texture / Coal Texture Hatching
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width * 0.25, height);
    ctx.fillRect(width * 0.75, 0, width * 0.25, height);

    // Tunnel Lights Overhead
    for (let i = 0; i < 4; i++) {
      const lx = width * 0.35 + i * (width * 0.1);
      const ly = height * 0.35 + i * (height * 0.05);
      const radius = 6 + i * 2;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.4)';
      ctx.beginPath();
      ctx.arc(lx, ly, radius * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(lx, ly, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dynamic Elements based on Camera Feed Type:
    const animOffset = isStatic ? 0 : Math.sin(tick * 0.04) * 8;

    if (type === 'cam-2' || type === 'dashboard-cam-canvas') {
      // Zone C: Restricted Extraction Area with RED POLYGON BOUNDARY
      ctx.strokeStyle = this.simulationState === 'RESTRICTED_BREACH' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(239, 68, 68, 0.6)';
      ctx.fillStyle = this.simulationState === 'RESTRICTED_BREACH' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(239, 68, 68, 0.12)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);

      // Draw Red Restricted Polygon
      ctx.beginPath();
      ctx.moveTo(width * 0.2, height * 0.6);
      ctx.lineTo(width * 0.6, height * 0.5);
      ctx.lineTo(width * 0.75, height * 0.85);
      ctx.lineTo(width * 0.3, height * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      // Polygon Label
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText('🚨 RED RESTRICTED ZONE [NO ENTRY]', width * 0.22, height * 0.58);

      // Draw Object / Vehicle entering or near
      const vx = width * 0.35 + (this.simulationState === 'RESTRICTED_BREACH' ? animOffset * 0.5 : 0);
      const vy = height * 0.65;

      // Draw Dump Truck shape
      ctx.fillStyle = '#334155';
      ctx.fillRect(vx, vy, 110, 60);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(vx + 65, vy - 20, 45, 40); // Cab

      // AI Bounding Box for Vehicle
      const isBreach = this.simulationState === 'RESTRICTED_BREACH';
      ctx.strokeStyle = isBreach ? '#ef4444' : '#f59e0b';
      ctx.lineWidth = 2;
      ctx.strokeRect(vx - 5, vy - 25, 120, 90);

      // Bounding Box Label
      ctx.fillStyle = isBreach ? '#ef4444' : '#f59e0b';
      ctx.fillRect(vx - 5, vy - 42, 120, 17);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px JetBrains Mono, monospace';
      ctx.fillText(isBreach ? 'VIOLATION: HAULER 97%' : 'HAULER #08 94%', vx, vy - 30);
    } else if (type === 'cam-3') {
      // Zone E: Worker Entry Gate & PPE Inspection
      const wx1 = width * 0.3 + animOffset * 0.2;
      const wy1 = height * 0.45;

      // Worker 1: Safe Helmet + Vest
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(wx1, wy1, 35, 75); // Body
      ctx.fillStyle = '#fde047'; // Helmet
      ctx.beginPath(); ctx.arc(wx1 + 17, wy1 - 10, 10, 0, Math.PI * 2); ctx.fill();

      // Bounding Box Helmet
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.strokeRect(wx1 + 5, wy1 - 22, 25, 22);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(wx1 + 5, wy1 - 34, 75, 12);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px JetBrains Mono';
      ctx.fillText('HELMET: 98%', wx1 + 7, wy1 - 25);

      // Worker 2 (PPE Violation if simulated)
      const wx2 = width * 0.65;
      const wy2 = height * 0.45;
      const hasHelmet = this.simulationState !== 'PPE_VIOLATION';

      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(wx2, wy2, 35, 75); // Body
      ctx.fillStyle = hasHelmet ? '#fde047' : '#94a3b8'; // Hair if no helmet
      ctx.beginPath(); ctx.arc(wx2 + 17, wy2 - 10, 10, 0, Math.PI * 2); ctx.fill();

      if (!hasHelmet) {
        // Red Bounding Box for Missing Helmet
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.strokeRect(wx2 + 5, wy2 - 22, 25, 22);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(wx2 + 5, wy2 - 34, 85, 12);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8px JetBrains Mono';
        ctx.fillText('NO HELMET: 94%', wx2 + 7, wy2 - 25);
      } else {
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.strokeRect(wx2 + 5, wy2 - 22, 25, 22);
      }
    } else {
      // Cam 1 & 4: Heavy Yard / Road
      const hx = width * 0.4 + animOffset;
      const hy = height * 0.55;
      ctx.fillStyle = '#475569';
      ctx.fillRect(hx, hy, 120, 70);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(hx - 5, hy - 10, 130, 85);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(hx - 5, hy - 25, 110, 15);
      ctx.fillStyle = '#060f1e';
      ctx.font = 'bold 9px JetBrains Mono';
      ctx.fillText('EXCAVATOR 96%', hx, hy - 14);
    }

    // Dynamic Radar Scan Line
    if (!isStatic) {
      const scanY = ((tick * 2) % height);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();
    }
  }

  // ==========================================
  // DIGITAL TWIN 2D SPATIAL MINE MAP
  // ==========================================
  initDigitalTwinCanvas() {
    const canvas = document.getElementById('digital-twin-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = 1000;
    const height = 520;

    let tick = 0;
    const draw = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Mine Tunnels & Schematic Layers
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 36;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Tunnel network paths
      ctx.beginPath();
      ctx.moveTo(120, 80);   // Surface Entry (Zone E)
      ctx.lineTo(350, 180);  // Main Incline
      ctx.lineTo(650, 180);  // Haulage Way (Zone B)
      ctx.lineTo(880, 120);  // Equipment Yard (Zone D)
      ctx.moveTo(650, 180);
      ctx.lineTo(520, 360);  // Lower Access Shaft
      ctx.lineTo(250, 420);  // Mining Face (Zone A)
      ctx.moveTo(520, 360);
      ctx.lineTo(820, 420);  // Restricted Vault (Zone C)
      ctx.stroke();

      // Inner tunnel track
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 26;
      ctx.stroke();

      // Railroad Ties / Haulage Tracks
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 2. Zone Nodes & Pulsing Perimeters
      const zoneNodes = [
        { id: 'zone-e', name: 'Zone E: Shaft Entry', x: 120, y: 80, color: '#10b981', workers: 24, status: 'SAFE' },
        { id: 'zone-b', name: 'Zone B: Haulage Road', x: 650, y: 180, color: this.state.sensors.dust.status === 'CRITICAL' ? '#ef4444' : '#10b981', workers: 22, status: this.state.sensors.dust.status },
        { id: 'zone-d', name: 'Zone D: Equipment Yard', x: 880, y: 120, color: '#10b981', workers: 26, status: 'SAFE' },
        { id: 'zone-a', name: 'Zone A: Mining Face', x: 250, y: 420, color: this.state.sensors.temp.status === 'CRITICAL' ? '#ef4444' : '#10b981', workers: 38, status: this.state.sensors.temp.status },
        { id: 'zone-c', name: 'Zone C: Restricted Vault', x: 820, y: 420, color: this.state.zones[2].status === 'CRITICAL' ? '#ef4444' : (this.state.zones[2].status === 'WARNING' ? '#f59e0b' : '#10b981'), workers: 14, status: this.state.zones[2].status }
      ];

      zoneNodes.forEach(z => {
        // Pulsing outer halo
        const pulseSize = 18 + Math.sin(tick * 0.08) * 4;
        ctx.fillStyle = z.color === '#ef4444' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.2)';
        ctx.beginPath();
        ctx.arc(z.x, z.y, pulseSize * 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Node Circle
        ctx.fillStyle = z.color;
        ctx.beginPath();
        ctx.arc(z.x, z.y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
        ctx.fillText(z.name, z.x - 40, z.y - 24);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px JetBrains Mono';
        ctx.fillText(`👥 ${z.workers} Personnel | ${z.status}`, z.x - 40, z.y + 32);
      });

      // 3. IoT Sensor Pins & Camera View Cones
      // Cam 02 View Cone in Zone C
      ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
      ctx.beginPath();
      ctx.moveTo(820, 390);
      ctx.lineTo(760, 460);
      ctx.lineTo(880, 460);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
      ctx.stroke();

      // Moving Vehicle Marker
      const vProgress = (tick * 0.005) % 1;
      const vx = 350 + (650 - 350) * vProgress;
      const vy = 180;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(vx, vy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.font = '9px JetBrains Mono';
      ctx.fillText('🚚 Hauler #03', vx - 20, vy - 10);

      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // ==========================================
  // CHART.JS REAL-TIME OSCILLOGRAPH & HISTORICAL
  // ==========================================
  initLiveOscillograph() {
    const ctx = document.getElementById('live-telemetry-chart');
    if (!ctx) return;

    this.charts.liveOscillo = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.telemetryBuffer.labels,
        datasets: [
          { label: 'Methane CH4 (%)', data: this.telemetryBuffer.ch4, borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderWidth: 2, tension: 0.3, yAxisID: 'y1' },
          { label: 'Coal Dust (µg/m³)', data: this.telemetryBuffer.dust, borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.1)', borderWidth: 2, tension: 0.3, yAxisID: 'y2' },
          { label: 'Face Temp (°C)', data: this.telemetryBuffer.temp, borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderWidth: 2, tension: 0.3, yAxisID: 'y2' },
          { label: 'Vibration (g)', data: this.telemetryBuffer.vibration, borderColor: '#14b8a6', backgroundColor: 'rgba(20, 184, 166, 0.1)', borderWidth: 2, tension: 0.3, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 0 },
        scales: {
          x: { grid: { color: 'rgba(226, 232, 240, 0.6)' }, ticks: { font: { size: 10, family: 'JetBrains Mono' } } },
          y1: { type: 'linear', position: 'left', min: 0, max: 4, grid: { color: 'rgba(226, 232, 240, 0.6)' }, title: { display: true, text: 'CH4 (%) & Vib (g)', font: { size: 10 } } },
          y2: { type: 'linear', position: 'right', min: 0, max: 200, grid: { drawOnChartArea: false }, title: { display: true, text: 'Dust (µg) & Temp (°C)', font: { size: 10 } } }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  renderHistoricalChart() {
    const ctx = document.getElementById('historical-analytics-chart');
    if (!ctx) return;

    if (this.charts.historical) {
      this.charts.historical.destroy();
    }

    const param = document.getElementById('hist-param-select')?.value || 'ch4';
    const tf = document.getElementById('hist-timeframe')?.value || 'daily';

    let labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let data = [0.16, 0.19, 0.18, 0.22, 0.17, 0.20, 0.18];
    let unit = '%';
    let color = '#ef4444';

    if (param === 'dust') {
      data = [42, 58, 64, 49, 52, 78, 48];
      unit = 'µg/m³';
      color = '#f59e0b';
    } else if (param === 'temp') {
      data = [33.5, 34.0, 34.8, 35.1, 33.9, 34.2, 34.2];
      unit = '°C';
      color = '#3b82f6';
    } else if (param === 'vibration') {
      data = [0.22, 0.25, 0.29, 0.28, 0.31, 0.27, 0.28];
      unit = 'g';
      color = '#14b8a6';
    }

    this.charts.historical = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: `${param.toUpperCase()} (${unit})`,
          data: data,
          borderColor: color,
          backgroundColor: `${color}22`,
          fill: true,
          tension: 0.35,
          borderWidth: 3,
          pointRadius: 5,
          pointBackgroundColor: color
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (item) => `${item.dataset.label}: ${item.raw} ${unit}`
            }
          }
        },
        scales: {
          x: { grid: { color: 'rgba(226, 232, 240, 0.8)' } },
          y: { grid: { color: 'rgba(226, 232, 240, 0.8)' } }
        }
      }
    });
  }

  renderComplianceTrendChart() {
    const ctx = document.getElementById('compliance-trend-chart');
    if (!ctx) return;

    if (this.charts.compliance) {
      this.charts.compliance.destroy();
    }

    const days = ['Day 1', 'Day 5', 'Day 10', 'Day 15', 'Day 20', 'Day 25', 'Day 30'];
    this.charts.compliance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: days,
        datasets: [
          { label: 'Overall Compliance (%)', data: [82, 84, 83, 86, 85, 87, 87.4], borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.15)', fill: true, tension: 0.3, borderWidth: 3 },
          { label: 'DGMS Statutory Threshold (80%)', data: [80, 80, 80, 80, 80, 80, 80], borderColor: '#ef4444', borderDash: [6, 6], borderWidth: 2, pointRadius: 0 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { min: 70, max: 100 }
        }
      }
    });
  }

  // ==========================================
  // REAL-TIME SIMULATION TICKER
  // ==========================================
  startTelemetryLoop() {
    setInterval(() => {
      // Natural subtle telemetry jitter if nominal
      if (this.simulationState === 'NOMINAL') {
        this.state.sensors.ch4.value = +(0.18 + (Math.random() * 0.04 - 0.02)).toFixed(2);
        this.state.sensors.dust.value = +(48 + Math.floor(Math.random() * 6 - 3));
        this.state.sensors.temp.value = +(34.2 + (Math.random() * 0.4 - 0.2)).toFixed(1);
        this.state.sensors.vibration.value = +(0.28 + (Math.random() * 0.04 - 0.02)).toFixed(2);
      }

      // Append point to buffer
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      this.telemetryBuffer.labels.push(timeStr);
      this.telemetryBuffer.labels.shift();

      this.telemetryBuffer.ch4.push(this.state.sensors.ch4.value);
      this.telemetryBuffer.ch4.shift();

      this.telemetryBuffer.dust.push(this.state.sensors.dust.value);
      this.telemetryBuffer.dust.shift();

      this.telemetryBuffer.temp.push(this.state.sensors.temp.value);
      this.telemetryBuffer.temp.shift();

      this.telemetryBuffer.vibration.push(this.state.sensors.vibration.value);
      this.telemetryBuffer.vibration.shift();

      if (this.charts.liveOscillo) {
        this.charts.liveOscillo.update('none');
      }

      // Update Dashboard mini sensors live
      this.renderDashboardSensors();
    }, 2000);
  }

  startTimeLoop() {
    setInterval(() => {
      const now = new Date();
      const timeEl = document.getElementById('sidebar-time');
      if (timeEl) {
        timeEl.innerText = now.toLocaleTimeString();
      }
    }, 1000);
  }

  renderSidebarShiftTime() {
    const timeEl = document.getElementById('sidebar-time');
    if (timeEl) timeEl.innerText = new Date().toLocaleTimeString();
  }

  // ==========================================
  // MINEAI CHATBOT ENGINE
  // ==========================================
  toggleChatbot() {
    const drawer = document.getElementById('ai-chatbot-drawer');
    drawer.classList.toggle('hidden');
  }

  askChatbotPrompt(question) {
    const input = document.getElementById('chatbot-input');
    if (input) input.value = question;
    this.handleChatSubmit({ preventDefault: () => {} });
  }

  handleChatSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const input = document.getElementById('chatbot-input');
    const msg = input.value.trim();
    if (!msg) return;
    input.value = '';

    const container = document.getElementById('chatbot-messages');

    // Add User Message
    const userBubble = document.createElement('div');
    userBubble.className = 'flex items-start justify-end space-x-2';
    userBubble.innerHTML = `
      <div class="bg-blue-600 text-white rounded-2xl rounded-tr-none p-3 text-xs leading-relaxed max-w-[85%]">
        ${msg}
      </div>
    `;
    container.appendChild(userBubble);
    container.scrollTop = container.scrollHeight;

    // Generate AI Contextual Response
    setTimeout(() => {
      let reply = '';
      const lower = msg.toLowerCase();

      if (lower.includes('risk') || lower.includes('dangerous') || lower.includes('hazard')) {
        if (this.simulationState === 'GAS_LEAK') {
          reply = `🚨 <strong>High Hazard in Zone C:</strong> Methane concentration reached <strong>${this.state.sensors.ch4.value}%</strong> (Explosive range starts >1.0%). Automated exhaust ventilation fans are engaged. Immediate withdrawal is advised.`;
        } else if (this.simulationState === 'COMPOUND_DISASTER') {
          reply = `🚨 <strong>CRITICAL MINE RISK (96/100):</strong> Multi-sensor correlation detected compound gas surge (CH4 ${this.state.sensors.ch4.value}%), high temperature (${this.state.sensors.temp.value}°C), and abnormal strata vibrations. Immediate evacuation mandatory!`;
        } else {
          reply = `Currently, <strong>Zone C (Restricted Vault)</strong> and <strong>Zone B (Haul Road)</strong> are under heightened monitoring due to active haulage activity. All 5 zones remain within statutory DGMS bounds with Methane at ${this.state.sensors.ch4.value}%.`;
        }
      } else if (lower.includes('compliance') || lower.includes('score')) {
        reply = `The colliery compliance score is currently <strong>${Math.round(this.state.complianceScore)}%</strong> (↑4.2% from last week). Environmental compliance leads at 91%, and Worker PPE adherence is at 96.8%.`;
      } else if (lower.includes('dust')) {
        reply = `Coal dust levels are currently reading <strong>${this.state.sensors.dust.value} µg/m³</strong> in Zone B (Threshold: 150 µg/m³). Mist suppression cannons are functioning normally.`;
      } else if (lower.includes('summary') || lower.includes('report')) {
        reply = `<strong>Shift A Safety Summary:</strong> 124 personnel on-site, 18 haulage vehicles active. 4 alerts logged, 2 resolved. Zero lost-time injuries. Methane average: 0.18%. System status: OPTIMAL.`;
      } else {
        reply = `I have cross-checked telemetry for <strong>${msg}</strong> against the DGMS compliance baseline. All parameters are logging with 99.96% packet integrity across the 6 ESP32 gateways. Let me know if you want an automated report compiled.`;
      }

      const aiBubble = document.createElement('div');
      aiBubble.className = 'flex items-start space-x-2';
      aiBubble.innerHTML = `
        <div class="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold">AI</div>
        <div class="bg-slate-100 rounded-2xl rounded-tl-none p-3 text-slate-800 leading-relaxed max-w-[85%] text-xs">
          ${reply}
        </div>
      `;
      container.appendChild(aiBubble);
      container.scrollTop = container.scrollHeight;
    }, 400);
  }

  // ==========================================
  // RBAC ROLE SWITCHER
  // ==========================================
  handleRoleChange(role) {
    this.userRole = role;
    const badge = document.getElementById('user-role-badge');
    const avatar = document.getElementById('user-avatar-initials');

    const roleClearances = {
      'Super Admin': 'Level 5 Full DGMS Access',
      'Mine Manager': 'Level 4 Clearance',
      'Safety Officer': 'Level 3 Compliance Signoff',
      'Site Supervisor': 'Level 2 Shift Control',
      'Operator': 'Level 1 Read Telemetry'
    };

    if (badge) badge.innerText = roleClearances[role] || 'Level 1';
    if (avatar) {
      avatar.innerText = role.split(' ').map(n => n[0]).join('');
    }
  }

  // ==========================================
  // EVIDENCE & INSPECTION MODAL
  // ==========================================
  inspectEvidence(evId) {
    const ev = this.state.evidenceVault.find(e => e.id === evId) || this.state.evidenceVault[0];
    const modal = document.getElementById('evidence-modal');
    const title = document.getElementById('evidence-modal-title');
    const body = document.getElementById('evidence-modal-body');

    title.innerText = `EVIDENCE RECORD: ${ev.id} • ${ev.title}`;
    body.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
        <div class="bg-navy-950 rounded-xl overflow-hidden aspect-video flex items-center justify-center relative">
          <canvas id="modal-evd-canvas" width="480" height="270" class="w-full h-full object-cover"></canvas>
          <div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-cyan-300 text-[10px]">
            SYNCHRONIZED RTSP AI CAPTURE
          </div>
        </div>

        <div class="space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div class="pb-2 border-b border-slate-200 font-bold text-navy-900 font-sans text-sm">
            Audited Telemetry Snapshot
          </div>
          <div class="flex justify-between"><span>Incident Category:</span> <strong class="text-navy-900">${ev.type}</strong></div>
          <div class="flex justify-between"><span>Mine Zone:</span> <strong class="text-blue-600">${ev.zone}</strong></div>
          <div class="flex justify-between"><span>Camera Node:</span> <strong>${ev.camera}</strong></div>
          <div class="flex justify-between"><span>Detection Confidence:</span> <strong class="text-emerald-600">${ev.confidence}</strong></div>
          <div class="flex justify-between"><span>Methane (CH4):</span> <strong>${ev.ch4}</strong></div>
          <div class="flex justify-between"><span>Working Face Temp:</span> <strong>${ev.temp}</strong></div>
          <div class="flex justify-between"><span>Associated Violation:</span> <strong class="text-red-600">${ev.violationId}</strong></div>
          <div class="flex justify-between"><span>Tamper-Proof Hash:</span> <strong class="text-[10px] text-slate-400">SHA256: 7f8a91...c3e</strong></div>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
        <button onclick="app.downloadEvidenceBundle('${ev.id}')" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-1.5">
          <i data-lucide="download" class="w-4 h-4"></i>
          <span>Export Certified Evidence Package (ZIP/PDF)</span>
        </button>
        <button onclick="app.closeEvidenceModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs">
          Close Inspector
        </button>
      </div>
    `;

    modal.classList.remove('hidden');
    setTimeout(() => {
      const c = document.getElementById('modal-evd-canvas');
      if (c) {
        const ctx = c.getContext('2d');
        this.drawCameraSimulationFrame(ctx, 480, 270, ev.type === 'RESTRICTED_ZONE' ? 'cam-2' : 'cam-3', true);
      }
      lucide.createIcons();
    }, 50);
  }

  closeEvidenceModal() {
    document.getElementById('evidence-modal').classList.add('hidden');
  }

  // ==========================================
  // EMERGENCY BROADCAST MODAL
  // ==========================================
  openEmergencyModal() {
    document.getElementById('emergency-modal').classList.remove('hidden');
    lucide.createIcons();
  }

  closeEmergencyModal() {
    document.getElementById('emergency-modal').classList.add('hidden');
  }

  executeEmergencyBroadcast() {
    this.closeEmergencyModal();
    this.triggerSimulation('COMPOUND_DISASTER');
    alert('🚨 EMERGENCY BROADCAST DISPATCHED: Automated SMS broadcast, high-velocity exhaust relay engagement, and sirens triggered across Colliery Sector 7.');
  }

  // ==========================================
  // EXPORT TOOLS (CSV, PDF, REPORTS)
  // ==========================================
  exportViolationsCSV() {
    const headers = ['Violation ID', 'Type', 'Zone', 'Date', 'Time', 'Severity', 'Detected By', 'Confidence', 'Status'];
    const rows = this.state.violations.map(v => [v.id, v.type, v.zone, v.date, v.time, v.severity, v.detectedBy, v.confidence, v.status]);
    this.downloadCSV('smartmine_violations_audit.csv', [headers, ...rows]);
  }

  exportHistoricalCSV() {
    const headers = ['Timestamp', 'Methane CH4 (%)', 'Coal Dust (ug/m3)', 'Face Temp (C)', 'Vibration (g)'];
    const rows = this.telemetryBuffer.labels.map((t, i) => [
      t,
      this.telemetryBuffer.ch4[i],
      this.telemetryBuffer.dust[i],
      this.telemetryBuffer.temp[i],
      this.telemetryBuffer.vibration[i]
    ]);
    this.downloadCSV('smartmine_historical_telemetry.csv', [headers, ...rows]);
  }

  downloadReportFile(title, format) {
    if (format === 'pdf') {
      window.print();
    } else {
      this.exportHistoricalCSV();
    }
  }

  downloadEvidenceBundle(evId) {
    const data = JSON.stringify(this.state.evidenceVault.find(e => e.id === evId) || this.state.evidenceVault[0], null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${evId}_certified_evidence_bundle.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  downloadCSV(filename, rows) {
    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.map(cell => `"${cell}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  captureEvidenceSnapshot(camId, name, zone) {
    const canvas = document.getElementById(camId);
    if (!canvas) return;
    const evId = `EVD-${Math.floor(900 + Math.random() * 90)}`;
    const vId = `V-${Math.floor(1000 + Math.random() * 9000)}`;

    this.state.evidenceVault.unshift({
      id: evId,
      title: `Manual Snapshot: ${name}`,
      type: 'HAZARD',
      zone: zone,
      time: new Date().toLocaleTimeString(),
      camera: camId,
      confidence: '98.5%',
      violationId: vId,
      ch4: `${this.state.sensors.ch4.value}%`,
      temp: `${this.state.sensors.temp.value}°C`
    });

    this.renderEvidenceGrid();
    alert(`📸 Evidence snapshot captured successfully as ${evId}! View in Evidence Vault.`);
  }

  acknowledgeAllAlerts() {
    this.state.alerts.forEach(a => a.status = 'RESOLVED');
    this.renderAlertsList();
    this.renderDashboardIncidents();
  }

  resolveAlert(id) {
    const a = this.state.alerts.find(item => item.id === id);
    if (a) a.status = 'RESOLVED';
    this.renderAlertsList();
    this.renderDashboardIncidents();
  }

  resolveViolation(id) {
    const v = this.state.violations.find(item => item.id === id);
    if (v) v.status = 'RESOLVED';
    this.renderViolationsTable();
  }

  inspectZone(zoneId) {
    this.switchView('live-monitoring');
    const filter = document.getElementById('sensor-zone-filter');
    if (filter) {
      const zName = this.state.zones.find(z => z.id === zoneId)?.name.split(' – ')[0] || 'ALL';
      filter.value = zName;
    }
  }

  filterSensorsByZone(zone) {
    // Zone filter reaction
  }

  filterEvidence(type) {
    // Evidence category filter
  }

  runSensorDiagnostics() {
    alert('🩺 DIAGNOSTIC PULSE SENT: All 24 sensor nodes and 6 ESP32 gateways responded with NOMINAL ping (average latency: 1.1s). Battery voltages > 3.8V.');
  }

  saveSettings() {
    alert('✅ System configuration saved successfully! Active thresholds synchronized to ESP32 telemetry mesh.');
  }
}

// Instantiate and initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  window.app = new SmartMineApp();
  window.app.init();
});
