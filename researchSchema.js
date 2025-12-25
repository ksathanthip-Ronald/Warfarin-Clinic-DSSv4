// ============================================
// WARFARIN CLINIC DSS - Research Data Schema
// ============================================

const ResearchSchema = {
    PATIENTS: {
        fields: [
            { name: 'patient_id', type: 'STRING', primaryKey: true },
            { name: 'hn', type: 'STRING', index: true },
            { name: 'name', type: 'STRING' },
            { name: 'age', type: 'INTEGER' },
            { name: 'primary_disease', type: 'STRING' },
            { name: 'data_source', type: 'ENUM', values: ['HIS', 'DSS'] },
            { name: 'period', type: 'ENUM', values: ['BEFORE', 'AFTER'] }
        ]
    },
    
    VISITS: {
        fields: [
            { name: 'visit_id', type: 'STRING', primaryKey: true },
            { name: 'patient_id', type: 'STRING', foreignKey: 'PATIENTS' },
            { name: 'visit_date', type: 'DATE', index: true },
            { name: 'inr_value', type: 'FLOAT' },
            { name: 'inr_target', type: 'STRING' },
            { name: 'old_twd', type: 'FLOAT' },
            { name: 'new_twd', type: 'FLOAT' },
            { name: 'dose_change_percent', type: 'FLOAT' },
            { name: 'guideline_compliance', type: 'BOOLEAN' },
            { name: 'calculated_pills', type: 'FLOAT' },
            { name: 'prescribed_pills', type: 'FLOAT' },
            { name: 'pills_accuracy', type: 'BOOLEAN' },
            { name: 'lab_time', type: 'DATETIME' },
            { name: 'doctor_call_time', type: 'DATETIME' },
            { name: 'prescription_time', type: 'DATETIME' },
            { name: 'waiting_minutes', type: 'INTEGER' },
            { name: 'data_source', type: 'ENUM', values: ['HIS', 'DSS'] },
            { name: 'period', type: 'ENUM', values: ['BEFORE', 'AFTER'] },
            { name: 'imported_at', type: 'DATETIME' }
        ]
    }
};

// Export สำหรับใช้ในไฟล์อื่น
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResearchSchema;
} else {
    window.ResearchSchema = ResearchSchema;
}

console.log('✅ Research Schema loaded');