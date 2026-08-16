const questions = [
    // สถานการณ์ที่ 1
    {
        scenario: "สถานการณ์ที่ 1: ปัญหาการขาดเรียนของสมศักดิ์",
        text: "1. สมศักดิ์เริ่มขาดเรียนครั้งแรกและไม่แจ้งสาเหตุ เมื่อเจอเขาในวันต่อมา คุณจะทำอย่างไร?",
        options: [
            { text: "ตักเตือนเรื่องระเบียบการขาดเรียนทันที และบอกว่าถ้ามีอีกจะหักคะแนน", type: "enforcer" },
            { text: "รีบเข้าไปถามด้วยความสงสารว่าป่วยหรือเปล่า ครูเป็นห่วงมากนะ", type: "rescuer" },
            { text: "ไม่ถามอะไร ปล่อยให้เป็นความรับผิดชอบของเขาที่ต้องตามงานเอง", type: "observer" },
            { text: "ทักทายปกติและเรียกมาคุยส่วนตัวสั้นๆ เพื่อถามไถ่สาเหตุการขาดเรียนอย่างรับฟัง", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 1: ปัญหาการขาดเรียนของสมศักดิ์",
        text: "2. สัปดาห์ต่อมา สมศักดิ์ขาดเรียนอีก คุณโทรหาผู้ปกครอง และพบว่าผู้ปกครองเข้าใจว่าลูกมาเรียนทุกวัน คุณจะตอบผู้ปกครองว่าอย่างไร?",
        options: [
            { text: "แจ้งความจริงและตำหนิผู้ปกครองที่ดูแลลูกไม่ดี พร้อมบอกบทลงโทษที่เด็กจะได้รับ", type: "enforcer" },
            { text: "บอกความจริง แต่รีบปลอบผู้ปกครองว่าไม่ต้องห่วง เดี๋ยวครูจะช่วยคุยกับอาจารย์วิชาอื่นให้เอง", type: "rescuer" },
            { text: "แจ้งข้อมูลตามตรงและวางสาย ถือว่าได้ทำหน้าที่แจ้งให้ทราบแล้ว", type: "observer" },
            { text: "แจ้งความจริงอย่างระมัดระวัง และชวนผู้ปกครองหาสาเหตุร่วมกันโดยไม่กล่าวโทษ", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 1: ปัญหาการขาดเรียนของสมศักดิ์",
        text: "3. ในที่สุดสมศักดิ์สารภาพว่า แอบไปทำงานพาร์ทไทม์เพราะที่บ้านช็อตเงิน ไม่มีเงินกินข้าว คุณจะจัดการอย่างไร?",
        options: [
            { text: "บอกว่าการเรียนต้องมาก่อน กฎคือกฎ ถ้าไม่มาเรียนก็ต้องตก", type: "enforcer" },
            { text: "สงสารมาก ควักเงินส่วนตัวให้สมศักดิ์ยืมหรือให้ฟรีไปก่อนเพื่อแก้ปัญหาเฉพาะหน้า", type: "rescuer" },
            { text: "รับฟัง แต่บอกว่าครูช่วยอะไรไม่ได้ เป็นเรื่องที่ครอบครัวต้องแก้ปัญหาเอง", type: "observer" },
            { text: "ชื่นชมความรับผิดชอบต่อครอบครัว แต่ชวนคิดหาทางออกที่สมดุล เช่น หางานพาร์ทไทม์หลังเลิกเรียน หรือหาทุนการศึกษา", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 1: ปัญหาการขาดเรียนของสมศักดิ์",
        text: "4. สมศักดิ์บอกว่าทำงานร้านสะดวกซื้อกะดึก เลยตื่นไม่ไหว และขอให้ครูช่วยเช็คชื่อให้หน่อยเพื่อไม่ให้หมดสิทธิ์สอบ คุณจะตัดสินใจอย่างไร?",
        options: [
            { text: "ปฏิเสธทันทีอย่างเด็ดขาด และบอกว่าการทุจริตเป็นเรื่องร้ายแรง", type: "enforcer" },
            { text: "ยอมเช็คชื่อให้ เพราะสงสารและไม่อยากให้เด็กเสียอนาคต", type: "rescuer" },
            { text: "บอกให้ไปคุยกับอาจารย์ประจำวิชาเอาเอง ครูที่ปรึกษาไม่เกี่ยว", type: "observer" },
            { text: "ปฏิเสธอย่างนุ่มนวลแต่อธิบายเหตุผล พร้อมเสนอตัวช่วยไปเจรจากับอาจารย์วิชาอื่นเพื่อขอทำงานซ่อมแทนเวลาเรียน", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 1: ปัญหาการขาดเรียนของสมศักดิ์",
        text: "5. เพื่อนในห้องเริ่มรู้สึกว่าสมศักดิ์ได้อภิสิทธิ์เพราะครูดูใส่ใจเป็นพิเศษ คุณจะอธิบายกับเพื่อนในห้องอย่างไร?",
        options: [
            { text: "สั่งให้ทุกคนเงียบและอย่าก้าวก่ายหน้าที่ของครู", type: "enforcer" },
            { text: "บอกความลับเรื่องบ้านสมศักดิ์ให้เพื่อนฟัง เพื่อให้เพื่อนๆ สงสารและเห็นใจ", type: "rescuer" },
            { text: "ไม่สนใจคำนินทา ปล่อยให้เด็กๆ คุยกันไปเอง", type: "observer" },
            { text: "อธิบายหลักการเรื่อง 'ความเท่าเทียม' กับ 'ความยุติธรรมที่เหมาะสมกับบริบท' โดยไม่ละเมิดความเป็นส่วนตัวของสมศักดิ์", type: "coach" }
        ]
    },
    
    // สถานการณ์ที่ 2
    {
        scenario: "สถานการณ์ที่ 2: ปัญหาความมีวินัยในโรงฝึกงาน",
        text: "6. คุณพบนักศึกษากลุ่มหนึ่งแอบจับกลุ่มเล่นเกมมือถือในโรงฝึกงาน ซึ่งเสี่ยงต่ออันตราย คุณจะทำอย่างไร?",
        options: [
            { text: "เดินเข้าไปยึดมือถือทันที และไล่ออกจากโรงฝึกงาน", type: "enforcer" },
            { text: "เดินเข้าไปเตือนเบาๆ ว่า 'อย่าเล่นเลยลูก เดี๋ยวครูโดนหัวหน้าแผนกตำหนิเอา'", type: "rescuer" },
            { text: "ทำเป็นมองไม่เห็น ใครไม่ทำก็ไม่ได้คะแนนปฏิบัติ", type: "observer" },
            { text: "เดินไปบอกให้เก็บมือถือด้วยน้ำเสียงจริงจัง และชี้แจงกฎความปลอดภัยอีกครั้ง", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 2: ปัญหาความมีวินัยในโรงฝึกงาน",
        text: "7. เด็กเก็บมือถือ แต่แสดงสีหน้าไม่พอใจและบ่นเสียงดังว่า 'อาจารย์จู้จี้จัง' คุณจะทำอย่างไร?",
        options: [
            { text: "เรียกมาด่าต่อหน้าเพื่อนทันที ข้อหาก้าวร้าว", type: "enforcer" },
            { text: "ทำเป็นหูทวนลม เพราะไม่อยากมีเรื่องเดี๋ยวเด็กเกลียด", type: "rescuer" },
            { text: "เฉยๆ มองว่าเป็นนิสัยปกติของวัยรุ่นที่ชอบบ่น", type: "observer" },
            { text: "เรียกเด็กมาคุยส่วนตัวหลังเลิกเรียน เพื่อสะท้อนพฤติกรรมและถามว่ามีอะไรอึดอัดใจหรือไม่", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 2: ปัญหาความมีวินัยในโรงฝึกงาน",
        text: "8. วันต่อมา เด็กกลุ่มเดิมแอบเล่นอีกและพลาดทำชิ้นงานตกใส่เท้าเพื่อนจนบาดเจ็บเล็กน้อย คุณจะจัดการสถานการณ์นี้อย่างไร?",
        options: [
            { text: "ตำหนิอย่างรุนแรงว่า 'เห็นไหม บอกแล้วไม่เชื่อ!' และสั่งหักคะแนนพฤติกรรมขั้นเด็ดขาด", type: "enforcer" },
            { text: "รีบพาคนเจ็บไปทำแผล และทำความสะอาดพื้นที่ให้แทนเด็กๆ ด้วยความตกใจ", type: "rescuer" },
            { text: "บอกให้เพื่อนพากันไปห้องพยาบาล และสั่งให้เขียนรายงานอุบัติเหตุมาส่ง", type: "observer" },
            { text: "จัดการปฐมพยาบาลเบื้องต้นอย่างมีสติ จากนั้นให้เด็กที่ทำผิดมีส่วนร่วมในการดูแลเพื่อนและทำความสะอาดพื้นที่", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 2: ปัญหาความมีวินัยในโรงฝึกงาน",
        text: "9. ในการพูดคุย เด็กอ้างว่าเนื้อหาที่เรียนมันล้าสมัย จบไปก็ไม่ได้ใช้หรอก เลยเบื่อ คุณจะตอบโต้อย่างไร?",
        options: [
            { text: "บอกว่าหน้าที่ของนักเรียนคือเรียนไปตามหลักสูตร อย่าเถียง", type: "enforcer" },
            { text: "พยักหน้าเห็นด้วย และบอกว่าครูก็เบื่อเหมือนกัน แต่ก็ทนๆ เรียนไปเถอะ", type: "rescuer" },
            { text: "บอกว่าถ้าไม่อยากเรียนวิชานี้ ก็ลาออกไปหาเรียนที่อื่น", type: "observer" },
            { text: "รับฟังมุมมองของเด็ก และอธิบายเชื่อมโยงให้เห็นว่าทักษะพื้นฐานนี้จะไปต่อยอดในเทคโนโลยีใหม่ได้อย่างไร", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 2: ปัญหาความมีวินัยในโรงฝึกงาน",
        text: "10. หลังจบเรื่อง คุณจะจัดกิจกรรมเพื่อดึงความสนใจเด็กกลุ่มนี้กลับมาเรียนอย่างไร?",
        options: [
            { text: "เพิ่มบทลงโทษและการสอบย่อยที่เข้มงวดขึ้นเพื่อให้เด็กต้องตื่นตัว", type: "enforcer" },
            { text: "เอาขนมมาแจกและพูดจาหวานๆ เพื่อเอาใจให้พวกเขายอมเรียน", type: "rescuer" },
            { text: "สอนตามปกติเหมือนเดิม ใครจะตั้งใจก็ตั้งใจ ใครไม่ตั้งใจก็ช่าง", type: "observer" },
            { text: "ปรับรูปแบบการสอนให้ท้าทายขึ้น เช่น มอบหมายโปรเจกต์ที่เด็กกลุ่มนี้สนใจเป็นพิเศษ", type: "coach" }
        ]
    },

    // สถานการณ์ที่ 3
    {
        scenario: "สถานการณ์ที่ 3: ปัญหาท้องในวัยเรียน",
        text: "11. นักศึกษาหญิงเดินมาหาคุณในห้องพักครู ร้องไห้หนักมากและบอกว่า 'หนูท้องค่ะ' คำพูดแรกของคุณคือ?",
        options: [
            { text: "ทำไมไม่รู้จักป้องกัน! รู้ไหมว่าทำลายอนาคตตัวเอง?", type: "enforcer" },
            { text: "โธ่ลูก! (กอดเด็ก) ไม่เป็นไรนะลูก เดี๋ยวครูจัดการให้เอง", type: "rescuer" },
            { text: "อืม... เรื่องใหญ่เลยนะ พาไปหาครูแนะแนวดีกว่า", type: "observer" },
            { text: "ใจเย็นๆ นะคะลูก ค่อยๆ หายใจ ครูอยู่ตรงนี้พร้อมรับฟังหนูนะ", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 3: ปัญหาท้องในวัยเรียน",
        text: "12. เด็กบอกว่าแฟนที่เรียนช่างยนต์ด้วยกันปฏิเสธและไม่ยอมรับผิดชอบ คุณจะให้คำแนะนำอย่างไร?",
        options: [
            { text: "จะไปเอาเรื่องผู้ชายให้ถึงที่สุด และจะให้วิทยาลัยไล่ผู้ชายออก", type: "enforcer" },
            { text: "บอกให้เด็กทำใจ และครูจะอาสาช่วยเลี้ยงดูหรือหาเงินมาช่วยค่าฝากครรภ์", type: "rescuer" },
            { text: "บอกว่าเป็นเรื่องส่วนตัวของคนสองคน ครูไม่สามารถไปบังคับผู้ชายได้", type: "observer" },
            { text: "ช่วยเด็กประเมินสถานการณ์ว่าตอนนี้ใครบ้างที่เป็นเครือข่ายสนับสนุนให้เธอได้ (Support System) เช่น พ่อแม่ หรือญาติ", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 3: ปัญหาท้องในวัยเรียน",
        text: "13. เด็กขอร้องทั้งน้ำตาว่า 'ครูคะ อย่าบอกพ่อแม่หนูนะคะ หนูโดนตีตายแน่ๆ' คุณจะรับมือกับเงื่อนไขนี้อย่างไร?",
        options: [
            { text: "บอกว่าไม่ได้หรอก เป็นกฎที่ต้องแจ้งผู้ปกครอง ครูจะโทรหาพ่อแม่เดี๋ยวนี้", type: "enforcer" },
            { text: "รับปากทันทีว่าจะปิดเป็นความลับตลอดไป เพราะกลัวเด็กคิดสั้น", type: "rescuer" },
            { text: "บอกว่าตามใจ ถ้าไม่พร้อมบอกก็ไม่ต้องบอก รอท้องโตปิดไม่มิดค่อยว่ากัน", type: "observer" },
            { text: "อธิบายว่าครูเข้าใจความกลัว แต่ผู้ปกครองจำเป็นต้องรู้เพื่อความปลอดภัยของหนู ครูจะช่วยเตรียมตัวและอยู่ข้างๆ ตอนที่หนูบอกพ่อแม่", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 3: ปัญหาท้องในวัยเรียน",
        text: "14. เมื่อพ่อแม่เด็กทราบเรื่อง ได้บุกมาที่วิทยาลัยด้วยความโกรธจัดและด่าทอวิทยาลัยว่าดูแลเด็กไม่ดี คุณจะรับหน้าอย่างไร?",
        options: [
            { text: "โต้กลับด้วยระเบียบและกฎหมาย เพื่อปกป้องชื่อเสียงของวิทยาลัย", type: "enforcer" },
            { text: "ยอมรับผิดทุกอย่าง ขอโทษซ้ำๆ และร้องไห้ไปกับผู้ปกครอง", type: "rescuer" },
            { text: "เชิญผู้ปกครองไปพบผู้อำนวยการทันที เพราะไม่ใช่หน้าที่ของครูที่ปรึกษา", type: "observer" },
            { text: "รับฟังความโกรธอย่างสงบ ไม่โต้เถียง และใช้หลักการเห็นอกเห็นใจ (Empathy) ก่อนจะชวนพูดคุยถึงทางออกที่ดีที่สุดสำหรับเด็ก", type: "coach" }
        ]
    },
    {
        scenario: "สถานการณ์ที่ 3: ปัญหาท้องในวัยเรียน",
        text: "15. ในระยะยาว คุณจะวางแผนช่วยเหลือเรื่องการเรียนของเด็กคนนี้อย่างไร?",
        options: [
            { text: "แนะนำให้ลาออกไปคลอดก่อน แล้วค่อยกลับมาสมัครเรียนใหม่ปีหน้าตามระเบียบ", type: "enforcer" },
            { text: "ขอร้องครูทุกคนให้ปล่อยเกรดเด็กคนนี้ เพราะสงสารที่เขาเจอเรื่องหนักมามากแล้ว", type: "rescuer" },
            { text: "ปล่อยไปตามระบบ ถ้าเขามาเรียนไม่ไหวก็คงต้องพ้นสภาพไปเอง", type: "observer" },
            { text: "ประสานงานกับฝ่ายวิชาการเพื่อทำแผนการเรียนแบบยืดหยุ่น (Flexible Learning) ให้เด็กได้เรียนต่อจนจบระหว่างตั้งครรภ์", type: "coach" }
        ]
    }
];

// เก็บผลคะแนน
let scores = {
    enforcer: 0,
    rescuer: 0,
    observer: 0,
    coach: 0
};
let userAnswers = [];

let currentQuestion = 0;

// ข้อมูลผลลัพธ์
const resultData = {
    enforcer: {
        title: "สไตล์ผู้คุมกฎ (The Enforcer)",
        icon: "👮‍♂️",
        color: "var(--enforcer)",
        strengths: "คุณมีความยุติธรรม ยึดมั่นในกฎกติกา และมีความมุ่งมั่นที่จะรักษาระเบียบวินัยเพื่อสร้างบรรยากาศการเรียนที่ดี นักศึกษาจะรู้ขอบเขตที่ชัดเจนเมื่ออยู่กับคุณ",
        weaknesses: "นักศึกษาอาจรู้สึกว่าคุณเข้าถึงยากและดุ เมื่อพวกเขามีปัญหาชีวิตหรือปัญหาทางจิตใจ พวกเขาจะไม่กล้าเข้ามาปรึกษา ซึ่งอาจทำให้คุณพลาดโอกาสช่วยเหลือในยามวิกฤต",
        development: "เพิ่มทักษะ 'การฟังอย่างลึกซึ้ง' (Active Listening) และ 'ความเห็นอกเห็นใจ' (Empathy) ลองพยายามมองทะลุพฤติกรรมแย่ๆ เพื่อหาสาเหตุเบื้องหลัง (Iceberg Model) ก่อนตัดสินลงโทษ"
    },
    rescuer: {
        title: "สไตล์คุณแม่ใจดี (The Rescuer)",
        icon: "🦸‍♀️",
        color: "var(--rescuer)",
        strengths: "คุณมีเมตตา ความอบอุ่น และความรักต่อนักศึกษาอย่างเต็มเปี่ยม นักศึกษามักจะรักและไว้ใจคุณมาก เพราะรู้สึกว่าคุณเป็นที่พึ่งพาได้เสมอ",
        weaknesses: "การแก้ปัญหาแทนเด็กทุกเรื่อง ทำให้เด็กขาดทักษะการเอาตัวรอดและไม่รู้จักรับผิดชอบต่อการกระทำของตนเอง (Spoiled) และตัวคุณเองจะเสี่ยงต่อภาวะหมดไฟ (Burnout) เพราะแบกปัญหาของทุกคนไว้",
        development: "เรียนรู้ที่จะ 'ขีดเส้นขอบเขต' (Setting Boundaries) การช่วยเหลือที่ดีคือการสอนให้เขาตกปลา ไม่ใช่หาปลาให้กิน ฝึกตั้งคำถามให้เด็กคิดหาทางออกเองแทนการทำแทนให้ทุกอย่าง"
    },
    observer: {
        title: "สไตล์ผู้สังเกตการณ์ (The Observer)",
        icon: "🕵️‍♂️",
        color: "var(--observer)",
        strengths: "คุณเคารพความเป็นส่วนตัวและสิทธิของนักศึกษา ไม่เข้าไปจุกจิกก้าวก่าย ทำให้เด็กมีอิสระและคุณเองก็ไม่เครียดกับปัญหาของเด็กมากเกินไป",
        weaknesses: "นักศึกษาอาจรู้สึกว่าคุณไม่ใส่ใจ หรือวิทยาลัยไม่ใช่พื้นที่ปลอดภัยสำหรับพวกเขา เมื่อเด็กขาดความผูกพัน (Sense of Belonging) อัตราการออกกลางคันจะสูงขึ้นเมื่อเจอปัญหาเพียงเล็กน้อย",
        development: "สร้าง 'ความสัมพันธ์' (Rapport Building) เชิงรุกกับนักศึกษา ลองเข้าหา ทักทาย และแสดงความใส่ใจในรายละเอียดเล็กๆ น้อยๆ เพื่อให้เด็กรู้สึกว่าเขามีตัวตนและมีคนห่วงใยในวิทยาลัย"
    },
    coach: {
        title: "สไตล์โค้ชผู้ชี้แนะ (The Authoritative Coach)",
        icon: "🧭",
        color: "var(--coach)",
        strengths: "ยอดเยี่ยมมาก! คุณมีความสมดุลระหว่างความอบอุ่น (Support) และการมีขอบเขตที่ชัดเจน (Control) คุณเข้าใจวัยรุ่นแต่ก็ไม่ตามใจจนเสียกติกา และมุ่งเน้นการดึงศักยภาพนักศึกษาออกมา",
        weaknesses: "การรักษาความสมดุลนี้ต้องใช้พลังงานสูงในแต่ละวัน บางครั้งในสถานการณ์ที่รีบด่วน อาจเผลอหลุดไปใช้สไตล์เผด็จการหรือปล่อยวางได้",
        development: "ต่อยอดทักษะขั้นสูง เช่น 'การปฐมพยาบาลทางจิตใจ' (Psychological First Aid) และ 'การจัดการวิกฤต' (Crisis Intervention) และสามารถเป็นพี่เลี้ยง (Mentor) แบ่งปันเทคนิคนี้ให้เพื่อนครูคนอื่นได้"
    }
};

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const questionCounter = document.getElementById('question-counter');
const scenarioBadge = document.getElementById('scenario-badge');
const questionImage = document.getElementById('question-image');
const imageContainer = document.querySelector('.image-container');

// Events
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', resetQuiz);

function startQuiz() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    currentQuestion = 0;
    
    // Reset scores
    scores = { enforcer: 0, rescuer: 0, observer: 0, coach: 0 };
    userAnswers = []; // Reset answers array
    
    showQuestion();
}

// Function to shuffle options array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showQuestion() {
    const q = questions[currentQuestion];
    
    scenarioBadge.textContent = q.scenario;
    questionCounter.textContent = `ข้อ ${currentQuestion + 1} / ${questions.length}`;
    progressFill.style.width = `${((currentQuestion) / questions.length) * 100}%`;
    
    questionText.textContent = q.text;
    
    // Set scenario image
    if (q.scenario.includes("สถานการณ์ที่ 1")) {
        questionImage.src = "images/scenario_absent.jpg";
    } else if (q.scenario.includes("สถานการณ์ที่ 2")) {
        questionImage.src = "images/scenario_workshop.jpg";
    } else if (q.scenario.includes("สถานการณ์ที่ 3")) {
        questionImage.src = "images/scenario_pregnancy.jpg";
    }
    
    questionImage.style.display = "block";
    imageContainer.style.display = "flex";
    
    optionsContainer.innerHTML = '';
    
    // Shuffle options so A, B, C, D are not always in same order
    const shuffledOptions = shuffleArray([...q.options]);
    
    shuffledOptions.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.addEventListener('click', () => selectOption(opt.type, opt.text));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(type, text) {
    scores[type]++;
    // เก็บข้อความตัวเลือกแรก 20 ตัวอักษร
    userAnswers.push(`ข้อ${currentQuestion + 1}: ${text.substring(0, 30)}...`);
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        progressFill.style.width = '100%';
        finishQuiz();
    }
}

function finishQuiz() {
    quizScreen.classList.remove('active');
    loadingScreen.classList.add('active');
    
    // Fake loading delay for effect
    setTimeout(() => {
        loadingScreen.classList.remove('active');
        showResult();
    }, 1500);
}

function showResult() {
    resultScreen.classList.add('active');
    
    // Find highest score
    let highestType = 'coach'; // default
    let max = -1;
    
    for (const [type, score] of Object.entries(scores)) {
        if (score > max) {
            max = score;
            highestType = type;
        }
    }
    
    // Populate result data
    const res = resultData[highestType];
    
    // Send data to Google Sheets
    const userName = document.getElementById('user-name').value || "ไม่ระบุชื่อ";
    const payload = {
        appName: "Quiz (15 ข้อ)",
        name: userName,
        level: res.title,
        score: max, // Raw score out of 15
        emp: "-",
        exp: "-",
        ref: "-",
        pow: "-",
        answers: userAnswers // ส่งเป็น Array แทนการนำมาต่อกัน
    };
    
    fetch("https://script.google.com/macros/s/AKfycbz6fRh3Igap6kNipJCJP1P1OwyAKUZZCMBwzkGDwDVkPD3-R-EeIcw2I-4h2Vqr8j0Crg/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
    }).then(() => {
        console.log("Quiz Data sent");
    }).catch(err => console.error(err));
    
    document.getElementById('result-title').textContent = res.title;
    document.getElementById('result-title').style.color = res.color;
    document.getElementById('result-icon').textContent = res.icon;
    
    document.getElementById('result-strengths').innerHTML = res.strengths;
    document.getElementById('result-weaknesses').innerHTML = res.weaknesses;
    document.getElementById('result-development').innerHTML = res.development;
    
    // Render Bars
    const styleBars = document.querySelector('.style-bars');
    styleBars.innerHTML = '';
    
    const styleNames = {
        coach: "โค้ชผู้ชี้แนะ",
        enforcer: "ผู้คุมกฎ",
        rescuer: "คุณแม่ใจดี",
        observer: "ผู้สังเกตการณ์"
    };
    
    // Sort scores for display
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    
    sortedScores.forEach(([type, score]) => {
        const percentage = Math.round((score / questions.length) * 100);
        
        const wrap = document.createElement('div');
        wrap.className = 'style-bar-wrap';
        
        const label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = styleNames[type];
        
        const bg = document.createElement('div');
        bg.className = 'bar-bg';
        
        const fill = document.createElement('div');
        fill.className = `bar-fill ${type}`;
        fill.style.width = '0%'; // Set initial to 0 for animation
        
        bg.appendChild(fill);
        
        const scoreDiv = document.createElement('div');
        scoreDiv.className = 'bar-score';
        scoreDiv.textContent = `${score}`;
        
        wrap.appendChild(label);
        wrap.appendChild(bg);
        wrap.appendChild(scoreDiv);
        
        styleBars.appendChild(wrap);
        
        // Trigger animation
        setTimeout(() => {
            fill.style.width = `${percentage}%`;
        }, 100);
    });
}

function resetQuiz() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}
