const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    // 1. Translations Table
    db.run(`CREATE TABLE IF NOT EXISTS translations (
        key TEXT PRIMARY KEY,
        en TEXT,
        hi TEXT,
        kn TEXT
    )`);

    const translationsData = [
        ['navHome', 'Home', 'होम', 'ಮುಖಪುಟ'],
        ['navServices', 'Services', 'सेवाएं', 'ಸೇವೆಗಳು'],
        ['navWhy', 'Why SevaRural', 'सेवारूरल क्यों', 'ಏಕೆ ಈ ಪೋರ್ಟಲ್'],
        ['heroTitle', 'Empowering Rural India with <span>Digital Safety</span>', 'ग्रामीण भारत को <span>डिजिटल सुरक्षा</span> के साथ सशक्त बनाना', 'ಗ್ರಾಮೀಣ ಭಾರತವನ್ನು <span>ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ</span>ಯೊಂದಿಗೆ ಸಬಲೀಕರಣಗೊಳಿಸುವುದು'],
        ['heroDesc', 'Apply for government cards securely. Find official portals, avoid fake agents, and follow simple step-by-step guides.', 'सरकारी कार्ड के लिए सुरक्षित रूप से आवेदन करें। आधिकारिक पोर्टल खोजें, नकली एजेंटों से बचें और सरल चरणों का पालन करें।', 'ಸರ್ಕಾರಿ ಕಾರ್ಡ್‌ಗಳಿಗಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಹುಡುಕಿ, ನಕಲಿ ಏಜೆಂಟ್‌ಗಳಿಂದ ದೂರವಿರಿ.'],
        ['heroBtn', 'Get Started', 'शुरू करें', 'ಪ್ರಾರಂಭಿಸಿ'],
        ['sectionHeader', 'Government Cards', 'सरकारी कार्ड', 'ಸರ್ಕಾರಿ ಕಾರ್ಡ್‌ಗಳು'],
        ['whyTitle', 'Why SevaRural is Best for You', 'सेवारूरल आपके लिए सबसे अच्छा क्यों है', 'ಸೇವಾರೂರಲ್ ನಿಮಗೆ ಏಕೆ ಉತ್ತಮವಾಗಿದೆ'],
        ['feat1h', 'Zero Fraud Guarantee', 'जीरो फ्रॉड गारंटी', 'ಶೂನ್ಯ ವಂಚನೆ ಗ್ಯಾರಂಟಿ'],
        ['feat1p', 'We only link to websites ending in .gov.in or .nic.in.', 'हम केवल .gov.in या .nic.in वाली वेबसाइटों के लिंक देते हैं।', 'ನಾವು .gov.in ಅಥವಾ .nic.in ಗೆ ಕೊನೆಗೊಳ್ಳುವ ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳನ್ನು ಮಾತ್ರ ನೀಡುತ್ತೇವೆ.'],
        ['feat2h', 'Rural Friendly', 'ग्रामीणों के अनुकूल', 'ಗ್ರಾಮೀಣ ಸ್ನೇಹಿ'],
        ['feat2p', 'Designed with simple language and clear images for everyone.', 'हर किसी के लिए सरल भाषा और स्पष्ट चित्रों के साथ डिज़ाइन किया गया।', 'ಎಲ್ಲರಿಗೂ ಅರ್ಥವಾಗುವಂತೆ ಸರಳ ಭಾಷೆ ಮತ್ತು ಸ್ಪಷ್ಟ ಚಿತ್ರಗಳೊಂದಿಗೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.'],
        ['feat3h', 'Latest Alerts', 'नवीनतम अलर्ट', 'ಇತ್ತೀಚಿನ ಎಚ್ಚರಿಕೆಗಳು'],
        ['feat3p', 'Real-time warnings about new fake websites targeting villagers.', 'ग्रामीणों को निशाना बनाने वाली नई नकली वेबसाइटों के बारे में रीयल-टाइम चेतावनी।', 'ವಂಚನೆಯ ವೆಬ್‌ಸೈಟ್‌ಗಳ ಬಗ್ಗೆ ನೈಜ-ಸಮಯದ ಎಚ್ಚರಿಕೆಗಳು.'],
        ['labelTrusted', 'Trusted Portals (Point-wise)', 'विश्वसनीय पोर्टल (बिंदुवार)', 'ನಂಬಿಕಸ್ತ ಪೋರ್ಟಲ್‌ಗಳು (ಅಂಶವಾರು)'],
        ['labelRisk', 'Risky Platforms (Avoid These)', 'जोखिम भरे प्लेटफॉर्म (इनसे बचें)', 'ಅಪಾಯಕಾರಿ ವೇದಿಕೆಗಳು (ಇವುಗಳನ್ನು ತಪ್ಪಿಸಿ)'],
        ['labelSteps', 'Application Journey Steps', 'आवेदन यात्रा के चरण', 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು'],
        ['btnLearn', 'Learn More', 'और जानें', 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ']
    ];

    const stmtTrans = db.prepare('INSERT OR REPLACE INTO translations VALUES (?, ?, ?, ?)');
    translationsData.forEach(row => stmtTrans.run(row));
    stmtTrans.finalize();

    // 2. Cards Table
    db.run(`CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY,
        color TEXT,
        icon TEXT,
        img TEXT,
        name_en TEXT,
        name_hi TEXT,
        name_kn TEXT
    )`);

    // 3. Card Information Details
    db.run(`CREATE TABLE IF NOT EXISTS card_details (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        card_id TEXT,
        category TEXT,
        text_en TEXT,
        text_hi TEXT,
        text_kn TEXT,
        FOREIGN KEY(card_id) REFERENCES cards(id)
    )`);

    // Only seed cards if empty to avoid duplicating details
    db.get("SELECT count(*) as count FROM cards", (err, row) => {
        if (!err && row.count === 0) {
            seedCards();
        } else {
            console.log("Database initialized (cards already exist).");
        }
    });

    function seedCards() {
        const cardData = [
            { 
                id: 'aadhar', color: 'var(--aadhaar-blue)', icon: 'fa-fingerprint', img: 'https://th.bing.com/th/id/OIP.aE_MLlRkMd_NLcZAsKVAVQHaD2',
                name: { en: "Aadhaar Card", hi: "आधार कार्ड", kn: "ಆಧಾರ್ ಕಾರ್ಡ್" },
                trusted: { en: ["UIDAI: https://uidai.gov.in", "DigiLocker: https://digilocker.gov.in", "Income Tax Portal", "NPCI"], hi: ["UIDAI पोर्टल", "डिजिलॉकर", "आयकर पोर्टल", "NPCI"], kn: ["UIDAI ಪೋರ್ಟಲ್", "ಡಿಜಿಲಾಕರ್", "ಆದಾಯ ತೆರಿಗೆ ಪೋರ್ಟಲ್", "NPCI"] },
                risk: { en: ["SMS/WhatsApp links (uidai-verify.in)", "RBI-unregistered Loan apps", "Cyber cafes keeping copies"], hi: ["SMS/व्हाट्सएप लिंक", "गैर-पंजीकृत लोन ऐप", "कॉपी रखने वाले साइबर कैफे"], kn: ["SMS ಲಿಂಕ್‌ಗಳು", "ನೋಂದಣಿಯಾಗದ ಲೋನ್ ಆ್ಯಪ್‌ಗಳು", "ಸೈಬರ್ ಕೆಫೆ ಪ್ರತಿಗಳು"] },
                steps: { en: ["Visit Enrollment Center", "Fill Form", "Provide ID/Address proof", "Submit Biometrics", "Collect Ack slip"], hi: ["नामांकन केंद्र पर जाएं", "फॉर्म भरें", "आईडी/पता प्रमाण दें", "बायोमेट्रिक दें", "पावती पर्ची लें"], kn: ["ನೋಂದಣಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ", "ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ", "ದಾಖಲೆ ನೀಡಿ", "ಬಯೋಮೆಟ್ರಿಕ್ಸ್", "ರಶೀದಿ ಪಡೆಯಿರಿ"] }
            },
            { 
                id: 'ahar', color: 'var(--green)', icon: 'fa-utensils', img:'ahar.jpg',
                name: { en: "Ahara Card", hi: "आहारा कार्ड", kn: "ಆಹಾರ ಕಾರ್ಡ್" },
                trusted: { en: ["nfsa.gov.in", "ahara.kar.nic.in", "Fair Price Shops ePoS"], hi: ["nfsa.gov.in", "राज्य आहारा पोर्टल", "उचित मूल्य की दुकानें"], kn: ["nfsa.gov.in", "ahara.kar.nic.in", "ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಗಳು"] },
                risk: { en: ["Landlord verification for other purposes", "Fake sites like rationcardonlinehelp.com"], hi: ["अन्य उद्देश्यों के लिए मकान मालिक सत्यापन", "नकली राशन कार्ड वेबसाइटें"], kn: ["ಇತರ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮನೆಮಾಲೀಕರ ಪರಿಶೀಲನೆ", "ನಕಲಿ ರೇಷನ್ ಕಾರ್ಡ್ ಸೈಟ್‌ಗಳು"] },
                steps: { en: ["Visit state food portal", "Check eligibility", "Fill application", "Submit at ration office", "Track status"], hi: ["राज्य खाद्य पोर्टल पर जाएं", "पात्रता जांचें", "आवेदन भरें", "राशन कार्यालय में जमा करें", "ट्रैक करें"], kn: ["ರಾಜ್ಯ ಆಹಾರ ಪೋರ್ಟಲ್ ಭೇಟಿ", "ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ", "ಅರ್ಜಿ ಭರ್ತಿ", "ಕಚೇರಿಗೆ ಸಲ್ಲಿಸಿ", "ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ"] }
            },
            { 
                id: 'ration', color: 'var(--ration-green)', icon: 'fa-shopping-basket', img: 'https://th.bing.com/th/id/OIP.ppdvVlBps6Stw4oylSdiJQHaE8',
                name: { en: "Ration Card", hi: "राशन कार्ड", kn: "ರೇಷನ್ ಕಾರ್ಡ್" },
                trusted: { en: ["NFSA Portal", "ahara.kar.nic.in", "DigiLocker"], hi: ["NFSA पोर्टल", "राज्य पोर्टल", "डिजिलॉकर"], kn: ["NFSA ಪೋರ್ಟಲ್", "ರಾಜ್ಯ ಪೋರ್ಟಲ್", "ಡಿಜಿಲಾಕರ್"] },
                risk: { en: ["WhatsApp group links", "Agents demanding cash", "Unverified apps asking OTP"], hi: ["व्हाट्सएप ग्रुप लिंक", "पैसे मांगने वाले एजेंट", "OTP मांगने वाले ऐप"], kn: ["ವಾಟ್ಸಾಪ್ ಲಿಂಕ್‌ಗಳು", "ಹಣ ಕೇಳುವ ಏಜೆಂಟ್‌ಗಳು", "OTP ಕೇಳುವ ಆ್ಯಪ್‌ಗಳು"] },
                steps: { en: ["Register mobile", "Fill family details", "Upload Aadhaar/Income proof", "Biometric verification", "Download e-card"], hi: ["मोबाइल रजिस्टर करें", "परिवार विवरण भरें", "प्रमाण अपलोड करें", "बायोमेट्रिक सत्यापन", "ई-कार्ड डाउनलोड करें"], kn: ["ಮೊಬೈಲ್ ನೋಂದಣಿ", "ಕುಟುಂಬದ ವಿವರ", "ದಾಖಲೆ ಅಪ್‌ಲೋಡ್", "ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ", "ಇ-ಕಾರ್ಡ್ ಪಡೆಯಿರಿ"] }
            },
            { 
                id: 'pan', color: 'var(--pan-gold)', icon: 'fa-id-card', img: 'https://english.cdn.zeenews.com/sites/default/files/2024/12/02/1595552-pan-card-2.jpg',
                name: { en: "PAN Card", hi: "पैन कार्ड", kn: "ಪ್ಯಾನ್ ಕಾರ್ಡ್" },
                trusted: { en: ["NSDL: nsdl.com", "UTIITSL", "Income Tax Portal"], hi: ["NSDL पोर्टल", "UTIITSL", "आयकर पोर्टल"], kn: ["NSDL ಪೋರ್ಟಲ್", "UTIITSL", "ಆದಾಯ ತೆರಿಗೆ ಪೋರ್ಟಲ್"] },
                risk: { en: ["Job sites asking PAN uploads", "Loan apps like MoneyFast", "Bank agent claims on WhatsApp"], hi: ["पैन मांगने वाली जॉब साइट्स", "फर्जी लोन ऐप", "व्हाट्सएप पर बैंक एजेंट का दावा"], kn: ["ಪ್ಯಾನ್ ಕೇಳುವ ಉದ್ಯೋಗ ಸೈಟ್‌ಗಳು", "ನಕಲಿ ಲೋನ್ ಆ್ಯಪ್‌ಗಳು", "ಬ್ಯಾಂಕ್ ಏಜೆಂಟ್ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ಮೆಸೇಜ್"] },
                steps: { en: ["Visit NSDL/UTI portal", "Select Form 49A", "Fill details", "Upload proofs", "Pay fee", "Receive PAN"], hi: ["NSDL/UTI पोर्टल पर जाएं", "फॉर्म 49A चुनें", "विवरण भरें", "प्रमाण अपलोड करें", "शुल्क भरें", "पैन प्राप्त करें"], kn: ["NSDL/UTI ಪೋರ್ಟಲ್ ಭೇಟಿ", "ವಿವರ ಭರ್ತಿ", "ದಾಖಲೆ ಸಲ್ಲಿಸಿ", "ಶುಲ್ಕ ಪಾವತಿ", "ಪ್ಯಾನ್ ಪಡೆಯಿರಿ"] }
            },
            { 
                id: 'passport', color: 'var(--passport-navy)', icon: 'fa-passport', img: 'https://th.bing.com/th/id/OIP.gB-gdr-iijBlu--ZhZHgOwHaFA?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
                name: { en: "Passport", hi: "पासपोर्ट", kn: "ಪಾಸ್ಪೋರ್ಟ್" },
                trusted: { en: ["passportindia.gov.in", "MEA Consular Services", "DigiLocker"], hi: ["पासपोर्ट सेवा पोर्टल", "MEA सेवाएं", "डिजिलॉकर"], kn: ["ಪಾಸ್ಪೋರ್ಟ್ ಸೇವಾ ಪೋರ್ಟಲ್", "MEA ಸೇವೆಗಳು", "ಡಿಜಿಲಾಕರ್"] },
                risk: { en: ["passportapply.co.in (Fake)", "Hotels retaining copies", "Unprotected scans"], hi: ["नकली पासपोर्ट साइट्स", "होटल में कॉपी छोड़ना", "बिना पासवर्ड के स्कैन"], kn: ["ನಕಲಿ ಪಾಸ್ಪೋರ್ಟ್ ಸೈಟ್‌ಗಳು", "ಹೋಟೆಲ್‌ಗಳಲ್ಲಿ ಪ್ರತಿಗಳನ್ನು ಬಿಡುವುದು", "ರಕ್ಷಣೆ ಇಲ್ಲದ ಪ್ರತಿಗಳು"] },
                steps: { en: ["Register on portal", "Fill form", "Pay fee", "Visit PSK with originals", "Police checks", "Dispatch"], hi: ["पोर्टल पर रजिस्टर करें", "फॉर्म भरें", "शुल्क भरें", "PSK जाएं", "पुलिस सत्यापन", "डिस्पैच"], kn: ["ನೋಂದಣಿ", "ಫಾರ್ಮ್ ಭರ್ತಿ", "ಶುಲ್ಕ ಪಾವತಿ", "PSK ಭೇಟಿ", "ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ", "ರವಾನೆ"] }
            },
            { 
                id: 'voter', color: 'var(--voter-blue)', icon: 'fa-vote-yea', img: 'https://img.freepik.com/premium-photo/asian-woman-holding-vote-sign-watercolor-illustration-asian-female-voter-civic-engagement-diversity-democracy-concept-election-related-visuals-voter-outreach-campaigns_981050-8857.jpg',
                name: { en: "Voter ID", hi: "वोटर आईडी", kn: "ಮತದಾರರ ಚೀಟಿ" },
                trusted: { en: ["nvsp.in", "Election Commission", "Voter Helpline App"], hi: ["nvsp.in", "चुनाव आयोग", "वोटर हेल्पलाइन ऐप"], kn: ["nvsp.in", "ಚುನಾವಣಾ ಆಯೋಗ", "ಮತದಾರರ ಸಹಾಯವಾಣಿ"] },
                risk: { en: ["newvoteridapply.in (Fake)", "Tea stall collections", "Voter ID selfies on social media"], hi: ["नकली वोटर आईडी साइट्स", "चाय की दुकान पर फोटोकॉपी देना", "सोशल मीडिया पर सेल्फी डालना"], kn: ["ನಕಲಿ ವೋಟರ್ ಐಡಿ ಸೈಟ್‌ಗಳು", "ಟೀ ಅಂಗಡಿಗಳಲ್ಲಿ ಪ್ರತಿ ನೀಡುವುದು", "ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಪೋಸ್ಟ್"] },
                steps: { en: ["Open NVSP", "Select Form 6", "Enter details", "Upload photo/proofs", "Track Ref ID", "Get card"], hi: ["NVSP खोलें", "फॉर्म 6 चुनें", "विवरण भरें", "फोटो/प्रमाण अपलोड करें", "ट्रैक करें", "कार्ड प्राप्त करें"], kn: ["NVSP ತೆರೆಯಿರಿ", "ಫಾರ್ಮ್ 6 ಆಯ್ಕೆ", "ವಿವರ ಭರ್ತಿ", "ದಾಖಲೆ ಅಪ್‌ಲೋಡ್", "ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ", "ಕಾರ್ಡ್ ಪಡೆಯಿರಿ"] }
            },
            { 
                id: 'abc', color: 'var(--edu-purple)', icon: 'fa-graduation-cap', img: 'https://th.bing.com/th/id/OIP.yeYxqCg7GFZCVmppbB7UugHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
                name: { en: "ABC ID", hi: "ABC आईडी", kn: "ಎಬಿಸಿ ಐಡಿ" },
                trusted: { en: ["abc.gov.in", "DigiLocker", "NAD"], hi: ["abc.gov.in", "डिजिलॉकर", "NAD"], kn: ["abc.gov.in", "ಡಿಜಿಲಾಕರ್", "NAD"] },
                risk: { en: ["Consultancy sites asking login", "Ed-tech sales calls", "LinkedIn ID uploads"], hi: ["लॉगिन मांगने वाली कंसल्टेंसी", "एड-टेक सेल्स कॉल", "लिंक्डइन पर आईडी अपलोड"], kn: ["ಲಾಗಿನ್ ಕೇಳುವ ಕನ್ಸಲ್ಟೆನ್ಸಿ", "ಎಡ್-ಟೆಕ್ ಕರೆಗಳು", "ಲಿಂಕ್ಡ್‌ಇನ್ ಅಪ್‌ಲೋಡ್"] },
                steps: { en: ["Visit abc.gov.in", "Sign in with DigiLocker", "Verify NAD details", "Link Univ ERP", "Download ID"], hi: ["abc.gov.in पर जाएं", "डिजिलॉकर से लॉगिन", "NAD विवरण जांचें", "यूनिवर्सिटी ERP लिंक करें", "आईडी डाउनलोड करें"], kn: ["abc.gov.in ಭೇಟಿ", "ಡಿಜಿಲಾಕರ್ ಲಾಗಿನ್", "NAD ವಿವರ ಪರಿಶೀಲನೆ", "ವಿವಿ ಇಆರ್‌ಪಿ ಲಿಂಕ್", "ಐಡಿ ಪಡೆಯಿರಿ"] }
            },
            { 
                id: 'pension', color: 'var(--senior-orange)', icon: 'fa-user-tie', img: 'https://th.bing.com/th/id/OIP.YrOS2pK6VscshKKTvBWZBgHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
                name: { en: "Pension", hi: "पेंशन", kn: "ಪಿಂಚಣಿ" },
                trusted: { en: ["jeevanpramaan.gov.in", "SPARSH", "EPFO"], hi: ["जीवन प्रमाण", "SPARSH", "EPFO"], kn: ["ಜೀವನ್ ಪ್ರಮಾಣ್", "ಸ್ಪರ್ಶ್", "ಇಪಿಎಫ್‌ಒ"] },
                risk: { en: ["pensionloanapply.in (Fake)", "PPO verification calls", "WhatsApp scheme groups"], hi: ["नकली पेंशन लोन साइट्स", "PPO सत्यापन कॉल", "व्हाट्सएप स्कीम ग्रुप"], kn: ["ನಕಲಿ ಪಿಂಚಣಿ ಸಾಲದ ಸೈಟ್‌ಗಳು", "PPO ಪರಿಶೀಲನಾ ಕರೆಗಳು", "ವಾಟ್ಸಾಪ್ ಗ್ರೂಪ್‌ಗಳು"] },
                steps: { en: ["Go to official portal", "Register mobile", "Biometric/OTP auth", "Enter PPO/Bank details", "Generate Certificate"], hi: ["आधिकारिक पोर्टल पर जाएं", "मोबाइल रजिस्टर करें", "बायोमेट्रिक/OTP सत्यापन", "PPO/बैंक विवरण भरें", "सर्टिफिकेट प्राप्त करें"], kn: ["ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಭೇಟಿ", "ಮೊಬೈಲ್ ನೋಂದಣಿ", "ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ", "PPO ವಿವರ ಸಲ್ಲಿಸಿ", "ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ"] }
            }
        ];

        const stmtCards = db.prepare('INSERT INTO cards (id, color, icon, img, name_en, name_hi, name_kn) VALUES (?, ?, ?, ?, ?, ?, ?)');
        const stmtDetails = db.prepare('INSERT INTO card_details (card_id, category, text_en, text_hi, text_kn) VALUES (?, ?, ?, ?, ?)');

        cardData.forEach(c => {
            stmtCards.run([c.id, c.color, c.icon, c.img, c.name.en, c.name.hi, c.name.kn]);
            
            // Insert Trusted
            for (let i = 0; i < Math.max(c.trusted.en.length, c.trusted.hi.length, c.trusted.kn.length); i++) {
                stmtDetails.run([c.id, 'trusted', c.trusted.en[i] || '', c.trusted.hi[i] || '', c.trusted.kn[i] || '']);
            }
            // Insert Risk
            for (let i = 0; i < Math.max(c.risk.en.length, c.risk.hi.length, c.risk.kn.length); i++) {
                stmtDetails.run([c.id, 'risk', c.risk.en[i] || '', c.risk.hi[i] || '', c.risk.kn[i] || '']);
            }
            // Insert Steps
            for (let i = 0; i < Math.max(c.steps.en.length, c.steps.hi.length, c.steps.kn.length); i++) {
                stmtDetails.run([c.id, 'steps', c.steps.en[i] || '', c.steps.hi[i] || '', c.steps.kn[i] || '']);
            }
        });

        stmtCards.finalize();
        stmtDetails.finalize();
        console.log("Database initialized successfully!");
    }
});
