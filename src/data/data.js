export const BOOKS = [
  { id: 'B001', title: "O'tkan kunlar", author: "Abdulla Qodiriy", genre: "Badiiy", copies: 4, available: 3, cover: "📖", year: 1926, annotation: "Ushbu roman O'zbekiston adabiyotining durdona asarlaridan biri bo'lib, XIX asr oxiri – XX asr boshlaridagi O'rta Osiyo hayotini, muhabbat va tarixiy ziddiyatlarni yorqin tasvirlaydi." },
  { id: 'B002', title: "Clean Code", author: "Robert C. Martin", genre: "Dasturlash", copies: 3, available: 1, cover: "💻", year: 2008, annotation: "Dasturchilar uchun kod yozish san'atini o'rgatuvchi klassik asar. Toza, o'qilishi oson va qo'llab-quvvatlanishi qulay kod yozish usullarini batafsil tushuntiradi." },
  { id: 'B003', title: "Atomik Odatlar", author: "James Clear", genre: "Psixologiya", copies: 5, available: 4, cover: "⚡", year: 2018, annotation: "Kichik o'zgarishlarning katta natijalarga olib kelishi haqida ilmiy asosda yozilgan amaliy qo'llanma. Yaxshi odatlar hosil qilish va yomonlarini tark etish strategiyalari." },
  { id: 'B004', title: "Mehrobdan Chayon", author: "Abdulla Qodiriy", genre: "Badiiy", copies: 3, available: 3, cover: "🌹", year: 1929, annotation: "Ikkinchi romanida Qodiriy yanada murakkab ijtimoiy muammolarga murojaat etadi. Eski va yangi dunyolarning to'qnashuvi, insoniy tuyg'ular va jamiyat bosimi." },
  { id: 'B005', title: "Python Dasturlash", author: "Eric Matthes", genre: "Dasturlash", copies: 4, available: 0, cover: "🐍", year: 2019, annotation: "Python dasturlash tilini noldan o'rganish uchun eng yaxshi qo'llanmalardan biri. Amaliy loyihalar va misollar bilan boyigan to'liq boshlang'ich kursi." },
  { id: 'B006', title: "Qisqa Tarix", author: "Stephen Hawking", genre: "Ilmiy", copies: 3, available: 2, cover: "🌌", year: 1988, annotation: "Vaqt, koinot va katta portlash nazariyasi haqidagi mashhur kitob. Murakkab fizika tushunchalarini oddiy tilda tushuntirishning ajoyib namunasi." },
  { id: 'B007', title: "Sofiya Olami", author: "Jostein Gaarder", genre: "Falsafa", copies: 2, available: 1, cover: "🦉", year: 1991, annotation: "Falsafa tarixini roman shaklida taqdim etuvchi noyob asar. 14 yashar Sofiya orqali biz ham Platon, Aristotel va Kant g'oyalari bilan tanishamiz." },
  { id: 'B008', title: "O'zbekiston Tarixi", author: "Hamid Ziyodullayev", genre: "Tarix", copies: 6, available: 5, cover: "🏛️", year: 2015, annotation: "O'zbekiston tarixini qadim davrlardan hozirgi kungacha qamrab oluvchi akademik nashr. Arxiv manbalari va yangi tadqiqotlarga asoslangan." },
  { id: 'B009', title: "Kichkina Shahzoda", author: "Antoine de Saint-Exupéry", genre: "Badiiy", copies: 4, available: 4, cover: "🌟", year: 1943, annotation: "Butun dunyo bolalari va kattalari sevib o'qiydigan sehrli hikoya. Bolalar ko'zlari bilan ko'rilgan kattalar dunyosi haqidagi chuqur falsafiy asar." },
  { id: 'B010', title: "JavaScript: The Good Parts", author: "Douglas Crockford", genre: "Dasturlash", copies: 3, available: 2, cover: "🟡", year: 2008, annotation: "JavaScript tilining yaxshi tomonlarini ajratib ko'rsatuvchi va yomon qismlaridan qochish yo'llarini o'rgatuvchi qisqa, lekin juda ma'lumotli qo'llanma." },
  { id: 'B011', title: "Sapiens", author: "Yuval Noah Harari", genre: "Tarix", copies: 4, available: 3, cover: "🦴", year: 2011, annotation: "Insoniyat tarixini to'liq qayta ko'rib chiquvchi inqilobiy asar. Homo sapiens qanday qilib sayyoramizning hukmdoriga aylangani haqida." },
  { id: 'B012', title: "Tafakkur Tezligi", author: "Daniel Kahneman", genre: "Psixologiya", copies: 3, available: 2, cover: "🧠", year: 2011, annotation: "Inson miyasining ikki tizimi — tez va sekin tafakkur haqida Nobel mukofoti sohibi psixologning fundamental asari." },
  { id: 'B013', title: "Design Patterns", author: "Gang of Four", genre: "Dasturlash", copies: 2, available: 1, cover: "🎨", year: 1994, annotation: "Dasturlashda eng ko'p ishlatiladigan 23 ta dizayn naqshini batafsil tushuntiruvchi klassik asar." },
  { id: 'B014', title: "Shirin Qiynoq", author: "Shukur Xolmirzayev", genre: "Badiiy", copies: 3, available: 3, cover: "🌿", year: 1985, annotation: "O'zbek nasrining yorqin vakili Shukur Xolmirzayevning eng sevimli hikoyalar to'plami." },
];

