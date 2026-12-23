console.log("เชื่อมไฟล์ JavaScript สำเร็จ");
const fullName = "หมู";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

// [ขั้นตอนที่ 3] ฟังก์ชันคำนวณเกรด
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบเรียกใช้งาน 5 ค่าที่แตกต่างกัน (เพิ่ม 75 และ 50 ให้ครบตามโจทย์)
console.log(getGrade(95)); // A
console.log(getGrade(75)); // B
console.log(getGrade(65)); // C
console.log(getGrade(50)); // F
console.log(getGrade(40)); // F

// ตรวจค่าขอบ (ต้องได้ true ทั้ง 6 บรรทัด)
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// [ขั้นตอนที่ 4] วนซ้ำแสดงรายวิชาที่สนใจ
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}