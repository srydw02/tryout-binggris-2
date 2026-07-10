// Database of 52 verified questions in gameplay tracking
const questionsDB = [
    {
        id: 1,
        section: "Grammar & Modality",
        q: "All grievances ______ resolved within 15 working days per company policy.",
        opts: ["may", "can", "will", "must be"],
        ans: "must be",
        isGenerated: false,
        exp: "Konteks Kalimat Pasif. Keluhan (objek) 'wajib diselesaikan'. Rumus: must be + V3 (resolved)."
    },
    {
        id: 2,
        section: "Grammar & Modality",
        q: "The HR department ______ a clear policy on remote work flexibility.",
        opts: ["has", "have", "has to", "have to"],
        ans: "has",
        isGenerated: true,
        exp: "Pola Kepemilikan Tunggal. Subjek 'The HR department' dianggap satu kesatuan tunggal (singular collective noun), maka menggunakan 'has'."
    },
    {
        id: 3,
        section: "Grammar & Modality",
        q: "______ we implement a four-day workweek to improve employee wellbeing?",
        opts: ["May", "Will", "Must", "Should"],
        ans: "Should",
        isGenerated: false,
        exp: "Nasihat/Saran Rekomendasi. Pertanyaan ini bermakna 'Haruskah kita menerapkan...' untuk memberikan masukan kesejahteraan karyawan."
    },
    {
        id: 4,
        section: "Grammar & Modality",
        q: "The social worker ______ visit the vulnerable families at least once a month.",
        opts: ["will", "must be", "can", "may be"],
        ans: "can",
        isGenerated: false,
        exp: "Konteks Kemampuan/Peluang. Pekerja sosial tersebut 'bisa/mampu' mengunjungi keluarga rentan sebulan sekali."
    },
    {
        id: 5,
        section: "Grammar & Modality",
        q: "The organization ______ not ______ the community's expectations in the last survey.",
        opts: ["has / met", "have / met", "have / meet", "has / meet"],
        ans: "has / met",
        isGenerated: false,
        exp: "Present Perfect Tense. Subjek tunggal 'The organization' menggunakan 'has not' diikuti kata kerja bentuk ketiga 'met' (V3 dari meet)."
    },
    {
        id: 6,
        section: "Grammar & Modality",
        q: "______ I have access to the employee engagement survey results?",
        opts: ["Must", "Will", "Should", "May"],
        ans: "May",
        isGenerated: false,
        exp: "Izin Formal (Asking Permission). 'May I' adalah cara paling sopan dan resmi untuk menanyakan akses data survei."
    },
    {
        id: 7,
        section: "Grammar & Modality",
        q: "The project sponsor ______ approve the final budget before the next phase.",
        opts: ["has to", "have to", "has", "have"],
        ans: "has to",
        isGenerated: true,
        exp: "Kewajiban Eksternal (External Obligation). Subjek tunggal 'The project sponsor' membutuhkan kata kerja 'has to' (harus) untuk menyetujui anggaran sebelum melangkah ke fase berikutnya."
    },
    {
        id: 8,
        section: "Grammar & Modality",
        q: "The new anti-harassment policy ______ communicated to every department.",
        opts: ["may", "can", "will", "should be"],
        ans: "should be",
        isGenerated: false,
        exp: "Nasihat Pasif (Passive Advice). Kebijakan baru 'sebaiknya dikomunikasikan'. Rumus: should + be + V3."
    },
    {
        id: 9,
        section: "Grammar & Modality",
        q: "Toxic workplace behaviors ______ eliminated through clear code of conduct.",
        opts: ["will", "may", "should be", "can"],
        ans: "should be",
        isGenerated: false,
        exp: "Rekomendasi Pasif. Perilaku beracun 'sebaiknya dieliminasi' (should be eliminated)."
    },
    {
        id: 10,
        section: "Grammar & Modality",
        q: "Every social worker ______ complete 40 hours of continuing education annually.",
        opts: ["have", "has", "have to", "has to"],
        ans: "has to",
        isGenerated: false,
        exp: "Kewajiban Subjek Tunggal. Kata 'Every...' selalu dianggap tunggal, sehingga mewajibkan penggunaan 'has to' (harus/wajib)."
    },
    {
        id: 11,
        section: "Grammar & Modality",
        q: "The new diversity policy ______ to all staff during the next town hall meeting.",
        opts: ["should explain", "should be explained", "will explain", "may explain"],
        ans: "should be explained",
        isGenerated: false,
        exp: "Kalimat Pasif. Kebijakan keberagaman (benda mati) 'sebaiknya dijelaskan' kepada staf. Rumus: should + be + V3 (explained)."
    },
    {
        id: 12,
        section: "Grammar & Modality",
        q: "The gender pay gap ______ closed through pay equity audits.",
        opts: ["will", "can", "may", "should be"],
        ans: "should be",
        isGenerated: false,
        exp: "Saran Pasif. Kesenjangan upah gender 'sebaiknya ditutup'. Rumus: should + be + V3 (closed)."
    },
    {
        id: 13,
        section: "Grammar & Modality",
        q: "With adequate funding, the shelter ______ accommodate 50 more homeless families.",
        opts: ["may be", "should", "must be", "can"],
        ans: "can",
        isGenerated: false,
        exp: "Konteks Kemampuan (Capability). Dengan dana yang memadai, penampungan itu 'bisa/mampu' menampung lebih banyak keluarga."
    },
    {
        id: 14,
        section: "Grammar & Modality",
        q: "The CEO ______ resign if the ethics investigation finds misconduct.",
        opts: ["can", "must", "may (possibility)", "will"],
        ans: "must",
        isGenerated: false,
        exp: "Kewajiban Aturan Keras (Strong Obligation). CEO 'wajib' mundur jika terbukti melanggar kode etik."
    },
    {
        id: 15,
        section: "Grammar & Modality",
        q: "The employee assistance program ______ a dedicated counselor for stress management.",
        opts: ["have", "have to", "has", "has to"],
        ans: "has",
        isGenerated: false,
        exp: "Kepemilikan Tunggal. Program bantuan karyawan (singular) 'memiliki' (has) seorang konselor stress."
    },
    {
        id: 16,
        section: "Grammar & Modality",
        q: "Performance reviews ______ fairly across all departments to avoid favoritism.",
        opts: ["will conduct", "should be conducted", "should conduct", "may conduct"],
        ans: "should be conducted",
        isGenerated: false,
        exp: "Rekomendasi Moral Pasif. Evaluasi kinerja 'sebaiknya dilaksanakan' secara adil demi menghindari favoritisme."
    },
    {
        id: 17,
        section: "Passage A: Security Notice",
        passageId: "PassageA",
        passage: "Effective immediately, all employees and visitors must present a valid photo identification card at the main security desk before entering the building. This new measure replaces the previous system, which only required a signature in the visitor log. The change comes after a recent security audit recommended stricter access control. In addition, all after-hours access (after 7:00 PM and on weekends) now requires prior approval from a department head. Employees who expect to work late should submit a request form to their supervisor by 3:00 PM on the same day. Contractors and delivery personnel must be escorted by an employee at all times while inside the building. We appreciate your cooperation in keeping our workplace safe and secure. If you have any questions, please contact the Facilities Management Office at extension 4550.",
        q: "According to the notice, when must an employee submit a request to work late?",
        opts: ["By 3:00 PM on the same day", "One day in advance", "One week in advance", "By 7:00 PM on the same day"],
        ans: "By 3:00 PM on the same day",
        isGenerated: false,
        exp: "Ditemukan pada pertengahan teks notice: '...submit a request form to their supervisor by 3:00 PM on the same day.'"
    },
    {
        id: 18,
        section: "Grammar & Modality",
        q: "Workplace burnout ______ prevented with better work-life balance initiatives.",
        opts: ["may be", "will be", "can be", "must be"],
        ans: "can be",
        isGenerated: false,
        exp: "Kemungkinan/Kemampuan Pasif. Kejenuhan kerja 'bisa/dapat dicegah' melalui inisiatif keseimbangan hidup."
    },
    {
        id: 19,
        section: "Grammar & Modality",
        q: "The ethics committee ______ review all cases of alleged misconduct impartially.",
        opts: ["must", "may", "can", "will"],
        ans: "must",
        isGenerated: false,
        exp: "Kewajiban Konstitusi Lembaga. Komite etik 'wajib' memeriksa kasus dugaan pelanggaran secara adil."
    },
    {
        id: 20,
        section: "Passage B: Co-working Spaces Article",
        passageId: "PassageB",
        passage: "Over the past five years, co-working spaces have transformed the way freelancers, startups, and even large corporations approach office work. These shared environments offer flexible memberships, high-speed internet, meeting rooms, and a sense of community that traditional offices often lack. According to a recent industry report, the number of co-working spaces worldwide has doubled since 2020, with Asia and Europe showing the fastest growth. Many professionals are attracted to the lower costs and networking opportunities these spaces provide. In addition, companies are using co-working spaces to test new markets without committing to long-term leases. However, critics point out that co-working spaces can be noisy and distracting, and they lack the privacy needed for confidential work. Despite these drawbacks, the trend shows no signs of slowing down. Experts predict that by 2030, nearly 30% of all office space will be flexible.",
        q: "According to the article, which regions show the fastest growth in co-working spaces?",
        opts: ["The Middle East and Antarctica", "North America and Africa", "Asia and Europe", "South America and Australia"],
        ans: "Asia and Europe",
        isGenerated: false,
        exp: "Tertera jelas di pertengahan teks: '...with Asia and Europe showing the fastest growth.'"
    },
    {
        id: 21,
        section: "Grammar & Modality",
        q: "The HR director ______ not attend the labor union meeting due to a scheduling conflict.",
        opts: ["must", "can", "will", "may"],
        ans: "can",
        isGenerated: false,
        exp: "Ketidakmampuan Situasional (Inability). Direktur HR 'tidak bisa' menghadiri rapat serikat pekerja karena bentrok jadwal."
    },
    {
        id: 22,
        section: "Passage A: Security Notice",
        passageId: "PassageA",
        passage: "Effective immediately, all employees and visitors must present a valid photo identification card at the main security desk before entering the building. This new measure replaces the previous system, which only required a signature in the visitor log. The change comes after a recent security audit recommended stricter access control. In addition, all after-hours access (after 7:00 PM and on weekends) now requires prior approval from a department head. Employees who expect to work late should submit a request form to their supervisor by 3:00 PM on the same day. Contractors and delivery personnel must be escorted by an employee at all times while inside the building. We appreciate your cooperation in keeping our workplace safe and secure. If you have any questions, please contact the Facilities Management Office at extension 4550.",
        q: "What is the main purpose of this notice?",
        opts: ["To introduce a new employee benefit", "To change the building's opening hours", "To advertise a security audit service", "To announce a new security policy"],
        ans: "To announce a new security policy",
        isGenerated: false,
        exp: "Tujuan utama surat pemberitahuan tersebut adalah untuk mengumumkan kebijakan keamanan baru (kartu identitas foto wajib)."
    },
    {
        id: 23,
        section: "Passage A: Security Notice",
        passageId: "PassageA",
        passage: "Effective immediately, all employees and visitors must present a valid photo identification card at the main security desk before entering the building. This new measure replaces the previous system, which only required a signature in the visitor log. The change comes after a recent security audit recommended stricter access control. In addition, all after-hours access (after 7:00 PM and on weekends) now requires prior approval from a department head. Employees who expect to work late should submit a request form to their supervisor by 3:00 PM on the same day. Contractors and delivery personnel must be escorted by an employee at all times while inside the building. We appreciate your cooperation in keeping our workplace safe and secure. If you have any questions, please contact the Facilities Management Office at extension 4550.",
        q: "Who must be accompanied by an employee inside the building?",
        opts: ["Contractors and delivery personnel", "All visitors after 7:00 PM", "Department heads", "Security desk officers"],
        ans: "Contractors and delivery personnel",
        isGenerated: false,
        exp: "Ditemukan pada kalimat: 'Contractors and delivery personnel must be escorted by an employee at all times...'"
    },
    {
        id: 24,
        section: "Grammar & Modality",
        q: "If public trust declines, the organization ______ a transparency campaign.",
        opts: ["could launch", "must launch", "may launch", "would launch"],
        ans: "must launch",
        isGenerated: false,
        exp: "Conditional Type 1 (If + Present Tense 'declines') yang menyatakan tindakan wajib di masa depan: 'must launch'."
    },
    {
        id: 25,
        section: "Grammar & Modality",
        q: "Community feedback ______ incorporated into the urban development plan.",
        opts: ["can", "will being", "must be", "may is"],
        ans: "must be",
        isGenerated: false,
        exp: "Rekomendasi Pasif. Perilaku beracun 'sebaiknya dieliminasi' (should be eliminated)."
    },
    {
        id: 26,
        section: "Grammar & Modality",
        q: "A good manager ______ listen actively to employees' concerns before making decisions.",
        opts: ["will", "may", "must", "can"],
        ans: "must",
        isGenerated: false,
        exp: "Kewajiban Utama (Obligation). Manajer yang baik 'harus' mendengarkan suara bawahannya."
    },
    {
        id: 27,
        section: "Passage B: Co-working Spaces Article",
        passageId: "PassageB",
        passage: "Over the past five years, co-working spaces have transformed the way freelancers, startups, and even large corporations approach office work. These shared environments offer flexible memberships, high-speed internet, meeting rooms, and a sense of community that traditional offices often lack. According to a recent industry report, the number of co-working spaces worldwide has doubled since 2020, with Asia and Europe showing the fastest growth. Many professionals are attracted to the lower costs and networking opportunities these spaces provide. In addition, companies are using co-working spaces to test new markets without committing to long-term leases. However, critics point out that co-working spaces can be noisy and distracting, and they lack the privacy needed for confidential work. Despite these drawbacks, the trend shows no signs of slowing down. Experts predict that by 2030, nearly 30% of all office space will be flexible.",
        q: "What percentage of office space is predicted to be flexible by 2030?",
        opts: ["40%", "20%", "30%", "10%"],
        ans: "30%",
        isGenerated: false,
        exp: "Berdasarkan kalimat penutup artikel: '...predict that by 2030, nearly 30% of all office space will be flexible.'"
    },
    {
        id: 28,
        section: "Grammar & Modality",
        q: "Social inequality ______ through progressive taxation and better public services.",
        opts: ["must be addressed", "may address", "will address", "can address"],
        ans: "must be addressed",
        isGenerated: false,
        exp: "Kalimat Pasif. Kesenjangan sosial (benda mati) 'wajib ditangani'. Rumus: must + be + V3 (addressed)."
    },
    {
        id: 29,
        section: "Grammar & Modality",
        q: "Managers ______ provide constructive feedback rather than criticism.",
        opts: ["may", "can be", "must be", "should"],
        ans: "should",
        isGenerated: false,
        exp: "Saran Profesional (Recommendation). Manajer 'sebaiknya' memberikan umpan balik membangun daripada sekedar kritikan kasar."
    },
    {
        id: 30,
        section: "Grammar & Modality",
        q: "The department heads ______ report their team's progress every two weeks.",
        opts: ["have to", "has to", "have", "has"],
        ans: "have to",
        isGenerated: true,
        exp: "Kewajiban Eksternal Jamak. Subjek 'The department heads' berbentuk jamak (plural), maka menggunakan 'have to' (harus)."
    },
    {
        id: 31,
        section: "Grammar & Modality",
        q: "______ you mediate the conflict between the sales and operations teams?",
        opts: ["Should", "Must", "Can", "May"],
        ans: "Can",
        isGenerated: false,
        exp: "Permintaan Tolong / Kemampuan (Request/Ability). 'Bisakah kamu menengahi konflik di antara kedua departemen tersebut?'"
    },
    {
        id: 32,
        section: "Passage C: Application Letter",
        passageId: "PassageC",
        passage: "December 10, 2025\n\nMs. Elena Rodriguez\nDirector of Human Resources\nSummit Financial Group\n500 Park Avenue\nNew York, NY 10022\n\nDear Ms. Rodriguez,\n\nI am writing to apply for the position of Financial Analyst, which was advertised on your company website last week. I recently completed my Master's degree in Finance from the University of Chicago, and I have over three years of internship experience at major investment banks in Chicago and London. During my internships, I developed strong skills in financial modeling, data analysis, and client presentations. I am proficient in Excel, SQL, and Bloomberg Terminal. My supervisors consistently praised my attention to detail and ability to meet tight deadlines. I am confident that my academic background and practical experience make me an excellent candidate for this role. I have attached my resume and a list of professional references. I would welcome the opportunity to discuss my qualifications with you in person. Please feel free to contact me at (212) 555-0198 or via email at j.lee@email.com. Thank you for your time and consideration.\n\nSincerely,\nJames Lee",
        q: "What position is Mr. Lee applying for?",
        opts: ["Investment Banker", "Financial Analyst", "Data Scientist", "Human Resources Director"],
        ans: "Financial Analyst",
        isGenerated: false,
        exp: "Kalimat pertama paragraf pembuka surat lamaran James Lee: 'I am writing to apply for the position of Financial Analyst...'"
    },
    {
        id: 33,
        section: "Grammar & Modality",
        q: "With proper training, we ______ reduce unconscious bias in recruitment processes.",
        opts: ["may", "can", "must", "should"],
        ans: "can",
        isGenerated: false,
        exp: "Konteks Kemampuan (Ability). Dengan pelatihan yang benar, kita 'bisa/mampu' mengurangi bias secara objektif."
    },
    {
        id: 34,
        section: "Grammar & Modality",
        q: "Confidential employee feedback ______ anonymously to protect whistleblowers.",
        opts: ["may collect", "will collect", "must be collected", "can collect"],
        ans: "must be collected",
        isGenerated: false,
        exp: "Aturan Pasif Mutlak. Masukan rahasia karyawan 'wajib dikumpulkan' secara anonim. Rumus: must + be + V3 (collected)."
    },
    {
        id: 35,
        section: "Grammar & Modality",
        q: "The succession plan ______ reviewed annually to ensure leadership readiness.",
        opts: ["may be", "must be", "can", "will"],
        ans: "must be",
        isGenerated: false,
        exp: "Prosedur Pasif Wajib. Rencana suksesi kepemimpinan 'wajib diperiksa' secara berkala tiap tahun. Rumus: must + be + V3."
    },
    {
        id: 36,
        section: "Passage A: Security Notice",
        passageId: "PassageA",
        passage: "Effective immediately, all employees and visitors must present a valid photo identification card at the main security desk before entering the building. This new measure replaces the previous system, which only required a signature in the visitor log. The change comes after a recent security audit recommended stricter access control. In addition, all after-hours access (after 7:00 PM and on weekends) now requires prior approval from a department head. Employees who expect to work late should submit a request form to their supervisor by 3:00 PM on the same day. Contractors and delivery personnel must be escorted by an employee at all times while inside the building. We appreciate your cooperation in keeping our workplace safe and secure. If you have any questions, please contact the Facilities Management Office at extension 4550.",
        q: "What was required under the previous system?",
        opts: ["A photo identification card", "A signature in the visitor log", "Approval from a department head", "An escort by an employee"],
        ans: "A signature in the visitor log",
        isGenerated: false,
        exp: "Ditemukan pada baris kedua: '...replaces the previous system, which only required a signature in the visitor log.'"
    },
    {
        id: 37,
        section: "Grammar & Modality",
        q: "All donations ______ recorded transparently for public accountability.",
        opts: ["will", "must be", "may be", "can"],
        ans: "must be",
        isGenerated: false,
        exp: "Aturan Pasif Wajib. Seluruh donasi/sumbangan 'wajib dicatat' dengan transparan demi akuntabilitas publik. Rumus: must + be + V3."
    },
    {
        id: 38,
        section: "Grammar & Modality",
        q: "Every team leader ______ complete the emotional intelligence workshop by next month.",
        opts: ["must", "may", "will", "can"],
        ans: "can",
        isGenerated: false,
        exp: "Peluang & Kapabilitas. Setiap pemimpin tim 'bisa/mampu' menyelesaikan lokakarya tersebut pada bulan depan."
    },
    {
        id: 39,
        section: "Passage C: Application Letter",
        passageId: "PassageC",
        passage: "December 10, 2025\n\nMs. Elena Rodriguez\nDirector of Human Resources\nSummit Financial Group\n500 Park Avenue\nNew York, NY 10022\n\nDear Ms. Rodriguez,\n\nI am writing to apply for the position of Financial Analyst, which was advertised on your company website last week. I recently completed my Master's degree in Finance from the University of Chicago, and I have over three years of internship experience at major investment banks in Chicago and London. During my internships, I developed strong skills in financial modeling, data analysis, and client presentations. I am proficient in Excel, SQL, and Bloomberg Terminal. My supervisors consistently praised my attention to detail and ability to meet tight deadlines. I am confident that my academic background and practical experience make me an excellent candidate for this role. I have attached my resume and a list of professional references. I would welcome the opportunity to discuss my qualifications with you in person. Please feel free to contact me at (212) 555-0198 or via email at j.lee@email.com. Thank you for your time and consideration.\n\nSincerely,\nJames Lee",
        q: "What skill does Mr. Lee mention in his letter?",
        opts: ["Marketing strategy", "Human resource management", "Financial modeling", "Programming in Python"],
        ans: "Financial modeling",
        isGenerated: false,
        exp: "Tertulis di paragraf utama surat lamaran: 'During my internships, I developed strong skills in financial modeling, data analysis...'"
    },
    {
        id: 40,
        section: "Grammar & Modality",
        q: "Social media policies ______ updated regularly to reflect new digital norms.",
        opts: ["may", "can", "will", "should be"],
        ans: "should be",
        isGenerated: false,
        exp: "Rekomendasi Penyesuaian Pasif. Aturan media sosial 'sebaiknya diperbarui' secara berkala menyesuaikan perkembangan zaman."
    },
    {
        id: 41,
        section: "Passage B: Co-working Spaces Article",
        passageId: "PassageB",
        passage: "Over the past five years, co-working spaces have transformed the way freelancers, startups, and even large corporations approach office work. These shared environments offer flexible memberships, high-speed internet, meeting rooms, and a sense of community that traditional offices often lack. According to a recent industry report, the number of co-working spaces worldwide has doubled since 2020, with Asia and Europe showing the fastest growth. Many professionals are attracted to the lower costs and networking opportunities these spaces provide. In addition, companies are using co-working spaces to test new markets without committing to long-term leases. However, critics point out that co-working spaces can be noisy and distracting, and they lack the privacy needed for confidential work. Despite these drawbacks, the trend shows no signs of slowing down. Experts predict that by 2030, nearly 30% of all office space will be flexible.",
        q: "What is the main topic of the article?",
        opts: ["The future of real estate investments", "The advantages of working from home", "The growth and features of co-working spaces", "The decline of traditional offices"],
        ans: "The growth and features of co-working spaces",
        isGenerated: false,
        exp: "Secara keseluruhan, teks tersebut berfokus pada perkembangan pesat (*growth*) serta keunggulan dan tantangan (*features*) dari ruang kantor bersama (co-working spaces)."
    },
    {
        id: 42,
        section: "Grammar & Modality",
        q: "Do you think that the new intern ______ handle client communications independently?",
        opts: ["May", "Should be", "Must be", "Can"],
        ans: "Can",
        isGenerated: false,
        exp: "Konteks Kemampuan/Kompetensi. Pertanyaan ini menanyakan keahlian/kesiapan: 'Apakah anak magang tersebut bisa (can)...'"
    },
    {
        id: 43,
        section: "Grammar & Modality",
        q: "The company's CSR strategy ______ aligned with the UN Sustainable Development Goals.",
        opts: ["can", "will", "may being", "should be"],
        ans: "should be",
        isGenerated: false,
        exp: "Rekomendasi Bisnis Pasif. Strategi CSR korporasi 'sebaiknya diselaraskan' dengan SDGs PBB. Rumus: should + be + V3."
    },
    {
        id: 44,
        section: "Grammar & Modality",
        q: "______ I propose a new mentorship program for junior staff?",
        opts: ["Must", "May", "Should", "Will"],
        ans: "May",
        isGenerated: false,
        exp: "Izin Sopan (Asking Permission). Kata 'May I...' adalah ekspresi standar untuk menawarkan usul program mentoring baru dengan santun."
    },
    {
        id: 45,
        section: "Grammar & Modality",
        q: "The management team ______ already ______ the new code of ethics.",
        opts: ["have / adopted", "have / adopt", "has / adopt", "has / adopted"],
        ans: "has / adopted",
        isGenerated: false,
        exp: "Present Perfect Tense. Subjek kolektif tunggal 'The management team' dianggap satu unit tunggal -> has + V3 (adopted)."
    },
    {
        id: 46,
        section: "Grammar & Modality",
        q: "To retain top talent, we ______ offer competitive benefits and growth opportunities.",
        opts: ["may be", "can", "would have", "must be"],
        ans: "can",
        isGenerated: false,
        exp: "Konteks Kemampuan Aktif. Kita 'bisa/mampu' menawarkan benefit kompetitif untuk mempertahankan karyawan bertalenta."
    },
    {
        id: 47,
        section: "Passage C: Application Letter",
        passageId: "PassageC",
        passage: "December 10, 2025\n\nMs. Elena Rodriguez\nDirector of Human Resources\nSummit Financial Group\n500 Park Avenue\nNew York, NY 10022\n\nDear Ms. Rodriguez,\n\nI am writing to apply for the position of Financial Analyst, which was advertised on your company website last week. I recently completed my Master's degree in Finance from the University of Chicago, and I have over three years of internship experience at major investment banks in Chicago and London. During my internships, I developed strong skills in financial modeling, data analysis, and client presentations. I am proficient in Excel, SQL, and Bloomberg Terminal. My supervisors consistently praised my attention to detail and ability to meet tight deadlines. I am confident that my academic background and practical experience make me an excellent candidate for this role. I have attached my resume and a list of professional references. I would welcome the opportunity to discuss my qualifications with you in person. Please feel free to contact me at (212) 555-0198 or via email at j.lee@email.com. Thank you for your time and consideration.\n\nSincerely,\nJames Lee",
        q: "Where did Mr. Lee complete his Master's degree?",
        opts: ["University of Chicago", "Harvard University", "Stanford University", "Columbia University"],
        ans: "University of Chicago",
        isGenerated: true,
        exp: "Tertulis jelas di awal surat lamaran: 'I recently completed my Master's degree in Finance from the University of Chicago...'"
    },
    {
        id: 48,
        section: "Passage C: Application Letter",
        passageId: "PassageC",
        passage: "December 10, 2025\n\nMs. Elena Rodriguez\nDirector of Human Resources\nSummit Financial Group\n500 Park Avenue\nNew York, NY 10022\n\nDear Ms. Rodriguez,\n\nI am writing to apply for the position of Financial Analyst, which was advertised on your company website last week. I recently completed my Master's degree in Finance from the University of Chicago, and I have over three years of internship experience at major investment banks in Chicago and London. During my internships, I developed strong skills in financial modeling, data analysis, and client presentations. I am proficient in Excel, SQL, and Bloomberg Terminal. My supervisors consistently praised my attention to detail and ability to meet tight deadlines. I am confident that my academic background and practical experience make me an excellent candidate for this role. I have attached my resume and a list of professional references. I would welcome the opportunity to discuss my qualifications with you in person. Please feel free to contact me at (212) 555-0198 or via email at j.lee@email.com. Thank you for your time and consideration.\n\nSincerely,\nJames Lee",
        q: "How can Mr. Lee be contacted?",
        opts: ["Through his references", "By phone or email", "Only by phone", "Only by mail"],
        ans: "By phone or email",
        isGenerated: false,
        exp: "Tertera di akhir paragraf surat lamaran: '...contact me at (212) 555-0198 (Phone) or via email at j.lee@email.com.'"
    },
    {
        id: 49,
        section: "Grammar & Modality",
        q: "Our non-profit organizations ______ several partnerships with local schools.",
        opts: ["has to", "have to", "have", "has"],
        ans: "have",
        isGenerated: false,
        exp: "Kepemilikan Jamak. Subjek 'Our non-profit organizations' berakhiran 's' (plural), sehingga berpasangan dengan kata 'have'."
    },
    {
        id: 50,
        section: "Grammar & Modality",
        q: "The stakeholders ______ not ______ an agreement on the CSR budget yet. (present perfect)",
        opts: ["have / reach", "has / reach", "has / reached", "have / reached"],
        ans: "have / reached",
        isGenerated: false,
        exp: "Present Perfect Jamak. Subjek 'The stakeholders' berbentuk plural -> have not + V3 (reached)."
    },
    {
        id: 51,
        section: "Grammar & Modality",
        q: "The board ______ already ______ the new CEO's strategic plan.",
        opts: ["have / approve", "have / approved", "has / approve", "has / approved"],
        ans: "has / approved",
        isGenerated: false,
        exp: "Present Perfect. Lembaga direksi 'The board' dianggap kesatuan tunggal -> has + V3 (approved)."
    },
    {
        id: 52,
        section: "Passage B: Co-working Spaces Article",
        passageId: "PassageB",
        passage: "Over the past five years, co-working spaces have transformed the way freelancers, startups, and even large corporations approach office work. These shared environments offer flexible memberships, high-speed internet, meeting rooms, and a sense of community that traditional offices often lack. According to a recent industry report, the number of co-working spaces worldwide has doubled since 2020, with Asia and Europe showing the fastest growth. Many professionals are attracted to the lower costs and networking opportunities these spaces provide. In addition, companies are using co-working spaces to test new markets without committing to long-term leases. However, critics point out that co-working spaces can be noisy and distracting, and they lack the privacy needed for confidential work. Despite these drawbacks, the trend shows no signs of slowing down. Experts predict that by 2030, nearly 30% of all office space will be flexible.",
        q: "What is mentioned as a disadvantage of co-working spaces?",
        opts: ["High membership fees", "Slow internet connections", "Limited meeting room availability", "Noise and lack of privacy"],
        ans: "Noise and lack of privacy",
        isGenerated: false,
        exp: "Ditemukan di baris ketujuh paragraf dua: 'However, critics point out that co-working spaces can be noisy and distracting, and they lack the privacy needed for confidential work.'"
    }
];