export const USERS = [
  { id: 'U001', name: "Ali Valiyev", email: "user@kitob.uz", phone: "+998 90 123 45 67", rentals: 5, status: "active", role: "user" },
  { id: 'U002', name: "Malika Toshmatova", email: "malika@kitob.uz", phone: "+998 91 234 56 78", rentals: 12, status: "active", role: "user" },
  { id: 'U003', name: "Jamshid Ergashev", email: "jamshid@kitob.uz", phone: "+998 93 345 67 89", rentals: 3, status: "blocked", role: "user" },
  { id: 'U004', name: "Dilnoza Karimova", email: "dilnoza@kitob.uz", phone: "+998 94 456 78 90", rentals: 8, status: "active", role: "user" },
  { id: 'U005', name: "Sherzod Nazarov", email: "sherzod@kitob.uz", phone: "+998 99 567 89 01", rentals: 1, status: "active", role: "user" },
];

export const INITIAL_RENTALS = [
  { id: 'R001', bookId: 'B002', bookTitle: 'Clean Code', userId: 'U001', userName: 'Ali Valiyev', issued: '2025-06-10', due: '2025-06-24', returned: false, overdue: true },
  { id: 'R002', bookId: 'B010', bookTitle: "JavaScript: The Good Parts", userId: 'U001', userName: 'Ali Valiyev', issued: '2025-06-15', due: '2025-06-29', returned: false, overdue: false },
  { id: 'R003', bookId: 'B003', bookTitle: 'Atomik Odatlar', userId: 'U002', userName: 'Malika Toshmatova', issued: '2025-06-01', due: '2025-06-15', returned: true, overdue: false },
  { id: 'R004', bookId: 'B007', bookTitle: 'Sofiya Olami', userId: 'U004', userName: 'Dilnoza Karimova', issued: '2025-06-12', due: '2025-06-26', returned: false, overdue: false },
  { id: 'R005', bookId: 'B005', bookTitle: 'Python Dasturlash', userId: 'U005', userName: 'Sherzod Nazarov', issued: '2025-05-28', due: '2025-06-11', returned: false, overdue: true },
];

export const GENRES = ['Badiiy', 'Ilmiy', 'Dasturlash', 'Tarix', 'Falsafa', 'Psixologiya'];

export const COVER_COLORS = ['#f0ebe1', '#e8f5ee', '#ebf2ff', '#faeeda', '#fdecea', '#eeedfe'];

export const GENRE_COLORS = {
  Badiiy: '#f0ebe1',
  Dasturlash: '#e8f5ee',
  Ilmiy: '#ebf2ff',
  Tarix: '#faeeda',
  Falsafa: '#eeedfe',
  Psixologiya: '#fdecea',
};
