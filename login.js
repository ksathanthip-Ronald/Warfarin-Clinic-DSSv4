// ============================================
// WARFARIN CLINIC DSS - ระบบยืนยันตัวตน
// ============================================

class LoginSystem {
    constructor() {
        this.currentUser = null;
        this.currentRole = null;
        this.STORAGE_KEY = 'warfarin_dss_user_session';
        this.loginAttempts = 0;
        this.maxAttempts = 5;
        console.log('🚀 เริ่มต้นระบบล็อกอิน...');
    }

    init() {
        // ตรวจสอบ session ที่บันทึกไว้
        this.checkSavedSession();
    }

    // ตรวจสอบข้อมูลล็อกอิน
    validateCredentials(username, password, role) {
        // ข้อมูลผู้ใช้ทดสอบ (ในระบบจริงควรเก็บในฐานข้อมูลที่ปลอดภัย)
        const testUsers = {
            'pharmacist': {
                password: 'warfarin123',
                role: 'pharmacist',
                name: 'เภสัชกรคลินิก',
                permissions: ['view_patients', 'add_patients', 'edit_medications', 'print_documents', 'view_reports']
            },
            'doctor': {
                password: 'warfarin456',
                role: 'doctor',
                name: 'แพทย์ผู้สั่งการรักษา',
                permissions: ['view_patients', 'add_patients', 'edit_medications', 'approve_treatments', 'view_reports', 'manage_emergencies']
            },
            'nurse': {
                password: 'warfarin789',
                role: 'nurse',
                name: 'พยาบาลคลินิก',
                permissions: ['view_patients', 'add_patients', 'view_reports']
            },
            'admin': {
                password: 'admin123',
                role: 'admin',
                name: 'ผู้ดูแลระบบ',
                permissions: ['all']
            }
        };

        // ตรวจสอบว่ามีผู้ใช้นี้หรือไม่
        if (testUsers[username]) {
            const user = testUsers[username];
            
            // ตรวจสอบรหัสผ่าน
            if (user.password === password) {
                // ตรวจสอบบทบาท (ถ้ามีการเลือก) - ยืดหยุ่นมากขึ้น
                if (role && user.role !== role) {
                    console.log(`⚠️ ผู้ใช้ ${username} ล็อกอินด้วย role ${role} แต่ role จริงคือ ${user.role}, อนุญาตให้ล็อกอิน`);
                    // อนุญาตให้ล็อกอินโดยใช้ role จริงของผู้ใช้
                }
                
                return { 
                    success: true, 
                    user: {
                        username: username,
                        name: user.name,
                        role: user.role,  // ใช้ role จริงของผู้ใช้
                        permissions: user.permissions,
                        loginTime: new Date().toISOString()
                    }
                };
            }
        }

        // ตรวจสอบกรณีพิเศษ: admin สามารถล็อกอินด้วย role อะไรก็ได้
        if (username === 'admin' && password === 'admin123') {
            return {
                success: true,
                user: {
                    username: 'admin',
                    name: 'ผู้ดูแลระบบ',
                    role: role || 'admin',  // ใช้ role ที่เลือก หรือเป็น admin
                    permissions: ['all'],
                    loginTime: new Date().toISOString()
                }
            };
        }

        return { 
            success: false, 
            message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' 
        };
    }

    // ฟังก์ชันล็อกอินหลัก
    login(username, password, role) {
        console.log('🔐 พยายามล็อกอิน:', { username, role });
        
        // ตรวจสอบจำนวนครั้งที่พยายามล็อกอิน
        if (this.loginAttempts >= this.maxAttempts) {
            return {
                success: false,
                message: `ระบบถูกระงับชั่วคราวเนื่องจากการพยายามล็อกอินเกิน ${this.maxAttempts} ครั้ง กรุณารอ 15 นาที`
            };
        }

        const result = this.validateCredentials(username, password, role);
        
        if (result.success) {
            // รีเซ็ตจำนวนครั้งที่พยายามล็อกอิน
            this.loginAttempts = 0;
            
            // บันทึกข้อมูลผู้ใช้ปัจจุบัน
            this.currentUser = result.user;
            this.currentRole = result.user.role;
            
            // บันทึก session ใน localStorage
            this.saveSession();
            
            // แสดงข้อมูลผู้ใช้
            this.updateUserDisplay();
            
            // ซ่อนฟอร์มล็อกอินและแสดง main UI
            this.hideLoginForm();
            
            // เริ่มแอปพลิเคชันหลัก
            if (typeof app !== 'undefined') {
                app.showAlert(`ยินดีต้อนรับ ${result.user.name}`, 'success');
                setTimeout(() => {
                    app.init();
                    app.showMainUI();
                }, 500);
            }
            
            return {
                success: true,
                user: result.user
            };
        } else {
            // เพิ่มจำนวนครั้งที่พยายามล็อกอิน
            this.loginAttempts++;
            
            // แจ้งเตือนถ้าเหลือโอกาสน้อย
            const attemptsLeft = this.maxAttempts - this.loginAttempts;
            if (attemptsLeft <= 3 && attemptsLeft > 0) {
                result.message += ` (เหลืออีก ${attemptsLeft} ครั้ง)`;
            }
            
            return result;
        }
    }