let state = {
    questions: [],
    answers: {},
    isSubmitted: false,
    alreadyViewedResult: false,
    timerConfig: 0,       // Total waktu awal (detik)
    timerRemaining: 0,    // Sisa waktu
    timerEndTime: null,   // Epoch absolute
    timerRunning: false
};

let timerInterval = null;
let incorrectCardIds = []; 
let currentIncorrectIndex = 0;

const root = document.getElementById('questions-root');
const form = document.getElementById('quizForm');
const badge = document.getElementById('answered-badge');
const progressBar = document.getElementById('progress-bar');
const navPill = document.getElementById('incorrect-nav-pill');
const pillCount = document.getElementById('pill-incorrect-count');
const resultCard = document.getElementById('resultCard');
const errorToast = document.getElementById('error-toast'); 

// Timer Elements
const btnSetTimer = document.getElementById('btn-set-timer');
const btnStartTimer = document.getElementById('btn-start-timer');
const timerInputs = document.getElementById('timer-inputs');
const timerDisplay = document.getElementById('timer-display');
const timeUpModal = document.getElementById('time-up-modal');

// Helper: Format Seconds to HH:MM:SS
function formatTime(secs) {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function saveState() {
    localStorage.setItem('quizState_ModalsUAS', JSON.stringify(state));
}

function loadState() {
    const saved = localStorage.getItem('quizState_ModalsUAS');
    if (saved) {
        try {
            state = JSON.parse(saved);
            return true;
        } catch (e) {
            console.error("Gagal memuat state dari local storage", e);
        }
    }
    return false;
}

function clearState() {
    localStorage.removeItem('quizState_ModalsUAS');
    if (timerInterval) clearInterval(timerInterval);
    
    state = {
        questions: [],
        answers: {},
        isSubmitted: false,
        alreadyViewedResult: false,
        timerConfig: 0,
        timerRemaining: 0,
        timerEndTime: null,
        timerRunning: false
    };
    
    // Reset UI Timer
    timerInputs.classList.remove('hidden');
    btnSetTimer.classList.remove('hidden');
    btnSetTimer.innerText = 'Atur Timer';
    btnStartTimer.classList.add('hidden');
    timerDisplay.innerText = '00:00:00';
    
    document.getElementById('timer-h').value = '';
    document.getElementById('timer-m').value = '';
    document.getElementById('timer-s').value = '';
}

function initQuestions() {
    if (!loadState()) {
        state.questions = JSON.parse(JSON.stringify(questionsDB));
        shuffleArray(state.questions);
        state.questions.forEach(q => {
            shuffleArray(q.opts);
        });
        state.answers = {};
        state.isSubmitted = false;
        saveState();
    }
}

function renderQuestions() {
    let html = '';

    state.questions.forEach((qObj) => {
        if (qObj.passage) {
            html += `
                <div class="gform-card bg-purple-50 border-l-4 border-purple-700 italic text-gray-700 whitespace-pre-wrap text-sm sm:text-base leading-relaxed mb-4 shadow-sm">
                    <strong class="text-purple-900"><i class="fa-solid fa-book-open mr-2"></i>Stimulus Teks Bacaan:</strong><br><br>${qObj.passage}
                </div>
            `;
        }

        let optionsHTML = '';
        qObj.opts.forEach((optText, optIndex) => {
            const optionId = `q${qObj.id}_opt_${optIndex}`;
            const isChecked = state.answers[qObj.id] === optText ? 'checked' : '';
            const wasCheckedData = isChecked ? 'true' : 'false';

            optionsHTML += `
                <label id="label_${optionId}" class="flex items-start py-2.5 px-3 rounded hover:bg-gray-100 transition">
                    <input type="radio" name="question_${qObj.id}" value="${optText}" data-was-checked="${wasCheckedData}" onclick="handleRadioClick(this, ${qObj.id})" required ${isChecked}>
                    <span class="text-gray-800 text-sm sm:text-base">${optText}</span>
                </label>
            `;
        });

        const aiLabel = qObj.isGenerated 
            ? `<div class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-100 text-amber-800 py-1 px-2.5 rounded-full"><i class="fa-solid fa-robot"></i> [Opsi di-generate oleh AI, bukan dari gambar asli]</div>` 
            : '';

        html += `
            <div class="gform-card" id="card_q${qObj.id}">
                <div class="mb-2 text-base sm:text-lg font-medium text-gray-900">
                    <span>${qObj.q}</span> <span class="text-red-500">*</span>
                </div>
                ${aiLabel}
                <div class="space-y-1 mt-3">
                    ${optionsHTML}
                </div>
                <div class="flex justify-end mt-2 h-6">
                    <button type="button" id="clear_q${qObj.id}" class="hidden text-xs font-semibold text-gray-500 hover:text-[#673ab7] transition-colors focus:outline-none" onclick="clearQuestionSelection(${qObj.id})">
                        Hapus pilihan
                    </button>
                </div>
                <div id="feedback_q${qObj.id}" class="hidden mt-4 p-4 rounded-md border text-sm font-medium"></div>
            </div>
        `;
    });

    root.innerHTML = html;
}

// Timer Logic
btnSetTimer.addEventListener('click', function() {
    if (state.timerRunning) return;

    const h = parseInt(document.getElementById('timer-h').value) || 0;
    const m = parseInt(document.getElementById('timer-m').value) || 0;
    const s = parseInt(document.getElementById('timer-s').value) || 0;

    const total = (h * 3600) + (m * 60) + s;
    
    if (total > 0) {
        state.timerConfig = total;
        state.timerRemaining = total;
        saveState();

        timerDisplay.innerText = formatTime(state.timerRemaining);
        this.innerText = 'Atur Ulang Timer';
        btnStartTimer.classList.remove('hidden');
    } else {
        alert('Silakan masukkan waktu pengerjaan yang valid!');
    }
});

btnStartTimer.addEventListener('click', function() {
    if (state.timerRemaining > 0 && !state.timerRunning) {
        state.timerRunning = true;
        state.timerEndTime = Date.now() + (state.timerRemaining * 1000);
        saveState();

        this.classList.add('hidden'); 
        btnSetTimer.classList.add('hidden'); 
        timerInputs.classList.add('hidden');

        startTimerCountdown();
    }
});

function startTimerCountdown() {
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        const now = Date.now();
        state.timerRemaining = Math.max(0, Math.round((state.timerEndTime - now) / 1000));
        
        timerDisplay.innerText = formatTime(state.timerRemaining);

        // Tambahkan efek merah kalau waktu tinggal dikit (< 1 menit)
        if(state.timerRemaining <= 60 && state.timerRemaining > 0) {
            timerDisplay.classList.add('text-red-600');
            timerDisplay.classList.remove('text-purple-800');
        }
        
        if (state.timerRemaining <= 0) {
            clearInterval(timerInterval);
            state.timerRunning = false;
            handleTimeUp();
        }
    }, 1000);
}

