const scenes = [
    {
        title: "ฉากที่ 1: การเปิดใจเมื่อเด็กมาพบครู",
        studentText: "ผมเหนื่อย ไม่อยากเรียนแล้ว ทำไปก็ไม่มีประโยชน์อะไร",
        options: [
            { text: "ครูสัมผัสได้ถึงความเหนื่อยล้าของเธอ เล่าให้ครูฟังหน่อยได้ไหมว่าความรู้สึกนี้เริ่มมาจากตรงไหน?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ไม่อยากเรียนแล้วจะไปทำอะไรต่อ คิดถึงเงินที่พ่อแม่ส่งเสียบ้างสิ", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "เกิดอะไรขึ้นในช็อปหรือเปล่า หรือมีปัญหากับเพื่อน บอกครูมาสิ", scores: { EMP: 1.0, EXP: 1.5, REF: 0, POW: 0 } },
            { text: "ถ้าเหนื่อยก็พักสักวันสองวัน แล้วค่อยกลับมาลุยใหม่นะ", scores: { EMP: 1.5, EXP: 0, REF: 0, POW: 1.0 } }
        ]
    },
    {
        title: "ฉากที่ 2: ปมด้อยเรื่องทักษะในช็อปปฏิบัติการ",
        studentText: "เพื่อนในกลุ่มเขาทำงานกันไวมาก ผมต่อวงจรไม่ทันเพื่อน รู้สึกว่าตัวเองเป็นตัวถ่วง",
        options: [
            { text: "เธอรู้สึกกดดันที่ตามเพื่อนไม่ทัน แล้วถ้ามองเฉพาะจุดที่ตัวเองทำได้ตอนนี้ คิดว่าเป็นอย่างไรบ้าง?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "เธอกำลังรู้สึกกดดันและกังวลว่าจะทำให้เพื่อนช้าไปด้วยใช่ไหม", scores: { EMP: 2.5, EXP: 1.0, REF: 2.5, POW: 1.5 } },
            { text: "ไม่ต้องคิดมากหรอก คนเราถนัดไม่เหมือนกัน เดี๋ยวครูบอกให้เพื่อนช่วยแบ่งเบาให้", scores: { EMP: 1.0, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "ก็เพราะเธอไม่ค่อยตั้งใจฟังตอนสาธิตหน้าห้องหรือเปล่า ถึงตามเขาไม่ทัน", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 3: ภาระงานนอกเวลาและการนอนดึก",
        studentText: "เลิกเรียนผมต้องไปวิ่งส่งของช่วยแม่หาเงินจ่ายค่าห้อง นอนตี 2 เกือบทุกวัน ตื่นมาสมองมันเบลอไปหมด",
        options: [
            { text: "ครูนับถือในความกตัญญูของเธอนะ การทำงานดึกพร้อมกับเรียนช่างมันหนักมากจริงๆ เธอแบกรับเรื่องนี้มาคนเดียวตลอดเลยใช่ไหม", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ทำแบบนี้เสียสุขภาพและการเรียนนะ แบ่งเวลาใหม่สิ งานส่งของลดลงหน่อยได้ไหม", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "เรื่องเงินเรื่องใหญ่ ถ้ามีปัญหาค่าเทอมมาทำเรื่องกู้ กยศ. กับครูได้เลยนะ", scores: { EMP: 1.5, EXP: 0.5, REF: 0, POW: 1.0 } },
            { text: "เด็กช่างคนอื่นเขาก็ทำงานไปด้วยเรียนไปด้วยเยอะแยะ เขายังไหวเลย", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 4: ความขัดแย้งกับครูประจำวิชาช็อป",
        studentText: "พอเข้าช็อป อาจารย์ผู้สอนก็ตะคอกใส่ว่าทำไมทำหน้าตาไม่พร้อมเรียน ผมเลยไม่อยากเหยียบเข้าไปอีก",
        options: [
            { text: "ฟังดูเหมือนเธอรู้สึกเสียหน้าและน้อยใจ ที่อาจารย์ตัดสินเธอโดยไม่รู้ว่าเมื่อคืนเธอเจออะไรมา", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "อาจารย์ท่านคงหวังดีและเป็นห่วงเรื่องความปลอดภัยในช็อป อย่าไปโกรธท่านเลย", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "เดี๋ยวครูเดินไปเคลียร์กับอาจารย์ท่านนั้นให้เองว่าเธอมีปัญหาทางบ้าน", scores: { EMP: 1.0, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "แล้วเธอทำหน้ายังไงล่ะ ลองเล่าซิ อาจารย์เขาถึงต้องดุ", scores: { EMP: 0, EXP: 1.5, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 5: สัญญาณความเสี่ยงจะลาออกกลางคัน",
        studentText: "ถ้าผมลาออกไปวิ่งส่งของเต็มตัว คงได้เงินเยอะกว่านี้ ทุกคนคงไม่เดือดร้อนเพราะผม",
        options: [
            { text: "ถ้าเธอรู้สึกว่าการเรียนตอนนี้มันหนักเกินไป เราลองมาดูทางเลือกหลายๆ ทางร่วมกันก่อนตัดสินใจไหม?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "เธอกำลังรู้สึกว่าตัวเองเป็นภาระของคนอื่นใช่ไหม... ครูอยากบอกว่า สำหรับครู การมีเธอในห้องนี้มีคุณค่าเสมอ", scores: { EMP: 2.5, EXP: 2.0, REF: 2.5, POW: 2.5 } },
            { text: "อย่าคิดสั้นสิ วุฒิ ปวช. สำคัญมากนะ อนาคตจะลำบากถ้าไม่มีวุฒิ", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "ถ้าจะลาออกต้องพาผู้ปกครองมาเซ็นนะ คิดดีแล้วเหรอ", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 6: การประเมินภาวะเครียดและสุขภาพจิต",
        studentText: "บางคืนผมนอนไม่หลับ นั่งร้องไห้คนเดียว รู้สึกเหมือนตัวเองไม่มีค่า ทำอะไรก็ล้มเหลวไปหมด",
        options: [
            { text: "ขอบคุณที่ไว้ใจและเล่าความรู้สึกนี้ให้ครูฟังนะ ตอนนี้เธอกำลังเผชิญกับความเครียดที่หนักมาก ครูอยู่ตรงนี้พร้อมช่วยเธอนะ", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "อย่าคิดมากสิ ผู้ชายเขาไม่ร้องไห้กันหรอก เข้มแข็งหน่อย", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "เป็นแบบนี้มานานหรือยัง เคยวูบคิดอยากทำร้ายตัวเองไหม?", scores: { EMP: 2.0, EXP: 2.5, REF: 1.5, POW: 2.0 } },
            { text: "ลองไปไหว้พระทำบุญหรือหาเวลาพักผ่อนดูไหม เผื่อจิตใจจะสงบขึ้น", scores: { EMP: 1.0, EXP: 0, REF: 0, POW: 0.5 } }
        ]
    },
    {
        title: "ฉากที่ 7: ความสัมพันธ์กับแม่และความกดดันในครอบครัว",
        studentText: "แม่ผมป่วยเป็นเบาหวาน ทำงานหนักไม่ไหว ผมเป็นความหวังเดียวของแม่ แต่ผมกลัวทำให้แม่ผิดหวัง",
        options: [
            { text: "ความรักและความห่วงใยที่เธอมีต่อแม่ยิ่งใหญ่มาก แต่ความหวังนี้ก็ทำให้เธอกลัวจนกดดันตัวเองใช่ไหม", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ถ้ากลัวแม่ผิดหวัง เธอก็ยิ่งต้องตั้งใจเรียนให้จบสิ จะมายอมแพ้ได้ยังไง", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "แม่เคยพูดกดดันอะไรเธอตรงๆ หรือเปล่า หรือเธอคิดไปเอง", scores: { EMP: 0.5, EXP: 1.5, REF: 0, POW: 0 } },
            { text: "เรื่องแม่ป่วย มีบัตรทองหรือสิทธิการรักษาช่วยไหม ครูช่วยดูเรื่องสังคมสงเคราะห์ได้นะ", scores: { EMP: 1.5, EXP: 1.5, REF: 0, POW: 2.0 } }
        ]
    },
    {
        title: "ฉากที่ 8: ค้นหาความชอบและประกายความหวัง",
        studentText: "จริงๆ ผมชอบตอนประกอบแผงวงจรไฟนะ รู้สึกสนุกดีเวลาหลอดไฟมันติดขึ้นมา แต่ตอนนี้มองไม่เห็นทางเลย",
        options: [
            { text: "สายตาเธอเป็นประกายมากเวลาพูดถึงตอนหลอดไฟติด อะไรคือสิ่งที่ทำให้เธอรู้สึกภูมิใจในตอนนั้น?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "นั่นไง! แปลว่าเธอยังชอบอยู่ งั้นก็เลิกคิดเรื่องลาออกได้แล้ว", scores: { EMP: 0.5, EXP: 0, REF: 0.5, POW: 0.5 } },
            { text: "ถ้าชอบต่อไฟ ครูมีโปรเจกต์สิ่งประดิษฐ์ให้ทำ เอาไหม ได้เงินรางวัลด้วยนะ", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 1.5 } },
            { text: "ชอบอย่างเดียวไม่พอหรอก ต้องอดทนด้วยรู้ไหม", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 9: นักศึกษาขอให้ครูตัดสินใจแทน",
        studentText: "ถ้าครูเป็นผม ครูจะทำยังไงดีครับ ลาออกไปทำงาน หรือทนเรียนต่อ?",
        options: [
            { text: "มันเป็นการตัดสินใจที่สำคัญมาก ถ้าลองชั่งน้ำหนักระหว่าง 'ผลที่จะได้' กับ 'สิ่งที่จะเสีย' ของทั้งสองทาง เธอเห็นภาพอะไรบ้าง?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ถ้าเป็นครู ครูเลือกเรียนต่อนะ ทนอีกแค่ 2 ปีเองก็จบแล้ว", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "นี่คือชีวิตของเธอนะ เธอโตแล้วต้องตัดสินใจเองสิ", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "ครูตอบแทนไม่ได้หรอก แต่ครูจะคอยช่วยดูให้", scores: { EMP: 1.5, EXP: 1.0, REF: 0.5, POW: 1.0 } }
        ]
    },
    {
        title: "ฉากที่ 10: การจัดการเวลาและการปรับกะทำงาน",
        studentText: "เรื่องงานส่งของ ถ้าผมขอเถ้าแก่ขยับเวลากะเป็น 18.00 - 22.00 น. ก็น่าจะมีเวลานอนมากขึ้น แต่รายได้อาจลดลงนิดหน่อย",
        options: [
            { text: "เธอเริ่มมองเห็นทางเลือกในการจัดเวลาแล้ว คิดว่าเงินที่ลดลงจะกระทบกับค่าห้องมากน้อยแค่ไหน และเธอวางแผนรับมืออย่างไร?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ดีมากเลย! รายได้ลดลงนิดหน่อยก็ประหยัดเอา ทำตามนี้เลยนะ", scores: { EMP: 1.0, EXP: 0, REF: 1.0, POW: 1.0 } },
            { text: "ทำไมเพิ่งคิดได้ล่ะ ถ้ายอมปรับตั้งแต่แรกก็ไม่เหนื่อยขนาดนี้แล้ว", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "แล้วถ้าเถ้าแก่ไม่ยอมให้ปรับเวลาล่ะ จะทำยังไง", scores: { EMP: 1.0, EXP: 2.0, REF: 0, POW: 1.0 } }
        ]
    },
    {
        title: "ฉากที่ 11: ทุนการศึกษาและการบรรเทาภาระเงิน",
        studentText: "ถ้าเงินไม่พอจริงๆ ค่าห้องเดือนละ 1,500 บาท ผมยังไม่รู้ว่าจะหาจากไหนมาเสริมเลยครับ",
        options: [
            { text: "วิทยาลัยมีทุนช่วยเหลือฉุกเฉินและงานพาร์ทไทม์ในวิทยาลัย เธอสนใจให้ครูช่วยแนะนำข้อมูลเพิ่มเติมไหม?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "เรื่องเงินไม่ต้องห่วง เดี๋ยวครูออกให้ก่อน 1,500 บาท", scores: { EMP: 1.5, EXP: 0, REF: 0, POW: 0 } },
            { text: "ทำไมไม่ไปกู้เงินนอกระบบหรือยืมเพื่อนดูล่ะ", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "ต้องประหยัดค่ากินลงสิ วันละ 50 บาทอยู่ให้ได้", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 12: การสร้างระบบช่วยเหลือในช็อป",
        studentText: "ส่วนงานช็อป ถ้าผมขอให้นายเอกช่วยติวขั้นตอนการต่อวงจรให้ช่วงพักเที่ยง ก็น่าจะพอทำชิ้นงานส่งทัน",
        options: [
            { text: "ยอดเยี่ยมเลย การขอความช่วยเหลือจากเพื่อนเป็นวิธีที่ดีมาก เธอคิดว่าจะเข้าไปคุยกับเอกเมื่อไหร่ดี?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "เดี๋ยวครูโทรบอกเอกให้ช่วยติวให้เอง เอกเป็นเด็กดีอยู่แล้ว", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "แล้วคิดว่าเอกจะยอมช่วยเหรอ เพื่อนเขาก็มีงานของเขาเหมือนกันนะ", scores: { EMP: 0, EXP: 1.0, REF: 0, POW: 0 } },
            { text: "ทำแบบนั้นก็ดี รีบไปทำซะนะ จะได้จบปัญหาเรื่องช็อป", scores: { EMP: 1.0, EXP: 0.5, REF: 0.5, POW: 1.0 } }
        ]
    },
    {
        title: "ฉากที่ 13: การเผชิญหน้าและปรับความเข้าใจกับครูช็อป",
        studentText: "แต่ผมยังกลัวการเข้าไปคุยกับอาจารย์ประจำวิชาช็อปอยู่ กลัวท่านจะด่าซ้ำ",
        options: [
            { text: "ความรู้สึกเกร็งและกลัวเป็นเรื่องธรรมดามาก เราลองมาซ้อมกันดูไหมว่าเธออยากจะเดินเข้าไปบอกท่านว่าอย่างไร?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ไม่ต้องกลัวหรอก ท่านเป็นครู ท่านไม่กัดหรอกน่า", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "งั้นไม่ต้องไปคุย เดี๋ยวครูเดินไปบอกอาจารย์เขาให้เองทั้งหมด", scores: { EMP: 1.0, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "ถ้าไม่กล้าคุยก็ต้องยอมรับเกรด 0 นะ เลือกเอาเอง", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 14: การปรับตัวในกิจกรรมโฮมรูม",
        studentText: "ในคาบโฮมรูม ผมมักจะนั่งหลังห้องคนเดียว รู้สึกเหมือนเข้ากับเพื่อนกลุ่มอื่นไม่ได้",
        options: [
            { text: "เธอรู้สึกเหงาและแปลกแยกเวลาอยู่ในห้องใช่ไหม ถ้ามีกิจกรรมกลุ่มเล็กๆ อะไรที่เธอพอจะรู้สึกสบายใจที่จะมีส่วนร่วมบ้าง?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "เธอก็ต้องหัดยิ้มและเดินไปทักเพื่อนก่อนสิ มัวแต่นั่งเงียบใครจะมาคุยด้วย", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "เดี๋ยวคาบหน้าครูจะสั่งย้ายที่นั่งให้เธอมานั่งหน้าห้องข้างๆ หัวหน้าห้องเลย", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "เรื่องนี้ไม่สำคัญเท่าเรื่องเรียนหรอก โฟกัสเรื่องสอบให้ผ่านก่อนดีกว่า", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } }
        ]
    },
    {
        title: "ฉากที่ 15: การประสานความเข้าใจกับผู้ปกครอง",
        studentText: "ผมยังไม่กล้าบอกแม่เรื่องที่ผมเกือบโดนหมดสิทธิ์สอบ กลัวแม่จะทรุดลงไปอีก",
        options: [
            { text: "เธอรักและเป็นห่วงแม่มากจริงๆ... คิดว่ามีวิธีสื่อสารแบบไหนที่จะทำให้แม่เข้าใจสถานการณ์ พร้อมกับเห็นว่าเธอกำลังพยายามแก้ไขอยู่?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "เรื่องแบบนี้ปิดไม่ได้หรอก เดี๋ยวครูจะโทรแจ้งแม่เธอเองเย็นนี้", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "ไม่ต้องบอกหรอก รีบแก้ให้ผ่านก่อน พอเกรดออกค่อยว่ากัน", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "ถ้าเธอไม่บอก แล้วแม่มารู้ทีหลังจากวิทยาลัย แม่จะยิ่งเสียใจนะ", scores: { EMP: 1.0, EXP: 1.0, REF: 0.5, POW: 1.0 } }
        ]
    },
    {
        title: "ฉากที่ 16: การตั้งเป้าหมายสัปดาห์นี้",
        studentText: "ตอนนี้มีหลายเรื่องต้องทำมาก ทั้งคุยกับเถ้าแก่ คุยกับเอก คุยกับครูช็อป ผมกลัวจะทำไม่สำเร็จสักเรื่อง",
        options: [
            { text: "ถ้าให้เลือก '1 เรื่องแรก' ที่สำคัญที่สุดและทำได้ทันทีในวันพรุ่งนี้ เธอคิดว่าควรเริ่มจากเรื่องไหนก่อน?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ครูเขียนตารางลำดับ 1-2-3 ให้แล้ว เธอเอาไปแปะฝาห้องแล้วทำตามนี้เลย", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 1.0 } },
            { text: "ต้องทำให้ได้ทั้งหมดสิ ไม่งั้นปัญหาไม่จบนะ", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "ถ้าทำไม่ไหวก็พักไว้ก่อน ค่อยๆ ทำไปเรื่อยๆ", scores: { EMP: 1.0, EXP: 0, REF: 0, POW: 0.5 } }
        ]
    },
    {
        title: "ฉากที่ 17: การรับมือหากผลลัพธ์ไม่เป็นไปตามแผน",
        studentText: "แล้วถ้าผมไปคุยกับอาจารย์ช็อปแล้วท่านยังไม่อนุญาตให้ผมสอบซ่อมล่ะครับ ผมควรทำยังไงต่อ?",
        options: [
            { text: "หากผลออกมาเป็นแบบนั้น เธอคิดว่าเรายังมีทางเลือกอื่นหรือมีใครที่พอจะช่วยสนับสนุนเธอได้อีกบ้าง และจำไว้นะว่าครูยังอยู่ตรงนี้ข้างๆ เธอเสมอ", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ท่านไม่อนุญาตไม่ได้หรอก เดี๋ยวครูจัดการให้เอง", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "ถ้าท่านไม่อนุญาตจริงๆ เธอก็ต้องยอมรับสภาพนะ เพราะเธอทำตัวเอง", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0 } },
            { text: "อย่าเพิ่งไปคิดแง่ลบสิ ยังไม่ได้ลองเลย", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 0.5 } }
        ]
    },
    {
        title: "ฉากที่ 18: การสรุปข้อตกลงและนัดติดตามผล",
        studentText: "ขอบคุณมากครับครูที่รับฟังผม ผมรู้สึกโล่งขึ้นเยอะเลย สัปดาห์นี้ผมจะลองทำตามที่วางแผนไว้ครับ",
        options: [
            { text: "ครูภูมิใจในตัวเธอนะที่พร้อมสู้ต่อ เรามานัดเจอกันสั้นๆ วันศุกร์หน้าช่วงพักเที่ยง เพื่อมาอัปเดตกันว่าสิ่งที่เธอวางแผนไว้เป็นอย่างไรบ้าง ดีไหม?", scores: { EMP: 2.5, EXP: 2.5, REF: 2.5, POW: 2.5 } },
            { text: "ยินดีด้วยนะ เห็นไหมว่าไม่ได้ยากอย่างที่คิด อย่าให้มีปัญหาแบบนี้อีกนะ", scores: { EMP: 0.5, EXP: 0, REF: 0, POW: 0.5 } },
            { text: "โอเค ถ้ามีปัญหาอะไรค่อยทักมาใหม่แล้วกัน ขอให้โชคดี", scores: { EMP: 1.0, EXP: 0, REF: 0, POW: 1.0 } },
            { text: "อย่าลืมเข้าไปขอโทษอาจารย์ประจำช็อปด้วยล่ะ เดี๋ยวท่านจะไม่ให้คะแนน", scores: { EMP: 0, EXP: 0, REF: 0, POW: 0.5 } }
        ]
    }
];

let totalScores = {
    EMP: 0,
    EXP: 0,
    REF: 0,
    POW: 0
};
let currentScene = 0;
let radarChartInstance = null;
let userAnswers = [];

const startScreen = document.getElementById('start-screen');
const simScreen = document.getElementById('sim-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const sceneCounter = document.getElementById('scene-counter');
const progressBar = document.getElementById('progress-bar');
const sceneTitle = document.getElementById('scene-title');
const sceneImage = document.getElementById('scene-image');
const studentText = document.getElementById('student-text');
const optionsContainer = document.getElementById('options-container');

startBtn.addEventListener('click', startSim);
restartBtn.addEventListener('click', resetSim);

function shuffleArray(array) {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function startSim() {
    startScreen.classList.remove('active');
    simScreen.classList.add('active');
    currentScene = 0;
    totalScores = { EMP: 0, EXP: 0, REF: 0, POW: 0 };
    userAnswers = [];
    renderScene();
}

function renderScene() {
    const scene = scenes[currentScene];
    
    sceneCounter.textContent = `ฉากที่ ${currentScene + 1} / ${scenes.length}`;
    progressBar.style.width = `${((currentScene) / scenes.length) * 100}%`;
    
    sceneTitle.textContent = scene.title;
    studentText.textContent = `"${scene.studentText}"`;
    
    // Set scene image based on emotional phases
    let imageSrc = "";
    if (currentScene <= 2) imageSrc = "images/scene_fatigue.jpg";
    else if (currentScene <= 4) imageSrc = "images/scene_conflict.jpg";
    else if (currentScene <= 6) imageSrc = "images/scene_depressed.jpg";
    else if (currentScene <= 9) imageSrc = "images/scene_passion.jpg";
    else if (currentScene <= 13) imageSrc = "images/scene_peer.jpg";
    else imageSrc = "images/scene_resolution.jpg";
    
    sceneImage.src = imageSrc;
    
    optionsContainer.innerHTML = '';
    
    const shuffledOptions = shuffleArray(scene.options);
    
    shuffledOptions.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.addEventListener('click', () => handleSelection(opt.scores, opt.text));
        optionsContainer.appendChild(btn);
    });
}

function handleSelection(scores, text) {
    totalScores.EMP += scores.EMP;
    totalScores.EXP += scores.EXP;
    totalScores.REF += scores.REF;
    totalScores.POW += scores.POW;
    
    // เก็บข้อความตัวเลือกแรก 30 ตัวอักษร
    userAnswers.push(`ฉาก${currentScene + 1}: ${text.substring(0, 30)}...`);
    
    currentScene++;
    
    if (currentScene < scenes.length) {
        renderScene();
    } else {
        progressBar.style.width = '100%';
        finishSim();
    }
}

function finishSim() {
    simScreen.classList.remove('active');
    loadingScreen.classList.add('active');
    
    setTimeout(() => {
        // Send data to Google Sheets
        const userName = document.getElementById('user-name').value || "ไม่ระบุชื่อ";
        const sumScore = totalScores.EMP + totalScores.EXP + totalScores.REF + totalScores.POW;
        const maxScore = 180;
        const pct = Math.round((sumScore / maxScore) * 100);
        
        let levelTitle = "";
        if (pct >= 85) levelTitle = "Master Counselor";
        else if (pct >= 70) levelTitle = "Empathetic Guide";
        else if (pct >= 55) levelTitle = "Directive Advisor";
        else levelTitle = "Authoritative Mentor";

        const payload = {
            appName: "18-Scene",
            name: userName,
            level: levelTitle,
            score: pct,
            emp: totalScores.EMP,
            exp: totalScores.EXP,
            ref: totalScores.REF,
            pow: totalScores.POW,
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
            console.log("Data sent");
        }).catch(err => console.error(err));
        
        loadingScreen.classList.remove('active');
        showResult(pct, levelTitle);
    }, 1500);
}

function showResult(pct, levelTitle) {
    resultScreen.classList.add('active');
    
    const sumScore = totalScores.EMP + totalScores.EXP + totalScores.REF + totalScores.POW;
    const maxScore = 180;
    const pct = Math.round((sumScore / maxScore) * 100);
    
    document.getElementById('total-score-pct').textContent = `${pct}%`;
    
    // Set circle gradient based on score
    const circle = document.querySelector('.score-circle');
    circle.style.background = `conic-gradient(var(--primary) 0%, var(--primary) ${pct}%, var(--border) ${pct}%, var(--border) 100%)`;
    
    // Determine level
    let levelTitle = "";
    let levelDesc = "";
    
    if (pct >= 85) {
        levelTitle = "🏆 Master Counselor";
        levelDesc = "ผู้ให้คำปรึกษายอดเยี่ยม! คุณมีทักษะการฟังเชิงลึก สะท้อนอารมณ์แม่นยำ และเสริมพลังให้เด็กยืนหยัดด้วยตัวเองอย่างดีเยี่ยม เป็นต้นแบบครูที่ปรึกษาเชิงบวก";
    } else if (pct >= 70) {
        levelTitle = "🌟 Empathetic Guide";
        levelDesc = "ผู้รับฟังที่อบอุ่น! คุณรับฟังและเข้าใจเด็กได้ดีมาก อาจมีบางจังหวะที่เผลอให้คำแนะนำหรือแก้ปัญหาแทน แนะนำให้เพิ่มการใช้คำถามปลายเปิดเพื่อชวนเด็กคิดหาทางออกเอง";
    } else if (pct >= 55) {
        levelTitle = "📋 Directive Advisor";
        levelDesc = "ที่ปรึกษาสายจัดการ! คุณมุ่งเน้นการแก้ปัญหาเฉพาะหน้าและระเบียบขั้นตอนอย่างรวดเร็ว ควรเพิ่มการให้พื้นที่รับฟังอารมณ์ก่อนที่จะรีบเสนอทางแก้ไขหรือสั่งสอน";
    } else {
        levelTitle = "⚖️ Authoritative Mentor";
        levelDesc = "คุณเน้นการควบคุมและชี้นำเป็นหลัก มีแนวโน้มใช้การตัดสิน สั่งสอน หรือเปรียบเทียบ ซึ่งอาจสร้างแรงต้านและทำให้นักเรียนกลุ่มเสี่ยงปิดกั้นตัวเอง ควรเรียนรู้ทักษะ Empathy และ Active Listening เพิ่มเติม";
    }
    
    document.getElementById('result-level').textContent = levelTitle;
    document.getElementById('result-desc').textContent = levelDesc;
    
    renderChart();
    renderFeedback();
}

function renderChart() {
    const ctx = document.getElementById('skillRadarChart').getContext('2d');
    
    // Destroy previous chart if exists
    if (radarChartInstance) {
        radarChartInstance.destroy();
    }
    
    // Max per skill is 18 scenes * 2.5 = 45
    const maxSkillScore = 45;
    
    radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['EMP (ความเห็นอกเห็นใจ)', 'EXP (การสำรวจ)', 'REF (สะท้อนอารมณ์)', 'POW (เสริมพลัง)'],
            datasets: [{
                label: 'คะแนนทักษะของคุณ',
                data: [totalScores.EMP, totalScores.EXP, totalScores.REF, totalScores.POW],
                backgroundColor: 'rgba(14, 165, 233, 0.2)',
                borderColor: 'rgba(14, 165, 233, 1)',
                pointBackgroundColor: 'rgba(14, 165, 233, 1)',
                borderWidth: 2
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
                    grid: { color: 'rgba(0, 0, 0, 0.1)' },
                    pointLabels: {
                        font: { family: "'Sarabun', sans-serif", size: 14, weight: 'bold' },
                        color: '#334155'
                    },
                    ticks: {
                        beginAtZero: true,
                        max: maxSkillScore,
                        stepSize: 15,
                        display: false
                    }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function renderFeedback() {
    const feedbackSection = document.getElementById('feedback-section');
    feedbackSection.innerHTML = '';
    
    // Find lowest score
    let minSkill = 'EMP';
    let minScore = totalScores.EMP;
    
    if (totalScores.EXP < minScore) { minSkill = 'EXP'; minScore = totalScores.EXP; }
    if (totalScores.REF < minScore) { minSkill = 'REF'; minScore = totalScores.REF; }
    if (totalScores.POW < minScore) { minSkill = 'POW'; minScore = totalScores.POW; }
    
    const maxSkillScore = 45;
    
    // If all skills are maxed out, no negative feedback
    if (minScore >= maxSkillScore * 0.9) {
        feedbackSection.style.borderLeftColor = '#10b981'; // Green
        feedbackSection.style.backgroundColor = '#ecfdf5';
        feedbackSection.innerHTML = `
            <h4 style="color: #047857;">ยอดเยี่ยมไร้ที่ติ!</h4>
            <p style="color: #065f46;">ทักษะของคุณสมดุลและอยู่ในระดับสูงสุดในทุกด้าน คุณสามารถเป็น Mentor ช่วยเหลือเพื่อนครูคนอื่นได้เลย</p>
        `;
        return;
    }
    
    // Reset to warning colors
    feedbackSection.style.borderLeftColor = '#fbbf24';
    feedbackSection.style.backgroundColor = '#fffbeb';
    
    let title = "";
    let desc = "";
    
    if (minSkill === 'EMP') {
        title = "จุดที่ควรพัฒนา: ความเห็นอกเห็นใจ (Empathy)";
        desc = "คุณอาจจะโฟกัสที่การแก้ปัญหา หรือรักษากฎกติกามากเกินไป จนลืมให้พื้นที่ปลอดภัยแก่นักศึกษา ลองฝึก 'ฟังอย่างไม่ตัดสิน' เพื่อเข้าใจที่มาของพฤติกรรมให้มากขึ้น";
    } else if (minSkill === 'EXP') {
        title = "จุดที่ควรพัฒนา: การใช้คำถามสำรวจ (Exploration)";
        desc = "คุณอาจจะด่วนสรุป หรือให้คำแนะนำเร็วเกินไป ลองฝึกตั้ง 'คำถามปลายเปิด' (เช่น เกิดอะไรขึ้น? ทำไมถึงคิดเช่นนั้น?) เพื่อดึงข้อมูลเชิงลึกจากเด็กก่อนเสมอ";
    } else if (minSkill === 'REF') {
        title = "จุดที่ควรพัฒนา: การสะท้อนความรู้สึก (Reflection)";
        desc = "คุณอาจมองข้ามอารมณ์ความรู้สึกของเด็ก ฝึกทักษะการ 'สะท้อนอารมณ์' (เช่น ดูเหมือนเธอกำลังกังวลเรื่อง...) เพื่อให้เด็กรู้สึกว่ามีคนเข้าใจเขาจริงๆ";
    } else if (minSkill === 'POW') {
        title = "จุดที่ควรพัฒนา: การเสริมพลัง (Empowerment)";
        desc = "คุณอาจจะเผลอแก้ปัญหาแทนเด็กทุกอย่าง ลองเปลี่ยนจากการบอกวิธีแก้ปัญหา เป็นการ 'ชวนคิด' หรือถามว่า 'แล้วเราจะจัดการเรื่องนี้อย่างไรดี?' เพื่อให้เด็กสร้างพลังในตัวเอง (Resilience)";
    }
    
    feedbackSection.innerHTML = `
        <h4 style="color: #b45309;">💡 ${title}</h4>
        <p style="color: #78350f;">${desc}</p>
    `;
}

function resetSim() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}