    // ออกจากระบบ
    logout() {
        if (confirm('ต้องการออกจากระบบหรือไม่?')) {
            console.log('👋 ออกจากระบบ:', this.currentUser?.name);
            
            // ล้างข้อมูล session
            this.currentUser = null;
            this.currentRole = null;
            
            // ลบ session จาก localStorage
            localStorage.removeItem(this.STORAGE_KEY);
            
            // แสดงฟอร์มล็อกอินอีกครั้ง
            this.showLoginForm();
            
            // ซ่อน main UI
            const mainContainer = document.getElementById('mainContainer');
            if (mainContainer) {
                mainContainer.style.display = 'none';
            }
            
            // ซ่อน FAB
            const fab = document.querySelector('.fab');
            if (fab) {
                fab.style.display = 'none';
            }
            
            // ซ่อนข้อมูลผู้ใช้
            this.hideUserDisplay();
            
            // รีเซ็ตฟอร์มล็อกอิน
            this.resetLoginForm();
            
            // แจ้งเตือน
            if (typeof app !== 'undefined') {
                app.showAlert('ออกจากระบบเรียบร้อย', 'success');
            }
        }
    }

    // บันทึก session
    saveSession() {
        try {
            const sessionData = {
                user: this.currentUser,
                timestamp: new Date().toISOString(),
                expiry: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString() // 8 ชั่วโมง
            };
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sessionData));
            console.log('💾 บันทึก session สำเร็จ');
        } catch (error) {
            console.error('Error saving session:', error);
        }
    }

    // ตรวจสอบ session ที่บันทึกไว้
    checkSavedSession() {
        try {
            const savedSession = localStorage.getItem(this.STORAGE_KEY);
            
            if (savedSession) {
                const sessionData = JSON.parse(savedSession);
                
                // ตรวจสอบว่า session หมดอายุหรือไม่
                const expiryTime = new Date(sessionData.expiry);
                const currentTime = new Date();
                
                if (currentTime < expiryTime && sessionData.user) {
                    // Session ยังใช้ได้
                    this.currentUser = sessionData.user;
                    this.currentRole = sessionData.user.role;
                    
                    console.log('🔍 พบ session ที่บันทึกไว้:', this.currentUser.name);
                    
                    // อัปเดตการแสดงผล
                    this.updateUserDisplay();
                    
                    // ซ่อนฟอร์มล็อกอิน
                    this.hideLoginForm();
                    
                    // เริ่มแอปพลิเคชัน
                    setTimeout(() => {
                        if (typeof app !== 'undefined') {
                            app.init();
                            app.showMainUI();
                        }
                    }, 500);
                    
                    return true;
                } else {
                    // Session หมดอายุ
                    console.log('⚠️ Session หมดอายุแล้ว');
                    localStorage.removeItem(this.STORAGE_KEY);
                    this.showLoginForm();
                    return false;
                }
            } else {
                // ไม่มี session ที่บันทึกไว้
                console.log('ℹ️ ไม่พบ session ที่บันทึกไว้');
                this.showLoginForm();
                return false;
            }
        } catch (error) {
            console.error('Error checking saved session:', error);
            localStorage.removeItem(this.STORAGE_KEY);
            this.showLoginForm();
        }
        
        return false;
    }

    // แสดงฟอร์มล็อกอิน
    showLoginForm() {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.style.display = 'flex';
            console.log('👤 แสดงฟอร์มล็อกอิน');
        }
    }

    // ซ่อนฟอร์มล็อกอิน
    hideLoginForm() {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.style.display = 'none';
            console.log('👤 ซ่อนฟอร์มล็อกอิน');
        }
    }

    // อัปเดตการแสดงข้อมูลผู้ใช้
    updateUserDisplay() {
        const userInfoDisplay = document.getElementById('userInfoDisplay');
        const logoutBtn = document.getElementById('logoutBtn');
        const fab = document.querySelector('.fab');
        
        if (this.currentUser && userInfoDisplay) {
            // แสดงข้อมูลผู้ใช้
            userInfoDisplay.innerHTML = `
                <div style="text-align: right;">
                    <div style="font-weight: bold; color: white;">
                        <i class="fas fa-user-md"></i> ${this.currentUser.name}
                    </div>
                    <div style="font-size: 0.8rem; color: rgba(255,255,255,0.8);">
                        ${this.getRoleDisplayName(this.currentUser.role)}
                        <br>
                        <small>ล็อกอิน: ${new Date().toLocaleTimeString('th-TH')}</small>
                    </div>
                </div>
            `;
            userInfoDisplay.style.display = 'block';
            
            // แสดงปุ่ม logout
            if (logoutBtn) {
                logoutBtn.style.display = 'inline-block';
            }
            
            // แสดง FAB
            if (fab) {
                fab.style.display = 'flex';
            }
            
            console.log('👤 แสดงข้อมูลผู้ใช้:', this.currentUser.name);
        }
    }

    // ซ่อนการแสดงข้อมูลผู้ใช้
    hideUserDisplay() {
        const userInfoDisplay = document.getElementById('userInfoDisplay');
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (userInfoDisplay) {
            userInfoDisplay.style.display = 'none';
        }
        
        if (logoutBtn) {
            logoutBtn.style.display = 'none';
        }
    }

    // รีเซ็ตฟอร์มล็อกอิน
    resetLoginForm() {
        const usernameInput = document.getElementById('loginUsername');
        const passwordInput = document.getElementById('loginPassword');
        const roleSelect = document.getElementById('loginRole');
        
        if (usernameInput) usernameInput.value = '';
        if (passwordInput) passwordInput.value = '';
        if (roleSelect) roleSelect.value = 'pharmacist';
        
        const errorDiv = document.getElementById('loginError');
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
        
        console.log('🔄 รีเซ็ตฟอร์มล็อกอิน');
    }

    // แสดงข้อผิดพลาดล็อกอิน
    showLoginError(message) {
        const errorDiv = document.getElementById('loginError');
        const errorMessage = document.getElementById('errorMessage');
        
        if (errorDiv && errorMessage) {
            errorMessage.textContent = message;
            errorDiv.style.display = 'block';
            
            console.log('❌ ข้อผิดพลาดล็อกอิน:', message);
            
            // ซ่อนข้อผิดพลาดหลังจาก 5 วินาที
            setTimeout(() => {
                errorDiv.style.display = 'none';
            }, 5000);
        }
    }

    // ตรวจสอบสิทธิ์การเข้าถึง
    checkPermission(permission) {
        if (!this.currentUser) {
            console.log('⚠️ ไม่มีผู้ใช้ล็อกอิน');
            return false;
        }
        
        if (this.currentUser.permissions.includes('all')) {
            return true;
        }
        
        const hasPermission = this.currentUser.permissions.includes(permission);
        if (!hasPermission) {
            console.log(`⛔ ผู้ใช้ ${this.currentUser.name} ไม่มีสิทธิ์: ${permission}`);
        }
        
        return hasPermission;
    }

    // ตรวจสอบบทบาท
    hasRole(role) {
        return this.currentRole === role;
    }

    // ดึงชื่อบทบาทสำหรับแสดงผล
    getRoleDisplayName(role) {
        const roleNames = {
            'pharmacist': 'เภสัชกรคลินิก',
            'doctor': 'แพทย์ผู้สั่งการรักษา',
            'nurse': 'พยาบาล',
            'admin': 'ผู้ดูแลระบบ'
        };
        
        return roleNames[role] || role;
    }

    // ดึงข้อมูลผู้ใช้ปัจจุบัน
    getCurrentUser() {
        return this.currentUser;
    }

    // ดึงบทบาทปัจจุบัน
    getCurrentRole() {
        return this.currentRole;
    }
}

// สร้าง instance ของระบบล็อกอิน
const loginSystem = new LoginSystem();

// ฟังก์ชันล็อกอินสำหรับเรียกจาก HTML
function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const role = document.getElementById('loginRole').value;
    
    console.log('🔐 กำลังล็อกอิน...', { username, role });
    
    if (!username || !password) {
        loginSystem.showLoginError('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
        return;
    }
    
    const result = loginSystem.login(username, password, role);
    
    if (!result.success) {
        loginSystem.showLoginError(result.message);
    } else {
        // แสดงข้อความสำเร็จ
        const errorDiv = document.getElementById('loginError');
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
    }
}

// เริ่มต้นระบบล็อกอินเมื่อหน้าโหลดเสร็จ
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM โหลดเสร็จแล้ว');
    loginSystem.init();
    
    // เพิ่ม event listener สำหรับปุ่ม Enter
    const usernameInput = document.getElementById('loginUsername');
    const passwordInput = document.getElementById('loginPassword');
    
    if (usernameInput && passwordInput) {
        usernameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                login();
            }
        });
        
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                login();
            }
        });
    }
});

// ฟังก์ชันสำหรับเรียกจากภายนอก
window.loginSystem = loginSystem;
window.login = login;