function handleTimeUp() {
    state.isSubmitted = true;
    saveState();
    processSubmission();
    timeUpModal.classList.remove('hidden');
}

document.getElementById('btn-close-time-up').addEventListener('click', () => {
    timeUpModal.classList.add('hidden');
    resultCard.scrollIntoView({ behavior: 'smooth' });
});

function handleRadioClick(radio, qId) {
    if (state.isSubmitted) return;

    if (radio.dataset.wasChecked === "true") {
        radio.checked = false;
        radio.dataset.wasChecked = "false";
        delete state.answers[qId];
    } else {
        const radios = document.getElementsByName(radio.name);
        radios.forEach(r => {
            r.dataset.wasChecked = "false";
        });
        radio.dataset.wasChecked = "true";
        state.answers[qId] = radio.value;
    }
    
    saveState();
    updateProgress();
}

function clearQuestionSelection(qId) {
    if (state.isSubmitted) return;

    const radios = document.querySelectorAll(`input[name="question_${qId}"]`);
    radios.forEach(r => {
        r.checked = false;
        r.dataset.wasChecked = "false";
    });
    delete state.answers[qId];
    saveState();
    updateProgress();
}

function updateProgress() {
    let answered = Object.keys(state.answers).length;

    state.questions.forEach(qObj => {
        const clearBtn = document.getElementById(`clear_q${qObj.id}`);
        const isAnswered = !!state.answers[qObj.id];

        if (clearBtn) {
            if (isAnswered && !state.isSubmitted) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
        }
    });
    
    badge.innerText = answered;
    progressBar.style.width = `${(answered / state.questions.length) * 100}%`;

    if (answered === state.questions.length) {
        if (errorToast) errorToast.classList.add('hidden');
    }
}

