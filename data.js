// ============================================
// WARFARIN CLINIC DSS - ข้อมูลตายตัว
// ============================================

const ClinicalData = {
    // รูปแบบยา Warfarin ทั้ง 42 รูปแบบ (TWD 5-42 mg/wk)
    regimens: [
        { code: '.51ht(Mon-Fri) off Sat-Sun', twd: '5', desc: '0.5 เม็ด จันทร์-ศุกร์, หยุด เสาร์-อาทิตย์', weeklyTablets: 2.5, doses: [0.5,0.5,0.5,0.5,0.5,0,0] },
        { code: '.51ht(Mon-Sat) off Sun', twd: '6', desc: '0.5 เม็ด จันทร์-เสาร์, หยุด อาทิตย์', weeklyTablets: 3, doses: [0.5,0.5,0.5,0.5,0.5,0.5,0] },
        { code: '.51ht(Mon-Sat) &1/41ht(Sun)', twd: '6.5', desc: '0.5 เม็ด จันทร์-เสาร์, หยุด อาทิตย์', weeklyTablets: 3.25, doses: [0.5,0.5,0.5,0.5,0.5,0.5,0.25] },
        { code: '.51ht', twd: '7', desc: '0.5 เม็ด ทุกวัน', weeklyTablets: 3.5, doses: [0.5,0.5,0.5,0.5,0.5,0.5,0.5] },
        { code: '.51ht(Mon-Sat)&3/41ht(Sun)', twd: '7.5', desc: '0.5 เม็ด จันทร์-เสาร์ 3/4 เม็ด อาทิตย์', weeklyTablets: 3.75, doses: [0.5,0.5,0.5,0.5,0.5,0.5,0.75] },
        { code: '.51ht(Mon-Sat)&11ht(Sun)', twd: '8', desc: '0.5 เม็ด จันทร์-เสาร์, 1 เม็ด อาทิตย์', weeklyTablets: 4, doses: [0.5,0.5,0.5,0.5,0.5,0.5,1] },
        { code: '.51ht(Mon-Fri) &11ht(Sat-Sun)', twd: '9', desc: '0.5 เม็ด จันทร์-ศุกร์, 1 เม็ด เสาร์-อาทิตย์', weeklyTablets: 4.5, doses: [0.5,0.5,0.5,0.5,0.5,1,1] },
        { code: '11ht(Mon-Thu) &.51ht(Fri-Sun)', twd: '10', desc: '1 เม็ด จันทร์-พฤหัส, 0.5 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 5, doses: [1,1,1,1,0.5,0.5,0.5] },
        { code: '11ht(Mon-Thu)&.51ht(Fri-Sun)', twd: '11', desc: '1 เม็ด จันทร์-พฤหัส, 0.5 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 5.5, doses: [1,1,1,1,0.5,0.5,0.5] },
        { code: '11ht(Mon-Fri)&.51ht(Sat-Sun)', twd: '12', desc: '1 เม็ด จันทร์-ศุกร์, 0.5 เม็ด เสาร์-อาทิตย์', weeklyTablets: 6, doses: [1,1,1,1,1,0.5,0.5] },
        { code: '11ht(Mon-Sat) &.51ht(Sun)', twd: '13', desc: '1 เม็ด จันทร์-เสาร์, 0.5 เม็ด อาทิตย์', weeklyTablets: 6.5, doses: [1,1,1,1,1,1,0.5] },
        { code: '11ht', twd: '14', desc: '1 เม็ด ทุกวัน', weeklyTablets: 7, doses: [1,1,1,1,1,1,1] },
        { code: '11ht(Mon-Sat) & 1.51ht(Sun)', twd: '15', desc: '1 เม็ด จันทร์-เสาร์, 1.5 เม็ด อาทิตย์', weeklyTablets: 7.5, doses: [1,1,1,1,1,1,1.5] },
        { code: '11ht(Mon-Fri) & 1.51ht(Sat-Sun)', twd: '16', desc: '1 เม็ด จันทร์-ศุกร์, 1.5 เม็ด เสาร์-อาทิตย์', weeklyTablets: 8, doses: [1,1,1,1,1,1.5,1.5] },
        { code: '11ht(Mon-Thu) & 1.51ht(Fri-Sun)', twd: '17', desc: '1 เม็ด จันทร์-พฤหัส, 1.5 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 8.5, doses: [1,1,1,1,1.5,1.5,1.5] },
        { code: '1.51ht(Mon-Thu) & 11ht(Fri-Sun)', twd: '18', desc: '1.5 เม็ด จันทร์-พฤหัส, 1 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 9, doses: [1.5,1.5,1.5,1.5,1,1,1] },
        { code: '1.51ht(Mon-Fri) & 11ht(Sat-Sun)', twd: '19', desc: '1.5 เม็ด จันทร์-ศุกร์, 1 เม็ด เสาร์-อาทิตย์', weeklyTablets: 9.5, doses: [1.5,1.5,1.5,1.5,1.5,1,1] },
        { code: '1.51ht(Mon-Sat) & 11ht(Sun)', twd: '20', desc: '1.5 เม็ด จันทร์-เสาร์, 1 เม็ด อาทิตย์', weeklyTablets: 10, doses: [1.5,1.5,1.5,1.5,1.5,1.5,1] },
        { code: '1.51ht', twd: '21', desc: '1.5 เม็ด ทุกวัน', weeklyTablets: 10.5, doses: [1.5,1.5,1.5,1.5,1.5,1.5,1.5] },
        { code: '1.51ht(Mon-Sat) & 21ht(Sun)', twd: '22', desc: '1.5 เม็ด จันทร์-เสาร์, 2 เม็ด อาทิตย์', weeklyTablets: 11, doses: [1.5,1.5,1.5,1.5,1.5,1.5,2] },
        { code: '1.51ht(Mon-Fri) & 21ht(Sat-Sun)', twd: '23', desc: '1.5 เม็ด จันทร์-ศุกร์, 2 เม็ด เสาร์-อาทิตย์', weeklyTablets: 11.5, doses: [1.5,1.5,1.5,1.5,1.5,2,2] },
        { code: '1.51ht(Mon-Thu) & 21ht(Fri-Sun)', twd: '24', desc: '1.5 เม็ด จันทร์-พฤหัส, 2 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 12, doses: [1.5,1.5,1.5,1.5,2,2,2] },
        { code: '21ht(Mon-Thu) & 1.51ht(Fri-Sun)', twd: '25', desc: '2 เม็ด จันทร์-พฤหัส, 1.5 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 12.5, doses: [2,2,2,2,1.5,1.5,1.5] },
        { code: '21ht(Mon-Fri) & 1.51ht(Sat-Sun)', twd: '26', desc: '2 เม็ด จันทร์-ศุกร์, 1.5 เม็ด เสาร์-อาทิตย์', weeklyTablets: 13, doses: [2,2,2,2,2,1.5,1.5] },
        { code: '21ht(Mon-Sat) & 1.51ht(Sun)', twd: '27', desc: '2 เม็ด จันทร์-เสาร์, 1.5 เม็ด อาทิตย์', weeklyTablets: 13.5, doses: [2,2,2,2,2,2,1.5] },
        { code: '21ht', twd: '28', desc: '2 เม็ด ทุกวัน', weeklyTablets: 14, doses: [2,2,2,2,2,2,2] },
        { code: '21ht(Mon-Sat) & 2.51ht(Sun)', twd: '29', desc: '2 เม็ด จันทร์-เสาร์, 2.5 เม็ด อาทิตย์', weeklyTablets: 14.5, doses: [2,2,2,2,2,2,2.5] },
        { code: '21ht(Mon-Fri) & 2.51ht(Sat-Sun)', twd: '30', desc: '2 เม็ด จันทร์-ศุกร์, 2.5 เม็ด เสาร์-อาทิตย์', weeklyTablets: 15, doses: [2,2,2,2,2,2.5,2.5] },
        { code: '21ht(Mon-Thu) & 2.51ht(Fri-Sun)', twd: '31', desc: '2 เม็ด จันทร์-พฤหัส, 2.5 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 15.5, doses: [2,2,2,2,2.5,2.5,2.5] },
        { code: '2.51ht(Mon-Thu) & 21ht(Fri-Sun)', twd: '32', desc: '2.5 เม็ด จันทร์-พฤหัส, 2 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 16, doses: [2.5,2.5,2.5,2.5,2,2,2] },
        { code: '2.51ht(Mon-Fri) & 21ht(Sat-Sun)', twd: '33', desc: '2.5 เม็ด จันทร์-ศุกร์, 2 เม็ด เสาร์-อาทิตย์', weeklyTablets: 16.5, doses: [2.5,2.5,2.5,2.5,2.5,2,2] },
        { code: '2.51ht(Mon-Sat) & 21ht(Sun)', twd: '34', desc: '2.5 เม็ด จันทร์-เสาร์, 2 เม็ด อาทิตย์', weeklyTablets: 17, doses: [2.5,2.5,2.5,2.5,2.5,2.5,2] },
        { code: '2.51ht', twd: '35', desc: '2.5 เม็ด ทุกวัน', weeklyTablets: 17.5, doses: [2.5,2.5,2.5,2.5,2.5,2.5,2.5] },
        { code: '2.51ht(Mon-Sat) & 31ht(Sun)', twd: '36', desc: '2.5 เม็ด จันทร์-เสาร์, 3 เม็ด อาทิตย์', weeklyTablets: 18, doses: [2.5,2.5,2.5,2.5,2.5,2.5,3] },
        { code: '2.51ht(Mon-Fri) & 31ht(Sat-Sun)', twd: '37', desc: '2.5 เม็ด จันทร์-ศุกร์, 3 เม็ด เสาร์-อาทิตย์', weeklyTablets: 18.5, doses: [2.5,2.5,2.5,2.5,2.5,3,3] },
        { code: '2.51ht(Mon-Thu) & 31ht(Fri-Sun)', twd: '38', desc: '2.5 เม็ด จันทร์-พฤหัส, 3 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 19, doses: [2.5,2.5,2.5,2.5,3,3,3] },
        { code: '31ht(Mon-Thu) & 2.51ht(Fri-Sun)', twd: '39', desc: '3 เม็ด จันทร์-พฤหัส, 2.5 เม็ด ศุกร์-อาทิตย์', weeklyTablets: 19.5, doses: [3,3,3,3,2.5,2.5,2.5] },
        { code: '31ht(Mon-Fri) & 2.51ht(Sat-Sun)', twd: '40', desc: '3 เม็ด จันทร์-ศุกร์, 2.5 เม็ด เสาร์-อาทิตย์', weeklyTablets: 20, doses: [3,3,3,3,3,2.5,2.5] },
        { code: '31ht(Mon-Sat) & 2.51ht(Sun)', twd: '41', desc: '3 เม็ด จันทร์-เสาร์, 2.5 เม็ด อาทิตย์', weeklyTablets: 20.5, doses: [3,3,3,3,3,3,2.5] },
        { code: '31ht', twd: '42', desc: '3 เม็ด ทุกวัน', weeklyTablets: 21, doses: [3,3,3,3,3,3,3] }
    ],

    // High-Risk Regimens เพิ่มเติม
    highRiskRegimens: [
        {
            code: "31ht(Mon-Thu) & 2.51ht(Fri-Sun) + Aspirin",
            twd: "39",
            desc: "3 เม็ด จันทร์-พฤหัส, 2.5 เม็ด ศุกร์-อาทิตย์ + Aspirin 81 mg",
            targetINR: "2.5-3.5",
            indication: "High-risk mechanical valve with additional risk factors",
            weeklyTablets: 19.5,
            doses: [3,3,3,3,2.5,2.5,2.5],
            additionalMeds: [
                { drug: "Aspirin", dose: "81 mg", frequency: "daily", purpose: "ลด thromboembolic risk" }
            ]
        },
        {
            code: "31ht(Mon-Fri) & 3.51ht(Sat-Sun)",
            twd: "44",
            desc: "3 เม็ด จันทร์-ศุกร์, 3.5 เม็ด เสาร์-อาทิตย์",
            targetINR: "3.0-4.0",
            indication: "Old-model mechanical mitral valve",
            weeklyTablets: 22,
            doses: [3,3,3,3,3,3.5,3.5],
            notes: "สำหรับผู้ป่วยที่มีความเสี่ยงสูงมาก"
        }
    ],

    // ข้อมูลปฏิกิริยาระหว่างยา (อัปเดต)
    drugInteractions: [
        { drug: 'Amiodarone', effect: 'เพิ่ม INR 30-50%', action: 'ลด warfarin 30-50%', severity: 'สูง' },
        { drug: 'Rifampin', effect: 'ลด INR', action: 'เพิ่ม warfarin', severity: 'สูง' },
        { drug: 'Carbamazepine', effect: 'ลด INR', action: 'เพิ่ม warfarin', severity: 'ปานกลาง' },
        { drug: 'Phenytoin', effect: 'เพิ่มหรือลด INR', action: 'ตรวจ INR บ่อยขึ้น', severity: 'ปานกลาง' },
        { drug: 'Ciprofloxacin', effect: 'เพิ่ม INR', action: 'ลด warfarin 10-20%', severity: 'ปานกลาง' },
        { drug: 'Metronidazole', effect: 'เพิ่ม INR 50-100%', action: 'ลด warfarin 50%', severity: 'สูง' },
        { drug: 'Fluconazole', effect: 'เพิ่ม INR', action: 'ลด warfarin 25%', severity: 'ปานกลาง' },
        { drug: 'Aspirin/NSAIDs', effect: 'เพิ่มเสี่ยงเลือดออก', action: 'หลีกเลี่ยงถ้าเป็นไปได้', severity: 'สูง' },
        { drug: 'SSRI antidepressants', effect: 'เพิ่มเสี่ยงเลือดออก', action: 'ติดตามใกล้ชิด', severity: 'ปานกลาง' },
        { drug: 'Ginkgo biloba', effect: 'เพิ่มเสี่ยงเลือดออก', action: 'หลีกเลี่ยง', severity: 'ปานกลาง' },
        { drug: 'Ginseng', effect: 'ลด INR', action: 'หลีกเลี่ยง', severity: 'ต่ำ' },
        { drug: 'St. John\'s Wort', effect: 'ลด INR', action: 'หลีกเลี่ยง', severity: 'ต่ำ' },
        // เพิ่มข้อมูลใหม่
        { drug: 'Dabigatran/Rivaroxaban/Apixaban', effect: 'เพิ่มเสี่ยงเลือดออกอย่างมีนัยสำคัญ', action: 'หลีกเลี่ยงการใช้ร่วมกันโดยไม่จำเป็น', severity: 'สูงมาก', mechanism: 'Synergistic anticoagulant effect' },
        { drug: 'Clopidogrel/Prasugrel/Ticagrelor', effect: 'เพิ่มเสี่ยงเลือดออก 2-4 เท่า', action: 'ประเมินความจำเป็น, พิจารณา GI prophylaxis', severity: 'สูง' },
        { drug: 'Azithromycin/Clarithromycin', effect: 'เพิ่ม INR 20-40%', action: 'ลด warfarin 15-30%, ตรวจ INR ใน 3-5 วัน', severity: 'ปานกลางถึงสูง' },
        { drug: 'Warfarin + SSRI/SNRI', effect: 'เพิ่มเสี่ยง intracranial hemorrhage', action: 'เลือก SSRI ที่มี interaction น้อย (เช่น sertraline, citalopram)', severity: 'ปานกลาง' },
        { drug: 'Acetaminophen (regular high dose)', effect: 'เพิ่ม INR โดยเฉพาะ > 2 g/day', action: 'จำกัด dose < 2 g/day, ตรวจ INR หากใช้ต่อเนื่อง', severity: 'ปานกลาง' }
    ],

    // ข้อมูลการจัดการปฏิกิริยาระหว่างยา
    interactionManagementGuide: {
        categories: [
            {
                category: "ต้องปรับ dose warfarin ทันที",
                drugs: ["Amiodarone", "Metronidazole", "Fluconazole (> 7 days)", "Sulfamethoxazole/Trimethoprim"],
                action: "ลด warfarin 20-50% แล้วตามด้วย close monitoring",
                monitoringFrequency: "ตรวจ INR ใน 3-5 วัน"
            },
            {
                category: "ต้องตรวจ INR บ่อยขึ้น",
                drugs: ["Azithromycin", "Ciprofloxacin", "Phenytoin", "Carbamazepine"],
                action: "ตรวจ INR ใน 3-7 วันหลังจากเริ่มหรือหยุดยา",
                monitoringFrequency: "สัปดาห์ละครั้งจน stable"
            },
            {
                category: "หลีกเลี่ยงหากเป็นไปได้",
                drugs: ["St. John's Wort", "Ginseng", "Ginkgo biloba", "Garlic supplements"],
                action: "แนะนำให้หยุดหรือเลือก alternative",
                patientEducation: "แจ้งผู้ป่วยถึงความเสี่ยง"
            }
        ]
    },

    // ข้อมูลอาหารที่มีวิตามิน K
    vitaminKFoods: [
        { category: 'ผักใบเขียวเข้ม', items: ['คะน้า', 'ผักโขม', 'ผักกาดเขียว', 'บรอกโคลี', 'กะหล่ำปลี'], vitK: 'สูงมาก' },
        { category: 'น้ำมันพืช', items: ['น้ำมันถั่วเหลือง', 'น้ำมันคาโนลา', 'น้ำมันดอกคำฝอย'], vitK: 'สูง' },
        { category: 'ผลไม้', items: ['กีวี', 'อะโวคาโด', 'บลูเบอร์รี่', 'ทับทิม'], vitK: 'ปานกลาง' },
        { category: 'พืชตระกูลถั่ว', items: ['ถั่วเหลือง', 'ถั่วเขียว', 'ถั่วลิสง'], vitK: 'ปานกลาง' },
        { category: 'เนื้อสัตว์และไข่', items: ['ตับสัตว์', 'ไข่แดง'], vitK: 'ปานกลาง' },
        { category: 'เครื่องดื่ม', items: ['ชาเขียว', 'นมถั่วเหลือง'], vitK: 'ต่ำ' }
    ],

    // ข้อมูลการจัดการกรณีฉุกเฉิน
    emergencyManagement: [
        { condition: 'INR > 10 หรือมีเลือดออก', treatment: 'Vitamin K (IV)', dose: '5-10 mg', notes: 'ทำงานเร็วที่สุด' },
        { condition: 'INR > 10 หรือมีเลือดออก', treatment: 'PCC (Prothrombin Complex Concentrate)', dose: '25-50 IU/kg', notes: 'แนะนำเป็นอันดับแรกในเลือดออกรุนแรง' },
        { condition: 'INR > 10 หรือมีเลือดออก', treatment: 'FFP (Fresh Frozen Plasma)', dose: '15-20 mL/kg', notes: 'ถ้าไม่มี PCC' },
        { condition: 'INR 5-9 (ไม่มีเลือดออก)', treatment: 'หยุด warfarin', dose: '1-2 doses', notes: 'พิจารณา Vitamin K 1-2.5 mg oral' },
        { condition: 'INR > 9 (ไม่มีเลือดออก)', treatment: 'หยุด warfarin + Vitamin K', dose: '2.5-5 mg oral', notes: 'ตรวจ INR ทุกวัน' }
    ],

    // โปรโตคอลการจัดการ INR
    inrProtocols: [
        { inrRange: 'INR > 5.0 (ไม่มีเลือดออก)', action: 'หยุด Warfarin 1-2 doses, พิจารณา Vitamin K 1-2.5 mg oral', monitoring: 'ตรวจ INR ทุกวัน, เริ่มยาใหม่เมื่อ INR < 5.0' },
        { inrRange: 'INR 4.0-5.0 (ไม่มีเลือดออก)', action: 'หยุด Warfarin 1 dose, ลด dose 5-15%', monitoring: 'ตรวจ INR ใน 1 สัปดาห์' },
        { inrRange: 'INR 2.0-3.0 (AF/VTE)', action: 'รักษา dose เดิม', monitoring: 'นัดตรวจตามปกติ' },
        { inrRange: 'INR < 1.5', action: 'เพิ่ม dose 10-20%', monitoring: 'ตรวจ INR ใน 1 สัปดาห์' },
        { inrRange: 'INR < 1.0', action: 'เพิ่ม dose และพิจารณา loading dose', monitoring: 'ตรวจ INR ใน 3-5 วัน' }
    ],

    // High-Risk Mechanical Valve Protocol
    highRiskValveProtocol: {
        title: "เกณฑ์ผู้ป่วย High-Risk Mechanical Valve",
        criteria: [
            {
                category: "Mechanical Mitral Valve",
                conditions: ["Caged-ball valve", "Tilting-disc valve (older models)"],
                targetINR: "3.0-4.0",
                recommendedDuration: "ตลอดชีวิต",
                evidenceLevel: "Class IIa, LOE B"
            },
            {
                category: "Additional Risk Factors",
                conditions: [
                    "Atrial fibrillation",
                    "Prior thromboembolism",
                    "Left ventricular dysfunction (EF < 30%)",
                    "Hypercoagulable state",
                    "Multiple mechanical valves"
                ],
                targetINR: "2.5-3.5 หรือ 3.0-4.0",
                recommendation: "พิจารณาเพิ่ม INR target หรือเพิ่ม antiplatelet",
                evidenceLevel: "Class IIa, LOE C"
            }
        ],
        monitoring: {
            frequency: "ทุก 2-4 สัปดาห์เมื่อ stable",
            actionHighINR: "เช่นเดียวกับ standard protocol แต่พิจารณา vitamin K dose ที่ต่ำกว่า",
            notes: "ชั่งน้ำหนักระหว่างความเสี่ยงเลือดออก vs thromboembolism"
        }
    },

    // Perioperative Management Protocol
    perioperativeManagement: {
        title: "การจัดการ Warfarin ก่อนการผ่าตัด/ทำหัตถการ",
        procedures: [
            {
                type: "Minor procedures (low bleeding risk)",
                examples: ["Dental extraction", "Cataract surgery", "Skin biopsy"],
                management: [
                    "Continue warfarin (INR ใน therapeutic range)",
                    "ใช้ local hemostatic measures",
                    "ไม่จำเป็นต้องหยุดยา"
                ],
                evidenceLevel: "Class I, LOE B"
            },
            {
                type: "Major procedures (high bleeding risk)",
                examples: ["Major surgery", "Neurosurgery", "Prostate surgery"],
                management: [
                    "หยุด warfarin 5 วันก่อนผ่าตัด",
                    "ตรวจ INR วันก่อนผ่าตัด (ควร < 1.5)",
                    "พิจารณา bridge therapy ในผู้ป่วย高风险"
                ],
                evidenceLevel: "Class I, LOE C"
            }
        ],
        
        bridgeTherapy: {
            indications: [
                "Mechanical mitral valve",
                "Mechanical aortic valve with additional risk factors",
                "Recent VTE (< 3 months)",
                "Prior thromboembolism during interruption"
            ],
            
            protocols: [
                {
                    name: "LMWH Bridge",
                    regimen: "停 warfarin 5 วันก่อน, ให้ LMWH จนถึง 24 ชั่วโมงก่อนผ่าตัด",
                    dosing: {
                        enoxaparin: "1 mg/kg SC every 12 hours หรือ 1.5 mg/kg SC daily",
                        dalteparin: "100 IU/kg SC every 12 hours หรือ 200 IU/kg SC daily"
                    },
                    restart: "เริ่ม LMWH หลังผ่าตัด 24-72 ชั่วโมง (เมื่อ hemostasis แน่นอน)",
                    restartWarfarin: "เริ่ม warfarin พร้อมกับ LMWH, หยุด LMWH เมื่อ INR > 2.0"
                },
                {
                    name: "IV UFH Bridge",
                    regimen: "停 warfarin 5 วันก่อน, ให้ IV UFH ในโรงพยาบาล",
                    dosing: "Bolus แล้วตามด้วย infusion ปรับตาม aPTT",
                    indication: "ผู้ป่วย renal impairment หรือต้องการการควบคุมที่แม่นยำ"
                }
            ],
            
            noBridgeIndications: [
                "AF with CHA₂DS₂-VASc score ≤ 3 (ในผู้ชาย) หรือ ≤ 4 (ในผู้หญิง)",
                "Mechanical aortic valve without risk factors",
                "VTE > 12 months ago without hypercoagulable state"
            ]
        },
        
        postoperativeManagement: {
            timing: {
                restartWarfarin: "เริ่มในวันผ่าตัดหรือ 1-2 วันหลังผ่าตัด",
                therapeuticINR: "ควรได้ภายใน 4-7 วัน",
                monitoring: "ตรวจ INR วันละครั้งจน stable"
            },
            considerations: [
                "NPO status อาจ affect absorption",
                "Drug interactions กับ postoperative medications",
                "Nutritional status changes"
            ]
        }
    },

    // ข้อมูลโรคประจำตัว
    primaryDiseases: [
        { value: 'AF', label: 'AF (Atrial Fibrillation)', targetINR: '2.0-3.0' },
        { value: 'DVT/PE', label: 'DVT/PE (Venous Thromboembolism)', targetINR: '2.0-3.0' },
        { value: 'MVR', label: 'Mechanical Mitral Valve', targetINR: '2.5-3.5' },
        { value: 'AVR', label: 'Mechanical Aortic Valve', targetINR: '2.0-3.0' },
        { value: 'Bioprosthetic', label: 'Bioprosthetic Valve', targetINR: '1.5-2.5' },
        { value: 'other', label: 'อื่นๆ', targetINR: '2.0-3.0' }
    ],

    // ข้อมูล Target INR
    inrTargets: [
        { value: '2.0-3.0', label: '2.0 - 3.0 (AF, VTE)' },
        { value: '2.5-3.5', label: '2.5 - 3.5 (Mechanical MVR)' },
        { value: '1.5-2.5', label: '1.5 - 2.5 (Bioprosthetic Valve)' },
        { value: '3.0-4.0', label: '3.0 - 4.0 (High-risk MVR)' }
    ],

    // ข้อมูลเหตุผลการนัด
    appointmentReasons: [
        { value: 'routine', label: 'นัดตรวจตามปกติ' },
        { value: 'high_inr', label: 'INR สูง ติดตามใกล้ชิด' },
        { value: 'low_inr', label: 'INR ต่ำ ติดตามใกล้ชิด' },
        { value: 'dose_change', label: 'เปลี่ยนขนาดยา' },
        { value: 'symptoms', label: 'มีอาการผิดปกติ' }
    ],

    // Patient Education Materials
    patientEducation: {
        vitaminKConsistency: {
            title: "หลักการบริโภคอาหารที่มีวิตามินเค",
            keyPoints: [
                "ไม่ต้องงดอาหารที่มีวิตามินเค",
                "บริโภคในปริมาณสม่ำเสมอแต่ละสัปดาห์",
                "หากเปลี่ยนพฤติกรรมการกินมาก ให้แจ้งแพทย์/เภสัชกร"
            ],
            
            foodGroups: [
                {
                    group: "กินได้ปกติ (สม่ำเสมอ)",
                    examples: ["ผักคะน้า 1 จาน ต่อวัน", "บรอกโคลี ½ ถ้วย ต่อวัน", "ผักโขม 1 จาน ต่อวัน"],
                    recommendation: "กินปริมาณเท่าเดิมทุกวัน/ทุกสัปดาห์"
                },
                {
                    group: "กินได้แต่บันทึกปริมาณ",
                    examples: ["น้ำมันพืชสำหรับปรุงอาหาร", "อโวคาโด", "ถั่วเหลืองและผลิตภัณฑ์"],
                    recommendation: "บันทึกเมื่อกินในปริมาณที่ต่างจากปกติ"
                },
                {
                    group: "หลีกเลี่ยงหรือปรึกษาก่อน",
                    examples: ["ชาเขียวเข้มข้น > 3 แก้ว/วัน", "วิตามินเสริมที่มีวิตามิน K", "Green superfood powders"],
                    recommendation: "ปรึกษาก่อนหากต้องการบริโภคเป็นประจำ"
                }
            ]
        },
        
        bleedingPrevention: {
            title: "การป้องกันและสังเกตอาการเลือดออก",
            signsToWatch: [
                {
                    symptom: "เลือดออกที่ต้องไป ER ทันที",
                    examples: [
                        "ปวดหัวรุนแรง/อาเจียนเป็นเลือด",
                        "ไอเป็นเลือด/อาเจียนดำ",
                        "อุจจาระสีดำหรือมีเลือดสด",
                        "เลือดออกไม่หยุด > 10 นาที",
                        "บวม/ปวดข้อรุนแรง (สงสัย hemarthrosis)"
                    ],
                    action: "ไป ER ทันที, แจ้งว่ากิน warfarin"
                },
                {
                    symptom: "เลือดออกที่ควรปรึกษาแพทย์ใน 24 ชม.",
                    examples: [
                        "มีจ้ำเลือดขนาดใหญ่",
                        "เลือดกำเดาไหลไม่หยุดใน 15 นาที",
                        "ปัสสาวะสีชมพู/แดง",
                        "เลือดออกตามไรฟันมาก"
                    ],
                    action: "ตรวจ INR, พบแพทย์"
                },
                {
                    symptom: "เลือดออกเล็กน้อยที่ติดตามเองได้",
                    examples: [
                        "จ้ำเลือดเล็กๆ",
                        "เลือดออกตามไรฟันน้อย",
                        "ประจำเดือนมามากกว่าปกติ"
                    ],
                    action: "บันทึกอาการ, แจ้งแพทย์ในนัดครั้งหน้า"
                }
            ],
            
            preventionTips: [
                "ใช้แปรงสีฟันขนนุ่ม",
                "ใช้มีดโกนไฟฟ้าแทนใบมีด",
                "หลีกเลี่ยงกีฬาที่มีการปะทะ",
                "สวมรองเท้าทุกเวลาเพื่อป้องกันบาดเจ็บ",
                "แจ้งทันตแพทย์/ศัลยแพทย์ว่ากิน warfarin"
            ]
        },
        
        medicationSafety: {
            title: "ความปลอดภัยในการใช้ยา",
            rules: [
                "กินยาเวลาเดียวกันทุกวัน",
                "หากลืมกิน: นึกได้ภายใน 4 ชม. → กินทันที, นึกได้ > 4 ชม. → ข้าม dose",
                "ห้ามกิน dose ที่ลืมเป็น 2 เท่า",
                "บันทึกเวลาและ dose ที่กิน",
                "แจ้งแพทย์ทุกครั้งที่มีการเริ่ม/หยุดยาอื่น"
            ],
            
            OTCMedications: {
                safe: ["Acetaminophen (< 2 g/day)", "Artificial tears", "Most antihistamines"],
                avoid: ["Aspirin/NSAIDs", "Ibuprofen/Naproxen", "Herbal supplements (unless approved)"],
                consultFirst: ["Cold medicines", "Antacids", "Laxatives"]
            }
        }
    },

    // Monitoring Protocols
    monitoringProtocols: {
        initialPhase: {
            duration: "สัปดาห์ที่ 1-4",
            frequency: "ตรวจ INR 2-3 ครั้งต่อสัปดาห์",
            actions: [
                "ปรับ dose ตาม INR response",
                "ประเมิน adherence",
                "ให้ patient education",
                "ประเมิน drug/food interactions"
            ],
            goal: "ได้ INR ใน therapeutic range ≥ 60% ของเวลา"
        },
        
        stabilizationPhase: {
            duration: "สัปดาห์ที่ 5-12",
            frequency: "ตรวจ INR ทุก 1-2 สัปดาห์",
            actions: [
                "fine-tune dose",
                "ประเมิน consistency ของ lifestyle factors",
                "reinforce education"
            ],
            goal: "ได้ INR ใน therapeutic range ≥ 70% ของเวลา"
        },
        
        maintenancePhase: {
            stablePatients: {
                criteria: [
                    "INR stable ใน therapeutic range ต่อเนื่อง ≥ 8 สัปดาห์",
                    "No dose changes ใน 8 สัปดาห์",
                    "No changes ใน interacting medications",
                    "Stable diet/lifestyle"
                ],
                frequency: "ทุก 4 สัปดาห์",
                exceptions: "พิจารณา extend ถึงทุก 12 สัปดาห์สำหรับ very stable patients"
            },
            
            lessStablePatients: {
                criteria: [
                    "INR variability มาก",
                    "Frequent dose adjustments",
                    "Multiple comorbidities",
                    "Polypharmacy"
                ],
                frequency: "ทุก 2-3 สัปดาห์",
                considerations: "พิจารณา home INR monitoring"
            }
        },
        
        specialSituations: {
            afterDoseChange: "ตรวจ INR ใน 5-7 วัน",
            afterInteractingDrug: "ตรวจ INR ใน 3-5 วัน",
            illness: "ตรวจ INR หากมี vomiting/diarrhea > 24 ชม.",
            dietChange: "ตรวจ INR ใน 3-7 วันหลังการเปลี่ยนอาหารครั้งใหญ่",
            travel: "ตรวจ INR ก่อนและหลัง travel ยาว"
        }
    },

    // Quality Metrics & Documentation
    qualityMetrics: {
        ttrCalculation: {
            method: "Rosendaal method (linear interpolation)",
            target: "Time in Therapeutic Range (TTR)",
            goals: [
                { level: "Excellent", ttr: "> 70%" },
                { level: "Good", ttr: "60-70%" },
                { level: "Needs improvement", ttr: "< 60%" }
            ],
            actions: [
                {
                    ttr: "< 60%",
                    interventions: [
                        "ประเมิน adherence",
                        "Review drug interactions",
                        "Assess diet consistency",
                        "พิจารณาเพิ่ม monitoring frequency",
                        "Consider patient education reinforcement"
                    ]
                },
                {
                    ttr: "< 50%",
                    interventions: [
                        "Refer to anticoagulation clinic",
                        "Consider alternative anticoagulants",
                        "Home INR monitoring",
                        "Comprehensive medication review"
                    ]
                }
            ]
        },
        
        documentationRequirements: {
            essentialElements: [
                "INR value และวันที่ตรวจ",
                "Current warfarin dose และ regimen",
                "INR target range",
                "New dose recommendations (ถ้ามี)",
                "Reason for dose change",
                "Next appointment date",
                "Patient instructions/education given",
                "Signs/symptoms to watch for"
            ],
            
            complianceTracking: [
                "Number of missed doses",
                "INR testing adherence",
                "Clinic appointment adherence",
                "Medication refill patterns"
            ]
        },
        
        adverseEventReporting: {
            bleedingEvents: {
                majorBleeding: [
                    "Fatal bleeding",
                    "Symptomatic bleeding ใน critical area",
                    "Bleeding causing hemoglobin drop ≥ 2 g/dL",
                    "Bleeding requiring transfusion ≥ 2 units"
                ],
                minorBleeding: "All other clinically relevant bleeding",
                documentation: [
                    "Site และ severity ของ bleeding",
                    "INR at time of event",
                    "Interventions required",
                    "Outcome",
                    "Changes to anticoagulation therapy"
                ]
            },
            
            thromboembolicEvents: [
                "Stroke/TIA",
                "PE/DVT recurrence",
                "Valve thrombosis",
                "Systemic embolism"
            ]
        }
    },

    // Implementation Guide
    implementationGuide: {
        trainingPoints: [
            "เน้นความสำคัญของ dietary consistency มากกว่าการหลีกเลี่ยง",
            "สอนการประเมิน bleeding risk อย่างเป็นระบบ",
            "ฝึกการคำนวณและตีความ TTR",
            "อธิบาย bridge therapy protocols"
        ],
        
        patientResources: [
            "สร้าง warfarin diary/logbook template",
            "พัฒนามือถือ app สำหรับ tracking",
            "จัดทำ educational materials ภาษาไทย",
            "สร้าง checklist สำหรับ preoperative assessment"
        ]
    },

    // ============================================
    // ฟังก์ชันช่วยเหลือ
    // ============================================

    // ค้นหา regimen จากโค้ด
    findRegimenByCode: function(code) {
        // ตรวจสอบทั้ง regimens ปกติและ high-risk regimens
        const standardRegimen = this.regimens.find(r => r.code === code);
        if (standardRegimen) return standardRegimen;
        
        const highRiskRegimen = this.highRiskRegimens.find(r => r.code === code);
        return highRiskRegimen || null;
    },

    // ค้นหา regimen ที่ใกล้เคียงจาก TWD
    findClosestRegimen: function(targetTWD) {
        let closest = null;
        let minDiff = Infinity;
        
        // ค้นหาใน regimens ปกติ
        this.regimens.forEach(regimen => {
            const diff = Math.abs(parseInt(regimen.twd) - targetTWD);
            if (diff < minDiff) {
                minDiff = diff;
                closest = regimen;
            }
        });
        
        // ค้นหาใน high-risk regimens ด้วย
        this.highRiskRegimens.forEach(regimen => {
            const diff = Math.abs(parseInt(regimen.twd) - targetTWD);
            if (diff < minDiff) {
                minDiff = diff;
                closest = regimen;
            }
        });
        
        return closest;
    },

    // สร้าง options สำหรับ dropdown
    generateRegimenOptions: function() {
        const standardOptions = this.regimens.map(regimen => ({
            value: regimen.code,
            label: `${regimen.twd} mg/wk - ${regimen.desc}`,
            twd: regimen.twd,
            avgMgPerDay: (parseInt(regimen.twd) / 7).toFixed(1),
            desc: regimen.desc,
            doses: regimen.doses,
            type: 'standard'
        }));
        
        const highRiskOptions = this.highRiskRegimens.map(regimen => ({
            value: regimen.code,
            label: `${regimen.twd} mg/wk - ${regimen.desc} (High-Risk)`,
            twd: regimen.twd,
            avgMgPerDay: (parseInt(regimen.twd) / 7).toFixed(1),
            desc: regimen.desc,
            doses: regimen.doses,
            type: 'high-risk',
            targetINR: regimen.targetINR,
            indication: regimen.indication
        }));
        
        return [...standardOptions, ...highRiskOptions];
    },

    // คำนวณตารางยา
    calculateMedicationSchedule: function(code) {
        const regimen = this.findRegimenByCode(code);
        if (!regimen) return null;
        
        const isHighRisk = this.highRiskRegimens.some(r => r.code === code);
        
        return {
            code: regimen.code,
            desc: regimen.desc,
            twd: regimen.twd,
            avgMgPerDay: (parseInt(regimen.twd) / 7).toFixed(1),
            weeklyTablets: regimen.weeklyTablets,
            doses: regimen.doses,
            isHighRisk: isHighRisk,
            targetINR: regimen.targetINR || this.getTargetINRForRegimen(regimen),
            indication: regimen.indication || null,
            additionalMeds: regimen.additionalMeds || null,
            dailySchedule: regimen.doses.map((dose, index) => ({
                day: ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อาทิตย์'][index],
                dose: dose,
                hasMedication: dose > 0
            }))
        };
    },

    // คำนวณ TWD จาก current regimen
    calculateCurrentTWD: function(regimenCode) {
        const regimen = this.findRegimenByCode(regimenCode);
        return regimen ? parseInt(regimen.twd) : 0;
    },

    // คำนวณ % การเปลี่ยนแปลงยา
    calculateDoseChangePercent: function(currentTWD, newTWD) {
        if (!currentTWD || currentTWD === 0) return 0;
        return ((newTWD - currentTWD) / currentTWD) * 100;
    },

    // ฟังก์ชันใหม่: ประเมินความเหมาะสมของ INR สำหรับผู้ป่วย
    evaluateINRAppropriateness: function(currentINR, targetRange, diagnosis) {
        const [low, high] = targetRange.split('-').map(Number);
        
        if (currentINR < low) {
            return {
                status: 'ต่ำกว่าเป้า',
                action: this.getActionForLowINR(currentINR, diagnosis),
                urgency: currentINR < 1.0 ? 'สูง' : 'ปานกลาง',
                nextCheck: currentINR < 1.0 ? '3-5 วัน' : '1 สัปดาห์'
            };
        } else if (currentINR > high) {
            return {
                status: 'สูงกว่าเป้า',
                action: this.getActionForHighINR(currentINR, diagnosis),
                urgency: currentINR > 5.0 ? 'สูง' : 'ปานกลาง',
                nextCheck: currentINR > 5.0 ? 'ทันที' : '1 สัปดาห์'
            };
        } else {
            return {
                status: 'อยู่ในเป้า',
                action: 'รักษา dose เดิม',
                urgency: 'ต่ำ',
                nextCheck: 'ตามนัดปกติ'
            };
        }
    },

    // ฟังก์ชันใหม่: รับคำแนะนำสำหรับ INR ต่ำ
    getActionForLowINR: function(inr, diagnosis) {
        if (inr < 1.0) {
            return 'เพิ่ม dose 10-20% และพิจารณา loading dose';
        } else if (inr < 1.5) {
            return 'เพิ่ม dose 5-15%';
        } else {
            return 'ปรับ dose เล็กน้อยหรือรักษา dose เดิม';
        }
    },

    // ฟังก์ชันใหม่: รับคำแนะนำสำหรับ INR สูง
    getActionForHighINR: function(inr, diagnosis) {
        if (inr > 5.0) {
            return 'หยุด warfarin 1-2 doses, พิจารณา Vitamin K oral';
        } else if (inr > 3.5 && diagnosis === 'MVR') {
            return 'หยุด 1 dose, ลด dose 5-10%';
        } else if (inr > 3.0) {
            return 'หยุด 1 dose, ลด dose 10-20%';
        } else {
            return 'ลด dose เล็กน้อย';
        }
    },

    // ฟังก์ชันใหม่: ตรวจสอบปฏิกิริยาระหว่างยา
    checkDrugInteractions: function(medications) {
        const interactions = [];
        
        medications.forEach(med => {
            const interaction = this.drugInteractions.find(di => 
                di.drug.toLowerCase().includes(med.toLowerCase()) ||
                med.toLowerCase().includes(di.drug.toLowerCase())
            );
            
            if (interaction) {
                interactions.push({
                    medication: med,
                    interaction: interaction,
                    recommendation: this.getInteractionRecommendation(interaction.severity)
                });
            }
        });
        
        return interactions;
    },

    // ฟังก์ชันใหม่: คำแนะนำสำหรับปฏิกิริยาระหว่างยา
    getInteractionRecommendation: function(severity) {
        switch(severity) {
            case 'สูงมาก':
                return 'หลีกเลี่ยงการใช้ร่วมกัน, พิจารณาเปลี่ยนยา';
            case 'สูง':
                return 'ปรับ dose warfarin, ตรวจ INR บ่อยขึ้น';
            case 'ปานกลาง':
                return 'ติดตามอาการ, ตรวจ INR หลังเริ่มยาใหม่';
            default:
                return 'ติดตามอาการทั่วไป';
        }
    },

    // ฟังก์ชันใหม่: ประเมินความเสี่ยงเลือดออก
    assessBleedingRisk: function(patientData) {
        const riskFactors = {
            age: patientData.age >= 65 ? 1 : 0,
            history: patientData.bleedingHistory ? 1 : 0,
            comorbidities: patientData.comorbidities ? 1 : 0,
            medications: patientData.interactingMeds ? 1 : 0,
            inrControl: patientData.poorINRControl ? 1 : 0
        };
        
        const totalScore = Object.values(riskFactors).reduce((a, b) => a + b, 0);
        
        if (totalScore >= 4) return 'สูง';
        if (totalScore >= 2) return 'ปานกลาง';
        return 'ต่ำ';
    },

    // ฟังก์ชันใหม่: คำแนะนำการนัดตาม INR
    getAppointmentRecommendation: function(inrStatus, bleedingRisk) {
        if (inrStatus === 'สูงกว่าเป้า' && bleedingRisk === 'สูง') {
            return {
                type: 'urgent',
                interval: '24-48 ชั่วโมง',
                tests: ['INR', 'CBC', 'Renal function']
            };
        } else if (inrStatus === 'สูงกว่าเป้า' || inrStatus === 'ต่ำกว่าเป้า') {
            return {
                type: 'soon',
                interval: '3-7 วัน',
                tests: ['INR']
            };
        } else {
            return {
                type: 'routine',
                interval: '4 สัปดาห์',
                tests: ['INR']
            };
        }
    },

    // ฟังก์ชันใหม่: สร้าง patient education summary
    generatePatientSummary: function(regimenCode, targetINR, interactions = []) {
        const schedule = this.calculateMedicationSchedule(regimenCode);
        if (!schedule) return null;
        
        return {
            medicationSchedule: schedule.dailySchedule,
            targetINR: targetINR,
            warnings: this.getPatientWarnings(interactions),
            followUp: this.getFollowUpInstructions(schedule, interactions),
            emergencyContacts: this.getEmergencyContacts()
        };
    },

    // ฟังก์ชันช่วยเหลือสำหรับ generatePatientSummary
    getPatientWarnings: function(interactions) {
        const warnings = ['หลีกเลี่ยง aspirin/NSAIDs', 'แจ้งแพทย์ทุกครั้งที่ได้รับยาอื่น'];
        
        if (interactions.length > 0) {
            interactions.forEach(interaction => {
                warnings.push(`ระวังการใช้ ${interaction.medication} ร่วมกับ warfarin`);
            });
        }
        
        return warnings;
    },

    getFollowUpInstructions: function(schedule, interactions) {
        const instructions = [
            `กินยาตามตาราง: ${schedule.desc}`,
            'บันทึกอาการเลือดออกผิดปกติ',
            'แจ้งแพทย์หากเปลี่ยนอาหารหรือยาใหม่'
        ];
        
        if (interactions.some(i => i.interaction.severity === 'สูง')) {
            instructions.push('ตรวจ INR บ่อยขึ้นเนื่องจากมีปฏิกิริยาระหว่างยา');
        }
        
        return instructions;
    },

    getEmergencyContacts: function() {
        return {
            clinic: '02-XXX-XXXX',
            emergency: '1669',
            pharmacy: 'คลินิก warfarin เภสัชกรรม'
        };
    },

    // ฟังก์ชันใหม่: คำนวณ TTR จาก INR readings
    calculateTTR: function(inrReadings, targetRange) {
        if (!inrReadings || inrReadings.length < 2) return 0;
        
        const [low, high] = targetRange.split('-').map(Number);
        let totalDays = 0;
        let inRangeDays = 0;
        
        // เรียงลำดับวันที่
        inrReadings.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        for (let i = 0; i < inrReadings.length - 1; i++) {
            const current = inrReadings[i];
            const next = inrReadings[i + 1];
            
            const daysBetween = Math.round((new Date(next.date) - new Date(current.date)) / (1000 * 60 * 60 * 24));
            totalDays += daysBetween;
            
            if (current.inr >= low && current.inr <= high) {
                inRangeDays += daysBetween;
            }
        }
        
        return totalDays > 0 ? Math.round((inRangeDays / totalDays) * 100) : 0;
    },

    // ฟังก์ชันใหม่: แปลง TWD เป็น mg/day
    convertTWDToDailyDose: function(twd) {
        const daily = twd / 7;
        return {
            mgPerDay: daily.toFixed(1),
            tabletsPerDay: (daily / 2.5).toFixed(1), // Assuming 2.5mg tablets
            explanation: `สัปดาห์ละ ${twd}mg = วันละ ${daily.toFixed(1)}mg (ประมาณ ${(daily / 2.5).toFixed(1)} เม็ด)`
        };
    },

    // ฟังก์ชันเพิ่มเติม: คำนวณ Target INR จากโรคประจำตัว
    getTargetINRForDisease: function(diseaseCode) {
        const disease = this.primaryDiseases.find(d => d.value === diseaseCode);
        return disease ? disease.targetINR : '2.0-3.0';
    },

    // ฟังก์ชันเพิ่มเติม: สร้างรายงานการประเมินผู้ป่วย
    generatePatientAssessment: function(patientData) {
        const {
            currentINR,
            targetINR,
            diagnosis,
            currentRegimen,
            otherMedications = [],
            age,
            bleedingHistory = false,
            comorbidities = []
        } = patientData;
        
        const inrAssessment = this.evaluateINRAppropriateness(currentINR, targetINR, diagnosis);
        const interactions = this.checkDrugInteractions(otherMedications);
        const bleedingRisk = this.assessBleedingRisk({
            age: age,
            bleedingHistory: bleedingHistory,
            comorbidities: comorbidities.length > 0,
            interactingMeds: interactions.length > 0,
            poorINRControl: inrAssessment.status !== 'อยู่ในเป้า'
        });
        
        const appointment = this.getAppointmentRecommendation(inrAssessment.status, bleedingRisk);
        const patientSummary = this.generatePatientSummary(currentRegimen, targetINR, interactions);
        
        return {
            patientInfo: {
                age: age,
                diagnosis: diagnosis,
                comorbidities: comorbidities
            },
            inrAssessment: inrAssessment,
            bleedingRisk: {
                level: bleedingRisk,
                factors: {
                    age: age >= 65 ? 'อายุ ≥ 65 ปี' : null,
                    bleedingHistory: bleedingHistory ? 'ประวัติเลือดออก' : null,
                    comorbidities: comorbidities.length > 0 ? 'มีโรคประจำตัว' : null,
                    interactingMeds: interactions.length > 0 ? 'มียาที่มีปฏิกิริยา' : null,
                    inrControl: inrAssessment.status !== 'อยู่ในเป้า' ? 'INR ไม่คงที่' : null
                }.filter(f => f !== null)
            },
            drugInteractions: interactions,
            appointment: appointment,
            patientInstructions: patientSummary,
            recommendations: this.generateRecommendations(inrAssessment, interactions, bleedingRisk)
        };
    },

    // ฟังก์ชันเพิ่มเติม: สร้างคำแนะนำจากข้อมูลประเมิน
    generateRecommendations: function(inrAssessment, interactions, bleedingRisk) {
        const recommendations = [];
        
        // คำแนะนำจาก INR assessment
        recommendations.push(`INR: ${inrAssessment.action}`);
        
        // คำแนะนำจาก drug interactions
        if (interactions.length > 0) {
            interactions.forEach(interaction => {
                recommendations.push(`${interaction.medication}: ${interaction.interaction.action}`);
            });
        }
        
        // คำแนะนำจาก bleeding risk
        if (bleedingRisk === 'สูง') {
            recommendations.push('ติดตามอาการเลือดออกใกล้ชิด');
            recommendations.push('พิจารณาปรับลด warfarin dose');
        } else if (bleedingRisk === 'ปานกลาง') {
            recommendations.push('เฝ้าระวังอาการเลือดออก');
        }
        
        return recommendations;
    }
};

window.ClinicalData = ClinicalData;
console.log('📊 โหลดข้อมูลทางคลินิกสำเร็จ (อัปเดตตาม AHA guideline)');