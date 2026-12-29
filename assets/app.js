/* 무에타이 제왕회관총본부 공식 안내 페이지 — 언어 전환(ko/en/th/zh/ja) 및 기수·가격·발매일 자동 반영 */
(function () {
  "use strict";
  var CC = window.CURRENT_COHORT || { number: 410, year: 2027, month: 1, start: 1, end: 30, prevNumber: 409, prevYear: 2026, prevMonth: 12, prevStart: 1, prevEnd: 30 };
  var LANGS = ["ko", "en", "th", "zh", "ja"];
  var EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var TH_MONTHS = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

  var I18N = {
    en: {
      meta_title: "Jewang Muay Thai Gym Headquarters | Official Guide · Cohort 410",
      meta_desc: "Traditional Muay Thai gym in Daejeon since 1992. 10 students per session, personal feedback. Cohort 410 (Jan 1–30, 2027) open, fees, training hours, directions, KakaoTalk consultation.",
      brand_name: "Jewang Muay Thai Gym Headquarters",
      nav_about: "About", nav_recruit: "Recruiting", nav_fees: "Fees", nav_contact: "Contact & Directions", nav_director: "Director", nav_books: "Books & Music", nav_faq: "FAQ",
      hero_eyebrow: "SINCE 1992 · TRADITIONAL MUAY THAI",
      hero_h1: "Jewang Muay Thai Gym Headquarters",
      hero_lead: "A traditional Muay Thai gym founded in Daejeon in 1992. Every session is limited to 10 students, so we can watch each person's movement to the end and give individual feedback.",
      chip1: "10 students per session", chip2: "Personal feedback", chip3: "35 years of training philosophy", chip4: "Family fee system",
      cta_form: "Book a Visit", cta_kakao: "KakaoTalk Channel Chat", cta_sms: "Text 0507-1492-7933",
      cta_note: "Phone consultations are not available. Please send a text message.",
      cohort_note: "Max. 10 per class · closes when filled",
      "cohort.now": "Cohort {num} · {period}",
      "cohort.prev": "Cohort {num} ({period}) closes {end}",
      "rec.h2": "Muay Thai Jewang Gym · Cohort {num} Students Wanted",
      about_eyebrow: "ABOUT", about_h2: "Ten students a session. Thirty-five years of Muay Thai.",
      about_p: "Jewang Muay Thai Gym Headquarters is a traditional Muay Thai gym that opened in Daejeon in 1992. Three principles have been kept unchanged for 35 years.",
      c1_t: "10-Student Class", c1_d: "Each session is limited to ten students, so every student's movement is followed through to the end.",
      c2_t: "Personal Feedback", c2_d: "Each student has different habits and stamina. The same technique is corrected and taught differently for each person.",
      c3_t: "35 Years of Philosophy", c3_d: "From basics to real ring application, we guide you step by step with the teaching philosophy and technique built in Daejeon since 1992.",
      phil_eyebrow: "TEACHING PHILOSOPHY",
      phil_quote: "“There are no incompetent students. Only incompetent teachers.”",
      phil_p: "That is the conclusion of 35 years on the floor. At the gym we teach the Gugu-dan method (구구단법): master only the big frame and a few basics properly, then learn to apply them. Students check their own training every day with four questions.",
      step1: "Does it work, or not?", step2: "Does it work well?", step3: "Is it fully in your body?", step4: "Can you use it on an opponent?",
      rec_eyebrow: "RECRUITING", rec_p: "One cohort is recruited each month, from the 1st to the 30th. Because of the class cap, a class closes as soon as its seats are filled.",
      rl_period: "Recruitment", rl_target: "Who may join", rv_target: "Hobby class · Athlete class · Instructor class",
      rl_cap: "Students", rv_cap: "Max. 10 per class (closes when full)",
      rl_time: "Training hours", hobby_label: "Hobby", hobby_value: "Mon–Fri · 3–5 PM · 5–7 PM · 7–9 PM",
      pro_label: "Athlete", pro_value: "Weekdays · 6–9 PM (Wednesday until 10 PM)",
      time_note: "Classes on holidays and weekends are held only when there are applicants.",
      rl_consult: "Visit consultation", rv_consult: "By reservation · Weekdays 5–6 PM",
      rl_loc: "Location", rv_loc: "Daejeon Gayang-dong — entrance of Korea Polytechnic University, next to Daejeon Health Institute of Technology (보건대)",
      rl_navi: "Navigation address", rv_navi: "91-4 Gayang-dong, Dong-gu, Daejeon",
      rl_road: "Street address", rv_road: "B1F, Hyeseong Building, 350 Uam-ro, Dong-gu, Daejeon",
      fees_eyebrow: "FEES", fees_h2: "Regular & Associate Membership Fees",
      fees_p: "There are no joining, promotion or dan-grading fees. The Hobby class is not a per-person fee system but a family fee system; details are given at the consultation.",
      fees_full: "Regular Membership", fees_full_sub: "3 months or longer",
      t_3m: "3 months", t_6m: "6 months", t_1y: "1 year", t_2y: "2 years", t_3y: "3 years", t_4y: "4 years · Lifetime membership",
      fees_assoc: "Associate Membership", fees_assoc_sub: "Single day · short term",
      t_day: "Single day", t_couple: "Couple day pass (pair)", t_1m: "1-month pass", t_1m_note: "Hand wraps prepared personally",
      fees_note1: "No joining, promotion or dan-grading fees.",
      fees_note2: "The Hobby class is not a per-person fee system but a family fee system; details are given at the consultation.",
      ff_badge: "Family fee system", ff_t: "Not a per-person fee — a family fee system",
      ff_d: "The Jewang Hobby class is not a per-person fee system but a family fee system. It is a Jewang Muay Thai Gym way of easing the burden on families who train together; details are given at the visit consultation.",
      about_family_b: "Family fee system", about_family: "The Hobby class is not a per-person fee system but a family fee system, a Jewang way of easing the burden on families who train together.",
      con_eyebrow: "CONTACT & DIRECTIONS", con_h2: "Questions? Reach us however is easiest.",
      con_p: "Our KakaoTalk channel is the main consultation channel. Text messages are welcome too.",
      con_form_t: "Visit Consultation Form", con_form_d: "Fill in the online form · tinyurl.com/jewangmuaythai",
      con_kakao_t: "KakaoTalk Channel", con_kakao_d: "Search “무에타이 제왕회관” on KakaoTalk",
      con_sms_t: "Text Message", con_sms_d: "0507-1492-7933 · no phone consultations, texts only",
      con_open_t: "Open Chat Room", con_open_d: "KakaoTalk open chat consultation room",
      con_blog: "Official Blog", con_tistory: "Official Tistory Blog", con_band: "Naver Band",
      con_kakaomap: "Directions on KakaoMap", con_kakaomap_d: "91-4 Gayang-dong, Dong-gu, Daejeon",
      con_navermap: "Naver Map", con_navermap_d: "Jewang Muay Thai Gym Headquarters",
      con_mail: "E-mail", addr_t: "Gym Address",
      addr_text: "B1F, Hyeseong Building, 350 Uam-ro, Dong-gu, Daejeon (91-4 Gayang-dong)",
      addr_landmark: "Entrance of Korea Polytechnic University, next to Daejeon Health Institute of Technology, Gayang-dong, Daejeon",
      dir_eyebrow: "DIRECTOR", dir_h2: "Grand Master Choi Minkyu — Official Profile",
      dir_caption: "Grand Master Choi Minkyu", dir_caption_sub: "Jewang Muay Thai Gym Headquarters",
      p01: "■ Appeared in the SBS documentary “Tuhon”",
      p02: "■ Coached Korea's first Muay Thai national team members (Flyweight · Heavyweight)",
      p03: "■ Coached Korea's first mixed martial arts champion (Openweight)",
      p04: "■ Coached Korea's first K-1 WGP participant",
      p05: "■ Established Korea's first gym student cap (10 students)",
      p06: "■ Abolished Korea's first paid dan-certificate issuance system",
      p07: "■ Coached holders of 11 champion titles — the most in Korea",
      p08: "and many other athletes",
      p09: "■ Current: Representative, Jewang Muay Thai Gym",
      p10: "■ Current: Representative, Kma-FC Muaythai Championship",
      p11: "■ Current: Director, Youth Harmful Environment Martial Arts Monitoring Group",
      p12: "■ Current: Director, Korea Muaythai Institute (MIK)",
      p13: "■ Current: Grand Master, Muay Thai Jewang Gym Headquarters",
      p14: "■ Founder, Korea Muaythai Association (KMA), 1992",
      orig_summary: "Show the original Korean text (official)",
      books_eyebrow: "BOOKS", books_h2: "“Grand Master Choi Minkyu's Muay Thai Story”",
      books_p: "A book of Muay Thai and life lessons learned over 35 years on the gym floor. Volume 1 has been published in five languages — Korean, English, Thai, Traditional Chinese and Japanese — in print and e-book. Volume 2 is on sale at six places in Korea and on Google Play Books in 66 countries.",
      b1_vol: "VOLUME 1", b1_title: "The Speed of Life Learned on the Ring", b1_meta: "Korean · English · Thai · Traditional Chinese · Japanese — print & e-book",
      b2_vol: "VOLUME 2", b2_title: "The Muscles of the Heart Learned on the Ring", b2_meta: "Korean · English · Japanese · Traditional Chinese — 6 places in Korea · Google Play Books in 66 countries",
      l_upaper: "Upaper e-book", l_kyobo: "Kyobo eBook", l_bookk: "Bookk paperback", l_kmong: "Kmong PDF", l_amazon: "Amazon Kindle",
      mus_eyebrow: "MUSIC", mus_h2: "9 Singles on Ditto Music — All Approved",
      mus_p: "All nine tracks are officially released (or scheduled) under the artist name “Choi Minkyu” through Ditto Music. Listen through the smart links below.",
      m1: "“Wildflower Letter”", m2: "“Rest Easy, Dad”", m3: "“My Love, Yeonhui”", m4: "“Heart of a Nak Muay”", m5: "“Muay Thai Strike Beat 140BPM”", m6: "“White Circle”", m7: "“Go Well, Little One”", m8: "“Lantern of the South”", m9: "“Season of Knots”",
      rel_done: "Released",
      faq_eyebrow: "FAQ", faq_h2: "Frequently Asked Questions",
      band_h2: "Questions about training? Leave us a message.", band_p: "Reach us through the visit form, the KakaoTalk channel or a text message — whichever is easiest.",
      foot_tag: "Opened in Daejeon, 1992 · Traditional Muay Thai gym for 35 years",
      foot_addr: "B1F, Hyeseong Building, 350 Uam-ro, Dong-gu, Daejeon (91-4 Gayang-dong) · Entrance of Korea Polytechnic University, next to Daejeon Health Institute of Technology, Gayang-dong, Daejeon",
      foot_rights: "© 1992–2026 Jewang Muay Thai Gym Headquarters",
      faq: [
        { q: "How much are the fees?", a: "Associate member: 1-month pass 200,000 KRW (hand wraps prepared personally), single day 40,000 KRW. Regular member: 3 months 420,000 KRW, 6 months 780,000 KRW, 1 year 1,440,000 KRW, 2 years 2,640,000 KRW, 3 years 3,600,000 KRW, 4 years (lifetime membership) 4,320,000 KRW. There are no joining, promotion or dan-grading fees. The Hobby class is not a per-person fee system but a family fee system; details are given at the consultation." },
        { q: "I'm a bit older — can I still do Muay Thai?", a: "There is no upper age limit. With classes capped at 10, we give personal feedback and teach step by step according to age and fitness. Please check at the consultation if you have any health conditions." },
        { q: "I'd like to bring my children — is there a discount?", a: "The Hobby class is not a per-person fee system but a family fee system — a Jewang way of easing the burden on families who train together. When one family member enrolls, family such as a spouse or child can train together. Details and scope are given at the consultation." },
        { q: "Where are you located?", a: "B1F, Hyeseong Building, 350 Uam-ro, Dong-gu, Daejeon — the entrance of Korea Polytechnic University next to Daejeon Health Institute of Technology. Navigation address: 91-4 Gayang-dong, Dong-gu, Daejeon." },
        { q: "Will Muay Thai make me good at fighting?", a: "We don't teach Muay Thai so you can win fights. But someone who has trained hard cannot be beaten by someone who never learned Muay Thai." },
        { q: "When and how is the consultation held?", a: "Visit consultations are by reservation, weekdays 5–6 PM. Fill in the visit consultation form and we will guide you. For other questions, use the KakaoTalk channel, the open chat room or a text message (0507-1492-7933)." },
        { q: "What is the difference between the Athlete class and the Hobby class?", a: "The Hobby class focuses on health and enjoyment, weekdays 3–5 PM, 5–7 PM and 7–9 PM. The Athlete class aims at competition and developing fighters: weekdays 6–9 PM, until 10 PM on Wednesdays." },
        { q: "I can only train twice a week — is that possible? How much would it be?", a: "It is hard to become good at Muay Thai on two sessions a week, so the fees are set on the basis of training continuously for a month. A gym that truly teaches Muay Thai cannot make a fee plan for a method that does not work. If you still wish to attend, you may choose among the fee payment options provided." },
        { q: "I'm a woman — what should I wear to train?", a: "Muay Thai shorts are recommended as the default. If you prefer comfortable clothes: shorts of a short 3/4 length for both men and women; for women's tops, a tank top, sports bra, sleeveless top or leggings that are easy to move in and absorb sweat are fine." },
        { q: "What do I need for my first training?", a: "You don't need to buy everything at once; prepare gradually as your level grows. Hand wraps, bag gloves, shin guards, sparring gloves, mouthguard and headgear are needed. Your first hand wraps are white, and regular members (3-month pass or longer) receive hand wraps free. No sparring without a mouthguard." },
        { q: "I want to become a professional fighter — how?", a: "Hobby class students can come whenever they like, but the Athlete class is for people training for competition, so you must follow the gym's training hours and volume. You cannot miss training days (at minimum Monday to Friday are required), training is at least 3–4 hours a day, and a guardian's consent and a separate contract are required." }
      ]
    },

    th: {
      meta_title: "Jewang Muay Thai Gym สำนักงานใหญ่ | ข้อมูลทางการ · รุ่นที่ 410",
      meta_desc: "ยิมมวยไทยประเพณีในแทจอน sejak 1992 คลาสละ 10 คน คำแนะนำรายบุคคล เปิดรับรุ่นที่ 410 (1–30 ม.ค. 2027) ค่าเรียน เวลาฝึก แผนที่ ปรึกษาผ่าน KakaoTalk",
      brand_name: "Jewang Muay Thai Gym สำนักงานใหญ่",
      nav_about: "เกี่ยวกับเรา", nav_recruit: "รับสมัคร", nav_fees: "ค่าเรียน", nav_contact: "ติดต่อ·แผนที่", nav_director: "อาจารย์ใหญ่", nav_books: "หนังสือ·เพลง", nav_faq: "คำถามที่พบบ่อย",
      hero_eyebrow: "SINCE 1992 · มวยไทยประเพณี 35 ปี",
      hero_h1: "Jewang Muay Thai Gym",
      hero_lead: "ยิมมวยไทยประเพณีที่เปิดในเมืองแทจอนตั้งแต่ปี 1992 จำกัดผู้เรียนคลาสละ 10 คน เพื่อดูแลการเคลื่อนไหวของทุกคนจนถึงที่สุดและให้คำแนะนำรายบุคคล",
      chip1: "คลาสละ 10 คน", chip2: "คำแนะนำรายบุคคล", chip3: "ปรัชญาการฝึก 35 ปี", chip4: "ระบบค่าสมาชิกรายครอบครัว",
      cta_form: "แบบฟอร์มนัดปรึกษา/เยี่ยมชมยิม", cta_kakao: "แชต KakaoTalk แชนเนล", cta_sms: "ส่ง SMS 0507-1492-7933",
      cta_note: "งดให้คำปรึกษาทางโทรศัพท์ กรุณาส่งข้อความ SMS",
      cohort_note: "คลาสละไม่เกิน 10 คน · ปิดรับเมื่อเต็ม",
      "cohort.now": "รุ่นที่ {num} · {period}",
      "cohort.prev": "รุ่นที่ {num} ({period}) ปิดรับวันที่ {end}",
      "rec.h2": "เปิดรับสมัครนักเรียน มวยไทย เจ๋อหวาง รุ่นที่ {num}",
      about_eyebrow: "ABOUT", about_h2: "คลาสละ 10 คน กับมวยไทย 35 ปี",
      about_p: "Jewang Muay Thai Gym คือยิมมวยไทยประเพณีที่เปิดที่เมืองแทจอนในปี 1992 เรายึดหลักสามข้อมาโดยตลอด 35 ปี",
      c1_t: "คลาสละ 10 คน", c1_d: "จำกัดจำนวนผู้เรียนในแต่ละคลาสไว้ที่สิบคน เพื่อดูการเคลื่อนไหวของทุกคนจนถึงที่สุด",
      c2_t: "คำแนะนำรายบุคคล", c2_d: "ผู้เรียนแต่ละคนมีนิสัยและเรี่ยวแรงต่างกัน ท่าทางเดียวกันจึงถูกแก้ไขและสอนต่างกันตามแต่ละคน",
      c3_t: "ปรัชญาการฝึก 35 ปี", c3_d: "จากพื้นฐานจนถึงการใช้งานจริงบนเวที เรานำทางเป็นขั้นตอนด้วยปรัชญาและเทคนิคที่สืบต่อตั้งแต่เปิดยิมที่แทจอนปี 1992",
      phil_eyebrow: "ปรัชญาการสอน",
      phil_quote: "“ไม่มีนักเรียนที่ไร้ความสามารถ มีแต่ครูที่ไร้ความสามารถเท่านั้น”",
      phil_p: "นี่คือข้อสรุปจาก 35 ปีในสนามจริง ที่ยิมเราใช้วิธีสอนที่เรียกว่า “คูกูดันบ็อบ” (구구단법) — เรียนเฉพาะโครงใหญ่กับพื้นฐานไม่กี่อย่างให้แม่น แล้วฝึกนำไปใช้ ผู้เรียนตรวจสอบการฝึกของตัวเองทุกวันด้วยคำถามสี่ข้อ",
      step1: "ทำได้หรือไม่ได้?", step2: "ทำได้ดีไหม?", step3: "ซึมซับเข้าสู่ร่างกายเต็มที่หรือยัง?", step4: "ใช้กับคู่ต่อสู้ได้ไหม?",
      rec_eyebrow: "รับสมัคร", rec_p: "เปิดรับหนึ่งรุ่นทุกเดือน ตั้งแต่วันที่ 1 ถึง 30 เนื่องจากเป็นระบบจำกัดจำนวน เมื่อแต่ละคลาสเต็มจึงปิดรับ",
      rl_period: "ระยะเวลาสมัคร", rl_target: "คุณสมบัติ", rv_target: "คลาสสมัครเล่น · คลาสนักกีฬา · คลาสผู้ฝึกสอน",
      rl_cap: "จำนวนที่รับ", rv_cap: "คลาสละ 10 คน (ปิดรับเมื่อเต็ม)",
      rl_time: "เวลาฝึก", hobby_label: "สมัครเล่น", hobby_value: "จันทร์–ศุกร์ · 15.00–17.00 น. · 17.00–19.00 น. · 19.00–21.00 น.",
      pro_label: "นักกีฬา", pro_value: "วันธรรมดา · 18.00–21.00 น. (วันพุธถึง 22.00 น.)",
      time_note: "คลาสวันหยุดนักขัตฤกษ์และวันหยุดสุดสัปดาห์จะเปิดเฉพาะเมื่อมีผู้สมัคร",
      rl_consult: "ปรึกษาการเยี่ยมชม", rv_consult: "ต้องนัดหมายล่วงหน้า · วันธรรมดา 17.00–18.00 น.",
      rl_loc: "ที่ตั้งยิม", rv_loc: "แทจอน คายังดง ตรงทางเข้ามหาวิทยาลัย Korea Polytechnic ข้างวิทยาลัย Daejeon Health (보건대)",
      rl_navi: "ที่อยู่สำหรับนำทาง", rv_navi: "91-4 คายังดง เขตดง แทจอน",
      rl_road: "ที่อยู่ตามถนน", rv_road: "ชั้น B1 อาคาร Hyeseong 350 Uam-ro เขตดง แทจอน",
      fees_eyebrow: "ค่าเรียน", fees_h2: "ค่าสมาชิกประจำและสมาชิกสมทบ",
      fees_p: "ไม่มีค่าสมัคร ค่าขึ้นขั้น หรือค่าสอบขั้น คลาสสมัครเล่นไม่ใช่ค่าสมาชิกรายคน แต่ใช้ระบบค่าสมาชิกรายครอบครัว รายละเอียดแจ้งตอนปรึกษา",
      fees_full: "สมาชิกประจำ", fees_full_sub: "3 เดือนขึ้นไป",
      t_3m: "3 เดือน", t_6m: "6 เดือน", t_1y: "1 ปี", t_2y: "2 ปี", t_3y: "3 ปี", t_4y: "4 ปี · สมาชิกตลอดชีพ",
      fees_assoc: "สมาชิกสมทบ", fees_assoc_sub: "รายวัน · ระยะสั้น",
      t_day: "รายวัน", t_couple: "คู่รักรายวัน (2 คน)", t_1m: "คอร์ส 1 เดือน", t_1m_note: "เตรียมผ้าพันมือเอง",
      fees_note1: "ไม่มีค่าสมัคร ค่าขึ้นขั้น หรือค่าสอบขั้น",
      fees_note2: "คลาสสมัครเล่นไม่ใช่ค่าสมาชิกรายคน แต่ใช้ระบบค่าสมาชิกรายครอบครัว รายละเอียดแจ้งตอนปรึกษา",
      ff_badge: "ค่าสมาชิกรายครอบครัว", ff_t: "ไม่ใช่ค่าสมาชิกรายคน แต่เป็นระบบค่าสมาชิกรายครอบครัว",
      ff_d: "คลาสสมัครเล่นของเจ๋อหวางไม่ใช่ค่าสมาชิกรายคน แต่ใช้ระบบค่าสมาชิกรายครอบครัว เป็นแนวทางของยิมเจ๋อหวางที่ช่วยแบ่งเบาภาระให้ครอบครัวที่ฝึกร่วมกัน รายละเอียดแจ้งตอนปรึกษา/เยี่ยมชมยิม",
      about_family_b: "ค่าสมาชิกรายครอบครัว", about_family: "คลาสสมัครเล่นไม่ใช่ค่าสมาชิกรายคน แต่ใช้ระบบค่าสมาชิกรายครอบครัว เป็นแนวทางของเจ๋อหวางที่ช่วยแบ่งเบาภาระให้ครอบครัวที่ฝึกร่วมกัน",
      con_eyebrow: "ติดต่อ · แผนที่", con_h2: "มีคำถาม ติดต่อได้ตามสะดวก",
      con_p: "ช่อง KakaoTalk เป็นช่องทางหลัก และรับ SMS เช่นกัน",
      con_form_t: "แบบฟอร์มนัดเยี่ยมชม", con_form_d: "กรอกฟอร์มออนไลน์ · tinyurl.com/jewangmuaythai",
      con_kakao_t: "แชต KakaoTalk แชนเนล", con_kakao_d: "ค้นหา “무에타이 제왕회관” ใน KakaoTalk",
      con_sms_t: "ส่ง SMS", con_sms_d: "0507-1492-7933 · งดโทร · เฉพาะข้อความ",
      con_open_t: "ห้องแชตเปิด", con_open_d: "ห้องแชตเปิด KakaoTalk",
      con_blog: "บล็อกทางการ", con_tistory: "บล็อก Tistory ทางการ", con_band: "Naver Band",
      con_kakaomap: "เส้นทาง KakaoMap", con_kakaomap_d: "91-4 คายังดง เขตดง แทจอน",
      con_navermap: "Naver Map", con_navermap_d: "Jewang Muay Thai Gym สำนักงานใหญ่",
      con_mail: "อีเมล", addr_t: "ที่อยู่ยิม",
      addr_text: "ชั้น B1 อาคาร Hyeseong 350 Uam-ro เขตดง แทจอน (91-4 คายังดง)",
      addr_landmark: "ตรงทางเข้ามหาวิทยาลัย Korea Polytechnic ข้างวิทยาลัย Daejeon Health แทจอน คายังดง",
      dir_eyebrow: "DIRECTOR", dir_h2: "ประวัติทางการของอาจารย์ใหญ่ Choi Minkyu",
      dir_caption: "อาจารย์ใหญ่ Choi Minkyu", dir_caption_sub: "Jewang Muay Thai Gym สำนักงานใหญ่",
      p01: "■ แสดงในสารคดี SBS “투혼”",
      p02: "■ ฝึกนักกีฬามวยไทยทีมชาติคนแรกของเกาหลี (รุ่นฟลายเวต · เฮฟวีเวต)",
      p03: "■ ฝึกแชมป์ศิลปะการต่อสู้แบบผสม (MMA) คนแรกของเกาหลี (ไร้พิกัดน้ำหนัก)",
      p04: "■ ฝึกผู้เข้าแข่งขัน K-1 WGP คนแรกของเกาหลี",
      p05: "■ ริเริ่มระบบจำกัดจำนวนนักเรียน (10 คน) แห่งแรกในเกาหลี",
      p06: "■ ริเริ่มยกเลิกระบบออกใบประกาศขั้นแบบเสียค่าใช้จ่ายแห่งแรกในเกาหลี",
      p07: "■ ฝึกเจ้าของตำแหน่งแชมป์ 11 รายการ สูงสุดในเกาหลี",
      p08: "และนักกีฬาอีกมากมาย",
      p09: "■ ปัจจุบัน: ตัวแทน Jewang Muay Thai Gym",
      p10: "■ ปัจจุบัน: ตัวแทน Kma-FC Muaythai Championship",
      p11: "■ ปัจจุบัน: หัวหน้าหน่วยเฝ้าระวังศิลปะการต่อสู้เพื่อเยาวชนในสภาพแวดล้อมเสี่ยง",
      p12: "■ ปัจจุบัน: ผู้อำนวยการ Korea Muaythai Institute (MIK)",
      p13: "■ ปัจจุบัน: อาจารย์ใหญ่ Jewang Muay Thai Gym สำนักงานใหญ่",
      p14: "■ ผู้ก่อตั้งสมาคมมวยไทยเกาหลี (KMA) ปี 1992",
      orig_summary: "ดูต้นฉบับภาษาเกาหลี (ทางการ)",
      books_eyebrow: "หนังสือ", books_h2: "“เรื่องราวมวยไทยของอาจารย์ใหญ่ Choi Minkyu”",
      books_p: "หนังสือรวมเรื่องมวยไทยและชีวิตที่เรียนจากสนามจริง 35 ปี เล่มที่ 1 ออก 5 ภาษา (เกาหลี อังกฤษ ไทย จีนตัวเต็ม ญี่ปุ่น) ทั้งปกอ่อนและอีบุ๊ก เล่มที่ 2 วางขายในเกาหลี 6 แห่งและ Google Play Books 66 ประเทศ",
      b1_vol: "เล่มที่ 1", b1_title: "ความเร็วของชีวิตที่เรียนบนเวที", b1_meta: "เกาหลี · อังกฤษ · ไทย · จีนตัวเต็ม · ญี่ปุ่น — ปกอ่อน · อีบุ๊ก",
      b2_vol: "เล่มที่ 2", b2_title: "กล้ามเนื้อของหัวใจที่เรียนบนเวที", b2_meta: "เกาหลี · อังกฤษ · ญี่ปุ่น · จีนตัวเต็ม — เกาหลี 6 แห่ง · Google Play Books 66 ประเทศ",
      l_upaper: "อีบุ๊ก Upaper", l_kyobo: "Kyobo eBook", l_bookk: "หนังสือปกอ่อน Bookk", l_kmong: "Kmong PDF", l_amazon: "Amazon Kindle",
      mus_eyebrow: "เพลงทางการ", mus_h2: "Ditto Music 9 เพลง — ผ่านการตรวจทั้งหมด",
      mus_p: "เพลงทั้งหมดเผยแพร่อย่างเป็นทางการผ่าน Ditto Music ในชื่อศิลปิน “Choi Minkyu” ฟังได้จากสมาร์ตลิงก์ด้านล่าง",
      m1: "“จดหมายดอกไม้ป่า”", m2: "“พ่อพักผ่อนอย่างสงบเถอะ”", m3: "“ที่รักของฉัน ยอนฮี”", m4: "“หัวใจนักมวย”", m5: "“บีตการออกหมัดมวยไทย 140BPM”", m6: "“วงกลมสีขาว”", m7: "“ลูกเอ๋ย เดินทางดี ๆ”", m8: "“ตะเกียงแห่งแดนใต้”", m9: "“ฤดูแห่งปมเชือก”",
      rel_done: "วางจำหน่ายแล้ว",
      faq_eyebrow: "คำถามที่พบบ่อย", faq_h2: "คำถามที่พบบ่อย",
      band_h2: "สอบถามเรื่องการฝึกได้ตามสบาย", band_p: "ติดต่อผ่านแบบฟอร์มนัดเยี่ยมชม แชนเนล KakaoTalk หรือ SMS ตามสะดวก",
      foot_tag: "เปิดปี 1992 ที่แทจอน · ยิมมวยไทยประเพณี 35 ปี",
      foot_addr: "ชั้น B1 อาคาร Hyeseong 350 Uam-ro เขตดง แทจอน (91-4 คายังดง) · ตรงทางเข้ามหาวิทยาลัย Korea Polytechnic ข้างวิทยาลัย Daejeon Health",
      foot_rights: "© 1992–2026 Jewang Muay Thai Gym สำนักงานใหญ่",
      faq: [
        { q: "ค่าเรียนเท่าไหร่?", a: "สมาชิกสมทบ: คอร์ส 1 เดือน 200,000 วอน (เตรียมผ้าพันมือเอง), รายวัน 40,000 วอน สมาชิกประจำ: 3 เดือน 420,000 วอน, 6 เดือน 780,000 วอน, 1 ปี 1,440,000 วอน, 2 ปี 2,640,000 วอน, 3 ปี 3,600,000 วอน, 4 ปี (สมาชิกตลอดชีพ) 4,320,000 วอน ไม่มีค่าสมัคร ค่าขึ้นขั้น หรือค่าสอบขั้น คลาสสมัครเล่นไม่ใช่ค่าสมาชิกรายคนแต่ใช้ระบบค่าสมาชิกรายครอบครัว รายละเอียดแจ้งตอนปรึกษา" },
        { q: "อายุมากแล้วยังฝึกมวยไทยได้ไหม?", a: "ไม่มีอายุสูงสุด จำกัดคลาสละ 10 คน ให้คำแนะนำรายบุคคลและสอนเป็นขั้นตอนตามอายุและสมรรถภาพ หากมีภาวะสุขภาพควรสอบถามตอนปรึกษา" },
        { q: "อยากพาลูกมาเรียนด้วย มีส่วนลดไหม?", a: "คลาสสมัครเล่นไม่ใช่ค่าสมาชิกรายคน แต่ใช้ระบบค่าสมาชิกรายครอบครัว ซึ่งเป็นแนวทางของเจ๋อหวางที่ช่วยแบ่งเบาภาระให้ครอบครัวที่ฝึกร่วมกัน สมาชิกครอบครัวหนึ่งคนลงทะเบียน คู่สมรสหรือบุตรก็ฝึกด้วยกันได้ รายละเอียดและขอบเขตแจ้งตอนปรึกษา" },
        { q: "ยิมอยู่ที่ไหน?", a: "ชั้น B1 อาคาร Hyeseong 350 Uam-ro เขตดง แทจอน ตรงทางเข้ามหาวิทยาลัย Korea Polytechnic ข้างวิทยาลัย Daejeon Health ที่อยู่สำหรับนำทาง: 91-4 คายังดง เขตดง แทจอน" },
        { q: "ฝึกมวยไทยแล้วจะเก่งเรื่องชกต่อยไหม?", a: "ยิมไม่ได้สอนมวยไทยเพื่อให้ชกเก่ง แต่คนที่ฝึกมาอย่างหนัก คนที่ไม่เคยเรียนมวยไทยชนะไม่ได้" },
        { q: "ปรึกษาเมื่อไหร่และอย่างไร?", a: "ปรึกษาการเยี่ยมชมต้องนัดหมายล่วงหน้า วันธรรมดา 17.00–18.00 น. กรอกแบบฟอร์มนัดเยี่ยมชมแล้วเราจะแนะนำให้ คำถามอื่นติดต่อผ่านแชนเนล KakaoTalk ห้องแชตเปิด หรือ SMS (0507-1492-7933)" },
        { q: "คลาสนักกีฬากับคลาสสมัครเล่นต่างกันอย่างไร?", a: "คลาสสมัครเล่นเน้นสุขภาพและความสนุก เปิดวันธรรมดา 15.00–17.00 น., 17.00–19.00 น. และ 19.00–21.00 น. คลาสนักกีฬาเน้นการแข่งขันและพัฒนานักกีฬา วันธรรมดา 18.00–21.00 น. วันพุธถึง 22.00 น." },
        { q: "ฝึกราวสัปดาห์ละสองครั้งได้ไหม ค่าเรียนเท่าไหร่?", a: "ฝึกสัปดาห์ละสองครั้งยากที่จะเก่งมวยไทย ดังนั้นค่าเรียนจึงกำหนดบนพื้นฐานการฝึกต่อเนื่องหนึ่งเดือน ยิมที่ต้องสอนมวยไทยให้ดีไม่อาจตั้งเกณฑ์ค่าเรียนสำหรับวิธีที่ทำให้เก่งไม่ได้ หากยังต้องการฝึก เลือกชำระตามระบบค่าเรียนที่มีอยู่ได้" },
        { q: "ผู้หญิงควรแต่งตัวอย่างไร?", a: "แนะนำให้ใส่กางเกงมวยไทยเป็นหลัก หากใส่ชุดสบาย ๆ กางเกงขาสั้นทรงสามส่วน (ทั้งชายหญิง) เสื้อผู้หญิงใส่เสื้อกล้าม เสื้อซับใน บรา ورزش หรือเลกกิ้ง ที่เคลื่อนไหวสะดวกและระบายเหงื่อได้" },
        { q: "เริ่มฝึกครั้งแรกต้องเตรียมอะไร?", a: "ไม่ต้องซื้อทั้งหมดตั้งแต่แรก เตรียมตามระดับไปทีละน้อย ต้องมีผ้าพันมือ ถุงมือซ้อมกระสอบ สนับแข้ง ถุงมือสปาร์ริง เมาท์การ์ด เฮดเกียร์ ผ้าพันมือแรกเป็นสีขาว สมาชิกประจำ (คอร์ส 3 เดือนขึ้นไป) รับฟรี หากไม่ใส่เมาท์การ์ดจะฝึกสปาร์ริงไม่ได้" },
        { q: "อยากเป็นนักมวยอาชีพ ทำอย่างไร?", a: "คลาสสมัครเล่นมาเมื่อไหร่ก็ได้ แต่คลาสนักกีฬาคือคนที่ฝึกเพื่อการแข่งขัน ต้องทำตามเวลาฝึกและปริมาณการฝึกที่ยิมกำหนด ห้ามขาดวันฝึก (อย่างน้อยจันทร์–ศุกร์ต้องมา) ฝึกวันละอย่างน้อย 3–4 ชั่วโมง ต้องมีหนังสือยินยอมผู้ปกครองและสัญญาแยกต่างหาก" }
      ]
    },

    zh: {
      meta_title: "泰拳 帝王會館 總本部 | 官方資訊 · 410期招募",
      meta_desc: "1992年於大田創立的泰國傳統泰拳專業道館。每班10人限額制、個別回饋。410期（2027年1月1–30日）招募、會費、訓練時間、交通、KakaoTalk 諮詢。",
      brand_name: "泰拳 帝王會館 總本部",
      nav_about: "關於我們", nav_recruit: "招生資訊", nav_fees: "會費", nav_contact: "諮詢·交通", nav_director: "館長", nav_books: "著作·音樂", nav_faq: "常見問題",
      hero_eyebrow: "SINCE 1992 · 35年泰國傳統泰拳",
      hero_h1: "泰拳 帝王會館 總本部",
      hero_lead: "1992年於大田創立的泰國傳統泰拳專業道館。每班限額10人，仔細觀察每位學員的動作，並給予個別回饋。",
      chip1: "10人限額制", chip2: "個別回饋", chip3: "35年修練哲學", chip4: "家庭會費制",
      cta_form: "預約參觀諮詢表", cta_kakao: "KakaoTalk 頻道諮詢", cta_sms: "簡訊諮詢 0507-1492-7933",
      cta_note: "無法電話諮詢，請以簡訊聯絡。",
      cohort_note: "各部10人限額制 · 額滿即止",
      "cohort.now": "{num}期 · {period}",
      "cohort.prev": "{num}期（{period}）將於{end}截止",
      "rec.h2": "泰拳 帝王會館 {num}期 學員招募",
      about_eyebrow: "ABOUT", about_h2: "每班10人，35年的泰拳",
      about_p: "泰拳 帝王會館 總本部是1992年在大田開館的泰國傳統泰拳專業道館。35年來始終堅持三項原則。",
      c1_t: "10人限額制", c1_d: "每班人數限制為十人，為了仔細照看每一位學員的動作。",
      c2_t: "個別回饋", c2_d: "每位學員的習慣與體能不同，相同的動作也會依個人狀況不同地矯正與指導。",
      c3_t: "35年修練哲學", c3_d: "以1992年開館以來延續的指導哲學與技術，從基本到實戰循序漸進地引導。",
      phil_eyebrow: "指導哲學",
      phil_quote: "「沒有無能的學員，只有無能的教練。」",
      phil_p: "這是35年在現場得到的結論。道館採用稱為「구구단법（九九乘法法）」的教法：只把大骨架與幾項基本動作確實學好，再學會靈活運用。學員每天用四個問題檢查自己的動作。",
      step1: "可以，還是不行？", step2: "做得好嗎？", step3: "是否已完全融入身體？", step4: "能用在對手身上嗎？",
      rec_eyebrow: "招生資訊", rec_p: "每月1日至30日招募一期。因限額制，各部人數額滿即截止。",
      rl_period: "招募期間", rl_target: "招募對象", rv_target: "休閒班 · 選手班 · 指導者班",
      rl_cap: "招募人數", rv_cap: "各部10人限額制（額滿即止）",
      rl_time: "訓練時間", hobby_label: "休閒班", hobby_value: "平日 週一〜週五 · 下午3〜5點 · 下午5〜7點 · 下午7〜9點",
      pro_label: "選手班", pro_value: "平日 · 下午6〜9點（週三至晚上10點）",
      time_note: "連假、公休日、週末課程僅在有申請者時開課。",
      rl_consult: "參觀諮詢", rv_consult: "預約制 · 平日 下午5〜6點",
      rl_loc: "道館位置", rv_loc: "大田佳陽洞 保健大學旁 韓國Polytech大學入口",
      rl_navi: "導航地址", rv_navi: "大田廣域市東區佳陽洞 91-4",
      rl_road: "道路名地址", rv_road: "大田廣域市東區牛岩路350 彗星大樓 地下1樓",
      fees_eyebrow: "會費資訊", fees_h2: "正會員 · 準會員會費",
      fees_p: "沒有入會費、升等費、升段費。休閒班不是一人會費制，而是家庭會費制，詳細金額於諮詢時說明。",
      fees_full: "正會員會費", fees_full_sub: "3個月以上長期註冊",
      t_3m: "3個月", t_6m: "6個月", t_1y: "1年", t_2y: "2年", t_3y: "3年", t_4y: "4年 · 終身會員",
      fees_assoc: "準會員會費", fees_assoc_sub: "單日 · 短期使用",
      t_day: "單日", t_couple: "情侶單日（2人1組）", t_1m: "1個月使用券", t_1m_note: "手綁帶請自備",
      fees_note1: "沒有入會費、升等費、升段費。",
      fees_note2: "休閒班不是一人會費制，而是家庭會費制，詳細金額於諮詢時說明。",
      ff_badge: "家庭會費制", ff_t: "不是一人會費制，而是家庭會費制",
      ff_d: "帝王會館休閒班不是一人會費制，而是家庭會費制。這是為了減輕家人一起修練的負擔而採行的帝王會館營運方式，詳細內容於諮詢時說明。",
      about_family_b: "家庭會費制", about_family: "休閒班不是一人會費制，而是家庭會費制 — 這是為了減輕家人一起修練的負擔而採行的帝王會館方式。",
      con_eyebrow: "諮詢 · 交通", con_h2: "有任何問題，歡迎用最方便的方式聯絡",
      con_p: "KakaoTalk頻道為主要諮詢窗口，也歡迎以簡訊聯絡。",
      con_form_t: "預約參觀諮詢表", con_form_d: "填寫線上表單 · tinyurl.com/jewangmuaythai",
      con_kakao_t: "KakaoTalk 頻道諮詢", con_kakao_d: "KakaoTalk 搜尋「무에타이 제왕회관」",
      con_sms_t: "簡訊諮詢", con_sms_d: "0507-1492-7933 · 僅限簡訊，無法電話諮詢",
      con_open_t: "開放聊天室", con_open_d: "KakaoTalk 開放聊天室諮詢",
      con_blog: "官方部落格", con_tistory: "官方 Tistory 部落格", con_band: "Naver Band",
      con_kakaomap: "KakaoMap 路線", con_kakaomap_d: "大田東區佳陽洞 91-4",
      con_navermap: "Naver 地圖", con_navermap_d: "泰拳 帝王會館 總本部",
      con_mail: "電子郵件", addr_t: "道館地址",
      addr_text: "大田廣域市東區牛岩路350 彗星大樓 地下1樓（佳陽洞 91-4）",
      addr_landmark: "大田佳陽洞 保健大學旁 韓國Polytech大學入口",
      dir_eyebrow: "DIRECTOR", dir_h2: "崔珉奎 館長 官方介紹",
      dir_caption: "崔珉奎 館長", dir_caption_sub: "泰拳 帝王會館 總本部",
      p01: "■ 出演 SBS 紀錄片「鬥魂（투혼）」",
      p02: "■ 培育韓國首位泰拳國家代表（蠅量級 · 重量級）",
      p03: "■ 培育韓國首位綜合格鬥冠軍（無差別級）",
      p04: "■ 培育韓國首位 K-1 WGP 出賽者",
      p05: "■ 韓國首創道館限額制（10人）",
      p06: "■ 韓國首創廢除段證收費發行制度",
      p07: "■ 培育韓國最多冠軍頭銜11冠持有者",
      p08: "其他培育選手眾多",
      p09: "■ 現任 泰拳 帝王會館 代表",
      p10: "■ 現任 Kma-FC Muaythai Championship 代表",
      p11: "■ 現任 青少年有害環境 武術監視團 團長",
      p12: "■ 現任 韓國泰拳研究所（MIK）所長",
      p13: "■ 現任 泰拳 帝王會館 總本部 館長",
      p14: "■ 1992年 韓國泰拳協會（KMA）創辦人",
      orig_summary: "查看韓文原文（官方原文）",
      books_eyebrow: "著作", books_h2: "《崔珉奎館長的泰拳故事》",
      books_p: "收錄35年現場所學的泰拳與人生故事。第1卷以韓文、英文、泰文、繁體中文、日文五種語言，出版紙本書與電子書。第2卷在韓國國內6處及 Google Play Books 66國販售中。",
      b1_vol: "第1卷", b1_title: "在擂台上學會的人生速度", b1_meta: "韓文 · 英文 · 泰文 · 繁體中文 · 日文 · 紙本書·電子書",
      b2_vol: "第2卷", b2_title: "在擂台上學會的心靈肌肉", b2_meta: "韓文 · 英文 · 日文 · 繁體中文 · 韓國國內6處 · Google Play Books 66國",
      l_upaper: "Upaper 電子書", l_kyobo: "教保文庫 eBook", l_bookk: "Bookk 紙本書", l_kmong: "Kmong PDF", l_amazon: "Amazon Kindle",
      mus_eyebrow: "官方音樂", mus_h2: "Ditto Music 9首 — 全數通過審核",
      mus_p: "以藝人「최민규（崔珉奎）」名義透過 Ditto Music 正式發行的樂曲。可透過以下智慧連結聆聽。",
      m1: "《野花信箋》", m2: "《爸爸，安心地睡吧》", m3: "《我的愛 妍熙》", m4: "《泰拳手之心》", m5: "《泰拳打擊節拍 140BPM》", m6: "《白色圓圈》", m7: "《孩子啊 好好去吧》", m8: "《南方的燈火》", m9: "《結繩的季節》",
      rel_done: "已發行",
      faq_eyebrow: "常見問題", faq_h2: "常見問題",
      band_h2: "修練諮詢，歡迎隨時聯絡", band_p: "可透過參觀諮詢表、KakaoTalk 頻道或簡訊與我們聯絡。",
      foot_tag: "1992年於大田開館 · 35年泰國傳統泰拳專業道館",
      foot_addr: "大田廣域市東區牛岩路350 彗星大樓 地下1樓（佳陽洞 91-4） · 大田佳陽洞 保健大學旁 韓國Polytech大學入口",
      foot_rights: "© 1992–2026 泰拳 帝王會館 總本部",
      faq: [
        { q: "會費是多少？", a: "準會員：1個月使用券 200,000韓元（手綁帶自備）、單日 40,000韓元。正會員：3個月 420,000韓元、6個月 780,000韓元、1年 1,440,000韓元、2年 2,640,000韓元、3年 3,600,000韓元、4年（終身會員）4,320,000韓元。沒有入會費、升等費、升段費。休閒班不是一人會費制，而是家庭會費制，詳細金額於諮詢時說明。" },
        { q: "年紀稍大也可以學泰拳嗎？", a: "沒有年齡上限。以10人限額制給予個別回饋，並依年齡與體能循序指導。健康狀況因人而異，請於諮詢時確認。" },
        { q: "想帶孩子一起來，有折扣嗎？", a: "休閒班不是一人會費制，而是家庭會費制 — 這是為了減輕家人一起修練的負擔而採行的帝王會館方式。家中一人登記，配偶、子女等家人便可一起修練。詳細金額與適用範圍於諮詢時說明。" },
        { q: "位置在哪裡？", a: "大田廣域市東區牛岩路350 彗星大樓地下1樓，大田保健大學旁、韓國Polytech大學入口。導航地址為大田廣域市東區佳陽洞91-4。" },
        { q: "學泰拳會變得很會打架嗎？", a: "道館教泰拳不是為了讓你打架，但認真訓練過的人，沒學過泰拳的人是贏不了的。" },
        { q: "諮詢在什麼時候、怎麼進行？", a: "參觀諮詢採預約制，於平日下午5〜6點進行。填寫參觀諮詢表後我們會為您說明。其他疑問可用 KakaoTalk 頻道、開放聊天室或簡訊（0507-1492-7933）等方便的方式。" },
        { q: "選手班和休閒班訓練方式有何不同？", a: "休閒班以健康與樂趣為主，於平日下午3〜5點、5〜7點、7〜9點營運。選手班以比賽與培育選手為目標，平日下午6〜9點，週三至晚上10點。" },
        { q: "一週只能練兩次左右可以嗎？會費怎麼算？", a: "一週練兩次很難把泰拳學好，因此會費是以連續訓練一個月為基準訂定的。身為要好好教泰拳的道館，無法為選擇學不好方式的人另訂會費標準。若仍要來，請從已備妥的會費付款方式中選擇。" },
        { q: "女性訓練服裝怎麼穿？", a: "基本上建議穿著泰拳短褲。若穿舒適衣物，下身穿短版三分短褲（男女皆同），女性上身可穿好活動、排汗的背心、運動內衣、無袖上衣、緊身褲等。" },
        { q: "剛開始運動需要準備什麼？", a: "不必一開始全部買齊，依程度慢慢準備即可。需要手綁帶、沙袋手套、護脛、對練手套、護齒、護頭等。第一條手綁帶為白色，正會員（3個月使用券以上）免費贈送。沒有戴護齒不能進行對練。" },
        { q: "想成為職業選手，該怎麼做？", a: "休閒班可依自己時間來，但選手班是為比賽而訓練的人，必須能遵照道館安排的訓練時間與訓練量。訓練日不可缺席（至少週一至週五必須出席），每日訓練至少3〜4小時，也需要監護人同意書及另簽契約書。" }
      ]
    },

    ja: {
      meta_title: "ムエタイ 帝王會館 総本部 | 公式案内 · 410期募集",
      meta_desc: "1992年に大田で開館、35年のタイ伝統ムエタイ専門ジム。1クラス10名定員制・個人別フィードバック。410期（2027年1月1〜30日）募集・会費・練習時間・アクセス・KakaoTalk相談。",
      brand_name: "ムエタイ 帝王會館 総本部",
      nav_about: "ご紹介", nav_recruit: "募集案内", nav_fees: "会費", nav_contact: "相談・アクセス", nav_director: "館長", nav_books: "著書・音楽", nav_faq: "よくある質問",
      hero_eyebrow: "SINCE 1992 · 35年のタイ伝統ムエタイ",
      hero_h1: "ムエタイ 帝王會館 総本部",
      hero_lead: "1992年に大田で開館したタイ伝統ムエタイ専門ジム。1クラス10名の定員制で、一人ひとりの動きを最後まで見て、個別にフィードバックをお伝えします。",
      chip1: "10名定員制", chip2: "個人別フィードバック", chip3: "35年の修練哲学", chip4: "家族会費制",
      cta_form: "見学相談 申込フォーム", cta_kakao: "KakaoTalkチャンネル相談", cta_sms: "SMSで問い合わせ 0507-1492-7933",
      cta_note: "電話での相談はできません。SMSでお問い合わせください。",
      cohort_note: "各クラス10名定員制 · 定員になり次第締め切ります",
      "cohort.now": "{num}期 · {period}",
      "cohort.prev": "{num}期（{period}）は{end}締め切り",
      "rec.h2": "ムエタイ 帝王會館 {num}期 修練生募集",
      about_eyebrow: "ABOUT", about_h2: "1クラス10名、35年のムエタイ",
      about_p: "ムエタイ 帝王會館 総本部は、1992年に大田で開いたタイ伝統ムエタイ専門ジムです。35年間変わらず守ってきた三つの原則があります。",
      c1_t: "10名定員制", c1_d: "1クラスの定員を10名に限ります。すべての修練生の動きを最後まで見るためです。",
      c2_t: "個人別フィードバック", c2_d: "修練生ごとに癖や体力は違います。同じ技でも、一人ひとりに合わせて直し、指導します。",
      c3_t: "35年の修練哲学", c3_d: "1992年の開館から続く指導哲学と技術で、基本から実戦まで段階的に導きます。",
      phil_eyebrow: "指導哲学",
      phil_quote: "「無能な修練生はいない。無能な指導者がいるだけだ。」",
      phil_p: "35年間、現場で確かめた結論です。ジムでは「구구단법（九九段法）」と呼ぶ教え方を使います。大きな骨組みと基本をいくつかだけしっかり身につけ、どんな場面でも応用できるようにします。修練生は毎日、次の四つの質問で自分の動きを確認します。",
      step1: "できる、できない？", step2: "うまくできる？", step3: "体に完全に染みついているか？", step4: "相手に使えるか？",
      rec_eyebrow: "募集案内", rec_p: "毎月1日から30日まで、1期ずつ募集します。定員制のため、各クラスの人数が埋まり次第締め切ります。",
      rl_period: "募集期間", rl_target: "募集対象", rv_target: "趣味クラス · 選手クラス · 指導者クラス",
      rl_cap: "募集人数", rv_cap: "各クラス10名定員制（定員になり次第締め切り）",
      rl_time: "練習時間", hobby_label: "趣味", hobby_value: "平日 月〜金 · 午後3〜5時 · 午後5〜7時 · 午後7〜9時",
      pro_label: "選手", pro_value: "平日 · 午後6〜9時（水曜日は午後10時まで）",
      time_note: "祝日・連休・週末のクラスは、希望者がいる場合のみ開講します。",
      rl_consult: "見学相談", rv_consult: "予約制 · 平日 午後5〜6時",
      rl_loc: "ジム所在地", rv_loc: "大田カヤン洞（가양동）ボゴンデ（保健大学）の隣、韓国ポリテク大学の入口",
      rl_navi: "ナビ住所", rv_navi: "大田広域市 東区 佳陽洞（가양동）91-4",
      rl_road: "道路名住所", rv_road: "大田広域市 東区 牛岩路（우암로）350 彗星（ヘソン）ビル 地下1階",
      fees_eyebrow: "会費案内", fees_h2: "正会員・準会員の会費",
      fees_p: "入会費・昇給費・昇段費はありません。趣味クラスは1人制ではなく家族会費制で運営しており、詳しい金額は相談時にご案内します。",
      fees_full: "正会員 会費", fees_full_sub: "3か月以上の長期登録",
      t_3m: "3か月", t_6m: "6か月", t_1y: "1年", t_2y: "2年", t_3y: "3年", t_4y: "4年 · 生涯会員権",
      fees_assoc: "準会員 会費", fees_assoc_sub: "1日・短期利用",
      t_day: "1日", t_couple: "カップル1日（2人1組）", t_1m: "1か月利用券", t_1m_note: "ハンドラップは各自でご用意",
      fees_note1: "入会費・昇給費・昇段費はありません。",
      fees_note2: "趣味クラスは1人制ではなく家族会費制で運営しており、詳しい金額は相談時にご案内します。",
      ff_badge: "家族会費制", ff_t: "1人制ではなく、家族会費制で運営しています",
      ff_d: "帝王會館の趣味クラスは1人制ではなく家族会費制で運営しています。ご家族で一緒に修練する負担を軽くするための帝王會館ならではの運営方法で、詳しい内容は見学相談時にご案内します。",
      about_family_b: "家族会費制", about_family: "趣味クラスは1人制ではなく家族会費制です。ご家族で一緒に修練する負担を軽くするための帝王會館の運営方法です。",
      con_eyebrow: "相談・アクセス", con_h2: "ご質問はお気軽にどうぞ",
      con_p: "KakaoTalkチャンネルが主な相談窓口です。SMSでも承ります。",
      con_form_t: "見学相談 申込フォーム", con_form_d: "オンラインフォームに入力 · tinyurl.com/jewangmuaythai",
      con_kakao_t: "KakaoTalkチャンネル相談", con_kakao_d: "KakaoTalkで「무에타이 제왕회관」を検索",
      con_sms_t: "SMS問い合わせ", con_sms_d: "0507-1492-7933 · 電話不可、SMSのみ",
      con_open_t: "オープンチャット", con_open_d: "KakaoTalkオープンチャット相談室",
      con_blog: "公式ブログ", con_tistory: "公式ティストーリーブログ", con_band: "Naverバンド",
      con_kakaomap: "Kakaoマップで経路案内", con_kakaomap_d: "大田 東区 佳陽洞 91-4",
      con_navermap: "Naverマップ", con_navermap_d: "ムエタイ 帝王會館 総本部",
      con_mail: "メール", addr_t: "ジム住所",
      addr_text: "大田広域市 東区 牛岩路350 彗星ビル 地下1階（佳陽洞 91-4）",
      addr_landmark: "大田 佳陽洞 保健大学の隣、韓国ポリテク大学の入口",
      dir_eyebrow: "DIRECTOR", dir_h2: "崔珉奎（チェ・ミンギュ）館長 公式紹介",
      dir_caption: "崔珉奎 館長", dir_caption_sub: "ムエタイ 帝王會館 総本部",
      p01: "■ SBSドキュメンタリー「闘魂（투혼）」出演",
      p02: "■ 韓国初のムエタイ国家代表（フライ級・ヘビー級）を育成",
      p03: "■ 韓国初の総合格闘技チャンピオン（無制限級）を育成",
      p04: "■ 韓国初のK-1 WGP出場者を育成",
      p05: "■ 韓国初のジム定員制（10名）を実施",
      p06: "■ 韓国初の段証有料発行制度を廃止",
      p07: "■ 韓国最多のチャンピオンタイトル11冠保持者を育成",
      p08: "その他、育成選手多数",
      p09: "■ 現. ムエタイ 帝王會館 代表",
      p10: "■ 現. Kma-FC Muaythai Championship 代表",
      p11: "■ 現. 青少年有害環境 武術監視団 団長",
      p12: "■ 現. 韓国ムエタイ研究所（MIK）所長",
      p13: "■ 現. ムエタイ 帝王會館 総本部 館長",
      p14: "■ 1992年 韓国ムエタイ協会（KMA）設立者",
      orig_summary: "韓国語の原文を見る（公式原文）",
      books_eyebrow: "著書", books_h2: "『崔珉奎館長のムエタイ物語』",
      books_p: "35年間の現場で学んだムエタイと人生の話をまとめた本です。第1巻は韓国語・英語・タイ語・繁体字中国語・日本語の5言語で、紙の本と電子書籍を刊行。第2巻は韓国内6か所とGoogle Play Books（66か国）で販売中です。",
      b1_vol: "第1巻", b1_title: "リングの上で学んだ人生の速さ", b1_meta: "韓国語 · 英語 · タイ語 · 繁体字中国語 · 日本語 · 紙の本・電子書籍",
      b2_vol: "第2巻", b2_title: "リングの上で学んだ心の筋肉", b2_meta: "韓国語 · 英語 · 日本語 · 繁体字中国語 · 韓国内6か所 · Google Play Books 66か国",
      l_upaper: "Upaper 電子書籍", l_kyobo: "教保文庫 eBook", l_bookk: "Bookk 紙の本", l_kmong: "Kmong PDF", l_amazon: "Amazon Kindle",
      mus_eyebrow: "公式音楽", mus_h2: "Ditto Music 9曲 — 全曲審査通過",
      mus_p: "アーティスト「최민규（チェ・ミンギュ）」名義でDitto Musicより正式リリースされた楽曲です。以下のスマートリンクからお聴きいただけます。",
      m1: "『野花の手紙』", m2: "『お父さん、安らかに眠って』", m3: "『わが愛しのヨンヒ』", m4: "『ナックムアイの心臓』", m5: "『ムエタイ打撃ビート140BPM』", m6: "『白い丸』", m7: "『我が子よ、元気で』", m8: "『南の灯籠』", m9: "『結び目の季節』",
      rel_done: "配信中",
      faq_eyebrow: "よくある質問", faq_h2: "よくある質問",
      band_h2: "修練のご相談はお気軽に", band_p: "見学相談フォーム、KakaoTalkチャンネル、SMSのいずれかでお寄せください。",
      foot_tag: "1992年 大田開館 · 35年のタイ伝統ムエタイ専門ジム",
      foot_addr: "大田広域市 東区 牛岩路350 彗星ビル 地下1階（佳陽洞 91-4） · 大田 佳陽洞 保健大学の隣、韓国ポリテク大学の入口",
      foot_rights: "© 1992–2026 ムエタイ 帝王會館 総本部",
      faq: [
        { q: "会費はいくらですか？", a: "準会員：1か月利用券 200,000ウォン（ハンドラップは各自ご用意）、1日 40,000ウォン。正会員：3か月 420,000ウォン、6か月 780,000ウォン、1年 1,440,000ウォン、2年 2,640,000ウォン、3年 3,600,000ウォン、4年（生涯会員権）4,320,000ウォン。入会費・昇給費・昇段費はありません。趣味クラスは1人制ではなく家族会費制で、詳しい金額は相談時にご案内します。" },
        { q: "年齢が高めでも大丈夫ですか？", a: "年齢の上限はありません。10名定員制で個別にフィードバックし、年齢と体力に合わせて段階的に指導します。健康状態によって異なりますので、相談時にご確認ください。" },
        { q: "子どもと一緒に通いたいのですが、割引はありますか？", a: "趣味クラスは1人制ではなく家族会費制です。ご家族で一緒に修練する負担を軽くするための帝王會館ならではの運営方法です。ご家族の一人が登録すれば、配偶者・お子さんなど家族が一緒に修練できます。詳しい金額と適用範囲は相談時にご案内します。" },
        { q: "場所はどこですか？", a: "大田広域市 東区 牛岩路350 彗星ビル 地下1階。大田保健大学の隣、韓国ポリテク大学の入口です。ナビ住所は大田広域市 東区 佳陽洞 91-4です。" },
        { q: "ムエタイを習うと喧嘩が強くなりますか？", a: "喧嘩に勝つために教えているわけではありませんが、一生懸命練習した人がムエタイを習っていない人に負けることはありません。" },
        { q: "相談はいつ、どのように進みますか？", a: "見学相談は予約制で、平日の午後5〜6時に行います。見学相談申込フォームに記入いただければご案内します。その他のご質問はKakaoTalkチャンネル、オープンチャット、SMS（0507-1492-7933）などお好きな方法でどうぞ。" },
        { q: "選手クラスと趣味クラスは何が違いますか？", a: "趣味クラスは健康と楽しさ中心の修練で、平日の午後3〜5時、5〜7時、7〜9時に運営します。選手クラスは試合と選手育成を目指し、平日の午後6〜9時、水曜日は午後10時まで練習します。" },
        { q: "週2回ほどしか通えませんが可能ですか？会費はどうなりますか？", a: "週2回の練習でムエタイが上達するのは難しいです。そのため会費は1か月続けて修練することを基準に決まっています。ムエタイをきちんと教えるジムとして、上達できない方法を選ぶ人のための会費基準は作れません。それでも通いたい方は、用意された会費の支払い方法からお選びください。" },
        { q: "女性ですが、練習着はどうすればいいですか？", a: "基本はムエタイトランクスの着用をお勧めします。楽な服装の場合、下は男女とも短めの3部丈ショートパンツ、女性の上は動きやすく汗を吸いやすいタンクトップ、スポーツブラ、タンク、スパッツなどでも大丈夫です。" },
        { q: "初めて運動を始めるとき、準備するものは？", a: "最初から全部買う必要はなく、レベルに合わせて少しずつそろえれば大丈夫です。ハンドラップ、バッググローブ、脛当て、スパーリング用グローブ、マウスピース、ヘッドギアなどが必要です。最初のハンドラップは白で、正会員（3か月利用券以上）には無料でお渡しします。マウスピースなしではスパーリング練習はできません。" },
        { q: "プロ選手になりたいのですが、方法を教えてください。", a: "趣味クラスは来たいときに来られますが、選手クラスは試合を目指して練習する人たちの場なので、練習時間や量などジムの指示に従える必要があります。練習日は休めません（最低でも月〜金が必須）、練習時間は1日最低3〜4時間、保護者の同意書と別の契約書も必要です。" }
      ]
    }
  };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function fmtPeriod(c, l) {
    if (l === "ko") return c.year + "년 " + c.month + "월 " + c.start + "일 ~ " + c.month + "월 " + c.end + "일";
    if (l === "en") return EN_MONTHS[c.month - 1] + " " + c.start + "–" + c.end + ", " + c.year;
    if (l === "ja") return c.year + "年" + c.month + "月" + c.start + "日〜" + c.end + "日";
    if (l === "zh") return c.year + "年" + c.month + "月" + c.start + "日～" + c.end + "日";
    if (l === "th") return c.start + "–" + c.end + " " + TH_MONTHS[c.month - 1] + " " + c.year;
    return c.year + "/" + c.month + "/" + c.start + "–" + c.end;
  }
  function fmtPrevPeriod(c, l) {
    var p = { year: c.prevYear, month: c.prevMonth, start: c.prevStart, end: c.prevEnd };
    return fmtPeriod(p, l);
  }
  function fmtEnd(c, l) {
    if (l === "ko") return c.prevMonth + "월 " + c.prevEnd + "일";
    if (l === "en") return EN_MONTHS[c.prevMonth - 1] + " " + c.prevEnd;
    if (l === "ja") return c.prevMonth + "月" + c.prevEnd + "日";
    if (l === "zh") return c.prevMonth + "月" + c.prevEnd + "日";
    if (l === "th") return c.prevEnd + " " + TH_MONTHS[c.prevMonth - 1];
    return c.prevMonth + "/" + c.prevEnd;
  }
  function fmtUpcoming(y, m, d, l) {
    if (l === "ko") return y + "년 " + m + "월 " + d + "일 발매 예정";
    if (l === "en") return "Releases " + EN_MONTHS[m - 1] + " " + d + ", " + y;
    if (l === "ja") return y + "年" + m + "月" + d + "日 発売予定";
    if (l === "zh") return y + "年" + m + "月" + d + "日 發行預定";
    if (l === "th") return "วางจำหน่าย " + d + " " + TH_MONTHS[m - 1] + " " + y;
    return y + "-" + m + "-" + d;
  }
  function tpl(str, vars) { return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }); }

  /* ---------- state ---------- */
  var current = "ko";
  var els = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var koStore = new Map();
  els.forEach(function (el) { koStore.set(el, el.innerHTML); });
  var faqList = document.getElementById("faq-list");
  var faqKo = faqList ? faqList.innerHTML : "";
  var metaDesc = document.querySelector('meta[name="description"]');
  var koDesc = metaDesc ? metaDesc.getAttribute("content") : "";
  var koTitle = document.title;
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var twTitle = document.querySelector('meta[name="twitter:title"]');

  function tr(l, key) {
    if (l === "ko") return null;
    var d = I18N[l] || I18N.en;
    return d[key] != null ? d[key] : (I18N.en[key] != null ? I18N.en[key] : null);
  }

  function updateCohort(l) {
    var nowText = tpl(l === "ko" ? "{num}기 · {period}" : tr(l, "cohort.now"), { num: CC.number, period: fmtPeriod(CC, l) });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cohort="now"]'), function (el) { el.textContent = nowText; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cohort="period"]'), function (el) { el.textContent = nowText; });
    var h2 = l === "ko" ? "무에타이 제왕회관 " + CC.number + "기 수련생 모집" : tpl(tr(l, "rec.h2"), { num: CC.number });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cohort="h2"]'), function (el) { el.textContent = h2; });
    var prevText = tpl(l === "ko" ? "{num}기({period})는 {end} 마감" : tr(l, "cohort.prev"), { num: CC.prevNumber, period: fmtPrevPeriod(CC, l), end: fmtEnd(CC, l) });
    var prevEnd = new Date(CC.prevYear, CC.prevMonth - 1, CC.prevEnd, 23, 59, 59).getTime();
    var expired = Date.now() > prevEnd;
    Array.prototype.forEach.call(document.querySelectorAll('[data-cohort="prev"]'), function (el) {
      el.textContent = prevText;
      el.style.display = expired ? "none" : "";
    });
  }

  function updatePrices(l) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-price]"), function (el) {
      var n = Number(el.getAttribute("data-price"));
      el.textContent = l === "ko" ? n.toLocaleString("ko-KR") + "원" : "₩" + n.toLocaleString("en-US");
    });
  }

  function updateReleases(l) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-release]"), function (el) {
      var p = el.getAttribute("data-release").split("-").map(Number);
      var rel = new Date(p[0], p[1] - 1, p[2], 0, 0, 0).getTime();
      var done = Date.now() >= rel;
      var doneText = l === "ko" ? "발매 완료" : tr(l, "rel_done");
      el.textContent = done ? doneText : fmtUpcoming(p[0], p[1], p[2], l);
      el.classList.toggle("done", done);
    });
  }

  function renderFaq(l) {
    if (!faqList) return;
    if (l === "ko") { faqList.innerHTML = faqKo; return; }
    var list = (I18N[l] || I18N.en).faq || [];
    var html = list.map(function (it, i) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<details class="faq"><summary><span class="qn">' + num + '</span><span>' + esc(it.q) + '</span></summary><div class="a">' + esc(it.a) + '</div></details>';
    }).join("");
    faqList.innerHTML = html;
  }

  function apply(l) {
    if (LANGS.indexOf(l) < 0) l = "ko";
    current = l;
    document.documentElement.lang = l === "zh" ? "zh-Hant" : l;
    els.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (l === "ko") { el.innerHTML = koStore.get(el); return; }
      var v = tr(l, key);
      if (v != null) el.textContent = v;
    });
    renderFaq(l);
    updateCohort(l);
    updatePrices(l);
    updateReleases(l);

    var d = l === "ko" ? null : (I18N[l] || I18N.en);
    if (d) {
      document.title = d.meta_title;
      if (metaDesc) metaDesc.setAttribute("content", d.meta_desc);
      if (ogTitle) ogTitle.setAttribute("content", d.meta_title);
      if (twTitle) twTitle.setAttribute("content", d.meta_title);
    } else {
      document.title = koTitle;
      if (metaDesc) metaDesc.setAttribute("content", koDesc);
      if (ogTitle) ogTitle.setAttribute("content", koTitle);
      if (twTitle) twTitle.setAttribute("content", koTitle);
    }
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      var on = b.getAttribute("data-lang") === l;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function setLang(l, remember) {
    apply(l);
    try { if (remember) localStorage.setItem("jewang_guide_lang", l); } catch (e) {}
    try {
      var url = new URL(window.location.href);
      if (l === "ko") url.searchParams.delete("lang"); else url.searchParams.set("lang", l);
      history.replaceState(null, "", url.toString());
    } catch (e) {}
  }

  /* ---------- init ---------- */
  var initial = "ko";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    var saved = null;
    try { saved = localStorage.getItem("jewang_guide_lang"); } catch (e) {}
    if (q && LANGS.indexOf(q) >= 0) initial = q;
    else if (saved && LANGS.indexOf(saved) >= 0) initial = saved;
  } catch (e) {}
  apply(initial);
  if (initial !== "ko") {
    try { var u = new URL(window.location.href); if (!u.searchParams.get("lang")) { u.searchParams.set("lang", initial); history.replaceState(null, "", u.toString()); } } catch (e) {}
  }

  Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
