/**
 * Workshop หน้า 11 และ 14
 * ควบคุมการแสดงผลรูปภาพขนาดใหญ่ใน Modal
 */

const fullImg = document.querySelector(".full-image");
const smallImg = document.querySelectorAll(".gallery img");
const modal = document.querySelector(".modal");

// ฟังก์ชันเมื่อคลิกรูปภาพเล็ก (หน้า 11)
smallImg.forEach(img => {
    img.addEventListener("click", () => {
        // ดึงค่าจาก alt attribute (เช่น "1", "2")
        const fullsize = img.getAttribute("alt");
        
        // สร้าง path ไปยังรูปภาพขนาดใหญ่ในโฟลเดอร์ full
        // ใช้เครื่องหมาย Backtick (Alt + 96) ตามคำแนะนำในใบงาน
        const path = `foods-images/full/${fullsize}.jpg`;
        
        // กำหนดแหล่งที่มาของรูปภาพและเปิด Modal
        fullImg.src = path;
        modal.classList.add("open");
    });
});

// Workshop หน้า 14: ปิด Modal เมื่อคลิกที่พื้นหลัง
modal.addEventListener("click", (e) => {
    // ตรวจสอบว่าคลิกที่ตัว modal (พื้นหลังสีดำ) ไม่ใช่ที่ตัวรูปภาพ
    if (e.target.classList.contains("modal")) {
        modal.classList.remove("open");
        fullImg.src = ""; // เคลียร์รูปภาพออกเมื่อปิดหน้าต่าง
    }
});