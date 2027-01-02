/* FOLIQ Interactive Studio & Bilingual EN/TH Engine */

(() => {
  'use strict';

  const state = {
    lang: 'en',
    gapTab: 'cut',
    studioTab: 'scan',
    faceShape: 'oval',
    showOverlay: true,
    selectedCut: 'bob',
    tryOnSplit: 50,
    healthMetric: 'dryness',
    routineFilter: 'all',
    routineDone: {
      r1: true,
      r2: true,
      r3: true,
      r4: false,
      r5: false,
    },
    activeAudience: 0,
    activePhase: 0,
  };

  /* -------------------- BILINGUAL COPY DICTIONARY -------------------- */
  const i18n = {
    en: {
      nav: {
        problem: 'The gap',
        film: 'Launch film',
        studio: 'Interactive studio',
        capabilities: 'Capabilities',
        plans: 'Plans',
        roadmap: 'Roadmap',
        cta: 'Request access',
      },
      hero: {
        title: 'Your face, your hair, your best look',
        subhead:
          'FOLIQ analyzes face shape and visible hair condition, recommends tailored styles, previews cuts virtually, and tracks non-medical indicators for dryness, frizz and breakage',
        primaryCta: 'Explore interactive studio',
        secondaryCta: 'Watch 32s film',
      },
      film: {
        title: 'See FOLIQ in 32 seconds',
        sub: 'Watch the launch overview from face-shape scan to virtual try-on and hair-health tracking, or jump straight to a chapter below.',
        meta: '1080p · Sound on',
        playBtn: 'Play launch film',
        ch1: 'Open & Hero',
        ch2: 'The 75% gap',
        ch3: 'Face scan',
        ch4: 'Virtual Try-On',
        ch5: 'Health trends',
        ch6: 'Routine & plans',
      },
      problem: {
        title: 'Personalized hair care is still out of reach',
        statLabel: 'struggle to find hairstyles that suit their face shape',
        body: 'Dryness, frizz and breakage often go unnoticed. Advice is fragmented across apps, salons and products, creating guesswork instead of confidence.',
        compareTitle: 'Why routine advice breaks down',
        compareSub: 'Select a common hair friction point',
        tabCut: 'Cut choice',
        tabCondition: 'Hair condition',
        tabRoutine: 'Daily care',
        withoutLabel: 'Fragmented guesswork',
        withLabel: 'With FOLIQ',
      },
      studio: {
        title: 'One intelligent coach, one confident routine',
        sub: "Test the five-part FOLIQ workflow below. Switch face shapes, drag the virtual try-on slider, inspect non-medical hair indicators, and check off today's care steps.",
        pillars: 'Personalized · Visual · Actionable',
        railLabel: 'App workflow',
        sidebarProfileTitle: 'Active sample profile',
        sidebarShape: 'Face shape',
        sidebarCut: 'Preview cut',
        sidebarRoutine: 'Daily plan',
        tabs: {
          scan: 'Scan',
          scanSub: 'Face mapping',
          match: 'Match',
          matchSub: 'Style feed',
          tryon: 'Try-On',
          tryonSub: 'Before and after',
          health: 'Health',
          healthSub: 'Frizz and dryness',
          routine: 'Routine',
          routineSub: "Today's plan",
        },
      },
      scan: {
        eyebrow: 'Step 01 · Selfie scan',
        heading: 'Face-shape and visible condition profile',
        desc: 'Select a face geometry below to inspect how FOLIQ calibrates cut proportions and updates your recommended style feed.',
        selectLabel: 'Simulate detected face shape',
        overlayLabel: 'Calibration mesh',
        hideOverlay: 'Hide',
        showOverlay: 'Show',
        metricRatio: 'Length ratio',
        metricJaw: 'Jawline angle',
        metricCue: 'Primary cue',
        guidanceTitle: 'Proportion guidance',
        nextHint: 'Profile synced with Style Match',
        nextBtn: 'View matched styles',
      },
      match: {
        eyebrow: 'Step 02 · Style match',
        changeShapeLabel: 'Shape:',
        tryCta: 'Preview in Try-On',
        maintenance: 'Trim cycle',
      },
      tryon: {
        eyebrow: 'Step 03 · Virtual try-on',
        heading: 'Compare before committing to the cut',
        desc: 'Drag across the portrait or move the slider to compare length, volume balance, and frizz smoothing on the exact same face.',
        beforeLabel: 'Before',
        afterLabel: 'After',
        presetBefore: 'Full before',
        presetAfter: 'Full after',
        chooseLabel: 'Select look to preview',
        cutBobTitle: 'Sculpted jawline bob',
        cutBobDesc: 'Removes bulky split ends, defines the jawline, and lowers daily heat styling time.',
        cutLayersTitle: 'Soft curtain layers',
        cutLayersDesc: 'Keeps collarbone length while framing cheekbones with airy, frizz-controlled movement.',
        salonCardTitle: 'Salon cut notes ready',
        nextBtn: 'Health',
      },
      health: {
        eyebrow: 'Step 04 · Non-medical health indicators',
        heading: 'Visible dryness, frizz and breakage trends',
        period: 'Weeks 1–8 · Visual tracking',
        mDryness: 'Dryness index',
        mDrynessDelta: '-18 vs week 1',
        mFrizz: 'Surface frizz',
        mFrizzDelta: '-24 vs week 1',
        mBreakage: 'End breakage',
        mBreakageDelta: '-11 vs week 1',
        legendOther: 'Other indicators',
        obsLabel: 'Current indicator note',
        disclaimer: 'Non-medical visual indicators only. Not intended for clinical diagnosis.',
        nextBtn: "Open today's routine",
      },
      routine: {
        eyebrow: 'Step 05 · Routine and progress tracking',
        heading: "Today's personal hair plan",
        completionLabel: 'Completed',
        filterAll: 'All steps',
        filterMorning: 'Morning',
        filterWash: 'Wash day',
        filterNight: 'Night',
      },
      cap: {
        title: 'Designed around what actually changes outcomes',
        c1Title: 'Face-shape and condition analysis',
        c1Body: 'A unified profile built from visual cues and user goals, removing the guesswork between salons and home care.',
        c2Title: 'Realistic virtual try-on',
        c2Body: 'Explore a look before committing to the cut, comparing proportions directly against your own face.',
        c3Title: 'Non-medical health indicators',
        c3Body: 'Understand visible dryness, frizz and breakage trends over time instead of reacting after damage builds up.',
        c4Title: 'Routines and progress tracking',
        c4Body: 'Turn recommendations into repeatable daily actions with check-ins that adapt as your hair condition responds.',
      },
      audience: {
        title: 'Who we serve',
        sub: 'Select an audience segment to see how FOLIQ fits their routine.',
      },
      plans: {
        title: 'Simple plans, clear value',
        note: 'Proposed pricing — assumption for discussion',
        perMo: ' / mo',
        freeName: 'Free',
        freeDesc: 'Essential guidance to understand your face shape and hair baseline',
        freeF1: 'Basic style recommendations',
        freeF2: 'Hair health overview',
        freeCta: 'Start with Free',
        plusName: 'Plus',
        plusDesc: 'Deeper personalization and daily tracking for visible hair improvement',
        plusF1: 'Enhanced matches',
        plusF2: 'Personal routines',
        plusF3: 'Progress tracker',
        plusCta: 'Choose Plus',
        proName: 'Pro',
        proDesc: 'Complete studio tools connecting virtual styling directly to your barber or salon',
        proF1: 'AI Barber Mode',
        proF2: 'Salon booking',
        proF3: 'Hair color simulator',
        proCta: 'Choose Pro',
      },
      growth: {
        title: 'Three engines for durable growth',
        sub: 'A balanced revenue model anchored in recurring user value, curated commerce, and local salon partnerships.',
        g1Title: 'Subscriptions',
        g1Desc: 'Recurring Plus and Pro revenue',
        g2Title: 'Affiliate commerce',
        g2Desc: 'Curated in-app product recommendations',
        g3Title: 'Salon partnerships',
        g3Desc: 'Referral and booking fees',
      },
      roadmap: {
        title: 'Launch deliberately, expand intelligently',
        hint: 'Select a phase to inspect focus',
        p1Time: '0–6 months',
        p1Title: 'Launch',
        p1i1: 'Targeted digital marketing',
        p1i2: 'Creator partnerships',
        p1i3: 'Early salon collaborators',
        p2Time: '6–12 months',
        p2Title: 'Scale',
        p2i1: 'Retention-led acquisition',
        p2i2: 'Salon referral network',
        p2i3: 'Premium content engine',
        p3Time: '12–18 months',
        p3Title: 'Expand',
        p3i1: 'AI Barber Mode',
        p3i2: 'Hair Color Simulator',
        p3i3: 'Salon Booking Integration',
      },
      cta: {
        title: 'Join us in transforming hair care',
        body: 'Invest in FOLIQ, collaborate as an early salon partner, or request early access to the personal styling and hair-health studio.',
        primary: 'Request contact details',
        secondary: 'Try the studio again',
      },
      footer: {
        tagline: "Let's create the best look, together",
        next: 'Next steps · Contact details available on request',
      },
      modal: {
        title: 'Connect with FOLIQ',
        sub: 'Leave your details for early access, salon partnership, or investor deck follow-up.',
        nameLabel: 'Full name',
        emailLabel: 'Email',
        interestLabel: 'Interest',
        submit: 'Send request',
        successTitle: 'Request recorded for this session',
      },
    },

    th: {
      nav: {
        problem: 'ปัญหาที่พบ',
        film: 'วิดีโอเปิดตัว',
        studio: 'ทดลองใช้งาน',
        capabilities: 'ความสามารถ',
        plans: 'แพ็กเกจ',
        roadmap: 'แผนพัฒนา',
        cta: 'ขอสิทธิ์ใช้งาน',
      },
      hero: {
        title: 'รูปหน้าของคุณ เส้นผมของคุณ ลุคที่ใช่ที่สุด',
        subhead:
          'FOLIQ วิเคราะห์โครงสร้างรูปหน้าและสภาพเส้นผมที่มองเห็นได้ แนะนำทรงผมที่เข้ากัน ให้ลองทรงเสมือนจริง และติดตามตัวชี้วัดความแห้ง ชี้ฟู และการขาดหลุดร่วงแบบไม่ใช้การวินิจฉัยทางการแพทย์',
        primaryCta: 'ทดลองใช้สตูดิโอแบบโต้ตอบ',
        secondaryCta: 'ดูวิดีโอ 32 วินาที',
      },
      film: {
        title: 'รู้จัก FOLIQ ใน 32 วินาที',
        sub: 'ชมภาพรวมตั้งแต่การสแกนโครงหน้า ลองทรงผมเสมือนจริง ไปจนถึงการติดตามสุขภาพผมและรูทีนประจำวัน หรือกดข้ามไปยังช่วงที่สนใจได้ทันที',
        meta: '1080p · เปิดเสียงได้',
        playBtn: 'เล่นวิดีโอเปิดตัว',
        ch1: 'เปิดตัว & Hero',
        ch2: 'ช่องว่าง 75%',
        ch3: 'สแกนรูปหน้า',
        ch4: 'ลองทรง Try-On',
        ch5: 'กราฟสภาพผม',
        ch6: 'รูทีน & แพ็กเกจ',
      },
      problem: {
        title: 'การดูแลเส้นผมเฉพาะบุคคลยังคงเข้าถึงได้ยาก',
        statLabel: 'ยังคงหาทรงผมที่เหมาะกับรูปหน้าของตัวเองไม่ได้',
        body: 'ปัญหาผมแห้ง ชี้ฟู และเปราะขาดมักถูกมองข้าม ขณะที่คำแนะนำกระจัดกระจายอยู่ตามแอป ร้านทำผม และผลิตภัณฑ์ ทำให้ต้องเดาเอาเองแทนที่จะมั่นใจ',
        compareTitle: 'ทำไมการดูแลผมแบบเดิมจึงไม่ได้ผล',
        compareSub: 'เลือกจุดที่มักเกิดปัญหาเพื่อเปรียบเทียบ',
        tabCut: 'การเลือกทรงผม',
        tabCondition: 'สภาพเส้นผม',
        tabRoutine: 'การดูแลรายวัน',
        withoutLabel: 'การลองผิดลองถูกแบบเดิม',
        withLabel: 'เมื่อใช้ FOLIQ',
      },
      studio: {
        title: 'ผู้ช่วยอัจฉริยะหนึ่งเดียว สู่รูทีนที่มั่นใจ',
        sub: 'ทดลองระบบทั้ง 5 ขั้นตอนของ FOLIQ ด้านล่าง เปลี่ยนรูปหน้า เลื่อนสไลเดอร์เปรียบเทียบทรงผมก่อน-หลัง ดูแนวโน้มสภาพเส้นผม และเช็กรายการดูแลประจำวันได้จริง',
        pillars: 'เฉพาะบุคคล · เห็นภาพจริง · ทำตามได้ทันที',
        railLabel: 'ขั้นตอนในแอป',
        sidebarProfileTitle: 'โปรไฟล์ตัวอย่างที่ใช้งานอยู่',
        sidebarShape: 'รูปหน้า',
        sidebarCut: 'ทรงที่ลอง',
        sidebarRoutine: 'แผนวันนี้',
        tabs: {
          scan: 'สแกน',
          scanSub: 'วิเคราะห์โครงหน้า',
          match: 'จับคู่ทรง',
          matchSub: 'ฟีดทรงผมแนะนำ',
          tryon: 'ลองทรง',
          tryonSub: 'เทียบก่อนและหลัง',
          health: 'สภาพผม',
          healthSub: 'ชี้ฟูและความแห้ง',
          routine: 'รูทีน',
          routineSub: 'แผนดูแลวันนี้',
        },
      },
      scan: {
        eyebrow: 'ขั้นที่ 01 · สแกนเซลฟี่',
        heading: 'โปรไฟล์รูปหน้าและสภาพเส้นผมที่มองเห็นได้',
        desc: 'ลองเปลี่ยนรูปทรงใบหน้าด้านล่างเพื่อดูวิธีที่ FOLIQ คำนวณสัดส่วนและปรับฟีดทรงผมแนะนำให้สอดคล้องทันที',
        selectLabel: 'จำลองรูปหน้าที่ตรวจพบ',
        overlayLabel: 'เส้นวัดสัดส่วน',
        hideOverlay: 'ซ่อน',
        showOverlay: 'แสดง',
        metricRatio: 'อัตราส่วนความยาว',
        metricJaw: 'มุมแนวกราม',
        metricCue: 'จุดสังเกตหลัก',
        guidanceTitle: 'คำแนะนำด้านสัดส่วน',
        nextHint: 'ซิงก์ข้อมูลเข้ากับหน้าจับคู่ทรงผมแล้ว',
        nextBtn: 'ดูทรงผมที่เหมาะกับรูปหน้านี้',
      },
      match: {
        eyebrow: 'ขั้นที่ 02 · จับคู่ทรงผม',
        changeShapeLabel: 'รูปหน้า:',
        tryCta: 'ลองในโหมด Try-On',
        maintenance: 'รอบเล็มผม',
      },
      tryon: {
        eyebrow: 'ขั้นที่ 03 · ลองทรงเสมือนจริง',
        heading: 'เปรียบเทียบก่อนตัดสินใจตัดจริง',
        desc: 'ลากเส้นแบ่งบนภาพหรือเลื่อนแถบด้านล่างเพื่อเทียบความยาว วอลลุ่ม และความเรียบลื่นของเส้นผมบนใบหน้าเดียวกัน',
        beforeLabel: 'ก่อนตัด',
        afterLabel: 'หลังตัด',
        presetBefore: 'ดูก่อนตัดทั้งหมด',
        presetAfter: 'ดูหลังตัดทั้งหมด',
        chooseLabel: 'เลือกทรงที่ต้องการเปรียบเทียบ',
        cutBobTitle: 'บ็อบรับแนวกราม (Sculpted Jawline Bob)',
        cutBobDesc: 'ตัดปลายผมแตกปลายที่ดูหนักออก เน้นกรอบหน้าชัดเจนขึ้น และลดเวลาจัดทรงด้วยความร้อน',
        cutLayersTitle: 'สไลซ์เลเยอร์หน้าม้าปัด (Soft Curtain Layers)',
        cutLayersDesc: 'คงความยาวระดับไหปลาร้า พร้อมเลเยอร์กรอบโหนกแก้มที่ช่วยคุมความชี้ฟูให้ดูพลิ้ว',
        salonCardTitle: 'บันทึกแนวทางตัดสำหรับช่างพร้อมใช้งาน',
        nextBtn: 'ดูสภาพผม',
      },
      health: {
        eyebrow: 'ขั้นที่ 04 · ตัวชี้วัดสภาพเส้นผม (ไม่ใช่ทางการแพทย์)',
        heading: 'แนวโน้มความแห้ง ชี้ฟู และการเปราะขาด',
        period: 'สัปดาห์ที่ 1–8 · ติดตามจากภาพ',
        mDryness: 'ดัชนีความแห้ง',
        mDrynessDelta: '-18 เทียบสัปดาห์ที่ 1',
        mFrizz: 'ความชี้ฟูผิวผม',
        mFrizzDelta: '-24 เทียบสัปดาห์ที่ 1',
        mBreakage: 'ปลายผมเปราะขาด',
        mBreakageDelta: '-11 เทียบสัปดาห์ที่ 1',
        legendOther: 'ตัวชี้วัดอื่น',
        obsLabel: 'สรุปข้อสังเกตปัจจุบัน',
        disclaimer: 'เป็นตัวชี้วัดเชิงภาพแบบไม่ใช่ทางการแพทย์ ไม่ได้มีวัตถุประสงค์เพื่อวินิจฉัยโรค',
        nextBtn: 'เปิดรูทีนดูแลวันนี้',
      },
      routine: {
        eyebrow: 'ขั้นที่ 05 · รูทีนและติดตามความคืบหน้า',
        heading: 'แผนดูแลเส้นผมประจำวันของคุณ',
        completionLabel: 'ทำแล้ว',
        filterAll: 'ทุกขั้นตอน',
        filterMorning: 'ตอนเช้า',
        filterWash: 'วันสระผม',
        filterNight: 'ก่อนนอน',
      },
      cap: {
        title: 'ออกแบบมาเพื่อสิ่งที่เปลี่ยนผลลัพธ์ได้จริง',
        c1Title: 'วิเคราะห์รูปหน้าและสภาพเส้นผมร่วมกัน',
        c1Body: 'รวมข้อมูลภาพและเป้าหมายของคุณไว้ในโปรไฟล์เดียว ลดความสับสนระหว่างร้านทำผมกับการดูแลที่บ้าน',
        c2Title: 'ลองทรงผมเสมือนจริงที่สมจริง',
        c2Body: 'เห็นภาพทรงใหม่ก่อนตัดสินใจตัดจริง เปรียบเทียบสัดส่วนบนใบหน้าของคุณโดยตรง',
        c3Title: 'ตัวชี้วัดสภาพผมแบบไม่ใช่ทางการแพทย์',
        c3Body: 'เข้าใจแนวโน้มความแห้ง ชี้ฟู และการเปราะขาดอย่างต่อเนื่อง แทนที่จะรอให้ผมเสียสะสม',
        c4Title: 'รูทีนและการติดตามความคืบหน้า',
        c4Body: 'เปลี่ยนคำแนะนำให้เป็นขั้นตอนรายวันที่ทำซ้ำได้จริง พร้อมปรับแผนตามสภาพเส้นผมที่เปลี่ยนไป',
      },
      audience: {
        title: 'กลุ่มผู้ใช้งานของเรา',
        sub: 'เลือกแต่ละกลุ่มเพื่อดูว่า FOLIQ เข้าไปช่วยในขั้นตอนใด',
      },
      plans: {
        title: 'แพ็กเกจชัดเจน คุ้มค่าตรงจุด',
        note: 'โครงสร้างราคาเบื้องต้น — สมมติฐานเพื่อการหารือ',
        perMo: ' / เดือน',
        freeName: 'Free',
        freeDesc: 'คำแนะนำพื้นฐานเพื่อให้เข้าใจรูปหน้าและสภาพผมเริ่มต้นของคุณ',
        freeF1: 'แนะนำทรงผมพื้นฐาน',
        freeF2: 'ภาพรวมสภาพเส้นผม',
        freeCta: 'เริ่มต้นแบบ Free',
        plusName: 'Plus',
        plusDesc: 'การปรับแผนเฉพาะบุคคลที่ละเอียดขึ้น พร้อมติดตามความเปลี่ยนแปลงรายวัน',
        plusF1: 'การจับคู่ทรงผมขั้นสูง',
        plusF2: 'รูทีนดูแลเฉพาะบุคคล',
        plusF3: 'ตัวติดตามความคืบหน้า',
        plusCta: 'เลือกแพ็กเกจ Plus',
        proName: 'Pro',
        proDesc: 'เครื่องมือครบชุดที่เชื่อมการจำลองทรงและสีผมเข้ากับบาร์เบอร์หรือซาลอนโดยตรง',
        proF1: 'โหมด AI Barber',
        proF2: 'จองคิวซาลอน',
        proF3: 'จำลองสีผมเสมือนจริง',
        proCta: 'เลือกแพ็กเกจ Pro',
      },
      growth: {
        title: 'สามกลไกสร้างการเติบโตอย่างยั่งยืน',
        sub: 'โมเดลรายได้ที่สมดุลระหว่างสมาชิกประจำ คอมเมิร์ซคัดสรร และพันธมิตรร้านซาลอน',
        g1Title: 'สมาชิกแบบรายเดือน',
        g1Desc: 'รายได้ประจำจากแพ็กเกจ Plus และ Pro',
        g2Title: 'Affiliate Commerce',
        g2Desc: 'แนะนำผลิตภัณฑ์ดูแลเส้นผมที่คัดสรรในแอป',
        g3Title: 'พันธมิตรซาลอน',
        g3Desc: 'ค่าแนะนำลูกค้าและค่าธรรมเนียมการจอง',
      },
      roadmap: {
        title: 'เปิดตัวให้แม่นยำ ขยายผลอย่างมีระบบ',
        hint: 'คลิกแต่ละระยะเพื่อดูเป้าหมายหลัก',
        p1Time: '0–6 เดือน',
        p1Title: 'เปิดตัว (Launch)',
        p1i1: 'การตลาดดิจิทัลแบบเจาะกลุ่มเป้าหมาย',
        p1i2: 'ความร่วมมือกับครีเอเตอร์',
        p1i3: 'ซาลอนพันธมิตรกลุ่มแรก',
        p2Time: '6–12 เดือน',
        p2Title: 'ขยายฐาน (Scale)',
        p2i1: 'เติบโตจากการใช้งานต่อเนื่อง (Retention-led)',
        p2i2: 'เครือข่ายแนะนำลูกค้าซาลอน',
        p2i3: 'ระบบคอนเทนต์คุณภาพสูง',
        p3Time: '12–18 เดือน',
        p3Title: 'ต่อยอดฟีเจอร์ (Expand)',
        p3i1: 'โหมด AI Barber',
        p3i2: 'ระบบจำลองสีผม (Hair Color Simulator)',
        p3i3: 'ระบบจองคิวซาลอนในแอป',
      },
      cta: {
        title: 'ร่วมเปลี่ยนอนาคตการดูแลเส้นผมไปกับเรา',
        body: 'ร่วมลงทุนกับ FOLIQ เป็นซาลอนพันธมิตรกลุ่มแรก หรือลงทะเบียนขอสิทธิ์ทดลองใช้งานสตูดิโอวิเคราะห์ทรงและสุขภาพผม',
        primary: 'ขอข้อมูลติดต่อ',
        secondary: 'กลับไปทดลองสตูดิโอ',
      },
      footer: {
        tagline: 'มาร่วมสร้างลุคที่ดีที่สุดไปด้วยกัน',
        next: 'ขั้นตอนถัดไป · ขอรายละเอียดการติดต่อเพิ่มเติมได้ตามต้องการ',
      },
      modal: {
        title: 'ติดต่อทีม FOLIQ',
        sub: 'กรอกข้อมูลเพื่อขอสิทธิ์ทดลองใช้ พันธมิตรซาลอน หรือข้อมูลสำหรับนักลงทุน',
        nameLabel: 'ชื่อ-นามสกุล',
        emailLabel: 'อีเมล',
        interestLabel: 'หัวข้อที่สนใจ',
        submit: 'ส่งคำขอ',
        successTitle: 'บันทึกคำขอสำหรับเซสชันนี้เรียบร้อยแล้ว',
      },
    },
  };

  /* -------------------- DOMAIN DATA -------------------- */
  const gapCompareData = {
    cut: {
      en: {
        withoutTitle: 'Reference photos without proportion',
        withoutBody: 'Saving celebrity photos that match a different jawline or density leads to regret in the salon chair.',
        withTitle: 'Face-mapped cut geometry',
        withBody: 'FOLIQ maps forehead, cheekbone and jaw ratios first, then lets you preview the cut on your own face before booking.',
      },
      th: {
        withoutTitle: 'เลือกจากเรฟที่ไม่เข้ากับสัดส่วนหน้า',
        withoutBody: 'การเซฟรูปทรงผมคนอื่นที่โครงหน้าและความหนาผมต่างกัน มักทำให้ผลลัพธ์หลังตัดไม่ตรงใจ',
        withTitle: 'คำนวณสัดส่วนโครงหน้าก่อนตัด',
        withBody: 'FOLIQ วัดสัดส่วนหน้าผาก โหนกแก้ม และแนวกราม แล้วให้ลองเห็นทรงจริงบนใบหน้าของคุณก่อนจองร้าน',
      },
    },
    condition: {
      en: {
        withoutTitle: 'Invisible damage buildup',
        withoutBody: 'Early dryness, surface frizz and split ends rarely get measured until hair already feels rough or brittle.',
        withTitle: 'Consistent visual indicators',
        withBody: 'Track non-medical dryness, frizz and breakage trends over weeks so routine changes happen before damage compounds.',
      },
      th: {
        withoutTitle: 'ผมเสียสะสมโดยไม่รู้ตัว',
        withoutBody: 'ความแห้ง ชี้ฟู และปลายผมแตกปลายระยะแรกมักไม่ถูกติดตาม จนกว่าจะรู้สึกว่าผมหยาบและขาดง่าย',
        withTitle: 'ติดตามแนวโน้มจากภาพอย่างต่อเนื่อง',
        withBody: 'ดูแนวโน้มความแห้ง ชี้ฟู และปลายผมเปราะขาดรายสัปดาห์ เพื่อปรับการดูแลได้ทันก่อนปัญหาลุกลาม',
      },
    },
    routine: {
      en: {
        withoutTitle: 'Scattered product advice',
        withoutBody: 'Conflicting tips across social clips, retail shelves and salons result in cluttered shelves and inconsistent habits.',
        withTitle: 'One repeatable daily plan',
        withBody: 'One calm checklist tied to your visible hair cues, making morning, wash-day and night care easy to stick with.',
      },
      th: {
        withoutTitle: 'คำแนะนำกระจัดกระจายจากหลายแหล่ง',
        withoutBody: 'ข้อมูลที่ขัดแย้งกันระหว่างคลิปโซเชียล ชั้นวางสินค้า และร้านทำผม ทำให้ซื้อของซ้ำซ้อนและทำตามไม่ต่อเนื่อง',
        withTitle: 'แผนดูแลรายวันชุดเดียวที่ทำตามได้จริง',
        withBody: 'เช็กลิสต์ที่ผูกกับสภาพเส้นผมจริงของคุณ แยกชัดเจนระหว่างตอนเช้า วันสระผม และก่อนนอน',
      },
    },
  };

  const faceShapeData = {
    oval: {
      label: { en: 'Oval', th: 'หน้ารูปไข่' },
      ratio: '1.42',
      jaw: '124°',
      cue: { en: 'Mild frizz', th: 'ชี้ฟูเล็กน้อย' },
      iconPath: 'M12 3.5 C16 3.5 18 7 18 11.5 C18 16.5 15.5 20.5 12 20.5 C8.5 20.5 6 16.5 6 11.5 C6 7 8 3.5 12 3.5 Z',
      contourPath:
        'M 151 80 C 179 80, 198 102, 201 134 C 204 162, 201 184, 191 202 C 181 219, 167 228, 151 228 C 135 228, 121 219, 111 202 C 101 184, 98 162, 101 134 C 104 102, 123 80, 151 80 Z',
      guides: {
        topY: 80,
        chinY: 228,
        forehead: { y: 116, x1: 108, x2: 194 },
        cheek: { y: 162, x1: 99, x2: 203 },
        jaw: { y: 198, x1: 111, x2: 191 },
      },
      guidance: {
        en: 'Balanced forehead-to-jaw width supports both clean jawline bobs and collarbone layers. Keep volume lightly tapered near the ends to avoid triangular heaviness.',
        th: 'สัดส่วนหน้าผากและแนวกรามสมดุล เหมาะทั้งบ็อบรับแนวกรามและเลเยอร์ระดับไหปลาร้า ควรสไลซ์ปลายให้โปร่งเล็กน้อยเพื่อไม่ให้ช่วงปลายดูหนาเกินไป',
      },
      styles: [
        {
          id: 'bob',
          match: '96%',
          name: { en: 'Sculpted jawline bob', th: 'บ็อบรับแนวกราม' },
          summary: {
            en: 'Clean chin-grazing line that lifts natural wave weight and frames balanced cheekbones.',
            th: 'ความยาวระดับคางช่วยยกน้ำหนักลอนผมและรับกับโหนกแก้มที่สมดุล',
          },
          cycle: { en: 'Every 6–8 weeks', th: 'ทุก 6–8 สัปดาห์' },
          cutKey: 'bob',
        },
        {
          id: 'layers',
          match: '93%',
          name: { en: 'Soft curtain layers', th: 'สไลซ์เลเยอร์หน้าม้าปัด' },
          summary: {
            en: 'Collarbone length with long face-framing layers that soften surface frizz without losing fullness.',
            th: 'ความยาวระดับไหปลาร้าพร้อมเลเยอร์กรอบหน้า ช่วยลดความชี้ฟูโดยไม่ทำให้ผมบาง',
          },
          cycle: { en: 'Every 8–10 weeks', th: 'ทุก 8–10 สัปดาห์' },
          cutKey: 'layers',
        },
        {
          id: 'shag',
          match: '88%',
          name: { en: 'Light airy midi cut', th: 'ผมประบ่าสไลซ์โปร่ง' },
          summary: {
            en: 'Internal texturizing opens natural 2B movement for air-dry mornings.',
            th: 'ลดน้ำหนักด้านในให้ลอนธรรมชาติคลายตัวสวย เหมาะกับวันที่ไม่ใช้ไดร์',
          },
          cycle: { en: 'Every 8 weeks', th: 'ทุก 8 สัปดาห์' },
          cutKey: 'layers',
        },
      ],
    },
    heart: {
      label: { en: 'Heart', th: 'หน้ารูปหัวใจ' },
      ratio: '1.36',
      jaw: '112°',
      cue: { en: 'Dry ends', th: 'ปลายผมแห้ง' },
      iconPath: 'M12 5.2 C13.5 3.6 17.5 4 18.5 7.5 C19.3 10.5 18 14.5 15.2 17.8 C13.8 19.4 12.8 20.5 12 20.5 C11.2 20.5 10.2 19.4 8.8 17.8 C6 14.5 4.7 10.5 5.5 7.5 C6.5 4 10.5 3.6 12 5.2 Z',
      contourPath:
        'M 151 88 C 162 78, 188 80, 199 102 C 207 120, 207 148, 202 168 C 196 190, 183 207, 168 220 C 160 227, 155 229, 151 229 C 147 229, 142 227, 134 220 C 119 207, 106 190, 100 168 C 95 148, 95 120, 103 102 C 114 80, 140 78, 151 88 Z',
      guides: {
        topY: 88,
        chinY: 229,
        forehead: { y: 116, x1: 99, x2: 203 },
        cheek: { y: 158, x1: 98, x2: 204 },
        jaw: { y: 198, x1: 116, x2: 186 },
      },
      guidance: {
        en: 'Add soft width around the chin and collarbone while keeping the crown light. Curtain bangs balance a broader forehead smoothly.',
        th: 'เพิ่มวอลลุ่มนุ่มๆ ช่วงคางและไหปลาร้าโดยไม่ให้กลางศีรษะพองเกินไป หน้าม้าปัดช่วยปรับสมดุลช่วงหน้าผากได้ดี',
      },
      styles: [
        {
          id: 'layers',
          match: '97%',
          name: { en: 'Soft curtain layers', th: 'สไลซ์เลเยอร์หน้าม้าปัด' },
          summary: {
            en: 'Parted curtain fringe softens forehead width and draws focus to the eyes and cheekbones.',
            th: 'หน้าม้าปัดช่วยลดความกว้างหน้าผากและดึงจุดโฟกัสมาที่ดวงตาและโหนกแก้ม',
          },
          cycle: { en: 'Every 7–9 weeks', th: 'ทุก 7–9 สัปดาห์' },
          cutKey: 'layers',
        },
        {
          id: 'bob',
          match: '91%',
          name: { en: 'Chin-length textured bob', th: 'บ็อบความยาวระดับคาง' },
          summary: {
            en: 'Creates natural fullness beside a tapered chin without weighing down the upper perimeter.',
            th: 'ช่วยเติมความเต็มช่วงปลายคางที่เรียวโดยไม่ทำให้กรอบบนดูหนัก',
          },
          cycle: { en: 'Every 6–8 weeks', th: 'ทุก 6–8 สัปดาห์' },
          cutKey: 'bob',
        },
        {
          id: 'lob',
          match: '89%',
          name: { en: 'Side-swept collarbone lob', th: 'ล็อบแสกข้างระดับไหปลาร้า' },
          summary: {
            en: 'Off-center part breaks symmetry gently and protects dry ends with a cleaner baseline.',
            th: 'แสกข้างช่วยลดความคมของช่วงบนและตัดปลายแห้งเสียออกได้เรียบเนียน',
          },
          cycle: { en: 'Every 8–10 weeks', th: 'ทุก 8–10 สัปดาห์' },
          cutKey: 'layers',
        },
      ],
    },
    square: {
      label: { en: 'Square', th: 'หน้าทรงเหลี่ยม' },
      ratio: '1.24',
      jaw: '104°',
      cue: { en: 'Surface frizz', th: 'ผิวผมชี้ฟู' },
      iconPath: 'M12 4 C16.2 4 18.2 5 18.4 8.5 L18.4 16 C18.4 18.4 16.4 20 12 20 C7.6 20 5.6 18.4 5.6 16 L5.6 8.5 C5.8 5 7.8 4 12 4 Z',
      contourPath:
        'M 151 82 C 178 82, 197 88, 202 106 C 205 124, 204 152, 203 176 C 202 192, 200 202, 192 210 C 182 220, 168 226, 151 226 C 134 226, 120 220, 110 210 C 102 202, 100 192, 99 176 C 98 152, 97 124, 100 106 C 105 88, 124 82, 151 82 Z',
      guides: {
        topY: 82,
        chinY: 226,
        forehead: { y: 116, x1: 100, x2: 202 },
        cheek: { y: 162, x1: 98, x2: 204 },
        jaw: { y: 198, x1: 102, x2: 200 },
      },
      guidance: {
        en: 'Favor feathered movement that falls just past the jaw corner rather than sharp horizontal lines right on the bone.',
        th: 'เน้นเลเยอร์พริ้วที่เลยมุมกรามลงมาเล็กน้อย หลีกเลี่ยงเส้นตัดตรงทื่อๆ ที่หยุดตรงมุมกรามพอดี',
      },
      styles: [
        {
          id: 'layers',
          match: '96%',
          name: { en: 'Soft curtain layers', th: 'สไลซ์เลเยอร์หน้าม้าปัด' },
          summary: {
            en: 'Long tapered pieces curve past the jawline to soften angles while preserving natural wave.',
            th: 'ช่อผมสไลซ์ยาวโอบเลยแนวกราม ช่วยให้กรอบหน้าดูละมุนขึ้นโดยยังคงลอนธรรมชาติ',
          },
          cycle: { en: 'Every 8–10 weeks', th: 'ทุก 8–10 สัปดาห์' },
          cutKey: 'layers',
        },
        {
          id: 'bob',
          match: '90%',
          name: { en: 'Soft graduated bob', th: 'บ็อบทุยไล่ระดับนุ่ม' },
          summary: {
            en: 'Slightly longer front sections elongate the lower third of the face naturally.',
            th: 'ปลายด้านหน้ายาวกว่าด้านหลังเล็กน้อยช่วยพรางมุมกรามให้ดูเรียวยาวขึ้น',
          },
          cycle: { en: 'Every 6–8 weeks', th: 'ทุก 6–8 สัปดาห์' },
          cutKey: 'bob',
        },
        {
          id: 'waves',
          match: '87%',
          name: { en: 'Feathered midi waves', th: 'ลอนกลางสไลซ์ปลาย' },
          summary: {
            en: 'Soft crown lift adds vertical balance and reduces bulk around the sides.',
            th: 'ยกโคนด้านบนเล็กน้อยเพื่อเพิ่มสัดส่วนแนวตั้งและลดความหนาด้านข้าง',
          },
          cycle: { en: 'Every 8 weeks', th: 'ทุก 8 สัปดาห์' },
          cutKey: 'layers',
        },
      ],
    },
    round: {
      label: { en: 'Round', th: 'หน้ารูปกลม' },
      ratio: '1.16',
      jaw: '132°',
      cue: { en: 'Crown flatness', th: 'โคนผมลีบแบน' },
      iconPath: 'M12 4.5 C16.5 4.5 19.5 7.8 19.5 12.2 C19.5 16.8 16.3 19.8 12 19.8 C7.7 19.8 4.5 16.8 4.5 12.2 C4.5 7.8 7.5 4.5 12 4.5 Z',
      contourPath:
        'M 151 88 C 182 88, 206 112, 209 150 C 211 182, 197 206, 178 218 C 169 223, 160 225, 151 225 C 142 225, 133 223, 124 218 C 105 206, 91 182, 93 150 C 96 112, 120 88, 151 88 Z',
      guides: {
        topY: 88,
        chinY: 225,
        forehead: { y: 118, x1: 102, x2: 200 },
        cheek: { y: 162, x1: 93, x2: 209 },
        jaw: { y: 196, x1: 103, x2: 199 },
      },
      guidance: {
        en: 'Create vertical length with light crown volume and face-framing pieces that finish below the chin.',
        th: 'สร้างเส้นนำสายตาแนวตั้งด้วยการยกโคนผมเบาๆ และให้กรอบผมด้านข้างยาวเลยคางลงมา',
      },
      styles: [
        {
          id: 'layers',
          match: '95%',
          name: { en: 'Soft curtain layers', th: 'สไลซ์เลเยอร์หน้าม้าปัด' },
          summary: {
            en: 'Vertical framing below the jawline elongates proportions and keeps fullness off the cheeks.',
            th: 'กรอบผมยาวเลยคางช่วยยืดสัดส่วนใบหน้าและไม่เพิ่มความพองข้างแก้ม',
          },
          cycle: { en: 'Every 8–10 weeks', th: 'ทุก 8–10 สัปดาห์' },
          cutKey: 'layers',
        },
        {
          id: 'bob',
          match: '92%',
          name: { en: 'Angled jawline bob', th: 'บ็อบเทรับกรอบหน้า' },
          summary: {
            en: 'Clean diagonal front edge adds definition without sacrificing easy daily styling.',
            th: 'เส้นกรอบด้านหน้าเฉียงลงเล็กน้อยช่วยให้หน้าดูมีมิติและจัดทรงง่ายทุกวัน',
          },
          cycle: { en: 'Every 6–8 weeks', th: 'ทุก 6–8 สัปดาห์' },
          cutKey: 'bob',
        },
        {
          id: 'crown',
          match: '88%',
          name: { en: 'Root-lift layered cut', th: 'เลเยอร์ยกโคนเพิ่มมิติ' },
          summary: {
            en: 'Light upper layering lifts flat roots to balance cheek width cleanly.',
            th: 'ไล่เลเยอร์ช่วงบนเบาๆ เพื่อยกโคนและปรับสมดุลความกว้างของแก้ม',
          },
          cycle: { en: 'Every 7–9 weeks', th: 'ทุก 7–9 สัปดาห์' },
          cutKey: 'layers',
        },
      ],
    },
  };

  const cutMetadata = {
    bob: {
      img: 'assets/foliq-tryon-bob.jpg',
      shortLabel: { en: 'Jawline bob', th: 'บ็อบแนวกราม' },
      salonNote: {
        en: 'Chin-length perimeter, subtle dry-cut weight removal at mid-ends',
        th: 'ความยาวระดับคาง ลดน้ำหนักช่วงกลางถึงปลายแบบ dry-cut เบาๆ',
      },
    },
    layers: {
      img: 'assets/foliq-tryon-layers.jpg',
      shortLabel: { en: 'Curtain layers', th: 'เลเยอร์หน้าม้าปัด' },
      salonNote: {
        en: 'Collarbone base, cheekbone curtain framing, soft point-cut ends',
        th: 'ฐานยาวระดับไหปลาร้า ไล่หน้าม้าปัดรับโหนกแก้ม และตัดซิกแซกปลายให้นุ่ม',
      },
    },
  };

  const healthSeries = {
    weeks: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
    dryness: {
      values: [46, 44, 41, 39, 36, 33, 30, 28],
      title: { en: 'Dryness index (lower is healthier)', th: 'ดัชนีความแห้ง (ยิ่งต่ำยิ่งชุ่มชื้น)' },
      noteTitle: { en: 'Moisture retention improving', th: 'การกักเก็บความชุ่มชื้นดีขึ้นต่อเนื่อง' },
      noteBody: {
        en: 'Switching to lukewarm rinses and adding a weekly lipid mask reduced visible end dryness by 18 points over 8 weeks.',
        th: 'การลดอุณหภูมิน้ำสระและเพิ่มมาส์กบำรุงสัปดาห์ละครั้ง ช่วยลดค่าความแห้งปลายผมลง 18 จุดใน 8 สัปดาห์',
      },
    },
    frizz: {
      values: [46, 43, 39, 36, 32, 28, 25, 22],
      title: { en: 'Surface frizz index (lower is smoother)', th: 'ดัชนีความชี้ฟูผิวผม (ยิ่งต่ำยิ่งเรียบลื่น)' },
      noteTitle: { en: 'Humidity halo reduced', th: 'ผมชี้ฟูจากความชื้นลดลงชัดเจน' },
      noteBody: {
        en: 'Microfiber towel blotting and leave-in sealing on damp hair brought visible frizz down 24 points from baseline.',
        th: 'การซับผมด้วยผ้าไมโครไฟเบอร์และลงลีฟอินตอนผมหมาด ช่วยลดความชี้ฟูลง 24 จุดจากสัปดาห์แรก',
      },
    },
    breakage: {
      values: [25, 24, 23, 21, 19, 17, 16, 14],
      title: { en: 'Visible end breakage (lower is stronger)', th: 'ดัชนีปลายผมเปราะขาด (ยิ่งต่ำยิ่งแข็งแรง)' },
      noteTitle: { en: 'Fewer mid-shaft snaps', th: 'ปลายผมขาดลดลงอย่างสม่ำเสมอ' },
      noteBody: {
        en: 'Wide-tooth detangling from ends upward and keeping heat tools under 170°C cut visible breakage indicators by 11 points.',
        th: 'การสางผมจากปลายขึ้นโคนด้วยหวีซี่ห่างและคุมความร้อนไม่เกิน 170°C ช่วยลดการเปราะขาดลง 11 จุด',
      },
    },
  };

  const routineItems = [
    {
      id: 'r1',
      slot: 'morning',
      slotLabel: { en: 'Morning', th: 'ตอนเช้า' },
      title: { en: 'Mist and smooth mid-lengths with lightweight leave-in', th: 'ฉีดสเปรย์บำรุงและลูบลีฟอินเนื้อเบาช่วงกลางถึงปลายผม' },
      meta: { en: 'Frizz control · 2 min', th: 'คุมความชี้ฟู · 2 นาที' },
    },
    {
      id: 'r2',
      slot: 'morning',
      slotLabel: { en: 'Morning', th: 'ตอนเช้า' },
      title: { en: 'Apply thermal protectant before any blow-dry touch-up', th: 'ลงผลิตภัณฑ์กันความร้อนก่อนเป่าจัดทรงทุกครั้ง' },
      meta: { en: 'Breakage defense · 1 min', th: 'กันผมเปราะขาด · 1 นาที' },
    },
    {
      id: 'r3',
      slot: 'wash',
      slotLabel: { en: 'Wash day', th: 'วันสระผม' },
      title: { en: 'Cleanse scalp gently with lukewarm water and sulfate-free wash', th: 'ทำความสะอาดหนังศีรษะด้วยน้ำอุณหภูมิปกติและแชมพูสูตรอ่อนโยน' },
      meta: { en: 'Dryness balance · 4 min', th: 'สมดุลความชุ่มชื้น · 4 นาที' },
    },
    {
      id: 'r4',
      slot: 'wash',
      slotLabel: { en: 'Wash day', th: 'วันสระผม' },
      title: { en: 'Detangle ends upward with conditioner and blot with microfiber', th: 'สางผมจากปลายขึ้นโคนขณะลงครีมนวดและซับด้วยผ้าไมโครไฟเบอร์' },
      meta: { en: 'Cuticle care · 5 min', th: 'ถนอมเกล็ดผม · 5 นาที' },
    },
    {
      id: 'r5',
      slot: 'night',
      slotLabel: { en: 'Night', th: 'ก่อนนอน' },
      title: { en: 'Loose silk scrunchie or satin pillowcase to reduce overnight friction', th: 'รวบผมหลวมด้วยยางผ้าไหมหรือใช้ปลอกหมอนซาตินลดแรงเสียดสี' },
      meta: { en: 'Overnight protection · 1 min', th: 'ปกป้องยามหลับ · 1 นาที' },
    },
  ];

  const audienceItems = [
    {
      num: '01',
      title: { en: 'Style-conscious 18–35 year olds', th: 'คนรุ่นใหม่วัย 18–35 ปีที่ใส่ใจภาพลักษณ์' },
      fit: {
        en: 'Uses Selfie Scan and Virtual Try-On to explore new cuts and colors with certainty before every salon visit.',
        th: 'ใช้การสแกนรูปหน้าและลองทรงเสมือนจริง เพื่อเลือกทรงและสีใหม่ได้อย่างมั่นใจก่อนเข้าร้านทุกครั้ง',
      },
      tag: { en: 'Scan + Try-On', th: 'สแกน + ลองทรง' },
    },
    {
      num: '02',
      title: { en: 'Hair-health seekers lacking clear guidance', th: 'ผู้ที่อยากดูแลสุขภาพผมแต่ยังไม่มีแนวทางชัดเจน' },
      fit: {
        en: 'Tracks visible dryness, frizz and breakage trends alongside a structured daily routine instead of buying products by trial and error.',
        th: 'ติดตามแนวโน้มผมแห้ง ชี้ฟู และเปราะขาดควบคู่รูทีนรายวัน แทนการซื้อผลิตภัณฑ์ลองผิดลองถูก',
      },
      tag: { en: 'Health + Routine', th: 'สภาพผม + รูทีน' },
    },
    {
      num: '03',
      title: { en: 'Salon and barber clients seeking tech support', th: 'ลูกค้าซาลอนและบาร์เบอร์ที่ต้องการตัวช่วยสื่อสารทรงผม' },
      fit: {
        en: 'Brings clear proportion references, AI Barber Mode previews, and seamless salon booking into the consultation.',
        th: 'นำภาพจำลองสัดส่วน โหมด AI Barber และรายละเอียดทรงผมไปคุยกับช่างได้อย่างตรงจุดพร้อมจองคิวได้ทันที',
      },
      tag: { en: 'AI Barber + Booking', th: 'AI Barber + จองคิว' },
    },
    {
      num: '04',
      title: { en: 'Beauty and wellness app enthusiasts', th: 'ผู้ใช้งานแอปความงามและสุขภาพยุคใหม่' },
      fit: {
        en: 'Adopts FOLIQ Plus and Pro for one calm, visual companion connecting style discovery, daily habit tracking, and curated care.',
        th: 'เลือกใช้ FOLIQ Plus และ Pro เป็นผู้ช่วยครบวงจรที่เชื่อมการค้นหาลุค การติดตามนิสัยดูแลผม และผลิตภัณฑ์ที่คัดสรรไว้ในที่เดียว',
      },
      tag: { en: 'Plus & Pro', th: 'แพ็กเกจ Plus & Pro' },
    },
  ];

  /* -------------------- HELPERS -------------------- */
  function getByPath(obj, path) {
    return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    const dict = i18n[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getByPath(dict, key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // Update language buttons
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === state.lang;
      btn.setAttribute('aria-pressed', String(active));
      btn.className = active
        ? 'lang-btn h-7 px-2.5 rounded-[5px] text-[12px] font-medium bg-chartreuse text-obsidian-bg transition-colors duration-150'
        : 'lang-btn h-7 px-2.5 rounded-[5px] text-[12px] font-medium text-ink-dark2 hover:text-ink-dark1 transition-colors duration-150';
    });

    // Sync toggle overlay text
    const overlayBtn = document.getElementById('toggle-scan-overlay');
    if (overlayBtn) {
      overlayBtn.textContent = state.showOverlay ? dict.scan.hideOverlay : dict.scan.showOverlay;
    }
  }

  /* -------------------- RENDERERS -------------------- */
  function renderGapComparison() {
    const dict = i18n[state.lang].problem;
    const item = gapCompareData[state.gapTab][state.lang];
    const container = document.getElementById('gap-compare-body');
    if (!container) return;

    document.querySelectorAll('.gap-tab').forEach((btn) => {
      const active = btn.getAttribute('data-gap-tab') === state.gapTab;
      btn.setAttribute('aria-selected', String(active));
      btn.className = active
        ? 'gap-tab h-8 px-3 rounded-[6px] text-[13px] font-medium bg-stonewarm-card text-ink-light1 shadow-sm transition-colors duration-150'
        : 'gap-tab h-8 px-3 rounded-[6px] text-[13px] font-medium text-ink-light2 hover:text-ink-light1 transition-colors duration-150';
    });

    container.innerHTML = `
      <div class="rounded-xl bg-stonewarm-bg border hairline-light p-4">
        <div class="text-[12px] text-ink-light3">${dict.withoutLabel}</div>
        <div class="text-[15px] font-medium text-ink-light1 mt-2">${item.withoutTitle}</div>
        <p class="text-[13px] leading-[1.6] text-ink-light2 mt-1.5">${item.withoutBody}</p>
      </div>
      <div class="rounded-xl bg-obsidian-bg text-ink-dark1 p-4">
        <div class="flex items-center gap-2 text-[12px] text-chartreuse">
          <span class="w-2 h-[2px] bg-chartreuse"></span>
          <span>${dict.withLabel}</span>
        </div>
        <div class="text-[15px] font-medium text-ink-dark1 mt-2">${item.withTitle}</div>
        <p class="text-[13px] leading-[1.6] text-ink-dark2 mt-1.5">${item.withBody}</p>
      </div>
    `;
  }

  function renderStudioTabs() {
    const order = ['scan', 'match', 'tryon', 'health', 'routine'];
    const idx = order.indexOf(state.studioTab);
    const dict = i18n[state.lang].studio.tabs;

    document.querySelectorAll('.studio-tab').forEach((btn) => {
      const tab = btn.getAttribute('data-studio-tab');
      const active = tab === state.studioTab;
      btn.setAttribute('aria-selected', String(active));
      if (active) {
        btn.classList.add('dark-active-row');
        btn.querySelector('span')?.classList.replace('text-ink-dark3', 'text-chartreuse');
      } else {
        btn.classList.remove('dark-active-row');
        btn.querySelector('span')?.classList.replace('text-chartreuse', 'text-ink-dark3');
      }
    });

    order.forEach((key) => {
      const panel = document.getElementById(`panel-${key}`);
      if (!panel) return;
      if (key === state.studioTab) {
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    });

    const stepCounter = document.getElementById('studio-step-counter');
    if (stepCounter) stepCounter.textContent = `0${idx + 1} / 05`;

    const crumb = document.getElementById('studio-breadcrumb');
    if (crumb) {
      const subMap = {
        scan: dict.scanSub,
        match: dict.matchSub,
        tryon: dict.tryonSub,
        health: dict.healthSub,
        routine: dict.routineSub,
      };
      crumb.textContent = `Maya · ${subMap[state.studioTab]}`;
    }
  }

  function renderScanAndMatch() {
    const shape = faceShapeData[state.faceShape];
    const lang = state.lang;

    // Shape selector buttons with crisp mini face-shape contour icons
    document.querySelectorAll('.shape-btn').forEach((btn) => {
      const key = btn.getAttribute('data-shape-btn');
      const item = faceShapeData[key];
      const active = key === state.faceShape;
      btn.innerHTML = `
        <span class="inline-flex items-center justify-center gap-2">
          <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="${item.iconPath}" />
          </svg>
          <span>${item.label[lang]}</span>
        </span>
      `;
      btn.className = active
        ? 'shape-btn h-10 px-3 rounded-lg border border-chartreuse bg-obsidian-raised text-chartreuse text-[14px] font-medium interactive-row'
        : 'shape-btn h-10 px-3 rounded-lg border hairline-dark bg-obsidian-card text-ink-dark2 hover:text-ink-dark1 text-[14px] font-medium interactive-row';
    });

    // Update anatomically shaped SVG face contour & dynamic proportion markers
    const contourPath = document.getElementById('scan-contour-path');
    const contourShadow = document.getElementById('scan-contour-shadow');
    if (contourPath) contourPath.setAttribute('d', shape.contourPath);
    if (contourShadow) contourShadow.setAttribute('d', shape.contourPath);

    const guidesGroup = document.getElementById('scan-guides-group');
    if (guidesGroup) {
      const g = shape.guides;
      const cx = 151;
      const tick = 4;
      guidesGroup.innerHTML = `
        <!-- Center vertical symmetry axis -->
        <line x1="${cx}" y1="${g.topY}" x2="${cx}" y2="${g.chinY}" stroke="#161513" stroke-opacity="0.35" stroke-width="2.2" />
        <line x1="${cx}" y1="${g.topY}" x2="${cx}" y2="${g.chinY}" stroke="#C8F53B" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.8" />

        <!-- Forehead width proportion line -->
        <line x1="${g.forehead.x1}" y1="${g.forehead.y}" x2="${g.forehead.x2}" y2="${g.forehead.y}" stroke="#161513" stroke-opacity="0.35" stroke-width="2.2" />
        <line x1="${g.forehead.x1}" y1="${g.forehead.y}" x2="${g.forehead.x2}" y2="${g.forehead.y}" stroke="#C8F53B" stroke-width="1" stroke-opacity="0.8" />
        <line x1="${g.forehead.x1}" y1="${g.forehead.y - tick}" x2="${g.forehead.x1}" y2="${g.forehead.y + tick}" stroke="#C8F53B" stroke-width="1.25" />
        <line x1="${g.forehead.x2}" y1="${g.forehead.y - tick}" x2="${g.forehead.x2}" y2="${g.forehead.y + tick}" stroke="#C8F53B" stroke-width="1.25" />

        <!-- Cheekbone primary width line -->
        <line x1="${g.cheek.x1}" y1="${g.cheek.y}" x2="${g.cheek.x2}" y2="${g.cheek.y}" stroke="#161513" stroke-opacity="0.4" stroke-width="2.6" />
        <line x1="${g.cheek.x1}" y1="${g.cheek.y}" x2="${g.cheek.x2}" y2="${g.cheek.y}" stroke="#C8F53B" stroke-width="1.4" />

        <!-- Jawline width proportion line -->
        <line x1="${g.jaw.x1}" y1="${g.jaw.y}" x2="${g.jaw.x2}" y2="${g.jaw.y}" stroke="#161513" stroke-opacity="0.35" stroke-width="2.2" />
        <line x1="${g.jaw.x1}" y1="${g.jaw.y}" x2="${g.jaw.x2}" y2="${g.jaw.y}" stroke="#C8F53B" stroke-width="1" stroke-opacity="0.85" />
        <line x1="${g.jaw.x1}" y1="${g.jaw.y - tick}" x2="${g.jaw.x1}" y2="${g.jaw.y + tick}" stroke="#C8F53B" stroke-width="1.25" />
        <line x1="${g.jaw.x2}" y1="${g.jaw.y - tick}" x2="${g.jaw.x2}" y2="${g.jaw.y + tick}" stroke="#C8F53B" stroke-width="1.25" />

        <!-- Key anatomical landmark nodes -->
        <circle cx="${cx}" cy="${g.topY}" r="3.2" fill="#161513" stroke="#C8F53B" stroke-width="1.5" />
        <circle cx="${cx}" cy="${g.chinY}" r="3.2" fill="#161513" stroke="#C8F53B" stroke-width="1.5" />
        <circle cx="${g.cheek.x1}" cy="${g.cheek.y}" r="3.5" fill="#161513" stroke="#C8F53B" stroke-width="1.5" />
        <circle cx="${g.cheek.x2}" cy="${g.cheek.y}" r="3.5" fill="#161513" stroke="#C8F53B" stroke-width="1.5" />
        <circle cx="${g.jaw.x1}" cy="${g.jaw.y}" r="2.8" fill="#161513" stroke="#C8F53B" stroke-width="1.5" />
        <circle cx="${g.jaw.x2}" cy="${g.jaw.y}" r="2.8" fill="#161513" stroke="#C8F53B" stroke-width="1.5" />
      `;
    }

    const shapeBadge = document.getElementById('scan-shape-badge');
    if (shapeBadge) {
      shapeBadge.textContent = `${shape.label[lang]} · ${shape.ratio}`;
      shapeBadge.style.opacity = state.showOverlay ? '1' : '0';
    }

    const overlaySvg = document.getElementById('scan-overlay-svg');
    if (overlaySvg) {
      overlaySvg.style.opacity = state.showOverlay ? '1' : '0';
    }

    // Metrics
    document.getElementById('scan-ratio-val').textContent = shape.ratio;
    document.getElementById('scan-jaw-val').textContent = shape.jaw;
    document.getElementById('scan-cue-val').textContent = shape.cue[lang];
    document.getElementById('scan-guidance-text').textContent = shape.guidance[lang];

    // Sidebar & header profile
    document.getElementById('sidebar-shape-val').textContent = shape.label[lang];
    const pill = document.getElementById('studio-profile-pill');
    if (pill) {
      pill.textContent =
        lang === 'en' ? `${shape.label.en} · 2B wavy` : `${shape.label.th} · ลอน 2B`;
    }

    // Match panel heading & cards
    const matchHeading = document.getElementById('match-heading');
    if (matchHeading) {
      matchHeading.textContent =
        lang === 'en'
          ? `Curated styles for ${shape.label.en.toLowerCase()} proportions`
          : `ทรงผมแนะนำสำหรับ${shape.label.th}`;
    }
    const matchShapeLink = document.getElementById('match-shape-link');
    if (matchShapeLink) matchShapeLink.textContent = shape.label[lang];

    const grid = document.getElementById('match-cards-grid');
    if (grid) {
      const mDict = i18n[lang].match;
      grid.innerHTML = shape.styles
        .map((s, index) => {
          const isTop = index === 0;
          return `
            <div class="rounded-xl bg-obsidian-card border ${isTop ? 'border-chartreuse/40' : 'hairline-dark'} p-5 flex flex-col justify-between gap-5">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-num text-[12px] ${isTop ? 'text-chartreuse' : 'text-ink-dark3'}">${s.match}</span>
                  <span class="text-[12px] text-ink-dark3">${mDict.maintenance}: ${s.cycle[lang]}</span>
                </div>
                <h4 class="font-display text-[21px] text-ink-dark1 mt-3 leading-snug">${s.name[lang]}</h4>
                <p class="text-[13px] leading-[1.6] text-ink-dark2 mt-2">${s.summary[lang]}</p>
              </div>
              <button
                type="button"
                data-try-cut="${s.cutKey}"
                class="w-full h-10 rounded-lg ${
                  isTop
                    ? 'bg-chartreuse text-obsidian-bg hover:bg-chartreuse-hover'
                    : 'bg-obsidian-raised border hairline-dark text-ink-dark1 hover:bg-obsidian-bg'
                } text-[13px] font-medium btn-foliq"
              >${mDict.tryCta}</button>
            </div>
          `;
        })
        .join('');

      grid.querySelectorAll('[data-try-cut]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedCut = btn.getAttribute('data-try-cut');
          state.studioTab = 'tryon';
          state.tryOnSplit = 50;
          renderTryOn();
          renderStudioTabs();
        });
      });
    }
  }

  function renderTryOn() {
    const cut = cutMetadata[state.selectedCut];
    const afterImg = document.getElementById('tryon-after-img');
    if (afterImg && afterImg.getAttribute('src') !== cut.img) {
      afterImg.setAttribute('src', cut.img);
    }

    document.getElementById('tryon-salon-note').textContent = cut.salonNote[state.lang];
    document.getElementById('sidebar-cut-val').textContent = cut.shortLabel[state.lang];

    document.querySelectorAll('.cut-btn').forEach((btn) => {
      const active = btn.getAttribute('data-cut-btn') === state.selectedCut;
      btn.className = active
        ? 'cut-btn w-full rounded-xl border border-chartreuse bg-obsidian-raised p-4 text-left interactive-row'
        : 'cut-btn w-full rounded-xl border hairline-dark bg-obsidian-card hover:bg-obsidian-raised/60 p-4 text-left interactive-row';
    });

    updateTryOnSplit(state.tryOnSplit);
  }

  function updateTryOnSplit(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    state.tryOnSplit = clamped;
    const afterLayer = document.getElementById('tryon-after-layer');
    const divider = document.getElementById('tryon-divider');
    const range = document.getElementById('tryon-range');
    if (afterLayer) {
      afterLayer.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    }
    if (divider) {
      divider.style.left = `${clamped}%`;
    }
    if (range) {
      range.value = String(Math.round(clamped));
    }
  }

  function renderHealthChart() {
    const activeKey = state.healthMetric;
    const lang = state.lang;
    const seriesKeys = ['dryness', 'frizz', 'breakage'];

    document.querySelectorAll('.metric-btn').forEach((btn) => {
      const key = btn.getAttribute('data-metric-btn');
      const active = key === activeKey;
      btn.className = active
        ? 'metric-btn rounded-xl border border-chartreuse bg-obsidian-raised p-4 text-left interactive-row'
        : 'metric-btn rounded-xl border hairline-dark bg-obsidian-card hover:bg-obsidian-raised/60 p-4 text-left interactive-row';
    });

    const activeData = healthSeries[activeKey];
    document.getElementById('chart-title').textContent = activeData.title[lang];
    document.getElementById('health-note-title').textContent = activeData.noteTitle[lang];
    document.getElementById('health-note-body').textContent = activeData.noteBody[lang];

    const legendActive = document.getElementById('chart-legend-active');
    if (legendActive) {
      const mapLabel = {
        dryness: i18n[lang].health.mDryness,
        frizz: i18n[lang].health.mFrizz,
        breakage: i18n[lang].health.mBreakage,
      };
      legendActive.textContent = mapLabel[activeKey];
    }

    // Build crisp SVG chart (no rainbow bars, muted grid, tabular mono labels, single accent curve)
    const svg = document.getElementById('health-chart-svg');
    if (!svg) return;

    const padL = 36;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const w = 560;
    const h = 220;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxVal = 50;

    const xFor = (i) => padL + (i / (healthSeries.weeks.length - 1)) * plotW;
    const yFor = (v) => padT + plotH - (v / maxVal) * plotH;

    let gridHtml = '';
    [0, 15, 30, 45].forEach((tick) => {
      const y = yFor(tick);
      gridHtml += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(239,233,222,0.08)" stroke-width="1" />`;
      gridHtml += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#8A847A" font-size="11" font-family="JetBrains Mono, monospace">${tick}</text>`;
    });

    healthSeries.weeks.forEach((wk, i) => {
      const x = xFor(i);
      gridHtml += `<text x="${x}" y="${h - 8}" text-anchor="middle" fill="#8A847A" font-size="11" font-family="JetBrains Mono, monospace">${wk}</text>`;
    });

    // Draw inactive curves first, active curve on top
    const ordered = [...seriesKeys.filter((k) => k !== activeKey), activeKey];
    let pathsHtml = '';
    ordered.forEach((key) => {
      const vals = healthSeries[key].values;
      const isAct = key === activeKey;
      const pts = vals.map((v, i) => `${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(' ');
      pathsHtml += `<polyline fill="none" stroke="${isAct ? '#C8F53B' : 'rgba(170,163,152,0.32)'}" stroke-width="${isAct ? 2.25 : 1.25}" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />`;

      if (isAct) {
        vals.forEach((v, i) => {
          const cx = xFor(i).toFixed(1);
          const cy = yFor(v).toFixed(1);
          const isEnd = i === vals.length - 1;
          pathsHtml += `<circle cx="${cx}" cy="${cy}" r="${isEnd ? 4.5 : 3}" fill="#161513" stroke="#C8F53B" stroke-width="2" />`;
          if (isEnd) {
            pathsHtml += `<text x="${Number(cx) - 4}" y="${Number(cy) - 10}" text-anchor="end" fill="#C8F53B" font-size="12" font-weight="500" font-family="JetBrains Mono, monospace">${v}</text>`;
          }
        });
      }
    });

    svg.innerHTML = gridHtml + pathsHtml;
  }

  function renderRoutine() {
    const lang = state.lang;
    const total = routineItems.length;
    const completed = Object.values(state.routineDone).filter(Boolean).length;
    const pct = Math.round((completed / total) * 100);

    document.getElementById('routine-progress-text').textContent = `${completed} / ${total}`;
    document.getElementById('sidebar-routine-val').textContent = `${completed} / ${total}`;
    const bar = document.getElementById('routine-progress-bar');
    if (bar) bar.style.width = `${pct}%`;

    document.querySelectorAll('.routine-filter-btn').forEach((btn) => {
      const active = btn.getAttribute('data-routine-filter') === state.routineFilter;
      btn.className = active
        ? 'routine-filter-btn h-8 px-3 rounded-lg text-[13px] font-medium border border-chartreuse bg-obsidian-raised text-chartreuse interactive-row'
        : 'routine-filter-btn h-8 px-3 rounded-lg text-[13px] font-medium border hairline-dark bg-obsidian-card text-ink-dark2 hover:text-ink-dark1 interactive-row';
    });

    const list = document.getElementById('routine-list');
    if (!list) return;

    const filtered =
      state.routineFilter === 'all'
        ? routineItems
        : routineItems.filter((item) => item.slot === state.routineFilter);

    list.innerHTML = filtered
      .map((item) => {
        const done = !!state.routineDone[item.id];
        return `
          <button
            type="button"
            data-toggle-routine="${item.id}"
            aria-pressed="${done}"
            class="w-full rounded-xl border ${done ? 'border-chartreuse/30 bg-obsidian-raised/80' : 'hairline-dark bg-obsidian-card hover:bg-obsidian-raised/40'} px-4 py-3.5 flex items-start gap-3.5 text-left interactive-row"
          >
            <span class="mt-0.5 w-5 h-5 rounded-[5px] border ${
              done ? 'bg-chartreuse border-chartreuse text-obsidian-bg' : 'border-ink-dark3/60 text-transparent'
            } flex items-center justify-center shrink-0 transition-colors duration-150">
              <svg viewBox="0 0 16 16" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>
            </span>
            <div class="min-w-0 flex-1">
              <div class="text-[14px] ${done ? 'text-ink-dark2 line-through' : 'text-ink-dark1'} leading-snug">${item.title[lang]}</div>
              <div class="mt-1 flex items-center gap-2 text-[12px] text-ink-dark3">
                <span>${item.slotLabel[lang]}</span>
                <span>·</span>
                <span>${item.meta[lang]}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    list.querySelectorAll('[data-toggle-routine]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-routine');
        state.routineDone[id] = !state.routineDone[id];
        renderRoutine();
      });
    });
  }

  function renderAudience() {
    const lang = state.lang;
    const container = document.getElementById('audience-list');
    if (!container) return;

    container.innerHTML = audienceItems
      .map((item, idx) => {
        const active = idx === state.activeAudience;
        return `
          <button
            type="button"
            data-audience-idx="${idx}"
            aria-expanded="${active}"
            class="w-full py-5 text-left flex items-start gap-4 sm:gap-6 interactive-row ${active ? '' : 'opacity-75 hover:opacity-100'}"
          >
            <span class="font-mono-num text-[13px] pt-1 w-6 shrink-0 ${active ? 'text-chartreuse' : 'text-ink-dark3'}">${item.num}</span>
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-[17px] sm:text-[18px] font-medium text-ink-dark1 leading-snug">${item.title[lang]}</h3>
                <span class="font-mono-num text-[12px] ${active ? 'text-chartreuse' : 'text-ink-dark3'}">${item.tag[lang]}</span>
              </div>
              <p class="text-[14px] leading-[1.6] text-ink-dark2 mt-2 ${active ? 'block' : 'hidden'}">${item.fit[lang]}</p>
            </div>
          </button>
        `;
      })
      .join('');

    container.querySelectorAll('[data-audience-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeAudience = Number(btn.getAttribute('data-audience-idx'));
        renderAudience();
      });
    });
  }

  function renderRoadmap() {
    document.querySelectorAll('.phase-card').forEach((card) => {
      const idx = Number(card.getAttribute('data-phase-btn'));
      const active = idx === state.activePhase;
      card.classList.toggle('border-chartreuse', active);
      card.classList.toggle('border-ink-dark3/30', !active);
      card.classList.toggle('opacity-65', !active);
      card.classList.toggle('hover:opacity-90', !active);
    });
  }

  /* -------------------- TRY-ON POINTER & TOUCH DRAG -------------------- */
  function initTryOnDrag() {
    const stage = document.getElementById('tryon-stage');
    const range = document.getElementById('tryon-range');
    if (!stage || !range) return;

    let dragging = false;

    const updateFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      updateTryOnSplit(pct);
    };

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    stage.addEventListener('pointerup', () => {
      dragging = false;
    });

    stage.addEventListener('pointercancel', () => {
      dragging = false;
    });

    range.addEventListener('input', (e) => {
      updateTryOnSplit(Number(e.target.value));
    });

    document.querySelectorAll('[data-split-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateTryOnSplit(Number(btn.getAttribute('data-split-preset')));
      });
    });
  }

  /* -------------------- MODAL & MOBILE MENU -------------------- */
  function initNavigationAndModal() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && mobileMenu) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden', isOpen);
        mobileToggle.setAttribute('aria-expanded', String(!isOpen));
      });

      document.querySelectorAll('[data-mobile-link]').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const modal = document.getElementById('access-modal');
    const closeBtn = document.getElementById('close-modal');
    const form = document.getElementById('access-form');
    const successBox = document.getElementById('modal-success');
    const successDetail = document.getElementById('modal-success-detail');
    const interestSelect = document.getElementById('input-interest');

    const openModal = (preset) => {
      if (!modal) return;
      modal.classList.remove('hidden');
      successBox.classList.add('hidden');
      form.classList.remove('hidden');
      if (preset && interestSelect) {
        const match = Array.from(interestSelect.options).find((o) =>
          o.value.toLowerCase().includes(preset.toLowerCase().split(' ')[0])
        );
        if (match) interestSelect.value = match.value;
      }
      document.getElementById('input-name')?.focus();
    };

    const closeModal = () => {
      modal?.classList.add('hidden');
    };

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.getAttribute('data-plan-choice')));
    });

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('input-name').value.trim();
      const interest = interestSelect.value;
      form.classList.add('hidden');
      successBox.classList.remove('hidden');
      successDetail.textContent =
        state.lang === 'en'
          ? `Thank you, ${name}. Your note regarding "${interest}" has been captured in this preview session.`
          : `ขอบคุณคุณ ${name} ระบบบันทึกความสนใจหัวข้อ "${interest}" สำหรับหน้าตัวอย่างนี้แล้ว`;
    });
  }

  /* -------------------- WIRE EVENTS & BOOT -------------------- */
  function renderAll() {
    applyStaticI18n();
    renderGapComparison();
    renderStudioTabs();
    renderScanAndMatch();
    renderTryOn();
    renderHealthChart();
    renderRoutine();
    renderAudience();
    renderRoadmap();
  }

  function init() {
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Language switch
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.getAttribute('data-lang-btn');
        renderAll();
      });
    });

    // Gap tabs
    document.querySelectorAll('.gap-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gapTab = btn.getAttribute('data-gap-tab');
        renderGapComparison();
      });
    });

    // Studio tabs
    document.querySelectorAll('.studio-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioTab = btn.getAttribute('data-studio-tab');
        renderStudioTabs();
      });
    });

    // Jump tab buttons
    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioTab = btn.getAttribute('data-jump-tab');
        renderStudioTabs();
      });
    });

    // Face shape buttons
    document.querySelectorAll('.shape-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.faceShape = btn.getAttribute('data-shape-btn');
        renderScanAndMatch();
      });
    });

    // Toggle calibration mesh
    document.getElementById('toggle-scan-overlay')?.addEventListener('click', () => {
      state.showOverlay = !state.showOverlay;
      applyStaticI18n();
      renderScanAndMatch();
    });

    // Try-On cut buttons
    document.querySelectorAll('.cut-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCut = btn.getAttribute('data-cut-btn');
        renderTryOn();
      });
    });

    // Health metric selector
    document.querySelectorAll('.metric-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.healthMetric = btn.getAttribute('data-metric-btn');
        renderHealthChart();
      });
    });

    // Routine filters
    document.querySelectorAll('.routine-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.routineFilter = btn.getAttribute('data-routine-filter');
        renderRoutine();
      });
    });

    // Roadmap phases
    document.querySelectorAll('.phase-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.activePhase = Number(card.getAttribute('data-phase-btn'));
        renderRoadmap();
      });
    });

    initFilmPlayer();
    initTryOnDrag();
    initNavigationAndModal();
    renderAll();
  }

  /* -------------------- LAUNCH FILM CHAPTER PLAYER -------------------- */
  function initFilmPlayer() {
    const video = document.getElementById('foliq-film-video');
    const overlay = document.getElementById('film-play-overlay');
    const readout = document.getElementById('film-time-readout');
    const chapters = Array.from(document.querySelectorAll('.film-chapter'));
    if (!video) return;

    const fmt = (sec) => {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${m}:${r < 10 ? '0' : ''}${r}`;
    };

    const setActiveChapter = (timeSec) => {
      let activeIdx = 0;
      chapters.forEach((btn, idx) => {
        const start = Number(btn.getAttribute('data-film-seek') || 0);
        if (timeSec >= start - 0.15) activeIdx = idx;
      });
      chapters.forEach((btn, idx) => {
        const active = idx === activeIdx;
        btn.className = active
          ? 'film-chapter shrink-0 min-w-[144px] lg:min-w-0 h-12 px-3.5 rounded-xl border border-chartreuse bg-obsidian-raised text-chartreuse text-left flex items-center justify-between gap-2 interactive-row'
          : 'film-chapter shrink-0 min-w-[144px] lg:min-w-0 h-12 px-3.5 rounded-xl border hairline-dark bg-obsidian-card text-ink-dark2 hover:text-ink-dark1 text-left flex items-center justify-between gap-2 interactive-row';
      });
    };

    const syncUI = () => {
      if (overlay) {
        overlay.classList.toggle('hidden', !video.paused && !video.ended);
      }
      if (readout) {
        const total = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 32;
        readout.textContent = `${fmt(video.currentTime)} / ${fmt(total)}`;
      }
      setActiveChapter(video.currentTime);
    };

    overlay?.addEventListener('click', () => {
      video.play().catch(() => {});
    });

    let pendingSeek = null;

    const seekAndPlay = (t) => {
      if (video.readyState >= 1) {
        try {
          video.currentTime = t;
        } catch (_) {}
        video.play().catch(() => {});
        setActiveChapter(t);
        syncUI();
      } else {
        pendingSeek = t;
        video.load();
        video.play().catch(() => {});
      }
    };

    chapters.forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = Number(btn.getAttribute('data-film-seek') || 0);
        seekAndPlay(t);
      });
    });

    video.addEventListener('play', syncUI);
    video.addEventListener('pause', syncUI);
    video.addEventListener('ended', syncUI);
    video.addEventListener('timeupdate', syncUI);
    video.addEventListener('loadedmetadata', () => {
      if (pendingSeek !== null) {
        const t = pendingSeek;
        pendingSeek = null;
        try {
          video.currentTime = t;
        } catch (_) {}
      }
      syncUI();
    });

    setActiveChapter(0);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
