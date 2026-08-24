# SMARTMINE AI ⛏️🤖
### AI-Based Smart Coal Mine Compliance Monitoring & Safety System

> A centralized industrial-grade safety command center integrating IoT sensor telemetry, live edge Computer Vision (YOLOv8 & OpenCV), multi-sensor AI correlation, real-time alert escalation, automated DGMS compliance reporting, digital twin spatial mapping, and an interactive MineAI safety assistant.

---

## 🌟 Key System Capabilities

1. **Industrial Command Center Dashboard**:
   - Modern Deep Navy & Ice Blue industrial safety UI theme.
   - Real-time KPI monitors: Overall Compliance Score (87% ↑4.2%), Active Alerts, Critical Violations, Safe vs. Risk Zones, Worker Counts, and IoT Mesh System Health.
   - Live interactive mine overview across 5 operational zones.

2. **Real-Time IoT Sensor Telemetry**:
   - Continuous streams for **Methane Gas (CH4)**, **Carbon Monoxide (CO)**, **Coal Dust (PM2.5/10)**, **Working Face Temperature**, **Strata Vibration**, **High-Wall Slope Tilt**, and **Intake AQI**.
   - Dual-axis 60-second rolling telemetry oscillograph with color-coded threshold badges.

3. **Edge AI Computer Vision Hub (YOLOv8 & OpenCV)**:
   - 4 Live CCTV feeds (Main Haulage Road, Zone C Restricted Vault, Zone E Worker Turnstile Gate, Zone D Heavy Equipment Yard).
   - Real-time AI detection bounding boxes for:
     - Workers, Safety Helmets (`HELMET: 98%`), and High-Visibility Vests.
     - Red Polygon Geo-Fencing for unauthorized hauler incursions into extraction vaults.
     - Dynamic HUD overlays, FPS counter, and 1-click snapshot evidence generation.

4. **1-Click Hackathon Incident Simulator (Demo Mode)**:
   - Instantly simulate:
     - 💥 Methane Gas Spikes (CH4 > 2.5%)
     - 💨 Coal Dust Plume Spikes (184 µg/m³)
     - 🦺 Worker PPE Violations (Missing Helmet/Vest)
     - 🚨 Restricted Zone Hauler Breaches
     - ⚡ Compound Multi-Sensor Disaster (Compound risk score 96/100)
   - Real-time reactive updates across all gauges, Web Audio synthesizer sirens, evidence logs, compliance deductions, and AI assistant grounding.

5. **2D Interactive Mine Digital Twin**:
   - Spatial isometric schematic of underground extraction faces, haulage roads, and shaft entries with pulsing live health indicators and moving haulage markers.

6. **MineAI Conversational Safety Assistant**:
   - Floating context-grounded AI safety assistant answering telemetry inquiries, zone risk summaries, and incident investigations.

7. **Regulatory Compliance & Reports (DGMS Aligned)**:
   - 8 automated report types with multi-format export (**PDF**, **Excel/XLSX**, **CSV**).
   - AI-generated natural language executive summaries.

8. **Role-Based Access Control (RBAC)**:
   - Seamless role switching: **Super Admin**, **Mine Manager**, **Safety Officer**, **Site Supervisor**, **Operator**.

---

## 📁 Repository Structure

```
smartmine-ai/
├── index.html                 # Main Single Page Command Center Application
├── app.js                     # Core State Machine, Canvas Renderer & Telemetry Engine
├── styles.css                 # Industrial Navy Theme, HUD styles & Print layout
├── backend/                   # Python FastAPI Backend
│   ├── main.py                # REST APIs, WebSockets & Simulation Handlers
│   ├── ai_engine.py           # Multi-Sensor AI Correlation & Composite Risk Model
│   ├── vision_yolo.py         # YOLOv8 PPE & Polygon Ray-Cast Geo-Fencing Logic
│   ├── database.py            # Data Models & SQLite / In-Memory Seed Storage
│   └── requirements.txt       # Backend Dependencies
├── iot/
│   └── esp32_firmware.ino     # Production ESP32 Arduino C++ Firmware (MQ-4, DHT22, MPU6050)
└── README.md                  # Comprehensive Documentation
```

---

## 🚀 Quickstart & How to Run

### 1. Launch Frontend Command Center (Instant Zero-Dependency)
Simply open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari):
- Double-click `index.html` or open via VS Code Live Server / Local File preview.
- Explore all 16 navigation views and click the **"⚡ DEMO SIMULATOR"** button in the header to test live disaster scenarios!

### 2. Run Python FastAPI Backend (Optional Server Mode)
```bash
# Navigate to backend folder
cd backend

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server on port 8000
uvicorn main:app --reload --port 8000
```
- API Docs & Swagger UI will be live at: `http://localhost:8000/docs`
- WebSocket Telemetry stream at: `ws://localhost:8000/ws/telemetry`

### 3. Flash ESP32 Firmware
- Open `iot/esp32_firmware.ino` in Arduino IDE or PlatformIO.
- Install libraries: `PubSubClient`, `DHT sensor library`, `ArduinoJson`, `Wire`.
- Select board **ESP32 Dev Module**, configure your local Wi-Fi / MQTT credentials, and flash to your microcontroller.

---

## 🏗️ Hardware Architecture & Sensor Pinout

| Component | Hardware Model | Interface / GPIO Pin | Description |
|---|---|---|---|
| **Microcontroller** | ESP32-WROOM-32D | Dual Core 240MHz | IoT Edge Gateway & MQTT Client |
| **Methane Gas Sensor** | MQ-4 NDIR / Semiconductor | ADC GPIO 34 | Detects explosive CH4 (0.0 - 3.0%) |
| **Carbon Monoxide Sensor** | MQ-7 Electrochemical | ADC GPIO 35 | Toxic CO monitoring (0 - 100 ppm) |
| **Temperature & Humidity** | DHT22 / DS18B20 | Digital GPIO 4 | Working face thermal comfort & fire warning |
| **Seismic Vibration & Tilt** | MPU-6050 6-DoF | I2C (SDA 21, SCL 22) | High-wall stability & strata shift detection |
| **Coal Dust Sensor** | PMS5003 Optical Laser | UART (RX2/TX2) | PM2.5 / PM10 particulate density |
| **Emergency Ventilation Fan** | 12V High-Power Relay | Digital GPIO 5 | Automated smoke/methane exhaust override |
| **Audible Alarm** | Piezo Buzzer 85dB | Digital GPIO 18 | Local evacuation audio siren |
| **Optical Status LEDs** | Dual Green/Red LEDs | GPIO 19 / GPIO 23 | Immediate visual zone clearance status |

---

## 🛡️ Statutory Compliance & Decision Support Disclaimer
*SMARTMINE AI provides real-time situational awareness and intelligent decision support. It is designed to augment and reinforce statutory Directorate General of Mines Safety (DGMS) regulatory inspections and certified physical coal mine safety protocols.*
