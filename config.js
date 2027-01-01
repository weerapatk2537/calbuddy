/* ใส่ค่าจาก Firebase Console > Project settings > Your apps
   ค่า firebase ในไฟล์นี้เปิดเผยได้ ความปลอดภัยมาจาก firestore.rules และ App Check
   ห้ามใส่ Gemini API key หรือ service account ในไฟล์นี้ */
export const firebaseConfig = {
  apiKey: "AIzaSyDIQg81wfTFQ_XOJ2TBDRgVAjf4_D7hzFI",
  authDomain: "calbuddy-d7f32.firebaseapp.com",
  projectId: "calbuddy-d7f32",
  storageBucket: "calbuddy-d7f32.firebasestorage.app",
  messagingSenderId: "661489230568",
  appId: "1:661489230568:web:7ad30a5990af63e935df5d",
};
export const recaptchaEnterpriseKey = "6LeyClYuAAAAAHprN_TGuPkHde7oGQTXFUdeydyY"; // site key จาก reCAPTCHA Enterprise
export const contactEmail = "weeraphat.kongkul@gmail.com";           // อีเมลติดต่อเรื่องข้อมูลส่วนบุคคล แสดงในหน้าความเป็นส่วนตัว
export const aiModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash"]; // ใช้ตัวแรกก่อน ถ้าเต็มหรือผิดพลาดจึงใช้ตัวถัดไป
export const aiPerDay = 10;               // จำนวนครั้งที่คำนวณด้วย AI ต่อคนต่อวัน
export const coachPerDay = 20;             // จำนวนข้อความถึง Coach AI ต่อคนต่อวัน
