/* =========================================================
   ภาพประกอบการบ้าน (วาดเป็นเส้นโทนทอง ใช้บนการ์ดการบ้านและภาพ info)
   - ART: ภาพตามเนื้องาน ใส่ชื่อภาพใน homework.js ช่อง art เช่น art: "vlog"
     งานใหม่ที่ไม่มีภาพตรง ให้วาดภาพใหม่เพิ่มที่นี่ (viewBox 0 0 120 120 · เส้นใช้ currentColor)
   - TONES: สีพื้นการ์ดของแต่ละวิชา (ชื่อวิชาต้องตรงกับ subj) วิชาที่ไม่มีในรายการใช้สีม่วงของห้อง
   ========================================================= */
window.M54_HW_ART = {
  /* ท่องอาขยาน ลิลิตตะเลงพ่าย: ช้างศึก (ยุทธหัตถี) + สมุดไทย + คลื่นเสียงท่อง */
  recite: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M50 34l10-14 10 14" /><path d="M54 30h12" opacity=".7" />' +
    '<path d="M44 46c0-9 7-14 16-14s16 5 16 14c0 6-3 10-6 13v22c0 5 3 8 7 7" />' +
    '<path d="M44 46c0 6 3 10 6 13v8" />' +
    '<path d="M44 42c-10-6-24-2-26 10-2 11 6 22 18 22 5 0 8-3 10-6" />' +
    '<path d="M76 42c10-6 24-2 26 10 2 11-6 22-18 22-5 0-8-3-10-6" />' +
    '<circle cx="53" cy="47" r="2" fill="currentColor" /><circle cx="67" cy="47" r="2" fill="currentColor" />' +
    '<path d="M52 64c-4 3-7 7-8 12M68 64c4 3 7 7 8 12" />' +
    '<rect x="14" y="98" width="92" height="12" rx="3" /><circle cx="34" cy="104" r="1.8" fill="currentColor" /><circle cx="86" cy="104" r="1.8" fill="currentColor" />' +
    '<path d="M42 104h36" opacity=".6" /></g>',
  /* จดคำศัพท์: สมุดจดพร้อม Aa และปากกา */
  vocab: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="14" y="18" width="62" height="86" rx="6" /><path d="M25 18v86" opacity=".55" />' +
    '<path d="M35 62l9-24 9 24M38 54h12" /><path d="M66 56a5 5 0 1 0 0 1v6" />' +
    '<path d="M35 78h30M35 88h20" opacity=".7" />' +
    '<path d="M104 18l6 6-24 40-9 5 1-10z" /><path d="M99 26l6 6" /></g>',
  /* เรื่องเล่าช่วงปิดภาค: หนังสือเปิด ดวงอาทิตย์ และกระเป๋านักเรียน */
  story: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M60 58c-12-8-28-9-44-6v48c16-3 32-2 44 6 12-8 28-9 44-6V52c-16-3-32-2-44 6z" /><path d="M60 58v48" />' +
    '<path d="M26 66h22M26 76h22M26 86h16M72 66h22M72 76h22M72 86h16" opacity=".65" />' +
    '<circle cx="60" cy="26" r="9" /><path d="M60 8v5M60 39v5M42 26h5M73 26h5M47 13l3 3M70 36l3 3M73 13l-3 3M50 36l-3 3" opacity=".85" /></g>',
  /* ทำสไลด์นำเสนอจังหวัด: จอนำเสนอ หมุดแผนที่ ภูเขา */
  slides: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="12" y="20" width="96" height="62" rx="5" /><path d="M60 82v14M44 106l16-10 16 10" />' +
    '<path d="M20 74l20-24 14 16 10-10 18 18" opacity=".8" />' +
    '<path d="M88 30c-7 0-12 5-12 11 0 9 12 20 12 20s12-11 12-20c0-6-5-11-12-11z" /><circle cx="88" cy="41" r="4" />' +
    '<path d="M24 32h22M24 40h14" opacity=".6" /></g>',
  /* ทำ vlog ไปเที่ยว: กล้องวิดีโอ ปุ่มเล่น และเพื่อนในกลุ่ม */
  vlog: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="12" y="30" width="70" height="50" rx="8" /><path d="M82 46l24-14v46L82 64" />' +
    '<path d="M40 44v22l18-11z" fill="currentColor" fill-opacity=".25" />' +
    '<circle cx="24" cy="40" r="3" fill="currentColor" />' +
    '<g opacity=".85"><circle cx="20" cy="96" r="5" /><circle cx="38" cy="96" r="5" /><circle cx="56" cy="96" r="5" /><circle cx="74" cy="96" r="5" />' +
    '<path d="M12 112c0-6 4-9 8-9s8 3 8 9M30 112c0-6 4-9 8-9s8 3 8 9M48 112c0-6 4-9 8-9s8 3 8 9M66 112c0-6 4-9 8-9s8 3 8 9" /></g>' +
    '<path d="M98 92h8M102 88v8" /></g>',
  /* สร้างโปรไฟล์ส่วนตัว: บัตรประวัติ รูปคน และดาว */
  profile: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="14" y="26" width="92" height="68" rx="8" /><path d="M48 26v-8h24v8" />' +
    '<circle cx="40" cy="52" r="10" /><path d="M24 82c0-10 7-16 16-16s16 6 16 16" />' +
    '<path d="M66 50h28M66 62h22M66 74h26" opacity=".75" />' +
    '<path d="M96 100l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" /></g>',
  /* โปรแกรมรักสุขภาพ 7 วัน: หัวใจ คลื่นชีพจร และปฏิทิน 7 ช่อง */
  health: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M60 64C44 52 28 42 28 28c0-8 6-14 14-14 7 0 12 4 18 11 6-7 11-11 18-11 8 0 14 6 14 14 0 14-16 24-32 36z" />' +
    '<path d="M30 36h14l5-9 7 18 6-12 4 3h24" opacity=".9" />' +
    '<rect x="14" y="76" width="92" height="32" rx="5" />' +
    '<path d="M27 76v32M40 76v32M53 76v32M67 76v32M80 76v32M93 76v32" opacity=".5" />' +
    '<path d="M18 92l3 3 4-6M31 92l3 3 4-6M44 92l3 3 4-6" /></g>',
  /* ทำสไลด์จากเรื่องในหนังสือวรรณคดี: หนังสือเปิด ลายกนก และจอนำเสนอ */
  litslides: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="48" y="10" width="64" height="44" rx="4" /><path d="M80 54v8M70 66l10-4 10 4" />' +
    '<path d="M56 21h24M56 29h14" opacity=".6" /><path d="M98 46c-7-5-7-14 0-21 7 7 7 16 0 21z" /><path d="M98 46v-9" opacity=".7" />' +
    '<path d="M40 80c-9-6-20-7-30-5v30c10-2 21-1 30 5 9-6 20-7 30-5V75c-10-2-21-1-30 5z" /><path d="M40 80v30" />' +
    '<path d="M16 87h16M16 95h16M48 87h16M48 95h16" opacity=".6" />' +
    '<path d="M26 70c0-14 6-22 16-26" /><path d="M36 40l7 4-4 7" /></g>',
  /* แบบฝึกหัดภาษาอังกฤษและอ่านออกเสียง: สมุดแบบฝึกหัด ช่องติ๊ก และกล่องคำพูด */
  workbook: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="10" y="22" width="64" height="88" rx="6" /><path d="M22 22v88" opacity=".55" />' +
    '<rect x="31" y="38" width="11" height="11" rx="2" /><path d="M33 43l3 3 5-6" /><path d="M48 44h18" opacity=".7" />' +
    '<rect x="31" y="60" width="11" height="11" rx="2" /><path d="M48 66h18" opacity=".7" />' +
    '<rect x="31" y="82" width="11" height="11" rx="2" /><path d="M33 87l3 3 5-6" /><path d="M48 88h18" opacity=".7" />' +
    '<path d="M86 12h22a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H98l-8 8v-8h-4a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" /><path d="M88 23h18M88 30h11" opacity=".7" />' +
    '<path d="M86 64c4 4 4 12 0 16M95 58c7 7 7 21 0 28" opacity=".85" /></g>',
  /* จับคู่วาดรูปเหมือน: ขาตั้งภาพ ภาพใบหน้า ดินสอ และเพื่อนคู่ */
  portrait: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="32" y="12" width="58" height="56" rx="3" /><path d="M46 112l12-44M78 112L66 68M61 68v40" />' +
    '<circle cx="61" cy="34" r="11" /><path d="M43 64c2-9 9-14 18-14s16 5 18 14" />' +
    '<circle cx="57" cy="33" r="1.6" fill="currentColor" /><circle cx="65" cy="33" r="1.6" fill="currentColor" /><path d="M57 39c2 2 6 2 8 0" />' +
    '<path d="M104 40l7 7-14 28-8 3 1-8z" /><path d="M100 48l7 7" opacity=".7" />' +
    '<circle cx="16" cy="66" r="7" /><path d="M4 90c0-8 5-12 12-12s12 4 12 12" /></g>',
  /* ใบกิจกรรมคณิตศาสตร์: ใบงาน กราฟ เครื่องหมายราก และดินสอ */
  mathsheet: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 16a6 6 0 0 1 6-6h52l14 14v80a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z" /><path d="M76 10v14h14" />' +
    '<path d="M30 72V34M30 72h48" opacity=".7" /><path d="M32 68c10-2 16-28 28-28s12 10 16 14" />' +
    '<path d="M30 88l4 6 6-14h14" /><path d="M62 84l8 8M70 84l-8 8" />' +
    '<path d="M102 50l8 4-16 40-7 4-1-8z" /><path d="M98 58l8 4" opacity=".7" /></g>',
  /* เลือกสินค้าหรือบริการและบอกเหตุผลที่ควรซื้อ: ถุงช้อปปิ้ง ป้ายราคาเงินบาท และคำถาม */
  market: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M14 46h50l-4 60H18z" /><path d="M28 46v-8a11 11 0 0 1 22 0v8" /><path d="M39 70v14M32 77h14" opacity=".7" />' +
    '<g transform="rotate(-18 90 36)"><path d="M70 24h30l10 12-10 12H70z" /><circle cx="101" cy="36" r="2.5" />' +
    '<path d="M76 28h7a4 4 0 0 1 0 8h-7M76 36h8a4.5 4.5 0 0 1 0 9h-8M76 28v17M80 25v23" /></g>' +
    '<path d="M82 66h24a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H94l-8 8v-8h-4a6 6 0 0 1-6-6V72a6 6 0 0 1 6-6z" />' +
    '<path d="M89 77a5 5 0 1 1 6 5v3" /><circle cx="95" cy="90" r="1.8" fill="currentColor" /></g>',
  /* ภาพถ่ายตัวเองในกีฬาสีพร้อมคำอธิบาย: รูปโพลารอยด์ ลูกวอลเลย์บอล ธงคณะสี และปากกา */
  sportphoto: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<g transform="rotate(-8 50 54)"><rect x="12" y="14" width="74" height="84" rx="4" /><rect x="20" y="22" width="58" height="52" rx="2" opacity=".55" />' +
    '<circle cx="49" cy="48" r="17" /><path d="M49 48c0-8-3-13-9-16M49 48c7-3 13-3 17 2M49 48c-5 5-5 11-2 17M33 42c6 4 12 6 16 6" />' +
    '<path d="M24 86h34" opacity=".7" /></g>' +
    '<path d="M96 10v40" /><path d="M96 12h18l-5 7 5 7H96" />' +
    '<path d="M110 62l6 6-18 28-8 3 1-8z" /><path d="M66 112h22" opacity=".7" /></g>',
  /* การจัดตกแต่งบ้านและโรงเรียน: บ้าน ภาพติดผนัง โคมไฟ และกระถางต้นไม้ */
  decor: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M10 56L60 16l50 40" /><path d="M22 47v61h76V47" /><circle cx="60" cy="36" r="6" />' +
    '<rect x="32" y="56" width="26" height="18" rx="1.5" /><path d="M35 71l7-8 5 5 3-3 6 6" opacity=".75" />' +
    '<path d="M74 58h16l-3 10h-10z" /><path d="M82 68v32M75 100h14" />' +
    '<path d="M32 92h20l-3 16H35z" /><path d="M42 92c0-8-6-12-11-12 0 6 4 10 11 12zM42 92c0-9 6-13 11-13 0 7-5 11-11 13z" /></g>',
  /* ใบงานวิทยาการข้อมูล: ฐานข้อมูล แว่นขยาย และกราฟแท่ง */
  datasci: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<ellipse cx="30" cy="22" rx="18" ry="7" /><path d="M12 22v36c0 4 8 7 18 7s18-3 18-7V22M12 34c0 4 8 7 18 7s18-3 18-7M12 46c0 4 8 7 18 7s18-3 18-7" />' +
    '<path d="M30 74v12c0 8 6 14 14 14h6" opacity=".6" /><path d="M46 96l5 4-5 4" opacity=".6" />' +
    '<path d="M58 108h54M58 108V60" opacity=".7" />' +
    '<rect x="64" y="90" width="8" height="18" rx="1" /><rect x="76" y="78" width="8" height="30" rx="1" /><rect x="88" y="84" width="8" height="24" rx="1" /><rect x="100" y="68" width="8" height="40" rx="1" />' +
    '<circle cx="84" cy="28" r="13" /><path d="M93 37l12 12" /><path d="M78 32v-4M84 32v-9M90 32v-6" opacity=".8" /></g>',
  /* พรีเซนต์ลิลิตตะเลงพ่าย: จอนำเสนอรูปช้างศึก และผู้นำเสนอสองคน */
  present: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="26" y="10" width="84" height="56" rx="5" /><path d="M68 66v10M54 82l14-6 14 6" />' +
    '<path d="M52 50c-2-14 6-24 18-24 11 0 18 8 18 18v12M78 44v12M62 50v6" /><path d="M52 50c-6 0-8-6-6-12" /><path d="M66 26l6-8 6 8" opacity=".8" /><circle cx="62" cy="38" r="1.8" fill="currentColor" />' +
    '<circle cx="18" cy="78" r="7" /><path d="M6 110v-8c0-8 5-12 12-12s12 4 12 12v8" /><path d="M26 92l12-12" />' +
    '<circle cx="100" cy="88" r="6" /><path d="M90 110v-4c0-7 4-10 10-10s10 3 10 10v4" opacity=".85" /></g>',
  /* ตอบคำถามจากหัวข้อที่สุ่มได้ในหนังสือวรรณคดี: หนังสือเปิด สลากสุ่ม และเครื่องหมายคำถาม */
  bookquiz: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M58 70c-12-8-28-9-44-6v40c16-3 32-2 44 6 12-8 28-9 44-6V64c-16-3-32-2-44 6z" /><path d="M58 70v40" />' +
    '<path d="M24 78h22M24 88h22M70 78h22M70 88h22" opacity=".6" />' +
    '<g transform="rotate(-12 34 30)"><rect x="14" y="16" width="40" height="28" rx="3" /><path d="M22 26h24M22 34h14" opacity=".7" /></g>' +
    '<circle cx="88" cy="30" r="20" /><path d="M81 24a7 7 0 1 1 9 7v5" /><circle cx="90" cy="42" r="2" fill="currentColor" /></g>',
  /* แบบฝึกหัดสมดุลเคมี: ขวดรูปชมพู่ ลูกศรสมดุลไปกลับ และนาฬิกากำหนดส่ง */
  chem: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M34 12h20M38 12v26L16 92c-3 8 2 16 10 16h36c8 0 13-8 10-16L50 38V12" />' +
    '<path d="M24 78h40" opacity=".7" /><circle cx="36" cy="92" r="3" /><circle cx="52" cy="86" r="2" fill="currentColor" /><circle cx="46" cy="98" r="2" fill="currentColor" />' +
    '<path d="M72 34h36M100 26l8 8" /><path d="M110 48H74M82 56l-8-8" />' +
    '<circle cx="96" cy="88" r="16" /><path d="M96 78v10l7 5" /></g>',
  /* เขียนชื่อเล่นและตกแต่งให้มีมิติ: ตัวอักษรสามมิติ ประกายดาว และปากกามาร์กเกอร์ */
  lettering: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M14 84V34h20l8 20 8-20h20v50H56V60l-9 24h-10l-9-24v24z" /><path d="M70 34l8-8v50l-8 8M34 34l8-8h20M50 34l8-8h20" opacity=".75" />' +
    '<path d="M96 12l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" /><path d="M18 14v8M14 18h8" opacity=".8" />' +
    '<path d="M108 54l6 6-22 36-10 4 2-10z" /><path d="M102 62l6 6" opacity=".7" /><path d="M14 104c12-6 22 6 34 0s20-4 28 0" opacity=".7" /></g>',
  /* เตรียมกระดาษร้อยปอนด์ A3 และเทป nitto ของกลุ่ม: แผ่นกระดาษ ม้วนเทป และสมาชิกกลุ่ม */
  artkit: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M12 14h56l12 12v56H12z" /><path d="M68 14v12h12" /><path d="M24 58l9-24 9 24M27 50h12" /><path d="M48 36c2-2 5-3 8-3 5 0 8 3 8 6s-3 6-7 6c5 0 8 3 8 7s-4 7-9 7c-4 0-7-1-9-4" />' +
    '<circle cx="88" cy="88" r="20" /><circle cx="88" cy="88" r="8" /><path d="M108 88v14H94" /><path d="M72 76c4-6 10-9 16-9" opacity=".6" />' +
    '<circle cx="20" cy="94" r="5" /><circle cx="38" cy="94" r="5" /><circle cx="56" cy="94" r="5" opacity=".85" /><path d="M12 112c0-6 4-9 8-9s8 3 8 9M30 112c0-6 4-9 8-9s8 3 8 9M48 112c0-6 4-9 8-9s8 3 8 9" opacity=".85" /></g>',
  /* เขียนศัพท์ชีววิทยา: สมุดจดคำศัพท์ ใบไม้ และเกลียวดีเอ็นเอ */
  biovocab: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="12" y="20" width="60" height="88" rx="6" /><path d="M24 20v88" opacity=".55" />' +
    '<path d="M34 40h28M34 52h28M34 64h28M34 76h28M34 88h18" opacity=".7" />' +
    '<path d="M86 16c12 9 12 20 0 29s-12 20 0 29 12 20 0 29" /><path d="M108 16c-12 9-12 20 0 29s12 20 0 29-12 20 0 29" /><path d="M91 26h12M91 36h12M91 55h12M91 65h12M91 84h12M91 94h12" opacity=".65" /></g>',
  /* ปฏิบัติการผ่ากบ: กบ ถาดผ่าตัด และมีดผ่าตัด */
  frog: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="8" y="66" width="104" height="44" rx="8" /><path d="M16 100h88" opacity=".5" />' +
    '<circle cx="42" cy="26" r="9" /><circle cx="66" cy="26" r="9" /><circle cx="42" cy="26" r="2.5" fill="currentColor" /><circle cx="66" cy="26" r="2.5" fill="currentColor" />' +
    '<path d="M30 34c-8 6-12 16-10 26 3 14 16 22 34 22s31-8 34-22c2-10-2-20-10-26" /><path d="M42 54c8 6 16 6 24 0" />' +
    '<path d="M22 74c-6 4-10 10-8 18M86 74c6 4 10 10 8 18" opacity=".8" />' +
    '<path d="M112 10L92 44l-6 2 1-6 20-33z" /><path d="M94 40l-3-2" opacity=".7" /></g>',
  /* ธุรกิจวัยเรียน: ร้านค้าเล็ก ๆ ของนักเรียน กันสาด เหรียญ และกราฟขึ้น */
  bizkid: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M12 44l8-24h72l8 24" /><path d="M12 44c0 6 5 10 11 10s11-4 11-10c0 6 5 10 11 10s11-4 11-10c0 6 5 10 11 10s11-4 11-10c0 6 5 10 11 10s11-4 11-10" />' +
    '<path d="M20 56v52h72V56" /><rect x="30" y="70" width="24" height="20" rx="2" /><path d="M66 108V72h16v36" /><path d="M10 108h100" />' +
    '<circle cx="100" cy="76" r="0" /><path d="M96 20l6-8 6 8M102 12v18" opacity=".85" />' +
    '<circle cx="42" cy="80" r="5" opacity=".8" /></g>',
  /* สรุปเนื้อหาจากหนังสือลงสมุด: หนังสือเรียน ลูกศร และสมุดจดสรุปย่อ */
  summary: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="8" y="14" width="44" height="60" rx="4" /><path d="M16 14v60" opacity=".55" /><path d="M24 28h20M24 38h20M24 48h20M24 58h14" opacity=".7" />' +
    '<path d="M56 34c12 0 20 6 22 18" /><path d="M72 46l6 7 7-6" />' +
    '<rect x="58" y="58" width="52" height="50" rx="4" /><path d="M58 70h52" opacity=".55" /><path d="M66 58v-6M78 58v-6M90 58v-6M102 58v-6" />' +
    '<path d="M68 82l3 3 5-6M82 82h20M68 96l3 3 5-6M82 96h14" /></g>',
  /* ใบงานการคิดเชิงออกแบบ: หลอดไฟไอเดีย กระดาษโน้ต และดินสอ */
  designthink: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M44 12c-16 0-28 12-28 27 0 10 5 17 12 23v10h32V62c7-6 12-13 12-23 0-15-12-27-28-27z" /><path d="M32 82h24M36 92h16" /><path d="M38 60V46l6 6 6-6v14" opacity=".8" />' +
    '<rect x="78" y="14" width="30" height="30" rx="3" /><path d="M84 24h18M84 32h12" opacity=".7" />' +
    '<rect x="70" y="56" width="30" height="30" rx="3" transform="rotate(-8 85 71)" /><path d="M78 68l4 4 8-9" />' +
    '<path d="M108 66l6 6-18 32-9 4 1-9z" opacity=".9" /><path d="M14 108h60" opacity=".6" /></g>',
  /* ใบงานสองใบ: กระดาษใบงานซ้อนกัน มีช่องติ๊กและดินสอ */
  sheets: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M34 28V10h46l12 12v62H78" opacity=".7" /><path d="M80 10v12h12" opacity=".7" />' +
    '<path d="M16 28h50l12 12v70H16z" /><path d="M66 28v12h12" />' +
    '<rect x="26" y="50" width="10" height="10" rx="2" /><path d="M28 55l2 3 5-6M42 55h26" /><rect x="26" y="70" width="10" height="10" rx="2" /><path d="M42 75h26" opacity=".8" /><rect x="26" y="90" width="10" height="10" rx="2" /><path d="M42 95h18" opacity=".8" />' +
    '<path d="M104 54l7 6-18 36-9 4 1-9z" /><path d="M99 62l7 6" opacity=".7" /></g>',
  /* จับกลุ่มทำเกมจากหมวดสำนวน: ลูกเต๋า กระดานเกมเป็นช่อง และกล่องคำพูด */
  idiomgame: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="10" y="84" width="18" height="18" rx="3" /><rect x="30" y="84" width="18" height="18" rx="3" /><rect x="50" y="84" width="18" height="18" rx="3" /><rect x="50" y="64" width="18" height="18" rx="3" /><rect x="70" y="64" width="18" height="18" rx="3" /><rect x="90" y="64" width="18" height="18" rx="3" />' +
    '<path d="M96 76l3-6 3 6" opacity=".8" /><path d="M14 94l6-4v8z" fill="currentColor" fill-opacity=".3" />' +
    '<g transform="rotate(-12 30 36)"><rect x="12" y="18" width="36" height="36" rx="7" /><circle cx="22" cy="28" r="2.6" fill="currentColor" /><circle cx="30" cy="36" r="2.6" fill="currentColor" /><circle cx="38" cy="44" r="2.6" fill="currentColor" /></g>' +
    '<path d="M66 10h38a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H86l-10 9v-9H66a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6z" /><circle cx="74" cy="26" r="2.2" fill="currentColor" /><circle cx="85" cy="26" r="2.2" fill="currentColor" /><circle cx="96" cy="26" r="2.2" fill="currentColor" /></g>',
  /* ประดิษฐ์พวงหรีดคริสต์มาส: วงใบไม้ ผลเบอร์รี และโบว์ */
  /* ประดิษฐ์พวงหรีดคริสต์มาส: วงใบไม้ ผลเบอร์รี และโบว์ */
  wreath: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<ellipse cx="85.0" cy="52.0" rx="9" ry="4.5" transform="rotate(65 85.0 52.0)" fill="currentColor" fill-opacity=".18" /><ellipse cx="87.7" cy="63.5" rx="9" ry="4.5" transform="rotate(138 87.7 63.5)" fill="currentColor" fill-opacity=".18" /><ellipse cx="77.7" cy="69.7" rx="9" ry="4.5" transform="rotate(110 77.7 69.7)" fill="currentColor" fill-opacity=".18" /><ellipse cx="71.5" cy="79.7" rx="9" ry="4.5" transform="rotate(182 71.5 79.7)" fill="currentColor" fill-opacity=".18" /><ellipse cx="60.0" cy="77.0" rx="9" ry="4.5" transform="rotate(155 60.0 77.0)" fill="currentColor" fill-opacity=".18" /><ellipse cx="48.5" cy="79.7" rx="9" ry="4.5" transform="rotate(228 48.5 79.7)" fill="currentColor" fill-opacity=".18" /><ellipse cx="42.3" cy="69.7" rx="9" ry="4.5" transform="rotate(200 42.3 69.7)" fill="currentColor" fill-opacity=".18" /><ellipse cx="32.3" cy="63.5" rx="9" ry="4.5" transform="rotate(272 32.3 63.5)" fill="currentColor" fill-opacity=".18" /><ellipse cx="35.0" cy="52.0" rx="9" ry="4.5" transform="rotate(245 35.0 52.0)" fill="currentColor" fill-opacity=".18" /><ellipse cx="32.3" cy="40.5" rx="9" ry="4.5" transform="rotate(318 32.3 40.5)" fill="currentColor" fill-opacity=".18" /><ellipse cx="42.3" cy="34.3" rx="9" ry="4.5" transform="rotate(290 42.3 34.3)" fill="currentColor" fill-opacity=".18" /><ellipse cx="48.5" cy="24.3" rx="9" ry="4.5" transform="rotate(362 48.5 24.3)" fill="currentColor" fill-opacity=".18" /><ellipse cx="60.0" cy="27.0" rx="9" ry="4.5" transform="rotate(335 60.0 27.0)" fill="currentColor" fill-opacity=".18" /><ellipse cx="71.5" cy="24.3" rx="9" ry="4.5" transform="rotate(408 71.5 24.3)" fill="currentColor" fill-opacity=".18" /><ellipse cx="77.7" cy="34.3" rx="9" ry="4.5" transform="rotate(380 77.7 34.3)" fill="currentColor" fill-opacity=".18" /><ellipse cx="87.7" cy="40.5" rx="9" ry="4.5" transform="rotate(452 87.7 40.5)" fill="currentColor" fill-opacity=".18" />' +
    '<circle cx="73.5" cy="28.6" r="3" fill="currentColor" /><circle cx="42.6" cy="31.3" r="3" fill="currentColor" /><circle cx="86.6" cy="47.3" r="3" fill="currentColor" /><circle cx="34.6" cy="42.8" r="3" fill="currentColor" /><circle cx="34.6" cy="61.2" r="3" fill="currentColor" /><circle cx="85.4" cy="61.2" r="3" fill="currentColor" />' +
    '<path d="M60 88l-18-10v20zM60 88l18-10v20z" fill="currentColor" fill-opacity=".2" /><circle cx="60" cy="88" r="4" fill="currentColor" />' +
    '<path d="M56 92l-9 20M64 92l9 20" />' +
    '<path d="M104 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".85" /></g>',
  qtag: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M16 12h66a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H44l-14 12V60H16a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z" />' +
    '<path d="M20 28h44M20 42h26" opacity=".7" /><path d="M52 42h12" />' +
    '<path d="M66 76h30l14 16-14 16H66z" /><circle cx="100" cy="92" r="2.5" />' +
    '<path d="M76 86a5.5 5.5 0 1 1 7 5.3v3.2" /><circle cx="83" cy="101" r="1.8" fill="currentColor" /></g>',
  /* เตรียมสารละลายคนละ 1 สาร: บีกเกอร์ หลอดทดลอง และหยดสาร */
  solution: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M34 40h52M40 40v52c0 8 6 14 14 14h12c8 0 14-6 14-14V40" /><path d="M40 72c12-5 26 5 40 0" opacity=".8" /><circle cx="54" cy="86" r="3" /><circle cx="66" cy="94" r="2" fill="currentColor" />' +
    '<path d="M60 12c-5 7-7 11-7 14a7 7 0 0 0 14 0c0-3-2-7-7-14z" />' +
    '<path d="M10 22h22M14 22v60a7 7 0 0 0 14 0V22" /><path d="M14 60h14" opacity=".7" />' +
    '<path d="M88 22h22M92 22v60a7 7 0 0 0 14 0V22" /><path d="M92 52h14" opacity=".7" /></g>',
  /* สอบหลังเลิกเรียน: กระดาษคำตอบแบบฝน และนาฬิกา */
  exam: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="12" y="12" width="62" height="88" rx="5" /><path d="M22 22h30" opacity=".7" />' +
    '<circle cx="28" cy="34" r="4" /><circle cx="40" cy="34" r="4" fill="currentColor" /><circle cx="52" cy="34" r="4" /><circle cx="64" cy="34" r="4" /><circle cx="28" cy="48" r="4" /><circle cx="40" cy="48" r="4" /><circle cx="52" cy="48" r="4" fill="currentColor" /><circle cx="64" cy="48" r="4" /><circle cx="28" cy="62" r="4" fill="currentColor" /><circle cx="40" cy="62" r="4" /><circle cx="52" cy="62" r="4" /><circle cx="64" cy="62" r="4" /><circle cx="28" cy="76" r="4" /><circle cx="40" cy="76" r="4" /><circle cx="52" cy="76" r="4" /><circle cx="64" cy="76" r="4" fill="currentColor" />' +
    '<path d="M22 90h22" opacity=".6" />' +
    '<circle cx="92" cy="88" r="20" fill-opacity="0" /><path d="M92 76v12l8 6" /><path d="M86 62h12M92 62v6" /></g>',
  /* ชีทลำดับและอนุกรม: จุดที่เพิ่มขึ้นทีละแถว และสัญลักษณ์ซิกมา */
  sequence: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="16" cy="102" r="5" /><circle cx="32" cy="102" r="5" /><circle cx="32" cy="88" r="5" /><circle cx="48" cy="102" r="5" /><circle cx="48" cy="88" r="5" /><circle cx="48" cy="74" r="5" /><circle cx="64" cy="102" r="5" /><circle cx="64" cy="88" r="5" /><circle cx="64" cy="74" r="5" /><circle cx="64" cy="60" r="5" />' +
    '<circle cx="82" cy="102" r="2" fill="currentColor" /><circle cx="92" cy="102" r="2" fill="currentColor" /><circle cx="102" cy="102" r="2" fill="currentColor" />' +
    '<path d="M108 14H80l15 19-15 19h28" />' +
    '<path d="M16 72c6-24 24-44 52-52" opacity=".6" /><path d="M60 16l8 4-5 7" opacity=".6" /></g>',
  /* ราคาดุลยภาพและปริมาณดุลยภาพ: กราฟอุปสงค์อุปทานตัดกัน และเส้นที่เลื่อน */
  supplydemand: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 10v92h92" />' +
    '<path d="M28 24l70 66M28 90l70-66" />' +
    '<path d="M46 20l64 60" stroke-dasharray="5 7" opacity=".7" /><path d="M76 30h14M86 26l4 4-4 4" />' +
    '<path d="M63 57H18M63 57v45" stroke-dasharray="3 6" opacity=".6" /><circle cx="63" cy="57" r="4" fill="currentColor" /></g>',
  /* แบบทดสอบมารยาทนานาชาติและวัฒนธรรมไทย: ลูกโลก มือไหว้ และช่องติ๊ก */
  etiquette: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="36" cy="36" r="24" /><path d="M12 36h48M36 12c-10 8-10 40 0 48M36 12c10 8 10 40 0 48" opacity=".85" />' +
    '<path d="M84 30c-5 4-9 14-10 26l-2 20c-1 8 0 15 2 22M84 30c5 4 9 14 10 26l2 20c1 8 0 15-2 22M84 30v68" /><path d="M76 74c2-6 5-9 8-9M92 74c-2-6-5-9-8-9" opacity=".8" /><path d="M70 98h28v12H70z" />' +
    '<rect x="16" y="78" width="30" height="28" rx="4" /><path d="M23 92l5 5 10-11" />' +
    '<path d="M84 12v8M70 18l4 6M98 18l-4 6" opacity=".8" /></g>',
  /* ใบงานผู้จัดการข้อมูล: แฟ้มข้อมูล ฐานข้อมูล และเฟืองจัดการ */
  datamgr: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M10 56h26l6 8h48v42H10z" /><path d="M22 80h44M22 92h30" opacity=".7" />' +
    '<ellipse cx="34" cy="20" rx="20" ry="7" /><path d="M14 20v20c0 4 9 7 20 7s20-3 20-7V20M14 30c0 4 9 7 20 7s20-3 20-7" />' +
    '<circle cx="94" cy="28" r="12" /><circle cx="94" cy="28" r="4.5" /><path d="M106.0 28.0L111.0 28.0M102.5 36.5L106.0 40.0M94.0 40.0L94.0 45.0M85.5 36.5L82.0 40.0M82.0 28.0L77.0 28.0M85.5 19.5L82.0 16.0M94.0 16.0L94.0 11.0M102.5 19.5L106.0 16.0" />' +
    '<path d="M94 50v14c0 6-4 10-10 10h-4M86 70l-6 4 6 4" opacity=".7" /></g>',
  /* สอบ Quiz หน่วยคลื่นเสียง: ลำโพง คลื่นเสียง กราฟคลื่น และกระดาษสอบ */
  soundquiz: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M10 34h12l16-14v52L22 58H10z" />' +
    '<path d="M48 34c5 5 5 19 0 24M56 26c10 10 10 30 0 40M64 18c15 15 15 41 0 56" opacity=".85" />' +
    '<path d="M10 92c7-12 14-12 21 0s14 12 21 0 14-12 21 0" />' +
    '<rect x="80" y="62" width="32" height="46" rx="4" /><path d="M86 74h20M86 84h20M86 94h12" opacity=".7" />' +
    '<path d="M104 12l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity=".85" /></g>',
  /* IS2 ปิดแผน Design Coach และ Pitch Planner: แชตบอต รายการด่าน และจรวดนำเสนอ */
  pitchplan: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M14 12h50a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H34l-12 10V54h-8a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z" />' +
    '<circle cx="28" cy="33" r="3" fill="currentColor" /><circle cx="52" cy="33" r="3" fill="currentColor" /><path d="M32 42c4 3 12 3 16 0" />' +
    '<rect x="14" y="72" width="54" height="38" rx="5" /><path d="M22 84l3 3 5-6M36 84h24M22 98l3 3 5-6M36 98h18" />' +
    '<path d="M98 12c8 8 12 20 12 32v26H86V44c0-12 4-24 12-32z" /><circle cx="98" cy="38" r="5" /><path d="M86 56l-8 10v8l8-4M110 56l8 10v8l-8-4" /><path d="M92 76l6 14 6-14" opacity=".85" /></g>',
  /* ทำ Infographic ลำดับเลขคณิตและเรขาคณิต: โปสเตอร์ที่มีแท่งเพิ่มทีละเท่ากัน และวงกลมที่ขยายเป็นเท่าตัว */
  infographic: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="14" y="8" width="92" height="104" rx="6" /><path d="M26 22h40M26 30h24" opacity=".7" />' +
    '<rect x="24" y="72" width="8" height="12" rx="1" /><rect x="36" y="64" width="8" height="20" rx="1" /><rect x="48" y="56" width="8" height="28" rx="1" /><rect x="60" y="48" width="8" height="36" rx="1" /><path d="M22 90h50" opacity=".6" />' +
    '<circle cx="80" cy="98" r="3" /><circle cx="88" cy="96" r="5" /><circle cx="98" cy="92" r="8" opacity=".9" />' +
    '<path d="M80 30l6 6 12-14" /><path d="M78 52h18M78 60h12" opacity=".7" /></g>',
  /* ส่งใบการทดลองกรดเบส: กระดาษลิตมัส แถบสี pH หลอดหยด และใบบันทึกผล */
  acidbase: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="62" y="34" width="48" height="74" rx="5" /><path d="M72 50h28M72 62h28M72 74h20" opacity=".7" /><path d="M72 88l4 4 8-9M88 90h12" />' +
    '<rect x="10" y="62" width="44" height="14" rx="2" /><path d="M21 62v14M32 62v14M43 62v14" opacity=".7" /><rect x="12" y="64" width="8" height="10" fill="currentColor" fill-opacity=".35" stroke="none" /><rect x="45" y="64" width="8" height="10" fill="currentColor" fill-opacity=".7" stroke="none" />' +
    '<path d="M30 10v8M24 18h12l-2 26c0 3-2 5-4 5s-4-2-4-5z" /><path d="M30 54c-3 4-4 6-4 8a4 4 0 0 0 8 0c0-2-1-4-4-8z" fill="currentColor" fill-opacity=".3" />' +
    '<rect x="16" y="86" width="10" height="24" rx="2" /><rect x="32" y="86" width="10" height="24" rx="2" /><rect x="18" y="98" width="6" height="10" fill="currentColor" fill-opacity=".35" stroke="none" /><rect x="34" y="98" width="6" height="10" fill="currentColor" fill-opacity=".75" stroke="none" /></g>',
  /* หลักการนับเบื้องต้น: แผนภาพต้นไม้แตกกิ่ง และใบกิจกรรม 2 ใบ */
  counting: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="18" cy="56" r="6" fill="currentColor" fill-opacity=".3" /><path d="M24 52l22-24M24 60l22 24" />' +
    '<circle cx="52" cy="26" r="5" /><circle cx="52" cy="86" r="5" /><path d="M57 24l18-12M57 28l18 10M57 84l18-10M57 88l18 12" opacity=".85" />' +
    '<circle cx="80" cy="10" r="3.5" fill="currentColor" /><circle cx="80" cy="40" r="3.5" fill="currentColor" /><circle cx="80" cy="72" r="3.5" fill="currentColor" /><circle cx="80" cy="102" r="3.5" fill="currentColor" />' +
    '<rect x="92" y="54" width="20" height="26" rx="2" opacity=".7" /><rect x="88" y="60" width="20" height="26" rx="2" /><path d="M93 68h10M93 74h7" opacity=".7" /></g>',
  /* ทบทวนเนื้อหาก่อนสอบเก็บคะแนนครั้งที่ 2: สมุดสรุป เครื่องหมายบวกลบคูณหาร ปากกาเน้นข้อความ และเป้าคะแนน */
  mathreview: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M60 22c-12-7-28-8-46-5v76c18-3 34-2 46 5 12-7 28-8 46-5V17c-18-3-34-2-46 5z" /><path d="M60 22v76" />' +
    '<path d="M30 40h12M36 34v12M28 62h14M78 36l10 10M88 36L78 46M76 62h14M83 56v.1M83 68v.1" />' +
    '<path d="M26 80h20" stroke-width="7" opacity=".35" /><path d="M74 80h20" opacity=".7" />' +
    '<circle cx="98" cy="104" r="12" /><circle cx="98" cy="104" r="5" /><path d="M98 104l14-14M108 90h4v4" /></g>',
  /* ภาษาไทย: สไลด์แปลความหมายเพลง (งานคู่) */
  songslides: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="10" y="14" width="76" height="58" rx="6" /><path d="M48 72v14M34 100l14-14 14 14" />' +
    '<path d="M24 54V32l18-5v22" /><path d="M24 38l18-5" opacity=".7" />' +
    '<ellipse cx="20" cy="55" rx="5" ry="4" fill="currentColor" fill-opacity=".3" /><ellipse cx="38" cy="50" rx="5" ry="4" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M54 32h22M54 42h18M54 52h22M54 62h12" opacity=".8" />' +
    '<path d="M104 26v24" /><ellipse cx="100" cy="51" rx="5" ry="4" fill="currentColor" /><path d="M104 26c6 2 9 7 8 13" />' +
    '<circle cx="86" cy="96" r="6" /><path d="M76 112c1-6 5-9 10-9s9 3 10 9" /><circle cx="104" cy="96" r="6" /><path d="M94 112c1-6 5-9 10-9s9 3 10 9" /></g>',
  /* การงานอาชีพ: ผลไม้แกะสลัก */
  fruitcarve: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="48" cy="70" r="34" />' +
    '<path d="M48 60c-5-6-5-14 0-20c5 6 5 14 0 20z" transform="rotate(0 48 70)" /><path d="M48 60c-5-6-5-14 0-20c5 6 5 14 0 20z" transform="rotate(60 48 70)" /><path d="M48 60c-5-6-5-14 0-20c5 6 5 14 0 20z" transform="rotate(120 48 70)" /><path d="M48 60c-5-6-5-14 0-20c5 6 5 14 0 20z" transform="rotate(180 48 70)" /><path d="M48 60c-5-6-5-14 0-20c5 6 5 14 0 20z" transform="rotate(240 48 70)" /><path d="M48 60c-5-6-5-14 0-20c5 6 5 14 0 20z" transform="rotate(300 48 70)" />' +
    '<circle cx="48" cy="70" r="6" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M48 36c0-6 2-10 6-12" /><path d="M54 26c6-6 14-6 18-2c-6 6-14 6-18 2z" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M92 46l18-30 2 4-14 28z" /><path d="M92 46l-9 13" stroke-width="7" />' +
    '<path d="M104 68v12M98 74h12" opacity=".6" /><path d="M94 92v6M91 95h6" opacity=".5" /></g>',
  /* ภาษาอังกฤษเพื่อการท่องเที่ยว: สร้างรูปภาพสถานที่ท่องเที่ยว */
  travelart: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="12" y="12" width="76" height="62" rx="4" />' +
    '<circle cx="70" cy="30" r="7" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M18 68l18-24 12 14 10-10 24 20" />' +
    '<path d="M40 30q3-3 6 0q3-3 6 0" opacity=".8" />' +
    '<path d="M28 74l-10 36M72 74l10 36M50 74v32" />' +
    '<path d="M112 40L96 68" stroke-width="5" /><path d="M96 68l-6 10 9-5z" fill="currentColor" />' +
    '<circle cx="100" cy="96" r="4" fill="currentColor" fill-opacity=".3" /><circle cx="110" cy="106" r="3" fill="currentColor" fill-opacity=".3" /></g>',
  /* แนะแนว: ระบบสมัครอุดมศึกษา */
  admission: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="10" y="52" width="74" height="56" rx="6" /><path d="M10 64h74" />' +
    '<circle cx="18" cy="58" r="1.5" fill="currentColor" /><circle cx="25" cy="58" r="1.5" fill="currentColor" /><circle cx="32" cy="58" r="1.5" fill="currentColor" />' +
    '<rect x="20" y="72" width="9" height="9" rx="2" /><path d="M22 76l2 2 4-5" /><path d="M36 76h38" opacity=".8" />' +
    '<rect x="20" y="86" width="9" height="9" rx="2" /><path d="M22 90l2 2 4-5" /><path d="M36 90h30" opacity=".8" />' +
    '<path d="M58 22l28-12 28 12-28 12z" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M70 28v12c8 5 24 5 32 0V28" /><path d="M114 22v16" /><circle cx="114" cy="41" r="3" fill="currentColor" /></g>',
  /* วิทยาการคำนวณ: ใบงานการสำรวจข้อมูล */
  datasurvey: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="12" y="18" width="54" height="88" rx="6" /><rect x="27" y="11" width="24" height="12" rx="4" fill="currentColor" fill-opacity=".3" />' +
    '<circle cx="23" cy="42" r="4" fill="currentColor" fill-opacity=".5" /><path d="M32 42h24" opacity=".8" />' +
    '<circle cx="23" cy="58" r="4" /><path d="M32 58h20" opacity=".8" />' +
    '<circle cx="23" cy="74" r="4" fill="currentColor" fill-opacity=".5" /><path d="M32 74h24" opacity=".8" />' +
    '<circle cx="23" cy="90" r="4" /><path d="M32 90h16" opacity=".8" />' +
    '<circle cx="88" cy="62" r="18" /><path d="M101 75l12 12" stroke-width="6" />' +
    '<path d="M80 70v-6M88 70v-14M96 70v-9" /></g>',
  /* IS2: แก้เค้าโครงงานให้เป็นฉบับสมบูรณ์ */
  outline: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M20 12h50l16 16v80a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" /><path d="M70 12v16h16" />' +
    '<rect x="26" y="24" width="24" height="7" rx="2" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M26 44h44M26 54h22M26 64h44M26 74h32" opacity=".8" /><path d="M50 58l5-8 5 8" />' +
    '<path d="M52 54h18" stroke-dasharray="3 4" opacity=".8" />' +
    '<circle cx="88" cy="92" r="16" fill="currentColor" fill-opacity=".3" /><path d="M80 92l6 6 10-12" />' +
    '<path d="M106 18l7 7-21 25-9 3 2-9z" /><path d="M101 23l7 7" opacity=".7" /></g>',
  /* ภาษาอังกฤษ: จด Reflexive Pronouns */
  mirror: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<ellipse cx="46" cy="46" rx="28" ry="32" /><path d="M46 78v28" stroke-width="7" />' +
    '<circle cx="38" cy="42" r="2.5" fill="currentColor" /><circle cx="54" cy="42" r="2.5" fill="currentColor" /><path d="M38 54q8 7 16 0" />' +
    '<path d="M28 32q4-10 14-14" opacity=".6" />' +
    '<path d="M84 50h20a9 9 0 0 0 0-18H90" /><path d="M96 26l-7 6 7 6" />' +
    '<path d="M84 74h26M84 86h20M84 98h24" opacity=".8" /></g>',
  /* สอบย่อย */
  quiz: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="16" y="24" width="62" height="80" rx="6" /><rect x="33" y="16" width="28" height="14" rx="7" fill="currentColor" fill-opacity=".3" />' +
    '<circle cx="30" cy="48" r="5" /><path d="M42 48h26" opacity=".8" />' +
    '<circle cx="30" cy="66" r="5" fill="currentColor" fill-opacity=".6" /><path d="M42 66h22" opacity=".8" />' +
    '<circle cx="30" cy="84" r="5" /><path d="M42 84h26" opacity=".8" />' +
    '<path d="M102 14l-15 30h12l-8 26 21-34H100l8-22z" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M88 106l18-18 6 6-18 18-8 2z" /></g>',
  /* สอบกลางภาค */
  midterm: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M36 22v-6h56v74h-6" opacity=".45" /><path d="M29 29v-6h56v74h-6" opacity=".7" />' +
    '<rect x="22" y="30" width="56" height="74" rx="4" />' +
    '<rect x="30" y="40" width="40" height="9" rx="2" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M30 60h40M30 70h32M30 80h40M30 90h24" opacity=".8" />' +
    '<path d="M94 62h20M94 108h20" /><path d="M97 62c0 14 14 14 14 23s-14 9-14 23M111 62c0 14-14 14-14 23s14 9 14 23" />' +
    '<path d="M100 104h8l-4-7z" fill="currentColor" /></g>',
  /* ชีววิทยา: สอบ */
  microscope: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="16" y="98" width="58" height="9" rx="3" />' +
    '<path d="M60 98c12-10 14-32 2-46" /><path d="M26 76h40" /><path d="M34 72h20" stroke-width="5" opacity=".7" />' +
    '<path d="M30 24l12-7 20 34-12 7z" fill="currentColor" fill-opacity=".3" /><path d="M26 16l11-6 4 7-11 6z" />' +
    '<path d="M52 58l4 10" /><circle cx="66" cy="70" r="5" />' +
    '<rect x="84" y="28" width="28" height="40" rx="4" /><path d="M90 40h16M90 50h12" opacity=".8" /><path d="M90 60l3 3 6-7" /></g>',
  /* ชีววิทยา: วาดหัวใจบนเสื้อยืดสีขาว */
  heartshirt: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M44 16L20 28l8 18 8-4v62h48V42l8 4 8-18-24-12c-4 8-9 12-16 12s-12-4-16-12z" />' +
    '<path d="M60 84c-14-9-20-16-20-23a9 9 0 0 1 20-4a9 9 0 0 1 20 4c0 7-6 14-20 23z" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M48 96h24" opacity=".7" />' +
    '<path d="M114 58l-12 20" stroke-width="4" /><path d="M102 78l-5 9 8-4z" fill="currentColor" /></g>',
  /* ภาษาอังกฤษเพื่อการท่องเที่ยว: Directions & Prepositions of Place */
  directions: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M42 18v90M30 108h24" />' +
    '<path d="M42 26h38l8 9-8 9H42z" fill="currentColor" fill-opacity=".3" />' +
    '<path d="M42 54H14l-7 8 7 8h28z" />' +
    '<circle cx="88" cy="88" r="18" /><path d="M88 74l5 14-5 14-5-14z" fill="currentColor" fill-opacity=".3" /><path d="M88 66v-4" />' +
    '<path d="M62 108c4-6 8-8 12-8" stroke-dasharray="3 5" opacity=".7" /></g>',
  /* ศิลปะ: กระดาษร้อยปอนด์ ปากกาตัดเส้น เทปนิตโต้ */
  artsupplies: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="10" y="18" width="58" height="80" rx="3" />' +
    '<path d="M20 82c8-16 18-22 28-14s14-12 10-26" opacity=".8" /><path d="M48 68c4-6 10-8 14-6" opacity=".6" />' +
    '<path d="M98 24l8 4-22 52-8-4z" /><path d="M93 36l8 4" opacity=".7" /><path d="M76 76l8 4-6 10z" fill="currentColor" />' +
    '<circle cx="100" cy="96" r="13" /><circle cx="100" cy="96" r="6" fill="currentColor" fill-opacity=".3" /><path d="M100 109h14" /></g>',
  /* ชีววิทยา: จดเพิ่มเติมในชีท */
  bionotes: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 12h48l14 14v82H18z" /><path d="M66 12v14h14" />' +
    '<ellipse cx="44" cy="48" rx="18" ry="14" /><circle cx="48" cy="46" r="5" fill="currentColor" fill-opacity=".3" />' +
    '<circle cx="36" cy="52" r="1.8" fill="currentColor" /><circle cx="55" cy="54" r="1.8" fill="currentColor" />' +
    '<path d="M28 76h40M28 86h34M28 96h40" opacity=".8" />' +
    '<path d="M106 30l7 7-24 28-9 3 2-9z" /><path d="M100 36l7 7" opacity=".7" />' +
    '<path d="M100 86v16M92 94h16" /></g>',
  /* ภาษาอังกฤษเพื่อการท่องเที่ยว: role-play Shopping (กลุ่ม 5 คน) */
  shopping: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M44 54h32l-4 38H48z" fill="currentColor" fill-opacity=".2" /><path d="M52 54v-6a8 8 0 0 1 16 0v6" />' +
    '<circle cx="18" cy="62" r="8" /><path d="M6 94c1-12 6-18 12-18s11 6 12 18" />' +
    '<circle cx="102" cy="62" r="8" /><path d="M90 94c1-12 6-18 12-18s11 6 12 18" />' +
    '<rect x="6" y="12" width="40" height="22" rx="6" /><path d="M16 34l-2 8 9-8" /><path d="M13 21h26M13 27h16" opacity=".8" />' +
    '<rect x="74" y="18" width="40" height="22" rx="6" /><path d="M104 40l2 8-9-8" /><path d="M81 27h26M81 33h14" opacity=".8" />' +
    '<circle cx="40" cy="106" r="4" opacity=".6" /><circle cx="60" cy="106" r="4" opacity=".6" /><circle cx="80" cy="106" r="4" opacity=".6" /></g>',
  /* สำรอง: สมุดงานทั่วไป */
  general: '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="26" y="16" width="68" height="88" rx="6" /><path d="M46 16v-4h28v4" /><path d="M40 44l6 6 10-12M40 66l6 6 10-12" />' +
    '<path d="M64 46h18M64 68h18M40 88h42" opacity=".7" /></g>'
};
window.M54_HW_TONES = {
  "ภาษาไทย": ["#5a1f7a", "#9b3f8c"],
  "ภาษาอังกฤษ": ["#26357f", "#5059c9"],
  "ภาษาอังกฤษเพื่อการสื่อสาร": ["#1b4f7d", "#3a86b3"],
  "ภาษาอังกฤษเพื่อการท่องเที่ยว": ["#0d5c5a", "#23927a"],
  "การงานอาชีพ": ["#7a3b0e", "#c0761b"],
  "วิทยาการคำนวณ": ["#24143d", "#55309a"],
  "ศิลปะ": ["#7a1f45", "#c0446e"],
  "คณิตศาสตร์เพิ่มเติม": ["#2f4a12", "#5f8a26"],
  "เศรษฐศาสตร์": ["#5c1d1d", "#a33b2f"],
  "วอลเลย์บอล 2": ["#103a73", "#1a8ad1"],
  "เคมี": ["#0b4a5e", "#1ba3a8"],
  "ชีววิทยา": ["#1d5230", "#3fa35a"],
  "คณิตศาสตร์พื้นฐาน": ["#20404f", "#3f7f8f"],
  "ฟิสิกส์เพิ่มเติม": ["#0f2a4a", "#2a5f9e"],
  "IS2": ["#3a2a0a", "#9a6a14"],
  "แนะแนว": ["#4b1650", "#9b3fa3"]
};
