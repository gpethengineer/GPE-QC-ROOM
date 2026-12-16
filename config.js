/* ตั้งค่าเว็บ QC — แก้แค่ไฟล์นี้
   API_URL  : URL ของ Web App (Apps Script) ที่ลงท้าย /exec  — เว้นว่าง = โหมดทดลอง (ส่งอีเมลจำลอง ข้อมูลอยู่ในเครื่อง)
   KEY      : รหัสกันคนนอกยิงมั่ว ต้องตรงกับ Script Property "QC_KEY" (ถ้าไม่ตั้งใน Script ก็เว้นว่างได้) */
window.GPE_QC = {
  API_URL: "",
  KEY: ""
};