function processSubmission() {
    // Hentikan timer jika belum habis
    if (timerInterval) {
        clearInterval(timerInterval);
        state.timerRunning = false;
        saveState();
    }

    let correctCount = 0;
    let incorrectCount = 0;
    incorrectCardIds = []; 
    currentIncorrectIndex = 0;

    state.questions.forEach((qObj) => {
        const userVal = state.answers[qObj.id];
        const correctVal = qObj.ans;

        const card = document.getElementById(`card_q${qObj.id}`);
        const feedback = document.getElementById(`feedback_q${qObj.id}`);
        
        const radios = form.querySelectorAll(`input[name="question_${qObj.id}"]`);
        radios.forEach(r => r.disabled = true);
        if (card) card.classList.add('locked-form');

        const clearBtn = document.getElementById(`clear_q${qObj.id}`);
        if (clearBtn) clearBtn.classList.add('hidden');

        qObj.opts.forEach((optText, optIndex) => {
            const label = document.getElementById(`label_q${qObj.id}_opt_${optIndex}`);
            if (optText === correctVal) {
                if (label) label.classList.add('correct-choice');
            } else if (optText === userVal && userVal !== correctVal) {
                if (label) label.classList.add('incorrect-choice');
            }
        });

        if (feedback) {
            feedback.classList.remove('hidden');
            if (userVal === correctVal) {
                correctCount++;
                feedback.className = "mt-4 p-4 rounded-md border text-sm font-medium bg-green-50 border-green-200 text-green-800";
                feedback.innerHTML = `<i class="fa-solid fa-circle-check text-green-600 mr-2 text-base"></i> <strong class="text-green-900">BENAR!</strong> <span class="ml-2 font-normal">${qObj.exp}</span>`;
            } else {
                incorrectCount++;
                incorrectCardIds.push(`card_q${qObj.id}`); 
                feedback.className = "mt-4 p-4 rounded-md border text-sm font-medium bg-red-50 border-red-200 text-red-800";
                feedback.innerHTML = `<i class="fa-solid fa-circle-xmark text-red-600 mr-2 text-base"></i> <strong class="text-red-900">SALAH.</strong> <span class="ml-2 font-normal">Jawaban benar: <b>${correctVal}</b>. ${qObj.exp}</span>`;
            }
        }
    });

    // Display Score
    const scorePercent = Math.round((correctCount / state.questions.length) * 100);
    document.getElementById('finalScoreDisplay').innerText = `${scorePercent}/100`;
    document.getElementById('correct-count-badge').innerText = correctCount;
    document.getElementById('incorrect-count-badge').innerText = incorrectCount;

    // Timer Stats display in Result Card
    if (state.timerConfig > 0) {
        const usedSeconds = state.timerConfig - state.timerRemaining;
        document.getElementById('time-stats').classList.remove('hidden');
        document.getElementById('time-remaining-display').innerText = formatTime(state.timerRemaining);
        document.getElementById('time-used-display').innerText = formatTime(usedSeconds);
    } else {
        document.getElementById('time-stats').classList.add('hidden');
    }

    const msgEl = document.getElementById('resultMessage');
    if (scorePercent === 100) {
        msgEl.innerText = "Gokil, Kapten! Lu dapet nilai sempurna 100/100. Strategi kita berjalan sukses tanpa cacat!";
    } else if (scorePercent >= 80) {
        msgEl.innerText = "Hebat banget! Skor lu di atas rata-rata. Klik tombol lompat di pojok kiri bawah untuk melihat & memperbaiki kesalahan.";
    } else {
        msgEl.innerText = "Belajar lagi, Kapten! Klik tombol di pojok kiri bawah untuk meninjau kesalahan dan kuasai analisis Rationale-nya.";
    }

    if (incorrectCount > 0) {
        pillCount.innerText = incorrectCount;
        navPill.classList.remove('hidden');
    } else {
        navPill.classList.add('hidden');
    }

    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('clearBtn').style.display = 'none';
    resultCard.classList.remove('hidden');
    
    if(!state.alreadyViewedResult) {
        // Biarkan modal yang scroll jika time up, jika submit manual scroll ke result
        if(state.timerRemaining > 0) {
            resultCard.scrollIntoView({ behavior: 'smooth' });
        }
        state.alreadyViewedResult = true;
        saveState();
    }
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    let allAnswered = true;
    let firstUnansweredId = null;

    for (let i = 0; i < state.questions.length; i++) {
        const qObj = state.questions[i];
        if (!state.answers[qObj.id]) {
            allAnswered = false;
            if (firstUnansweredId === null) firstUnansweredId = qObj.id;
        }
    }

    if (!allAnswered) {
        if (errorToast) errorToast.classList.remove('hidden');
        const targetCard = document.getElementById(`card_q${firstUnansweredId}`);
        if(targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    if (errorToast) errorToast.classList.add('hidden');
    state.isSubmitted = true;
    saveState();
    processSubmission();
});

navPill.addEventListener('click', function() {
    if (incorrectCardIds.length === 0) return;

    const targetCardId = incorrectCardIds[currentIncorrectIndex];
    const targetEl = document.getElementById(targetCardId);

    if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        targetEl.classList.add('ring-4', 'ring-red-500', 'scale-[1.01]', 'transition-all', 'duration-300');
        setTimeout(() => {
            targetEl.classList.remove('ring-4', 'ring-red-500', 'scale-[1.01]');
        }, 1500);
    }

    currentIncorrectIndex = (currentIncorrectIndex + 1) % incorrectCardIds.length;
});

