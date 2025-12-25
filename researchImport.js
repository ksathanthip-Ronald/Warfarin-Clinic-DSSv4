<!-- researchAdmin.html -->
<div class="research-admin">
    <h3><i class="fas fa-database"></i> Research Data Hub</h3>
    
    <!-- Import จาก HIS -->
    <div class="import-section">
        <h4>1. นำเข้าข้อมูลจากระบบเดิม (HIS)</h4>
        <p>ช่วงเวลา: พ.ค. 2568 - ธ.ค. 2568</p>
        <input type="file" id="hisFile" accept=".csv,.xlsx,.xls">
        <button onclick="importHISData()">นำเข้าจาก HIS</button>
    </div>
    
    <!-- Import จาก DSS -->
    <div class="import-section">
        <h4>2. นำเข้าข้อมูลจากระบบ DSS</h4>
        <p>ช่วงเวลา: ม.ค. 2569 - มิ.ย. 2569</p>
        <button onclick="importDSSData()">นำเข้าจาก DSS</button>
    </div>
    
    <!-- สรุปข้อมูล -->
    <div class="summary-section" id="researchSummary">
        <!-- จะแสดงสรุปข้อมูล -->
    </div>
    
    <!-- Export -->
    <div class="export-section">
        <button onclick="researchImporter.exportResearchData()">
            <i class="fas fa-file-export"></i> Export ข้อมูลวิจัย
        </button>
        <button onclick="generateResearchReport()">
            <i class="fas fa-chart-bar"></i> สร้างรายงานวิจัย
        </button>
    </div>
</div>