// ============================================
// WARFARIN CLINIC DECISION SUPPORT v4.0
// แอปพลิเคชันหลัก (โค้ดตรรกะ)
// ============================================

class WarfarinClinicDSS {
    constructor() {
        this.patients = new Map();
        this.currentPatient = null;
        this.currentVisit = null;
        this.STORAGE_KEY = 'warfarin_dss_v4';
        this.regimenOptions = [];
        console.log('🚀 เริ่มต้น Warfarin Clinic DSS v4.0...');
    }
    
    startApp() {
        console.log('🏥 เริ่มต้นแอปพลิเคชัน...');
        this.showLoading();
        
        setTimeout(() => {
            this.init();
        }, 500);
    }
    
    init() {
        console.log('🔧 กำลังตั้งค่าแอปพลิเคชัน...');
        this.setupDate();
        this.loadData();
        this.loadRegimenOptions();
        this.setupUI();
        
        setTimeout(() => {
            this.hideLoading();
            console.log('✅ แอปพลิเคชันพร้อมใช้งาน');
        }, 1000);
    }
    
    showLoading() {
        const loading = document.getElementById('loading');
        if (loading) loading.style.display = 'flex';
    }
    
    hideLoading() {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.opacity = '0';
            setTimeout(() => {
                loading.style.display = 'none';
            }, 500);
        }
    }
    
    showMainUI() {
        const container = document.getElementById('mainContainer');
        if (container) {
            container.style.display = 'block';
            container.style.animation = 'fadeIn 0.8s ease';
            console.log('📱 แสดงหน้าหลักแอปพลิเคชัน');
        }
    }
    
    showAlert(message, type = 'info') {
        const alertDiv = document.getElementById('alert');
        if (!alertDiv) return;
        
        let icon = '';
        switch(type) {
            case 'success': icon = '✅'; break;
            case 'danger': icon = '⚠️'; break;
            case 'warning': icon = '⚠️'; break;
            default: icon = 'ℹ️';
        }
        
        alertDiv.innerHTML = `<strong>${icon} ${message}</strong>`;
        alertDiv.className = `alert alert-${type}`;
        alertDiv.style.display = 'block';
        
        console.log(`📢 แจ้งเตือน: ${message}`);
        
        setTimeout(() => {
            alertDiv.style.display = 'none';
        }, 4000);
    }
    
    setupDate() {
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('visitDate');
        if (dateInput) dateInput.value = today;
        
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        const nextAppointment = document.getElementById('nextAppointmentDate');
        if (nextAppointment) nextAppointment.value = nextWeek.toISOString().split('T')[0];
        
        console.log('📅 ตั้งค่าวันที่เรียบร้อย');
    }
    
    loadData() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (data) {
                const patientsArray = JSON.parse(data);
                this.patients = new Map(patientsArray.map(p => [p.hn, p]));
                console.log(`📊 โหลดข้อมูลสำเร็จ: ${this.patients.size} คน`);
                this.updateQuickStats();
            }
        } catch (error) {
            console.error('Error loading data:', error);
            this.showAlert('เกิดข้อผิดพลาดในการโหลดข้อมูล', 'danger');
        }
    }
    
    saveData() {
        try {
            const patientsArray = Array.from(this.patients.values());
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(patientsArray));
            console.log('💾 บันทึกข้อมูลสำเร็จ');
            return true;
        } catch (error) {
            console.error('Error saving data:', error);
            this.showAlert('เกิดข้อผิดพลาดในการบันทึกข้อมูล', 'danger');
            return false;
        }
    }
    
    loadRegimenOptions() {
        this.regimenOptions = ClinicalData.generateRegimenOptions();
        
        const currentSelect = document.getElementById('currentRegimen');
        const newSelect = document.getElementById('newRegimen');
        
        if (currentSelect && newSelect) {
            currentSelect.innerHTML = '<option value="">-- เลือกรูปแบบยา --</option>';
            newSelect.innerHTML = '<option value="">-- เลือกรูปแบบยา --</option>';
            
            this.regimenOptions.forEach(option => {
                const option1 = document.createElement('option');
                option1.value = option.value;
                option1.textContent = option.label;
                option1.dataset.twd = option.twd;
                option1.dataset.avgMgPerDay = option.avgMgPerDay;
                currentSelect.appendChild(option1);
                
                const option2 = document.createElement('option');
                option2.value = option.value;
                option2.textContent = option.label;
                option2.dataset.twd = option.twd;
                option2.dataset.avgMgPerDay = option.avgMgPerDay;
                newSelect.appendChild(option2);
            });
            
            console.log('💊 โหลดรูปแบบยาทั้งหมด:', this.regimenOptions.length, 'รูปแบบ');
        }
    }
    
    setupUI() {
        this.loadPatientsList();
        this.setupEventListeners();
        this.updateDisplayValues();
        this.applyStyles();
        console.log('🎨 ตั้งค่า UI เรียบร้อย');
    }
    
    applyStyles() {
        // เพิ่มสไตล์ CSS ลงในหน้าเว็บ
        const style = document.createElement('style');
        style.textContent = `
            /* CSS Styles for the application */
            .container {
                max-width: 1400px;
                margin: 0 auto;
                padding: 20px;
            }
            
            .header {
                background: linear-gradient(135deg, #1a237e 0%, #1565c0 100%);
                color: white;
                padding: 25px 30px;
                border-radius: 8px;
                margin-bottom: 25px;
                position: relative;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            
            .header h1 {
                font-size: 1.8rem;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 15px;
            }
            
            .main-layout {
                display: grid;
                grid-template-columns: 320px 1fr;
                gap: 25px;
            }
            
            .sidebar {
                background: white;
                border-radius: 8px;
                padding: 25px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                height: fit-content;
            }
            
            .main-content {
                background: white;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            
            .tabs {
                display: flex;
                background: #f8f9fa;
                border-bottom: 1px solid #dee2e6;
                padding: 0 20px;
            }
            
            .tab-btn {
                padding: 15px 25px;
                background: none;
                border: none;
                font-size: 1rem;
                color: #6c757d;
                cursor: pointer;
                border-bottom: 3px solid transparent;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            
            .tab-btn.active {
                color: #1a237e;
                border-bottom-color: #1a237e;
                font-weight: bold;
                background: white;
            }
            
            .tab-content {
                padding: 30px;
                display: none;
            }
            
            .tab-content.active {
                display: block;
            }
            
            .form-card {
                background: white;
                border-radius: 8px;
                padding: 30px;
                margin-bottom: 25px;
                border: 1px solid #eee;
            }
            
            .form-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 20px;
            }
            
            .form-grid-2 {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 20px;
            }
            
            .form-grid-3 {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 20px;
            }
            
            .form-control {
                width: 100%;
                padding: 12px 15px;
                border: 1px solid #ddd;
                border-radius: 8px;
                font-size: 1rem;
                transition: border-color 0.3s ease;
            }
            
            .btn {
                padding: 12px 24px;
                border: none;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            
            .btn-primary {
                background: #1a237e;
                color: white;
            }
            
            .btn-success {
                background: #2e7d32;
                color: white;
            }
            
            .btn-danger {
                background: #c62828;
                color: white;
            }
            
            .btn-warning {
                background: #f57c00;
                color: white;
            }
            
            .fab {
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 60px;
                height: 60px;
                background: #1a237e;
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
                cursor: pointer;
                box-shadow: 0 4px 15px rgba(26, 35, 126, 0.4);
                transition: all 0.3s ease;
                z-index: 100;
            }
            
            .fab:hover {
                background: #000051;
                transform: scale(1.1);
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            /* Patient item styles */
            .patient-item {
                padding: 15px;
                border: 1px solid #eee;
                border-radius: 8px;
                margin-bottom: 10px;
                cursor: pointer;
                transition: all 0.2s ease;
                background: white;
            }
            
            .patient-item:hover {
                border-color: #534bae;
                background: #f0f7ff;
                transform: translateY(-2px);
            }
            
            .patient-item.active {
                border-color: #1a237e;
                background: #e8f4fd;
                box-shadow: 0 0 0 2px rgba(26, 35, 126, 0.1);
            }
            
            .patient-hn {
                font-weight: bold;
                color: #1a237e;
                font-size: 1.1rem;
            }
            
            .patient-name {
                margin: 5px 0;
                font-weight: 500;
            }
            
            /* INR badge styles */
            .inr-badge {
                display: inline-block;
                padding: 3px 8px;
                border-radius: 12px;
                font-size: 0.85rem;
                font-weight: bold;
            }
            
            .inr-normal {
                background: #d4edda;
                color: #2e7d32;
            }
            
            .inr-low {
                background: #fff3cd;
                color: #f57c00;
            }
            
            .inr-high {
                background: #f8d7da;
                color: #c62828;
            }
            
            /* Quick stats */
            .quick-stats {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 15px;
            }
            
            .stat-item {
                background: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
                text-align: center;
            }
            
            .stat-label {
                font-size: 0.85rem;
                color: #6c757d;
                margin-bottom: 5px;
            }
            
            .stat-value {
                font-size: 1.5rem;
                font-weight: bold;
                color: #1a237e;
            }
            
            /* Risk assessment */
            .risk-factors-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 15px;
            }
            
            .risk-factor-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px;
                background: white;
                border-radius: 8px;
                border: 1px solid #eee;
            }
            
            .score-value {
                font-size: 3rem;
                font-weight: bold;
                color: #1a237e;
                margin: 10px 0;
            }
            
            /* Medication schedule */
            .medication-grid {
                display: grid;
                grid-template-columns: repeat(7, 1fr);
                gap: 10px;
            }
            
            .medication-day {
                background: white;
                padding: 15px;
                border-radius: 8px;
                text-align: center;
                border: 1px solid #dee2e6;
            }
            
            .medication-day.med {
                background: #e8f5e9;
                border-color: #c8e6c9;
            }
            
            /* Visit card */
            .visit-card {
                background: white;
                border: 1px solid #eee;
                border-radius: 8px;
                padding: 25px;
                margin-bottom: 20px;
                box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            }
            
            /* Tools */
            .tool-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 20px;
                margin-top: 25px;
            }
            
            .tool-card {
                background: white;
                border: 1px solid #dee2e6;
                border-radius: 8px;
                padding: 25px;
                cursor: pointer;
                transition: all 0.3s ease;
                text-align: center;
            }
            
            .tool-card:hover {
                border-color: #1a237e;
                transform: translateY(-5px);
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            }
        `;
        document.head.appendChild(style);
    }
    
    loadPatientsList() {
        const container = document.getElementById('patientsList');
        if (!container) return;
        
        const patientsArray = Array.from(this.patients.values());
        
        if (patientsArray.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-user-plus" style="font-size: 2rem; margin-bottom: 15px; color: #ccc;"></i><br>
                    ยังไม่มีข้อมูลผู้ป่วย<br>
                    <button onclick="app.addNewPatient()" class="btn btn-success" style="margin-top: 15px;">
                        <i class="fas fa-plus"></i> เพิ่มผู้ป่วยแรก
                    </button>
                </div>
            `;
            return;
        }
        
        let html = '';
        patientsArray.forEach(patient => {
            const lastVisit = patient.visits?.[patient.visits.length - 1];
            const lastINR = lastVisit ? lastVisit.inrValue : '-';
            const inrStatus = this.getINRStatus(lastINR, lastVisit?.inrTarget);
            const statusClass = inrStatus === 'low' ? 'inr-low' : inrStatus === 'high' ? 'inr-high' : 'inr-normal';
            
            html += `
                <div class="patient-item" onclick="app.selectPatient('${patient.hn}')" data-hn="${patient.hn}">
                    <div class="patient-hn">${patient.hn}</div>
                    <div class="patient-name">${patient.name || '-'}</div>
                    <div style="font-size: 0.9rem; color: #666; margin-top: 8px;">
                        <div style="display: flex; justify-content: space-between;">
                            <span>Visit: ${patient.visits?.length || 0}</span>
                            <span>
                                INR: <span class="inr-badge ${statusClass}">${lastINR}</span>
                            </span>
                        </div>
                        <div style="margin-top: 5px; font-size: 0.85rem;">
                            ${patient.primaryDisease || ''}
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        console.log('👥 โหลดรายชื่อผู้ป่วย:', patientsArray.length, 'คน');
    }
    
    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchPatients(e.target.value);
            });
        }
        
        const inrInput = document.getElementById('inrValue');
        if (inrInput) {
            inrInput.addEventListener('input', () => {
                this.updateDisplayValues();
                this.checkINRWarning();
            });
        }
        
        console.log('🎯 ตั้งค่า event listeners เรียบร้อย');
    }
    
    updateDisplayValues() {
        const inrValue = document.getElementById('inrValue').value;
        const targetValue = document.getElementById('inrTarget').value;
        
        const displayINR = document.getElementById('displayINR');
        const displayTarget = document.getElementById('displayTarget');
        
        if (displayINR) displayINR.textContent = inrValue || '-';
        if (displayTarget) displayTarget.textContent = targetValue || '-';
    }
    
    searchPatients(query) {
        const container = document.getElementById('patientsList');
        if (!container) return;
        
        if (!query.trim()) {
            this.loadPatientsList();
            return;
        }
        
        const patientsArray = Array.from(this.patients.values());
        const filtered = patientsArray.filter(patient => 
            patient.hn.includes(query) || 
            (patient.name && patient.name.toLowerCase().includes(query.toLowerCase()))
        );
        
        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 30px; color: #666;">
                    <i class="fas fa-search" style="font-size: 1.5rem; margin-bottom: 10px;"></i><br>
                    ไม่พบผู้ป่วยที่ตรงกับ "${query}"
                </div>
            `;
            return;
        }
        
        let html = '';
        filtered.forEach(patient => {
            const lastVisit = patient.visits?.[patient.visits.length - 1];
            const lastINR = lastVisit ? lastVisit.inrValue : '-';
            const inrStatus = this.getINRStatus(lastINR, lastVisit?.inrTarget);
            const statusClass = inrStatus === 'low' ? 'inr-low' : inrStatus === 'high' ? 'inr-high' : 'inr-normal';
            
            html += `
                <div class="patient-item" onclick="app.selectPatient('${patient.hn}')">
                    <div class="patient-hn">${patient.hn}</div>
                    <div class="patient-name">${patient.name || '-'}</div>
                    <div style="font-size: 0.9rem; color: #666; margin-top: 8px;">
                        INR: <span class="inr-badge ${statusClass}">${lastINR}</span>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }
    
    addNewPatient() {
        this.clearForm();
        document.getElementById('patientHN').focus();
        this.showAlert('พร้อมเพิ่มผู้ป่วยใหม่', 'success');
        console.log('👤 เตรียมเพิ่มผู้ป่วยใหม่');
    }
    
    selectPatient(hn) {
        const patient = this.patients.get(hn);
        if (!patient) return;
        
        this.currentPatient = patient;
        
        document.getElementById('patientHN').value = patient.hn;
        document.getElementById('patientName').value = patient.name || '';
        document.getElementById('patientAge').value = patient.age || '';
        document.getElementById('patientWeight').value = patient.weight || '';
        document.getElementById('primaryDisease').value = patient.primaryDisease || '';
        document.getElementById('patientPhone').value = patient.phone || '';
        
        if (patient.visits && patient.visits.length > 0) {
            const lastVisit = patient.visits[patient.visits.length - 1];
            document.getElementById('previousINR').value = lastVisit.inrValue || '';
            
            if (lastVisit.regimen) {
                document.getElementById('currentRegimen').value = lastVisit.regimen;
                this.calculateTWD('current');
            }
        }
        
        document.querySelectorAll('.patient-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.hn === hn) {
                item.classList.add('active');
            }
        });
        
        document.getElementById('deleteBtn').style.display = 'inline-block';
        this.loadVisitHistory();
        this.switchTab('patientForm');
        
        this.showAlert(`เลือกผู้ป่วย: ${patient.name || hn}`, 'success');
        console.log('👤 เลือกผู้ป่วย:', patient.name);
    }
    
    clearForm() {
        document.getElementById('patientHN').value = '';
        document.getElementById('patientName').value = '';
        document.getElementById('patientAge').value = '';
        document.getElementById('patientWeight').value = '';
        document.getElementById('primaryDisease').value = '';
        document.getElementById('patientPhone').value = '';
        document.getElementById('visitDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('inrValue').value = '';
        document.getElementById('previousINR').value = '';
        document.getElementById('inrTarget').value = '2.0-3.0';
        document.getElementById('chiefComplaint').value = '';
        
        document.getElementById('currentRegimen').value = '';
        document.getElementById('currentTWD').value = '';
        document.getElementById('newRegimen').value = '';
        document.getElementById('newTWD').value = '';
        document.getElementById('doseChangePercent').value = '';
        document.getElementById('medicationNotes').value = '';
        
        document.querySelectorAll('#riskAssessment input[type="checkbox"]').forEach(cb => {
            cb.checked = false;
        });
        document.getElementById('chadsScore').textContent = '0';
        document.getElementById('hasbledScore').textContent = '0';
        
        const schedule = document.getElementById('medicationSchedule');
        if (schedule) schedule.style.display = 'none';
        
        const recommendation = document.getElementById('inrRecommendation');
        if (recommendation) {
            recommendation.innerHTML = `
                <div style="font-size: 1.1rem; color: #666;">
                    กรอก INR และ Target INR เพื่อดูคำแนะนำ
                </div>
            `;
        }
        
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        document.getElementById('nextAppointmentDate').value = nextWeek.toISOString().split('T')[0];
        document.getElementById('appointmentReason').value = 'routine';
        
        document.querySelectorAll('.patient-item').forEach(item => {
            item.classList.remove('active');
        });
        
        document.getElementById('deleteBtn').style.display = 'none';
        
        this.currentPatient = null;
        this.currentVisit = null;
        
        this.updateDisplayValues();
        
        console.log('🔄 ล้างฟอร์มเรียบร้อย');
    }
    
    calculateCHADSVASc() {
        let score = 0;
        const factors = [];
        
        if (document.getElementById('chads_age75').checked) {
            score += 2;
            factors.push('อายุ ≥ 75 ปี (2)');
        }
        
        if (document.getElementById('chads_age65').checked) {
            score += 1;
            factors.push('อายุ 65-74 ปี (1)');
        }
        
        if (document.getElementById('chads_female').checked) {
            score += 1;
            factors.push('เพศหญิง (1)');
        }
        
        if (document.getElementById('chads_chf').checked) {
            score += 1;
            factors.push('CHF (1)');
        }
        
        if (document.getElementById('chads_ht').checked) {
            score += 1;
            factors.push('HT (1)');
        }
        
        if (document.getElementById('chads_dm').checked) {
            score += 1;
            factors.push('DM (1)');
        }
        
        if (document.getElementById('chads_stroke').checked) {
            score += 2;
            factors.push('Stroke/TIA/TE (2)');
        }
        
        if (document.getElementById('chads_vascular').checked) {
            score += 1;
            factors.push('Vascular disease (1)');
        }
        
        document.getElementById('chadsScore').textContent = score;
        
        let interpretation = '';
        if (score === 0) {
            interpretation = 'ไม่ต้องให้ยาต้านการแข็งตัวของเลือด';
        } else if (score === 1) {
            interpretation = 'พิจารณาให้ยา (ตามความเสี่ยงเลือดออก)';
        } else {
            interpretation = 'แนะนำให้ยา (Oral anticoagulant)';
        }
        
        document.getElementById('chadsInterpretation').innerHTML = `
            <strong>คะแนน: ${score}</strong><br>
            ${interpretation}<br>
            <small style="color: #666;">${factors.join(', ')}</small>
        `;
        
        this.showAlert(`คำนวณ CHA₂DS₂-VASc: ${score} คะแนน`, 'success');
        console.log('📊 คำนวณ CHA₂DS₂-VASc:', score, 'คะแนน');
    }
    
    calculateHASBLED() {
        let score = 0;
        const factors = [];
        
        if (document.getElementById('hasbled_ht').checked) {
            score += 1;
            factors.push('HT (1)');
        }
        
        if (document.getElementById('hasbled_liver').checked) {
            score += 1;
            factors.push('Renal/Liver disease (1)');
        }
        
        if (document.getElementById('hasbled_stroke').checked) {
            score += 1;
            factors.push('Stroke (1)');
        }
        
        if (document.getElementById('hasbled_bleeding').checked) {
            score += 1;
            factors.push('Bleeding history (1)');
        }
        
        if (document.getElementById('hasbled_inr').checked) {
            score += 1;
            factors.push('Labile INR (1)');
        }
        
        if (document.getElementById('hasbled_age').checked) {
            score += 1;
            factors.push('Age > 65 (1)');
        }
        
        if (document.getElementById('hasbled_drugs').checked) {
            score += 1;
            factors.push('Drugs/Alcohol (1)');
        }
        
        document.getElementById('hasbledScore').textContent = score;
        
        let interpretation = '';
        if (score <= 2) {
            interpretation = 'ความเสี่ยงเลือดออกต่ำ';
        } else {
            interpretation = 'ความเสี่ยงเลือดออกสูง - ต้องติดตามใกล้ชิด';
        }
        
        document.getElementById('hasbledInterpretation').innerHTML = `
            <strong>คะแนน: ${score}</strong><br>
            ${interpretation}<br>
            <small style="color: #666;">${factors.join(', ')}</small>
        `;
        
        this.showAlert(`คำนวณ HAS-BLED: ${score} คะแนน`, score >= 3 ? 'warning' : 'success');
        console.log('📊 คำนวณ HAS-BLED:', score, 'คะแนน');
    }
    
    calculateTWD(type = 'current') {
        const selectId = type === 'current' ? 'currentRegimen' : 'newRegimen';
        const outputId = type === 'current' ? 'currentTWD' : 'newTWD';
        
        const select = document.getElementById(selectId);
        const selectedOption = select.options[select.selectedIndex];
        
        if (selectedOption && selectedOption.value) {
            const regimen = ClinicalData.findRegimenByCode(selectedOption.value);
            if (regimen) {
                const twd = regimen.twd;
                const avgMgPerDay = (parseInt(twd) / 7).toFixed(1);
                
                document.getElementById(outputId).value = `${twd} mg/wk (${avgMgPerDay} mg/วัน)`;
                
                if (type === 'new') {
                    this.calculateDoseChange();
                }
                
                console.log('💊 คำนวณ TWD:', type, twd, 'mg/wk');
            }
        }
    }
    
    calculateDoseChange() {
        const currentTWD = parseFloat(document.getElementById('currentTWD').value) || 0;
        const newTWD = parseFloat(document.getElementById('newTWD').value) || 0;
        
        if (currentTWD > 0 && newTWD > 0) {
            const changePercent = ((newTWD - currentTWD) / currentTWD) * 100;
            document.getElementById('doseChangePercent').value = `${changePercent.toFixed(1)}%`;
            console.log('📈 คำนวณ % การเปลี่ยนแปลงยา:', changePercent.toFixed(1), '%');
        }
    }
    
    calculateINRAdjustment() {
        const currentINR = parseFloat(document.getElementById('inrValue').value);
        const target = document.getElementById('inrTarget').value;
        const currentRegimenCode = document.getElementById('currentRegimen').value;
        
        if (!currentINR || !target) {
            this.showAlert('กรุณากรอก INR และ Target ก่อน', 'warning');
            return;
        }
        
        const currentTWD = currentRegimenCode ? 
            ClinicalData.calculateCurrentTWD(currentRegimenCode) : 14;
        
        const [low, high] = target.split('-').map(Number);
        const targetMid = (low + high) / 2;
        
        let recommendation = '';
        let adjustment = 0;
        let newTWD = currentTWD;
        let color = '#666';
        
        if (currentINR < 1.0) {
            recommendation = 'INR < 1.0: เพิ่มยา 15-20% และพิจารณาให้ loading dose';
            adjustment = 20;
            color = '#c62828';
        } else if (currentINR < 1.5) {
            recommendation = 'INR 1.0-1.4: เพิ่มยา 10-15%';
            adjustment = 15;
            color = '#f57c00';
        } else if (currentINR < low) {
            recommendation = `INR ${currentINR.toFixed(1)} (ต่ำกว่าเกณฑ์ ${low}-${high}): เพิ่มยา 5-10%`;
            adjustment = 10;
            color = '#ff9800';
        } else if (currentINR > high) {
            if (currentINR > 5.0) {
                recommendation = 'INR > 5.0: หยุดยา 1-2 dose และพิจารณา Vitamin K';
                adjustment = -100;
                color = '#c62828';
            } else if (currentINR > 4.0) {
                recommendation = 'INR 4.0-5.0: หยุดยา 1 dose และลดยา 15-20%';
                adjustment = -20;
                color = '#f57c00';
            } else {
                recommendation = `INR ${currentINR.toFixed(1)} (สูงกว่าเกณฑ์ ${low}-${high}): ลดยา 5-10%`;
                adjustment = -10;
                color = '#ff9800';
            }
        } else {
            recommendation = `INR ${currentINR.toFixed(1)} (อยู่ในเกณฑ์ ${low}-${high}): รักษาเดิม`;
            adjustment = 0;
            color = '#2e7d32';
        }
        
        newTWD = currentTWD * (1 + adjustment/100);
        newTWD = Math.round(newTWD);
        
        const closestRegimen = ClinicalData.findClosestRegimen(newTWD);
        
        document.getElementById('inrRecommendation').innerHTML = `
            <div style="color: ${color}; font-weight: bold; font-size: 1.2rem; margin-bottom: 10px;">
                ${recommendation}
            </div>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-top: 10px;">
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 0.95rem;">
                    <div>INR ปัจจุบัน:</div>
                    <div><strong>${currentINR.toFixed(2)}</strong></div>
                    <div>Target INR:</div>
                    <div><strong>${targetMid.toFixed(1)}</strong></div>
                    <div>% การปรับ:</div>
                    <div><strong>${adjustment > 0 ? '+' : ''}${adjustment}%</strong></div>
                    <div>TWD ใหม่:</div>
                    <div><strong>${newTWD} mg/wk</strong></div>
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #ddd;">
                    <strong>รูปแบบยาแนะนำ:</strong> ${closestRegimen.code}<br>
                    <small style="color: #666;">${closestRegimen.desc}</small>
                </div>
            </div>
        `;
        
        document.getElementById('newRegimen').value = closestRegimen.code;
        this.calculateTWD('new');
        this.generateMedicationSchedule();
        
        this.showAlert('คำนวณการปรับยาสำเร็จ', 'success');
        console.log('🧮 คำนวณการปรับยา INR สำเร็จ');
    }
    
    generateMedicationSchedule() {
        const select = document.getElementById('newRegimen');
        const selectedOption = select.options[select.selectedIndex];
        
        if (!selectedOption || !selectedOption.value) {
            const schedule = document.getElementById('medicationSchedule');
            if (schedule) schedule.style.display = 'none';
            return;
        }
        
        const code = selectedOption.value;
        const scheduleData = ClinicalData.calculateMedicationSchedule(code);
        
        if (!scheduleData) return;
        
        let html = '';
        scheduleData.dailySchedule.forEach(day => {
            html += `
                <div class="medication-day ${day.hasMedication ? 'med' : ''}">
                    <div style="font-size: 0.9rem; color: #666;">${day.day}</div>
                    <div style="font-weight: bold; font-size: 1.2rem; margin-top: 5px;">
                        ${day.hasMedication ? day.dose : 'หยุด'}
                    </div>
                </div>
            `;
        });
        
        document.getElementById('medicationGrid').innerHTML = html;
        document.getElementById('medicationSchedule').style.display = 'block';
        console.log('📅 สร้างตารางการกินยา:', code);
    }
    
    saveMedication() {
        const hn = document.getElementById('patientHN').value.trim();
        const name = document.getElementById('patientName').value.trim();
        const inrValue = document.getElementById('inrValue').value;
        const visitDate = document.getElementById('visitDate').value;
        
        if (!hn || !name || !inrValue) {
            this.showAlert('กรุณากรอกข้อมูลพื้นฐานและ INR ก่อน', 'warning');
            return;
        }
        
        if (this.checkDuplicateVisit(hn, visitDate) && !this.currentVisit) {
            if (!confirm('วันนี้มีการบันทึก Visit ไว้แล้ว\nต้องการบันทึกทับหรือไม่?')) {
                return;
            }
            this.deleteDuplicateVisit(hn, visitDate);
        }
        
        let patient = this.patients.get(hn);
        if (!patient) {
            patient = {
                hn: hn,
                name: name,
                age: document.getElementById('patientAge').value || null,
                weight: document.getElementById('patientWeight').value || null,
                primaryDisease: document.getElementById('primaryDisease').value || null,
                phone: document.getElementById('patientPhone').value || null,
                visits: [],
                createdAt: new Date().toISOString()
            };
        } else {
            patient.name = name;
            patient.age = document.getElementById('patientAge').value || patient.age;
            patient.weight = document.getElementById('patientWeight').value || patient.weight;
            patient.primaryDisease = document.getElementById('primaryDisease').value || patient.primaryDisease;
            patient.phone = document.getElementById('patientPhone').value || patient.phone;
        }
        
        let chadsScore = parseInt(document.getElementById('chadsScore').textContent) || 0;
        let hasbledScore = parseInt(document.getElementById('hasbledScore').textContent) || 0;
        
        const visit = {
            id: Date.now(),
            date: visitDate,
            inrValue: inrValue,
            previousINR: document.getElementById('previousINR').value || null,
            inrTarget: document.getElementById('inrTarget').value,
            chiefComplaint: document.getElementById('chiefComplaint').value || null,
            
            chadsScore: chadsScore,
            hasbledScore: hasbledScore,
            
            currentRegimen: document.getElementById('currentRegimen').value,
            currentTWD: document.getElementById('currentTWD').value,
            newRegimen: document.getElementById('newRegimen').value,
            newTWD: document.getElementById('newTWD').value,
            doseChangePercent: document.getElementById('doseChangePercent').value,
            
            nextAppointmentDate: document.getElementById('nextAppointmentDate').value,
            appointmentReason: document.getElementById('appointmentReason').value,
            
            notes: document.getElementById('medicationNotes').value,
            
            recordedAt: new Date().toISOString()
        };
        
        if (!patient.visits) patient.visits = [];
        patient.visits.push(visit);
        
        this.patients.set(hn, patient);
        this.saveData();
        
        this.currentPatient = patient;
        this.currentVisit = visit;
        
        this.loadPatientsList();
        this.updateQuickStats();
        this.loadVisitHistory();
        
        this.showAlert('บันทึกข้อมูลการรักษาสำเร็จ!', 'success');
        console.log('💾 บันทึกข้อมูลการรักษาสำเร็จ:', patient.name);
        
        setTimeout(() => {
            this.showAlert('ต้องการพิมพ์เอกสารหรือไม่?', 'info');
        }, 1000);
    }
    
    checkDuplicateVisit(hn, visitDate) {
        const patient = this.patients.get(hn);
        if (!patient || !patient.visits) return false;
        
        return patient.visits.some(visit => visit.date === visitDate);
    }
    
    deleteDuplicateVisit(hn, visitDate) {
        const patient = this.patients.get(hn);
        if (!patient || !patient.visits) return;
        
        const duplicateIndex = patient.visits.findIndex(visit => visit.date === visitDate);
        if (duplicateIndex !== -1) {
            patient.visits.splice(duplicateIndex, 1);
        }
    }
    
    switchTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.style.display = 'none';
        });
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const selectedTab = document.getElementById(tabName);
        if (selectedTab) {
            selectedTab.style.display = 'block';
        }
        
        const selectedButton = document.querySelector(`[data-tab="${tabName}"]`);
        if (selectedButton) {
            selectedButton.classList.add('active');
        }
        
        if (tabName === 'visitHistory') {
            this.loadVisitHistory();
        }
        
        console.log('📁 เปลี่ยนแท็บ:', tabName);
    }
    
    loadVisitHistory() {
        const container = document.getElementById('visitHistoryContent');
        if (!container) return;
        
        if (!this.currentPatient || !this.currentPatient.visits || this.currentPatient.visits.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 60px; color: #666;">
                    <i class="fas fa-history" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i><br>
                    ไม่พบประวัติการ Visit สำหรับผู้ป่วยนี้
                </div>
            `;
            return;
        }
        
        let html = `
            <div style="margin-bottom: 25px;">
                <h4 style="color: #1a237e;">
                    <i class="fas fa-user"></i> ประวัติการ Visit - ${this.currentPatient.name} (${this.currentPatient.hn})
                </h4>
                <div style="font-size: 0.95rem; color: #666; margin: 10px 0; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                    <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                        <div><strong>อายุ:</strong> ${this.currentPatient.age || '-'} ปี</div>
                        <div><strong>น้ำหนัก:</strong> ${this.currentPatient.weight || '-'} กก.</div>
                        <div><strong>โรคประจำตัว:</strong> ${this.currentPatient.primaryDisease || '-'}</div>
                        <div><strong>เบอร์ติดต่อ:</strong> ${this.currentPatient.phone || '-'}</div>
                    </div>
                </div>
                <div style="font-size: 0.9rem; color: #666; margin: 15px 0;">
                    <i class="fas fa-calendar-alt"></i> พบทั้งหมด ${this.currentPatient.visits.length} ครั้ง
                </div>
            </div>
        `;
        
        const sortedVisits = [...this.currentPatient.visits].sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
        
        sortedVisits.forEach((visit, index) => {
            const inrStatus = this.getINRStatus(visit.inrValue, visit.inrTarget);
            const statusClass = inrStatus === 'low' ? 'inr-low' : inrStatus === 'high' ? 'inr-high' : 'inr-normal';
            const statusText = this.getINRStatusText(inrStatus);
            
            const visitDate = new Date(visit.date);
            const formattedDate = visitDate.toLocaleDateString('th-TH', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                weekday: 'long'
            });
            
            html += `
                <div class="visit-card">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                        <div>
                            <div style="font-weight: bold; color: #1a237e; font-size: 1.1rem;">
                                Visit #${sortedVisits.length - index} - ${formattedDate}
                            </div>
                            ${visit.chiefComplaint ? `
                                <div style="margin-top: 5px; color: #666; font-size: 0.95rem;">
                                    <i class="fas fa-comment-medical"></i> ${visit.chiefComplaint}
                                </div>
                            ` : ''}
                        </div>
                        <span class="inr-badge ${statusClass}">
                            ${statusText} (INR: ${visit.inrValue})
                        </span>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 15px;">
                        <div style="padding: 12px; background: #f8f9fa; border-radius: 8px;">
                            <div style="font-size: 0.9rem; color: #666;">INR</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: ${inrStatus === 'normal' ? '#2e7d32' : inrStatus === 'low' ? '#f57c00' : '#c62828'};">
                                ${visit.inrValue}
                            </div>
                            <div style="font-size: 0.85rem; color: #666;">Target: ${visit.inrTarget}</div>
                        </div>
                        
                        ${visit.chadsScore !== undefined ? `
                        <div style="padding: 12px; background: #e8f4fd; border-radius: 8px;">
                            <div style="font-size: 0.9rem; color: #666;">CHA₂DS₂-VASc</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: #1a237e;">
                                ${visit.chadsScore}
                            </div>
                            <div style="font-size: 0.85rem; color: #666;">Score</div>
                        </div>
                        ` : ''}
                        
                        ${visit.hasbledScore !== undefined ? `
                        <div style="padding: 12px; background: ${visit.hasbledScore >= 3 ? '#f8d7da' : '#fff3cd'}; border-radius: 8px;">
                            <div style="font-size: 0.9rem; color: #666;">HAS-BLED</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: ${visit.hasbledScore >= 3 ? '#c62828' : '#f57c00'};">
                                ${visit.hasbledScore}
                            </div>
                            <div style="font-size: 0.85rem; color: #666;">
                                ${visit.hasbledScore >= 3 ? 'High risk' : 'Low risk'}
                            </div>
                        </div>
                        ` : ''}
                        
                        ${visit.newTWD ? `
                        <div style="padding: 12px; background: #d4edda; border-radius: 8px;">
                            <div style="font-size: 0.9rem; color: #666;">TWD ใหม่</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: #2e7d32;">
                                ${visit.newTWD}
                            </div>
                            <div style="font-size: 0.85rem; color: #666;">${visit.doseChangePercent || ''}</div>
                        </div>
                        ` : ''}
                    </div>
                    
                    ${visit.newRegimen ? `
                    <div style="margin-bottom: 15px; padding: 12px; background: #e8f4fd; border-radius: 8px;">
                        <div style="font-size: 0.9rem; color: #666; margin-bottom: 5px;">
                            <i class="fas fa-prescription"></i> รูปแบบยา
                        </div>
                        <div style="font-weight: 500; font-size: 1.05rem;">${visit.newRegimen}</div>
                        ${visit.notes ? `
                            <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #b6d4fe;">
                                <div style="font-size: 0.9rem; color: #666;">หมายเหตุ:</div>
                                <div style="font-size: 0.95rem;">${visit.notes}</div>
                            </div>
                        ` : ''}
                    </div>
                    ` : ''}
                    
                    ${visit.nextAppointmentDate ? `
                    <div style="margin-bottom: 15px; padding: 12px; background: #fff3cd; border-radius: 8px;">
                        <div style="font-size: 0.9rem; color: #666; margin-bottom: 5px;">
                            <i class="fas fa-calendar-plus"></i> นัดครั้งต่อไป
                        </div>
                        <div style="font-weight: 500;">
                            ${this.formatThaiDate(visit.nextAppointmentDate)}
                            ${visit.appointmentReason ? ` (${this.getAppointmentReasonText(visit.appointmentReason)})` : ''}
                        </div>
                    </div>
                    ` : ''}
                    
                    <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                        <button class="btn btn-sm btn-primary" onclick="app.printVisit(${visit.id})">
                            <i class="fas fa-print"></i> พิมพ์ Visit นี้
                        </button>
                        <button class="btn btn-sm btn-info" onclick="app.loadVisitToForm(${visit.id})">
                            <i class="fas fa-edit"></i> แก้ไข
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="app.deleteVisit(${visit.id})">
                            <i class="fas fa-trash"></i> ลบ Visit
                        </button>
                    </div>
                    
                    <div style="font-size: 0.8rem; color: #999; text-align: right; margin-top: 15px;">
                        บันทึกเมื่อ: ${new Date(visit.recordedAt).toLocaleString('th-TH')}
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        console.log('📋 โหลดประวัติการ Visit:', this.currentPatient.visits.length, 'ครั้ง');
    }
    
    deleteVisit(visitId) {
        if (!this.currentPatient || !confirm('ยืนยันการลบ Visit นี้?')) return;
        
        const visitIndex = this.currentPatient.visits.findIndex(v => v.id == visitId);
        if (visitIndex !== -1) {
            this.currentPatient.visits.splice(visitIndex, 1);
            this.saveData();
            this.loadVisitHistory();
            this.showAlert('ลบ Visit สำเร็จ', 'success');
            console.log('🗑️ ลบ Visit สำเร็จ');
        }
    }
    
    getAppointmentReasonText(reason) {
        const reasons = ClinicalData.appointmentReasons;
        const reasonObj = reasons.find(r => r.value === reason);
        return reasonObj ? reasonObj.label : reason;
    }
    
    formatThaiDate(dateString) {
        if (!dateString) return '-';
        
        const daysOfWeek = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];
        const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 
                       'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        
        const date = new Date(dateString);
        const dayOfWeek = daysOfWeek[date.getDay()];
        const day = date.getDate();
        const month = months[date.getMonth()];
        const year = date.getFullYear() + 543;
        
        return `${dayOfWeek} ${day} ${month} ${year}`;
    }
    
    getINRStatus(inrValue, targetRange) {
        if (!inrValue || !targetRange) return 'unknown';
        
        const inr = parseFloat(inrValue);
        const [low, high] = targetRange.split('-').map(Number);
        
        if (inr < low) return 'low';
        if (inr > high) return 'high';
        return 'normal';
    }
    
    getINRStatusText(status) {
        switch(status) {
            case 'low': return 'ต่ำกว่าเกณฑ์';
            case 'high': return 'สูงกว่าเกณฑ์';
            case 'normal': return 'อยู่ในเกณฑ์';
            default: return 'ไม่ทราบ';
        }
    }
    
    checkINRWarning() {
        const inrValue = document.getElementById('inrValue').value;
        const inr = parseFloat(inrValue);
        if (isNaN(inr)) return;
        
        const inrInput = document.getElementById('inrValue');
        
        if (inr > 5.0) {
            inrInput.style.borderColor = '#c62828';
            inrInput.style.backgroundColor = '#f8d7da';
            this.showAlert('⚠️ INR > 5.0 - วิกฤติ! พิจารณาหยุดยาและให้ Vitamin K', 'danger');
        } else if (inr > 4.0) {
            inrInput.style.borderColor = '#f57c00';
            inrInput.style.backgroundColor = '#fff3cd';
            this.showAlert('⚠️ INR > 4.0 - สูง! พิจารณาหยุดยา 1 dose และลดยา', 'warning');
        } else if (inr < 1.5) {
            inrInput.style.borderColor = '#f57c00';
            inrInput.style.backgroundColor = '#fff3cd';
            this.showAlert('⚠️ INR < 1.5 - ต่ำ! พิจารณาเพิ่มยา', 'warning');
        } else if (inr < 1.0) {
            inrInput.style.borderColor = '#c62828';
            inrInput.style.backgroundColor = '#f8d7da';
            this.showAlert('⚠️ INR < 1.0 - วิกฤติ! เพิ่มยาและพิจารณา loading dose', 'danger');
        } else {
            inrInput.style.borderColor = '';
            inrInput.style.backgroundColor = '';
        }
    }
    
    updateQuickStats() {
        const patientsArray = Array.from(this.patients.values());
        const total = patientsArray.length;
        
        let inRange = 0;
        let todayVisits = 0;
        const today = new Date().toISOString().split('T')[0];
        
        patientsArray.forEach(patient => {
            const lastVisit = patient.visits?.[patient.visits.length - 1];
            if (lastVisit) {
                const inrStatus = this.getINRStatus(lastVisit.inrValue, lastVisit.inrTarget);
                if (inrStatus === 'normal') inRange++;
                
                if (lastVisit.date === today) {
                    todayVisits++;
                }
            }
        });
        
        const inRangePercent = total > 0 ? Math.round((inRange / total) * 100) : 0;
        
        document.getElementById('totalPatients').textContent = total;
        document.getElementById('inRangePercent').textContent = `${inRangePercent}%`;
        document.getElementById('todayVisits').textContent = todayVisits;
        
        console.log('📈 อัปเดตสถิติคลินิก:', { total, inRangePercent, todayVisits });
    }
    
    filterPatients(filterType) {
        const container = document.getElementById('patientsList');
        if (!container) return;
        
        const patientsArray = Array.from(this.patients.values());
        let filtered = [];
        
        switch(filterType) {
            case 'all':
                filtered = patientsArray;
                break;
                
            case 'unstable':
                filtered = patientsArray.filter(patient => {
                    const lastVisit = patient.visits?.[patient.visits.length - 1];
                    if (!lastVisit) return false;
                    
                    const inrStatus = this.getINRStatus(lastVisit.inrValue, lastVisit.inrTarget);
                    return inrStatus === 'low' || inrStatus === 'high';
                });
                break;
        }
        
        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 30px; color: #666;">
                    <i class="fas fa-search" style="font-size: 1.5rem; margin-bottom: 10px;"></i><br>
                    ไม่พบผู้ป่วยที่ตรงกับเงื่อนไข
                </div>
            `;
            return;
        }
        
        let html = '';
        filtered.forEach(patient => {
            const lastVisit = patient.visits?.[patient.visits.length - 1];
            const lastINR = lastVisit ? lastVisit.inrValue : '-';
            const inrStatus = this.getINRStatus(lastINR, lastVisit?.inrTarget);
            const statusClass = inrStatus === 'low' ? 'inr-low' : inrStatus === 'high' ? 'inr-high' : 'inr-normal';
            
            html += `
                <div class="patient-item" onclick="app.selectPatient('${patient.hn}')">
                    <div class="patient-hn">${patient.hn}</div>
                    <div class="patient-name">${patient.name || '-'}</div>
                    <div style="font-size: 0.9rem; color: #666; margin-top: 8px;">
                        INR: <span class="inr-badge ${statusClass}">${lastINR}</span>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
        this.showAlert(`แสดงผู้ป่วย: ${filterType} (${filtered.length} คน)`, 'success');
        console.log('🔍 กรองผู้ป่วย:', filterType, filtered.length, 'คน');
    }
    
    deletePatient() {
        if (!this.currentPatient) {
            this.showAlert('กรุณาเลือกผู้ป่วยก่อน', 'warning');
            return;
        }
        
        if (confirm(`⚠️ แน่ใจหรือไม่ว่าต้องการลบผู้ป่วย ${this.currentPatient.name} (${this.currentPatient.hn})?\n\nข้อมูลทั้งหมดจะหายไปและไม่สามารถกู้คืนได้!`)) {
            this.patients.delete(this.currentPatient.hn);
            this.saveData();
            this.loadPatientsList();
            this.updateQuickStats();
            this.clearForm();
            this.showAlert('ลบผู้ป่วยสำเร็จ', 'success');
            console.log('🗑️ ลบผู้ป่วย:', this.currentPatient.name);
        }
    }
    
    exportData() {
        try {
            const patientsArray = Array.from(this.patients.values());
            const dataStr = JSON.stringify(patientsArray, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            
            const exportFileDefaultName = `warfarin_dss_${new Date().toISOString().split('T')[0]}.json`;
            
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();
            
            this.showAlert('Export ข้อมูลสำเร็จ', 'success');
            console.log('💾 Export ข้อมูลสำเร็จ');
        } catch (error) {
            this.showAlert('เกิดข้อผิดพลาดในการ Export', 'danger');
        }
    }
    
    backupData() {
        if (this.saveData()) {
            this.showAlert('สำรองข้อมูลเรียบร้อยแล้ว', 'success');
            console.log('💾 สำรองข้อมูลสำเร็จ');
        }
    }
    
    clearMedicationForm() {
        document.getElementById('currentRegimen').value = '';
        document.getElementById('currentTWD').value = '';
        document.getElementById('newRegimen').value = '';
        document.getElementById('newTWD').value = '';
        document.getElementById('doseChangePercent').value = '';
        document.getElementById('medicationNotes').value = '';
        const schedule = document.getElementById('medicationSchedule');
        if (schedule) schedule.style.display = 'none';
        
        const recommendation = document.getElementById('inrRecommendation');
        if (recommendation) {
            recommendation.innerHTML = `
                <div style="font-size: 1.1rem; color: #666;">
                    กรอก INR และ Target INR เพื่อดูคำแนะนำ
                </div>
            `;
        }
        
        console.log('🔄 ล้างฟอร์มจ่ายยา');
    }
    
    loadVisitToForm(visitId) {
        if (!this.currentPatient) return;
        
        const visit = this.currentPatient.visits.find(v => v.id == visitId);
        if (!visit) return;
        
        document.getElementById('visitDate').value = visit.date;
        document.getElementById('inrValue').value = visit.inrValue;
        document.getElementById('previousINR').value = visit.previousINR || '';
        document.getElementById('inrTarget').value = visit.inrTarget;
        document.getElementById('chiefComplaint').value = visit.chiefComplaint || '';
        
        if (visit.currentRegimen) {
            document.getElementById('currentRegimen').value = visit.currentRegimen;
            this.calculateTWD('current');
        }
        
        if (visit.newRegimen) {
            document.getElementById('newRegimen').value = visit.newRegimen;
            this.calculateTWD('new');
            this.generateMedicationSchedule();
        }
        
        document.getElementById('nextAppointmentDate').value = visit.nextAppointmentDate || '';
        document.getElementById('appointmentReason').value = visit.appointmentReason || 'routine';
        document.getElementById('medicationNotes').value = visit.notes || '';
        
        this.switchTab('patientForm');
        this.showAlert('โหลดข้อมูล Visit สำเร็จ', 'success');
        console.log('📥 โหลดข้อมูล Visit สำเร็จ');
    }
    
    // ============================================
    // เครื่องมือทางคลินิก
    // ============================================
    
    drugInteractionChecker() {
        const interactions = ClinicalData.drugInteractions;

        let html = `
            <div style="padding: 25px; font-family: 'Segoe UI', 'Kanit', sans-serif;">
                <h3 style="color: #1a237e; margin-bottom: 20px; border-bottom: 2px solid #1a237e; padding-bottom: 10px;">
                    <i class="fas fa-pills"></i> ตรวจสอบปฏิกิริยาระหว่างยา
                </h3>
                
                <div style="margin-bottom: 25px;">
                    <div class="form-group">
                        <label>ค้นหายาที่ต้องการตรวจสอบ:</label>
                        <input type="text" id="drugSearch" class="form-control" placeholder="พิมพ์ชื่อยา..." 
                               style="margin-bottom: 15px;">
                    </div>
                    
                    <div style="background: #f0f7ff; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                        <strong><i class="fas fa-info-circle"></i> คำแนะนำทั่วไป:</strong>
                        <ul style="margin: 10px 0 0 20px; font-size: 0.95rem;">
                            <li>เมื่อเริ่มยาใหม่ที่มีปฏิกิริยากับ warfarin ควรตรวจ INR ภายใน 3-5 วัน</li>
                            <li>เมื่อหยุดยาที่มีปฏิกิริยา ตรวจ INR ภายใน 1 สัปดาห์</li>
                            <li>แจ้งแพทย์ทุกครั้งที่ได้รับยาใหม่</li>
                        </ul>
                    </div>
                </div>
                
                <div style="max-height: 500px; overflow-y: auto;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
                        <thead>
                            <tr style="background: #1a237e; color: white;">
                                <th style="padding: 12px; text-align: left; width: 25%;">ชื่อยา/สาร</th>
                                <th style="padding: 12px; text-align: left; width: 25%;">ผลต่อ INR</th>
                                <th style="padding: 12px; text-align: left; width: 25%;">การจัดการ</th>
                                <th style="padding: 12px; text-align: left; width: 25%;">ระดับความรุนแรง</th>
                            </tr>
                        </thead>
                        <tbody id="interactionList">
        `;

        interactions.forEach((interaction, index) => {
            const severityColor = interaction.severity === 'สูง' ? '#c62828' : 
                                interaction.severity === 'ปานกลาง' ? '#f57c00' : '#2e7d32';
            
            html += `
                <tr style="border-bottom: 1px solid #e0e0e0; background: ${index % 2 === 0 ? '#fff' : '#f9f9f9'};">
                    <td style="padding: 12px; font-weight: 500;">${interaction.drug}</td>
                    <td style="padding: 12px;">${interaction.effect}</td>
                    <td style="padding: 12px;">${interaction.action}</td>
                    <td style="padding: 12px;">
                        <span style="color: ${severityColor}; font-weight: bold;">
                            ${interaction.severity}
                        </span>
                    </td>
                </tr>
            `;
        });

        html += `
                        </tbody>
                    </table>
                </div>
                
                <div style="margin-top: 30px; padding: 20px; background: #fff3cd; border-radius: 8px; border-left: 4px solid #f57c00;">
                    <strong><i class="fas fa-exclamation-triangle"></i> ข้อควรระวัง:</strong>
                    <p style="margin: 10px 0 0 0; font-size: 0.95rem;">
                        ตารางนี้เป็นแนวทางทั่วไปเท่านั้น การจัดการจริงควรพิจารณาตามปัจจัยผู้ป่วยแต่ละราย 
                        และควรปรึกษาแพทย์หรือเภสัชกรก่อนปรับขนาดยา
                    </p>
                </div>
                
                <div style="margin-top: 25px; text-align: center;">
                    <button onclick="this.closest('.modal').remove()" 
                            class="btn btn-primary" 
                            style="padding: 12px 30px; font-size: 1rem;">
                        <i class="fas fa-times"></i> ปิดหน้าต่าง
                    </button>
                </div>
            </div>
        `;

        const modal = this.createModal(html, 'ตรวจสอบปฏิกิริยาระหว่างยา');
        
        setTimeout(() => {
            const searchInput = modal.querySelector('#drugSearch');
            const rows = modal.querySelectorAll('#interactionList tr');
            
            if (searchInput) {
                searchInput.addEventListener('input', function() {
                    const searchTerm = this.value.toLowerCase();
                    
                    rows.forEach(row => {
                        const drugName = row.cells[0].textContent.toLowerCase();
                        if (drugName.includes(searchTerm)) {
                            row.style.display = '';
                        } else {
                            row.style.display = 'none';
                        }
                    });
                });
            }
        }, 100);
        
        console.log('💊 เปิดเครื่องมือตรวจสอบปฏิกิริยาระหว่างยา');
    }
    
    foodInteractionGuide() {
        const foods = ClinicalData.vitaminKFoods;

        let html = `
            <div style="padding: 25px; font-family: 'Segoe UI', 'Kanit', sans-serif;">
                <h3 style="color: #1a237e; margin-bottom: 20px; border-bottom: 2px solid #1a237e; padding-bottom: 10px;">
                    <i class="fas fa-utensils"></i> อาหารที่มีวิตามิน K
                </h3>
                
                <div style="background: #e8f5e9; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
                    <h4 style="color: #2e7d32; margin-top: 0;">
                        <i class="fas fa-lightbulb"></i> หลักการสำคัญในการบริโภคอาหาร
                    </h4>
                    <ul style="margin: 10px 0 0 20px;">
                        <li><strong>ไม่ต้องหลีกเลี่ยง</strong> แต่ควรบริโภคในปริมาณที่สม่ำเสมอ</li>
                        <li>หลีกเลี่ยงการเปลี่ยนแปลงปริมาณอาหารอย่างกะทันหัน</li>
                        <li>ถ้าต้องการเปลี่ยนแปลงนิสัยการกิน ควรแจ้งแพทย์เพื่อปรับยา</li>
                        <li>อาหารที่มีวิตามิน K สูงมาก ควรบริโภคในปริมาณคงที่</li>
                    </ul>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
        `;

        foods.forEach(food => {
            const color = food.vitK === 'สูงมาก' ? '#c62828' : 
                         food.vitK === 'สูง' ? '#f57c00' : 
                         food.vitK === 'ปานกลาง' ? '#ff9800' : '#2e7d32';
            
            html += `
                <div style="border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <div style="background: ${color}; color: white; padding: 15px; font-weight: bold;">
                        ${food.category}
                        <span style="float: right; background: rgba(255,255,255,0.2); padding: 2px 10px; border-radius: 12px; font-size: 0.9rem;">
                            วิตามิน K: ${food.vitK}
                        </span>
                    </div>
                    <div style="padding: 15px;">
                        <div style="margin-bottom: 10px; font-size: 0.95rem;">
                            <strong>ตัวอย่างอาหาร:</strong>
                        </div>
                        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            ${food.items.map(item => `
                                <span style="background: #f5f5f5; padding: 5px 12px; border-radius: 15px; font-size: 0.9rem;">
                                    ${item}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        });

        html += `
                </div>
                
                <div style="margin-top: 30px; padding: 20px; background: #e3f2fd; border-radius: 8px;">
                    <h4 style="color: #1565c0; margin-top: 0;">
                        <i class="fas fa-tips"></i> คำแนะนำในการปรุงอาหาร
                    </h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin-top: 15px;">
                        <div style="padding: 12px; background: white; border-radius: 6px;">
                            <strong>ต้ม:</strong> วิตามิน K ลดลง 10-20%
                        </div>
                        <div style="padding: 12px; background: white; border-radius: 6px;">
                            <strong>นึ่ง:</strong> วิตามิน K ลดลง 5-10%
                        </div>
                        <div style="padding: 12px; background: white; border-radius: 6px;">
                            <strong>ผัด:</strong> วิตามิน K ลดลงน้อยที่สุด
                        </div>
                        <div style="padding: 12px; background: white; border-radius: 6px;">
                            <strong>ดิบ:</strong> ได้วิตามิน K เต็มที่
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 25px; text-align: center;">
                    <button onclick="this.closest('.modal').remove()" 
                            class="btn btn-primary" 
                            style="padding: 12px 30px; font-size: 1rem;">
                        <i class="fas fa-times"></i> ปิดหน้าต่าง
                    </button>
                </div>
            </div>
        `;

        this.createModal(html, 'อาหารที่มีวิตามิน K');
        console.log('🥦 เปิดเครื่องมืออาหารที่มีวิตามิน K');
    }
    
    ttrCalculator() {
        if (!this.currentPatient || !this.currentPatient.visits || this.currentPatient.visits.length < 2) {
            this.showAlert('ต้องการข้อมูล Visit อย่างน้อย 2 ครั้ง เพื่อคำนวณ TTR', 'warning');
            return;
        }
        
        const visits = [...this.currentPatient.visits].sort((a, b) => new Date(a.date) - new Date(b.date));
        let inRangeDays = 0;
        let totalDays = 0;
        
        for (let i = 1; i < visits.length; i++) {
            const current = visits[i];
            const previous = visits[i-1];
            
            const currentDate = new Date(current.date);
            const previousDate = new Date(previous.date);
            const daysBetween = Math.round((currentDate - previousDate) / (1000 * 60 * 60 * 24));
            
            const [low, high] = current.inrTarget.split('-').map(Number);
            const inr = parseFloat(current.inrValue);
            
            if (inr >= low && inr <= high) {
                inRangeDays += daysBetween;
            }
            
            totalDays += daysBetween;
        }
        
        const ttrPercentage = totalDays > 0 ? Math.round((inRangeDays / totalDays) * 100) : 0;
        
        let evaluation = '';
        let color = '';
        
        if (ttrPercentage >= 70) {
            evaluation = 'ดีเยี่ยม';
            color = '#2e7d32';
        } else if (ttrPercentage >= 60) {
            evaluation = 'ดี';
            color = '#4caf50';
        } else if (ttrPercentage >= 50) {
            evaluation = 'ปานกลาง';
            color = '#ff9800';
        } else {
            evaluation = 'ต้องปรับปรุง';
            color = '#c62828';
        }
        
        const html = `
            <div style="padding: 25px; font-family: 'Segoe UI', 'Kanit', sans-serif;">
                <h3 style="color: #1a237e; margin-bottom: 20px; border-bottom: 2px solid #1a237e; padding-bottom: 10px;">
                    <i class="fas fa-chart-line"></i> คำนวณ Time in Therapeutic Range (TTR)
                </h3>
                
                <div style="text-align: center; margin: 30px 0;">
                    <div style="font-size: 3rem; font-weight: bold; color: ${color}; margin: 20px 0;">
                        ${ttrPercentage}%
                    </div>
                    <div style="font-size: 1.5rem; color: ${color}; font-weight: bold; margin-bottom: 20px;">
                        ${evaluation}
                    </div>
                    
                    <div style="width: 200px; height: 200px; margin: 0 auto; position: relative;">
                        <div id="ttrChart" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                            <div style="text-align: center; font-size: 1.5rem; color: ${color}; font-weight: bold;">${ttrPercentage}%</div>
                        </div>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 30px 0;">
                    <div style="padding: 20px; background: #f5f5f5; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: bold; color: #1a237e;">
                            ${inRangeDays}
                        </div>
                        <div style="color: #666;">วันในเกณฑ์ INR</div>
                    </div>
                    
                    <div style="padding: 20px; background: #f5f5f5; border-radius: 8px; text-align: center;">
                        <div style="font-size: 2rem; font-weight: bold; color: #1a237e;">
                            ${totalDays}
                        </div>
                        <div style="color: #666;">วันทั้งหมดที่ติดตาม</div>
                    </div>
                </div>
                
                <div style="margin-top: 30px; padding: 20px; background: #e8f4fd; border-radius: 8px;">
                    <h4 style="color: #1565c0; margin-top: 0;">
                        <i class="fas fa-bullseye"></i> เป้าหมาย TTR
                    </h4>
                    <ul style="margin: 10px 0 0 20px;">
                        <li><strong>≥70%:</strong> ดีเยี่ยม - รักษาระดับนี้ไว้</li>
                        <li><strong>60-69%:</strong> ดี - พยายามปรับปรุงสู่ระดับดีเยี่ยม</li>
                        <li><strong>50-59%:</strong> ปานกลาง - ต้องการปรับปรุง</li>
                        <li><strong>&lt;50%:</strong> ต้องปรับปรุง - พิจารณาเปลี่ยนวิธีการรักษา</li>
                    </ul>
                </div>
                
                <div style="margin-top: 25px; text-align: center;">
                    <button onclick="this.closest('.modal').remove()" 
                            class="btn btn-primary" 
                            style="padding: 12px 30px; font-size: 1rem;">
                        <i class="fas fa-times"></i> ปิดหน้าต่าง
                    </button>
                </div>
            </div>
        `;
        
        const modal = this.createModal(html, 'คำนวณ TTR');
        console.log('📈 เปิดเครื่องมือคำนวณ TTR:', ttrPercentage, '%');
    }
    
    emergencyManagement() {
        const emergencies = ClinicalData.emergencyManagement;
        
        const html = `
            <div style="padding: 25px; font-family: 'Segoe UI', 'Kanit', sans-serif; max-width: 800px;">
                <h3 style="color: #c62828; margin-bottom: 20px; border-bottom: 2px solid #c62828; padding-bottom: 10px;">
                    <i class="fas fa-ambulance"></i> จัดการกรณีฉุกเฉินในผู้ป่วย Warfarin
                </h3>
                
                <div style="margin-bottom: 30px;">
                    <h4 style="color: #c62828; background: #ffebee; padding: 12px; border-radius: 6px;">
                        <i class="fas fa-exclamation-triangle"></i> INR สูงมาก (>10) หรือมีเลือดออก
                    </h4>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 0.95rem;">
                        <tr style="background: #ffebee;">
                            <th style="padding: 12px; border: 1px solid #ffcdd2; width: 40%;">การรักษา</th>
                            <th style="padding: 12px; border: 1px solid #ffcdd2; width: 30%;">ขนาด</th>
                            <th style="padding: 12px; border: 1px solid #ffcdd2; width: 30%;">หมายเหตุ</th>
                        </tr>
                        ${emergencies.filter(e => e.condition.includes('INR > 10')).map(e => `
                            <tr>
                                <td style="padding: 12px; border: 1px solid #ffcdd2; font-weight: bold;">${e.treatment}</td>
                                <td style="padding: 12px; border: 1px solid #ffcdd2;">${e.dose}</td>
                                <td style="padding: 12px; border: 1px solid #ffcdd2;">${e.notes}</td>
                            </tr>
                        `).join('')}
                    </table>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h4 style="color: #f57c00; background: #fff3e0; padding: 12px; border-radius: 6px;">
                        <i class="fas fa-exclamation-circle"></i> INR 5-10 (ไม่มีเลือดออก)
                    </h4>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 0.95rem;">
                        <tr style="background: #fff3e0;">
                            <th style="padding: 12px; border: 1px solid #ffe0b2; width: 40%;">INR</th>
                            <th style="padding: 12px; border: 1px solid #ffe0b2; width: 60%;">การจัดการ</th>
                        </tr>
                        ${emergencies.filter(e => e.condition.includes('INR 5-9') || e.condition.includes('INR > 9')).map(e => `
                            <tr>
                                <td style="padding: 12px; border: 1px solid #ffe0b2;">${e.condition}</td>
                                <td style="padding: 12px; border: 1px solid #ffe0b2;">
                                    ${e.treatment} ${e.dose ? `(${e.dose})` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </table>
                </div>
                
                <div style="margin-top: 30px; padding: 20px; background: #f5f5f5; border-radius: 8px;">
                    <h5 style="margin-top: 0; color: #666;">
                        <i class="fas fa-phone-alt"></i> ติดต่อหน่วยงานฉุกเฉิน
                    </h5>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 15px;">
                        <div style="padding: 15px; background: white; border-radius: 6px; text-align: center;">
                            <div style="font-weight: bold; color: #c62828; font-size: 1.2rem;">1669</div>
                            <div style="font-size: 0.9rem;">ศูนย์นเรนทร</div>
                        </div>
                        <div style="padding: 15px; background: white; border-radius: 6px; text-align: center;">
                            <div style="font-weight: bold; color: #c62828; font-size: 1.2rem;">191</div>
                            <div style="font-size: 0.9rem;">หน่วยแพทย์กู้ชีพ</div>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 25px; text-align: center;">
                    <button onclick="this.closest('.modal').remove()" 
                            class="btn btn-primary" 
                            style="padding: 12px 30px; font-size: 1rem;">
                        <i class="fas fa-times"></i> ปิดหน้าต่าง
                    </button>
                </div>
            </div>
        `;
        
        this.createModal(html, 'จัดการกรณีฉุกเฉิน');
        console.log('🚑 เปิดเครื่องมือจัดการกรณีฉุกเฉิน');
    }
    
    inrManagementProtocol() {
        const protocols = ClinicalData.inrProtocols;
        
        const html = `
            <div style="padding: 20px; max-width: 800px;">
                <h3 style="color: #1a237e; margin-bottom: 20px;">แนวทางจัดการ INR ตาม AHA/ACC</h3>
                
                ${protocols.map(protocol => `
                    <div style="margin-bottom: 20px;">
                        <h4 style="color: ${protocol.inrRange.includes('> 5.0') ? '#c62828' : 
                                          protocol.inrRange.includes('4.0-5.0') ? '#f57c00' : 
                                          protocol.inrRange.includes('2.0-3.0') ? '#2e7d32' : 
                                          protocol.inrRange.includes('< 1.5') ? '#ff9800' : '#c62828'}">
                            ${protocol.inrRange}
                        </h4>
                        <ul>
                            <li>${protocol.action}</li>
                            <li>${protocol.monitoring}</li>
                        </ul>
                    </div>
                `).join('')}
                
                <div style="margin-top: 30px; padding: 15px; background: #f0f7ff; border-radius: 8px;">
                    <strong>หมายเหตุ:</strong> แนวทางนี้เป็นคำแนะนำทั่วไป ควรพิจารณาตาม clinical context และปัจจัยเสี่ยงของผู้ป่วยแต่ละราย
                </div>
            </div>
        `;
        
        this.createModal(html, 'แนวทางจัดการ INR');
        console.log('📋 เปิดแนวทางจัดการ INR');
    }
    
    generateClinicReport() {
        const patientsArray = Array.from(this.patients.values());
        const totalPatients = patientsArray.length;
        
        if (totalPatients === 0) {
            this.showAlert('ไม่มีข้อมูลผู้ป่วยสำหรับสร้างรายงาน', 'warning');
            return;
        }
        
        let totalVisits = 0;
        let inRangeCount = 0;
        let unstableCount = 0;
        const diseaseCount = {};
        const ageGroups = { '<65': 0, '65-74': 0, '≥75': 0 };
        
        patientsArray.forEach(patient => {
            totalVisits += patient.visits?.length || 0;
            
            const lastVisit = patient.visits?.[patient.visits.length - 1];
            if (lastVisit) {
                const inrStatus = this.getINRStatus(lastVisit.inrValue, lastVisit.inrTarget);
                if (inrStatus === 'normal') inRangeCount++;
                if (inrStatus === 'low' || inrStatus === 'high') unstableCount++;
            }
            
            if (patient.primaryDisease) {
                diseaseCount[patient.primaryDisease] = (diseaseCount[patient.primaryDisease] || 0) + 1;
            }
            
            if (patient.age) {
                if (patient.age < 65) ageGroups['<65']++;
                else if (patient.age <= 74) ageGroups['65-74']++;
                else ageGroups['≥75']++;
            }
        });
        
        const inRangePercent = totalPatients > 0 ? Math.round((inRangeCount / totalPatients) * 100) : 0;
        
        const html = `
            <div style="padding: 25px; font-family: 'Segoe UI', 'Kanit', sans-serif; max-width: 1000px;">
                <h2 style="color: #1a237e; margin-bottom: 5px; text-align: center;">
                    รายงานสรุปผลการดำเนินงานคลินิก Warfarin
                </h2>
                <div style="text-align: center; color: #666; margin-bottom: 30px; border-bottom: 2px solid #1a237e; padding-bottom: 20px;">
                    โรงพยาบาลชำนิ จังหวัดบุรีรัมย์<br>
                    วันที่พิมพ์: ${new Date().toLocaleDateString('th-TH')}
                </div>
                
                <!-- สรุปภาพรวม -->
                <div style="margin-bottom: 40px;">
                    <h3 style="color: #1a237e; margin-bottom: 20px;">
                        <i class="fas fa-chart-pie"></i> สรุปภาพรวมคลินิก
                    </h3>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
                        <div style="padding: 20px; background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%); color: white; border-radius: 8px; text-align: center;">
                            <div style="font-size: 2.5rem; font-weight: bold;">${totalPatients}</div>
                            <div>ผู้ป่วยทั้งหมด</div>
                        </div>
                        <div style="padding: 20px; background: linear-gradient(135deg, #2e7d32 0%, #4caf50 100%); color: white; border-radius: 8px; text-align: center;">
                            <div style="font-size: 2.5rem; font-weight: bold;">${inRangePercent}%</div>
                            <div>INR ในเกณฑ์</div>
                        </div>
                        <div style="padding: 20px; background: linear-gradient(135deg, #f57c00 0%, #ff9800 100%); color: white; border-radius: 8px; text-align: center;">
                            <div style="font-size: 2.5rem; font-weight: bold;">${totalVisits}</div>
                            <div>Visit ทั้งหมด</div>
                        </div>
                        <div style="padding: 20px; background: linear-gradient(135deg, #1565c0 0%, #42a5f5 100%); color: white; border-radius: 8px; text-align: center;">
                            <div style="font-size: 2.5rem; font-weight: bold;">${unstableCount}</div>
                            <div>ผู้ป่วยนอกเกณฑ์</div>
                        </div>
                    </div>
                </div>
                
                <!-- ข้อเสนอแนะ -->
                <div style="margin-bottom: 30px; padding: 20px; background: #e8f4fd; border-radius: 8px;">
                    <h4 style="color: #1565c0; margin-top: 0;">
                        <i class="fas fa-lightbulb"></i> ข้อเสนอแนะสำหรับคลินิก
                    </h4>
                    <ul style="margin: 10px 0 0 20px;">
                        ${inRangePercent < 60 ? '<li>เพิ่มความถี่การติดตามผู้ป่วยที่มี INR นอกเกณฑ์</li>' : ''}
                        ${unstableCount > totalPatients * 0.3 ? '<li>ทบทวนโปรโตคอลการปรับยา warfarin</li>' : ''}
                        ${ageGroups['≥75'] > 0 ? `<li>ผู้ป่วยอายุ ≥75 ปีมี ${ageGroups['≥75']} คน ควรพิจารณาติดตามใกล้ชิด</li>` : ''}
                        <li>ดำเนินการตามแนวทาง AHA/ACC และสมาคมโรคทรวงอกแห่งประเทศไทยอย่างเคร่งครัด</li>
                    </ul>
                </div>
                
                <!-- Footer -->
                <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666; font-size: 0.9rem;">
                    รายงานนี้สร้างโดย Warfarin Clinic Decision Support System v4.0<br>
                    ตามแนวทาง AHA และสมาคมโรคทรวงอกแห่งประเทศไทย
                </div>
                
                <!-- ปุ่มดำเนินการ -->
                <div style="margin-top: 30px; text-align: center;">
                    <button onclick="window.print()" class="btn btn-primary" style="margin-right: 15px; padding: 12px 30px;">
                        <i class="fas fa-print"></i> พิมพ์รายงาน
                    </button>
                    <button onclick="this.closest('.modal').remove()" class="btn btn-secondary" style="padding: 12px 30px;">
                        <i class="fas fa-times"></i> ปิดหน้าต่าง
                    </button>
                </div>
            </div>
        `;
        
        this.createModal(html, 'รายงานสรุปคลินิก Warfarin');
        console.log('📄 สร้างรายงานคลินิกสำเร็จ');
    }
    
    bulkDataImport() {
        this.showAlert('ฟีเจอร์นำเข้าข้อมูลกลุ่ม จะเปิดให้บริการเร็วๆ นี้', 'info');
        console.log('📥 ฟีเจอร์นำเข้าข้อมูลกลุ่ม');
    }
    
    exportToExcel() {
        try {
            const patientsArray = Array.from(this.patients.values());
            
            let csvContent = "HN,ชื่อ-สกุล,อายุ,น้ำหนัก,โรคประจำตัว,เบอร์โทร,Visit ล่าสุด,INR,Target,สถานะ INR\n";
            
            patientsArray.forEach(patient => {
                const lastVisit = patient.visits?.[patient.visits.length - 1];
                const inrStatus = this.getINRStatus(lastVisit?.inrValue, lastVisit?.inrTarget);
                const statusText = this.getINRStatusText(inrStatus);
                
                const row = [
                    patient.hn,
                    patient.name || '',
                    patient.age || '',
                    patient.weight || '',
                    patient.primaryDisease || '',
                    patient.phone || '',
                    lastVisit?.date || '',
                    lastVisit?.inrValue || '',
                    lastVisit?.inrTarget || '',
                    statusText
                ].map(field => `"${field}"`).join(',');
                
                csvContent += row + '\n';
            });
            
            const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            link.setAttribute('href', url);
            link.setAttribute('download', `warfarin_clinic_${new Date().toISOString().split('T')[0]}.csv`);
            link.click();
            
            this.showAlert('Export ข้อมูลเป็น Excel สำเร็จ', 'success');
            console.log('💾 Export ข้อมูลเป็น Excel สำเร็จ');
        } catch (error) {
            console.error('Error exporting to Excel:', error);
            this.showAlert('เกิดข้อผิดพลาดในการ Export', 'danger');
        }
    }
    
    dataAnalysis() {
        this.showAlert('ฟีเจอร์วิเคราะห์ข้อมูล จะเปิดให้บริการเร็วๆ นี้', 'info');
        console.log('📊 ฟีเจอร์วิเคราะห์ข้อมูล');
    }
    
    clearAllData() {
        if (confirm('⚠️ แน่ใจหรือไม่ว่าต้องการล้างข้อมูลทั้งหมด?\n\nข้อมูลผู้ป่วยทั้งหมดจะหายไปและไม่สามารถกู้คืนได้!')) {
            localStorage.removeItem(this.STORAGE_KEY);
            this.patients.clear();
            this.loadPatientsList();
            this.updateQuickStats();
            this.clearForm();
            this.showAlert('ล้างข้อมูลทั้งหมดสำเร็จ', 'success');
            console.log('🗑️ ล้างข้อมูลทั้งหมดสำเร็จ');
        }
    }
    
    createModal(content, title = '') {
        const modalHTML = `
            <div class="modal" style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
            ">
                <div style="
                    background: white;
                    border-radius: 12px;
                    width: 90%;
                    max-width: 1000px;
                    max-height: 90vh;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    animation: slideUp 0.3s ease;
                ">
                    ${title ? `
                    <div style="
                        background: linear-gradient(to right, #1a237e, #1565c0);
                        color: white;
                        padding: 20px 25px;
                        font-size: 1.2rem;
                        font-weight: bold;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                    ">
                        <span>${title}</span>
                        <button onclick="this.closest('.modal').remove()" 
                                style="
                                    background: none;
                                    border: none;
                                    color: white;
                                    font-size: 1.5rem;
                                    cursor: pointer;
                                    padding: 0;
                                ">
                            ×
                        </button>
                    </div>
                    ` : ''}
                    
                    <div style="max-height: calc(90vh - ${title ? '80px' : '0px'}); overflow-y: auto;">
                        ${content}
                    </div>
                </div>
            </div>
        `;
        
        const modalDiv = document.createElement('div');
        modalDiv.innerHTML = modalHTML;
        document.body.appendChild(modalDiv.firstElementChild);
        
        return modalDiv.firstElementChild;
    }
    
    // ฟังก์ชันสำหรับพิมพ์
    printPatientSummary() {
        if (!this.currentPatient) {
            this.showAlert('กรุณาเลือกผู้ป่วยก่อน', 'warning');
            return;
        }
        
        const patient = this.currentPatient;
        const lastVisit = patient.visits?.[patient.visits.length - 1];
        
        if (!lastVisit) {
            this.showAlert('ไม่พบข้อมูล Visit สำหรับผู้ป่วยนี้', 'warning');
            return;
        }
        
        this.printSingleVisit(lastVisit);
    }
    
    printVisit(visitId) {
        if (!this.currentPatient) {
            this.showAlert('กรุณาเลือกผู้ป่วยก่อน', 'warning');
            return;
        }
        
        const visit = this.currentPatient.visits.find(v => v.id == visitId);
        if (!visit) {
            this.showAlert('ไม่พบข้อมูล Visit', 'warning');
            return;
        }
        
        this.printSingleVisit(visit);
    }
    
    printSingleVisit(visit) {
        const patient = this.currentPatient;
        const inrStatus = this.getINRStatus(visit.inrValue, visit.inrTarget);
        
        // คำนวณจำนวนเม็ดที่ต้องจ่ายถึงนัด
        const today = new Date(visit.date);
        const nextDate = new Date(visit.nextAppointmentDate);
        const daysUntilNext = Math.max(0, Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24)));
        
        // สร้าง medication schedule
        let scheduleHTML = '';
        let totalTablets = 0;
        if (visit.newRegimen) {
            const regimen = ClinicalData.findRegimenByCode(visit.newRegimen);
            if (regimen) {
                const schedule = regimen.doses;
                const totalWeeklyDose = parseInt(regimen.twd);
                
                // คำนวณ mg/วัน
                const mgPerDay = totalWeeklyDose / 7;
                
                // คำนวณจำนวนเม็ดทั้งหมดที่ต้องจ่าย
                const totalMg = mgPerDay * daysUntilNext;
                totalTablets = Math.ceil(totalMg / 2) + 1;
                
                const days = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อาทิตย์'];
                
                days.forEach((day, index) => {
                    const dose = schedule[index] || 0;
                    scheduleHTML += `
                        <td style="padding: 1.5mm; border: 0.5px solid #333; text-align: center; ${dose !== 0 ? 'background: #d4edda; font-weight: bold;' : ''}">
                            ${dose !== 0 ? dose : 'หยุด'}
                        </td>
                    `;
                });
            }
        }
        
        const html = `
            <div style="font-family: 'TH Sarabun New', 'Kanit', sans-serif; padding: 5mm; font-size: 11pt; line-height: 1.2; width: 190mm; min-height: 287mm;">
                <!-- Header -->
                <div style="text-align: center; margin-bottom: 4mm; border-bottom: 1px solid #1a237e; padding-bottom: 2.5mm;">
                    <div style="font-size: 13pt; font-weight: bold; color: #1a237e; margin-bottom: 1mm;">
                        เอกสารบันทึกการ Visit คลินิก Warfarin
                    </div>
                    <div style="font-size: 11pt; font-weight: bold; margin-bottom: 1mm;">โรงพยาบาลชำนิ จังหวัดบุรีรัมย์</div>
                    <div style="font-size: 9pt; color: #666;">คลินิก Warfarin - Decision Support System v4.0</div>
                </div>
                
                <!-- Patient Info -->
                <div style="margin-bottom: 4mm;">
                    <div style="font-size: 12pt; font-weight: bold; color: #1a237e; margin-bottom: 2mm;">
                        ข้อมูลผู้ป่วย
                    </div>
                    <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 12%;"><strong>HN:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 28%;">${patient.hn}</td>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 12%;"><strong>อายุ:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${patient.age || '-'} ปี</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>ชื่อ-สกุล:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;" colspan="3">${patient.name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>น้ำหนัก:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${patient.weight || '-'} กก.</td>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>โรคประจำตัว:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${patient.primaryDisease || '-'}</td>
                        </tr>
                    </table>
                </div>
                
                <!-- Visit Info -->
                <div style="margin-bottom: 4mm;">
                    <div style="font-size: 12pt; font-weight: bold; color: #1a237e; margin-bottom: 2mm;">
                        ข้อมูลการ Visit วันที่ ${this.formatThaiDate(visit.date)}
                    </div>
                    <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 20%;"><strong>INR ก่อนหน้า:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 20%;">${visit.previousINR || '-'}</td>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 20%;"><strong>Target INR:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${visit.inrTarget}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>INR ปัจจุบัน:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333; font-weight: bold; color: ${inrStatus === 'normal' ? 'green' : inrStatus === 'low' ? 'orange' : 'red'};">${visit.inrValue}</td>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>สถานะ INR:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333; font-weight: bold;">${this.getINRStatusText(inrStatus)}</td>
                        </tr>
                    </table>
                    ${visit.chiefComplaint ? `
                        <div style="margin-top: 2mm; padding: 2mm; background: #f8f9fa; border-radius: 1px; font-size: 10pt;">
                            <strong>อาการสำคัญ:</strong> ${visit.chiefComplaint}
                        </div>
                    ` : ''}
                </div>
                
                <!-- Risk Assessment -->
                <div style="margin-bottom: 4mm;">
                    <div style="font-size: 12pt; font-weight: bold; color: #1a237e; margin-bottom: 2mm;">
                        การประเมินความเสี่ยง
                    </div>
                    <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 50%;">
                                <strong>CHA₂DS₂-VASc Score:</strong> ${visit.chadsScore || 0}
                                <div style="font-size: 9pt; color: #666; margin-top: 0.5mm;">
                                    ${visit.chadsScore === 0 ? 'ไม่ต้องให้ยา' : visit.chadsScore === 1 ? 'พิจารณาให้ยา' : 'แนะนำให้ยา'}
                                </div>
                            </td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">
                                <strong>HAS-BLED Score:</strong> ${visit.hasbledScore || 0}
                                <div style="font-size: 9pt; color: #666; margin-top: 0.5mm;">
                                    ${visit.hasbledScore >= 3 ? 'ความเสี่ยงเลือดออกสูง' : 'ความเสี่ยงเลือดออกต่ำ'}
                                </div>
                            </td>
                        </tr>
                    </table>
                </div>
                
                <!-- Treatment Plan -->
                <div style="margin-bottom: 4mm;">
                    <div style="font-size: 12pt; font-weight: bold; color: #1a237e; margin-bottom: 2mm;">
                        แผนการรักษา
                    </div>
                    <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 20%;"><strong>รูปแบบยา:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${visit.newRegimen || '-'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>TWD:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${visit.newTWD || '-'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>% การเปลี่ยนแปลง:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${visit.doseChangePercent || '-'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>จำนวนจ่ายถึงนัด:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">
                                ${totalTablets > 0 ? 
                                    `${totalTablets} เม็ด (${daysUntilNext} วัน)` 
                                    : '-'}
                            </td>
                        </tr>
                    </table>
                    
                    ${scheduleHTML ? `
                    <div style="margin-top: 3mm;">
                        <div style="font-weight: bold; margin-bottom: 2mm; font-size: 11pt;">ตารางการกินยา (เม็ด/วัน)</div>
                        <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                            <tr>
                                ${['จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อาทิตย์'].map(day => 
                                    `<th style="padding: 1.5mm; border: 0.5px solid #333; text-align: center; background: #f0f0f0; font-size: 10pt;">${day}</th>`
                                ).join('')}
                            </tr>
                            <tr>
                                ${scheduleHTML}
                            </tr>
                        </table>
                    </div>
                    ` : ''}
                </div>
                
                <!-- Next Appointment -->
                <div style="margin-bottom: 4mm;">
                    <div style="font-size: 12pt; font-weight: bold; color: #1a237e; margin-bottom: 2mm;">
                        วันนัดครั้งต่อไป
                    </div>
                    <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333; width: 20%;"><strong>วันที่นัด:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${this.formatThaiDate(visit.nextAppointmentDate)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>เหตุผลการนัด:</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">${this.getAppointmentReasonText(visit.appointmentReason)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 1mm; border: 0.5px solid #333;"><strong>อีก (วัน):</strong></td>
                            <td style="padding: 1mm; border: 0.5px solid #333;">
                                ${daysUntilNext > 0 ? daysUntilNext : 0} วัน
                            </td>
                        </tr>
                    </table>
                </div>
                
                ${visit.notes ? `
                <!-- Notes -->
                <div style="margin-bottom: 4mm;">
                    <div style="font-size: 12pt; font-weight: bold; color: #1a237e; margin-bottom: 2mm;">
                        หมายเหตุ/คำแนะนำ
                    </div>
                    <div style="padding: 3mm; border: 0.5px solid #333; background: #f8f9fa; border-radius: 1px; font-size: 10pt;">
                        ${visit.notes}
                    </div>
                </div>
                ` : ''}
                
                <!-- Patient Instructions -->
                <div style="margin-bottom: 6mm; padding: 3mm; border: 0.5px solid #1a237e; border-radius: 1px; background: #f0f7ff;">
                    <div style="font-weight: bold; color: #1a237e; margin-bottom: 2mm; font-size: 11pt;">คำแนะนำสำคัญสำหรับผู้ป่วย:</div>
                    <ul style="margin: 0; padding-left: 12px; font-size: 10pt;">
                        <li>รับประทานยาตามแพทย์สั่งอย่างเคร่งครัด</li>
                        <li>หลีกเลี่ยงการเปลี่ยนแปลงชนิดหรือปริมาณอาหารอย่างกะทันหัน</li>
                        <li>แจ้งแพทย์ทุกครั้งที่รับประทานยา/สมุนไพรอื่นๆ</li>
                        <li>สังเกตอาการผิดปกติ เช่น เลือดออกง่าย มีจ้ำเลือด ปวดศีรษะรุนแรง</li>
                        <li>มาตรวจตามนัดทุกครั้ง</li>
                    </ul>
                </div>
                
                <!-- Signatures -->
                <div style="margin-top: 8mm;">
                    <div style="display: flex; justify-content: space-between;">
                        <div style="text-align: center; width: 45%;">
                            <div style="margin-bottom: 12mm;">
                                ............................................................<br>
                                <div style="font-size: 9pt; margin-top: 1mm;">เภสัชกรคลินิก</div>
                                <div style="font-size: 8pt; color: #666;">วันที่: ${this.formatThaiDate(visit.date)}</div>
                            </div>
                        </div>
                        <div style="text-align: center; width: 45%;">
                            <div style="margin-bottom: 12mm;">
                                ............................................................<br>
                                <div style="font-size: 9pt; margin-top: 1mm;">แพทย์ผู้สั่งการรักษา</div>
                                <div style="font-size: 8pt; color: #666;">วันที่: ${this.formatThaiDate(visit.date)}</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Footer -->
                <div style="font-size: 8pt; color: #999; text-align: center; margin-top: 8mm; padding-top: 2mm; border-top: 0.5px solid #eee;">
                    Warfarin Clinic DSS v4.0 | พิมพ์เมื่อ: ${new Date().toLocaleString('th-TH')} | 
                    ตามแนวทาง AHA และสมาคมโรคทรวงอกแห่งประเทศไทย
                </div>
            </div>
        `;
        
        this.openPrintWindow(html, `Visit ${patient.name} ${visit.date}`);
    }
    
    openPrintWindow(content, title = 'Warfarin Clinic') {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${title}</title>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>
                    @media print {
                        @page {
                            margin: 10mm !important;
                            size: A4 portrait;
                        }
                        body {
                            font-family: 'TH Sarabun New', 'Kanit', sans-serif !important;
                            -webkit-print-color-adjust: exact !important;
                            color-adjust: exact !important;
                            print-color-adjust: exact !important;
                            font-size: 11pt !important;
                            line-height: 1.2 !important;
                            margin: 0 !important;
                            padding: 0 !important;
                            width: 190mm !important;
                        }
                        table {
                            page-break-inside: avoid !important;
                            border-collapse: collapse !important;
                            font-size: 10pt !important;
                        }
                        h1, h2, h3, h4 {
                            page-break-after: avoid !important;
                            margin: 2mm 0 !important;
                        }
                        .page-break {
                            page-break-before: always !important;
                        }
                        * {
                            -webkit-print-color-adjust: exact !important;
                            color-adjust: exact !important;
                            print-color-adjust: exact !important;
                        }
                    }
                    body {
                        margin: 0;
                        padding: 0;
                        font-family: 'TH Sarabun New', 'Kanit', sans-serif;
                        font-size: 11pt;
                        line-height: 1.2;
                        color: #000;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        font-size: 10pt;
                    }
                    td, th {
                        border: 0.5px solid #333;
                        padding: 1mm 2mm;
                        vertical-align: top;
                    }
                    @page {
                        size: A4 portrait;
                        margin: 10mm;
                    }
                </style>
            </head>
            <body onload="window.print(); setTimeout(function() { window.close(); }, 500);">
                ${content}
            </body>
            </html>
        `);
        
        printWindow.document.close();
        this.showAlert('กำลังพิมพ์เอกสาร...', 'success');
        console.log('🖨️ กำลังพิมพ์เอกสาร');
    }
    
    quickPrint() {
        if (this.currentPatient && this.currentVisit) {
            this.printSingleVisit(this.currentVisit);
        } else if (this.currentPatient) {
            const lastVisit = this.currentPatient.visits?.[this.currentPatient.visits.length - 1];
            if (lastVisit) {
                this.printSingleVisit(lastVisit);
            } else {
                this.showAlert('ไม่พบข้อมูล Visit สำหรับการพิมพ์', 'warning');
            }
        } else {
            this.showAlert('กรุณาเลือกผู้ป่วยก่อน', 'warning');
        }
    }
}

// สร้าง instance ของแอปพลิเคชัน
const app = new WarfarinClinicDSS();

// ทำให้สามารถเรียกใช้จากภายนอกได้
window.app = app;

console.log('✅ โหลดแอปพลิเคชัน Warfarin Clinic DSS สำเร็จ');