const modal = document.getElementById('custom-confirm-modal');
const cancelBtn = document.getElementById('modal-cancel-btn');
const confirmBtn = document.getElementById('modal-confirm-btn');

document.getElementById('clearBtn').addEventListener('click', function() {
    modal.classList.remove('hidden');
});

cancelBtn.addEventListener('click', function() {
    modal.classList.add('hidden');
});

confirmBtn.addEventListener('click', function() {
    modal.classList.add('hidden');
    clearState();
    initQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function resetSimulator() {
    clearState();
    initQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initQuiz() {
    initQuestions();
    renderQuestions();
    updateProgress();
    
    // Handle timer restore
    if (!state.isSubmitted) {
        if (state.timerRunning && state.timerEndTime) {
            // Timer sedang berjalan sebelum direfresh
            const now = Date.now();
            if (now < state.timerEndTime) {
                btnSetTimer.classList.add('hidden');
                btnStartTimer.classList.add('hidden');
                timerInputs.classList.add('hidden');
                startTimerCountdown();
            } else {
                // Waktu habis selagi tertutup
                state.timerRemaining = 0;
                state.timerRunning = false;
                handleTimeUp();
            }
        } else if (state.timerConfig > 0) {
            // Timer diset tapi belum di-start
            timerDisplay.innerText = formatTime(state.timerRemaining);
            btnSetTimer.innerText = 'Atur Ulang Timer';
            btnStartTimer.classList.remove('hidden');
        }
    }

    if(state.isSubmitted) {
        timerInputs.classList.add('hidden');
        btnSetTimer.classList.add('hidden');
        btnStartTimer.classList.add('hidden');
        timerDisplay.innerText = formatTime(state.timerRemaining);
        
        processSubmission();
    } else {
        document.getElementById('submitBtn').style.display = 'inline-block';
        document.getElementById('clearBtn').style.display = 'inline-block';
        resultCard.classList.add('hidden');
        navPill.classList.add('hidden');
    }
}

initQuiz();