// متتبع مباريات نادي برشلونة

class MatchTracker {
    constructor() {
        this.matches = [];
        this.filteredMatches = [];
        this.activeFilter = 'all';
        this.searchQuery = '';
        this.countdownIntervals = [];
        this.nextMatchIndex = -1;
        this.nextMatchData = null; // Store the next match data for reliable identification
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupTheme();
        this.loadMatches();
    }
    
    loadMatches() {
        // بيانات المباريات من JSON المقدم مع التحويل للعربية
        this.matches = [
            {
                "date": "2025-08-16",
                "time": "20:30",
                "originalTime": "19:30 CEST",
                "match": "مايوركا ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 1",
                "stadium": "ملعب مايوركا",
                "venue": "خارج الديار",
                "opponent": "مايوركا"
            },
            {
                "date": "2025-08-23",
                "time": "22:30",
                "originalTime": "21:30 CEST",
                "match": "ليفانتي ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 2",
                "stadium": "ملعب مدينة فالنسيا",
                "venue": "خارج الديار",
                "opponent": "ليفانتي"
            },
            {
                "date": "2025-08-31",
                "time": "22:30",
                "originalTime": "21:30 CEST",
                "match": "رايو فاليكانو ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 3",
                "stadium": "ملعب فاليكاس",
                "venue": "خارج الديار",
                "opponent": "رايو فاليكانو"
            },
            {
                "date": "2025-09-14",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد فالنسيا",
                "competition": "الدوري الإسباني",
                "round": "الجولة 4",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "فالنسيا"
            },
            {
                "date": "2025-09-16",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "TBD ضد نادي برشلونة",
                "competition": "دوري الأبطال",
                "round": "الجولة 1",
                "stadium": "TBD",
                "venue": "TBD",
                "opponent": "TBD"
            },
            {
                "date": "2025-09-21",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد خيتافي",
                "competition": "الدوري الإسباني",
                "round": "الجولة 5",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "خيتافي"
            },
            {
                "date": "2025-09-24",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "ريال أوفييدو ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 6",
                "stadium": "كارلوس تارتيري",
                "venue": "خارج الديار",
                "opponent": "ريال أوفييدو"
            },
            {
                "date": "2025-09-28",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد ريال سوسيداد",
                "competition": "الدوري الإسباني",
                "round": "الجولة 7",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "ريال سوسيداد"
            },
            {
                "date": "2025-10-01",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "دوري الأبطال",
                "round": "الجولة 2",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "TBD"
            },
            {
                "date": "2025-10-05",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "إشبيلية ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 8",
                "stadium": "رامون سانشيز بيزخوان",
                "venue": "خارج الديار",
                "opponent": "إشبيلية"
            },
            {
                "date": "2025-10-19",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد جيرونا",
                "competition": "الدوري الإسباني",
                "round": "الجولة 9",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "جيرونا"
            },
            {
                "date": "2025-10-22",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "TBD ضد نادي برشلونة",
                "competition": "دوري الأبطال",
                "round": "الجولة 3",
                "stadium": "TBD",
                "venue": "خارج الديار",
                "opponent": "TBD"
            },
            {
                "date": "2025-10-26",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "ريال مدريد ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 10",
                "stadium": "سانتياغو برنابيو",
                "venue": "خارج الديار",
                "opponent": "ريال مدريد"
            },
            {
                "date": "2025-11-02",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد إلتشي",
                "competition": "الدوري الإسباني",
                "round": "الجولة 11",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "إلتشي"
            },
            {
                "date": "2025-11-05",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "دوري الأبطال",
                "round": "الجولة 4",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "TBD"
            },
            {
                "date": "2025-11-09",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "سيلتا فيغو ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 12",
                "stadium": "بالايدوس",
                "venue": "خارج الديار",
                "opponent": "سيلتا فيغو"
            },
            {
                "date": "2025-11-23",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد أتلتيك بيلباو",
                "competition": "الدوري الإسباني",
                "round": "الجولة 13",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "أتلتيك بيلباو"
            },
            {
                "date": "2025-11-26",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "TBD ضد نادي برشلونة",
                "competition": "دوري الأبطال",
                "round": "الجولة 5",
                "stadium": "TBD",
                "venue": "خارج الديار",
                "opponent": "TBD"
            },
            {
                "date": "2025-11-30",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد ألافيس",
                "competition": "الدوري الإسباني",
                "round": "الجولة 14",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "ألافيس"
            },
            {
                "date": "2025-12-07",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "ريال بيتيس ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 15",
                "stadium": "بينيتو فيلامارين",
                "venue": "خارج الديار",
                "opponent": "ريال بيتيس"
            },
            {
                "date": "2025-12-10",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "دوري الأبطال",
                "round": "الجولة 6",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "TBD"
            },
            {
                "date": "2025-12-14",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد أوساسونا",
                "competition": "الدوري الإسباني",
                "round": "الجولة 16",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "أوساسونا"
            },
            {
                "date": "2025-12-17",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "كأس الملك",
                "round": "دور الـ32",
                "stadium": "TBD",
                "venue": "TBD",
                "opponent": "TBD"
            },
            {
                "date": "2025-12-21",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "فياريال ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 17",
                "stadium": "ملعب السيراميكا",
                "venue": "خارج الديار",
                "opponent": "فياريال"
            },
            {
                "date": "2026-01-04",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "إسبانيول ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 18",
                "stadium": "ملعب المسرح الأمامي",
                "venue": "خارج الديار",
                "opponent": "إسبانيول"
            },
            {
                "date": "2026-01-11",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد أتلتيكو مدريد",
                "competition": "الدوري الإسباني",
                "round": "الجولة 19",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "أتلتيكو مدريد"
            },
            {
                "date": "2026-01-14",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "كأس الملك",
                "round": "دور الـ16",
                "stadium": "TBD",
                "venue": "TBD",
                "opponent": "TBD"
            },
            {
                "date": "2026-01-18",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "ريال سوسيداد ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 20",
                "stadium": "أنويتا",
                "venue": "خارج الديار",
                "opponent": "ريال سوسيداد"
            },
            {
                "date": "2026-01-21",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "TBD ضد نادي برشلونة",
                "competition": "دوري الأبطال",
                "round": "الجولة 7",
                "stadium": "TBD",
                "venue": "خارج الديار",
                "opponent": "TBD"
            },
            {
                "date": "2026-01-25",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد ريال أوفييدو",
                "competition": "الدوري الإسباني",
                "round": "الجولة 21",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "ريال أوفييدو"
            },
            {
                "date": "2026-01-28",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "دوري الأبطال",
                "round": "الجولة 8",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "TBD"
            },
            {
                "date": "2026-02-01",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "إلتشي ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 22",
                "stadium": "مارتينيز فاليرو",
                "venue": "خارج الديار",
                "opponent": "إلتشي"
            },
            {
                "date": "2026-02-04",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "كأس الملك",
                "round": "ربع النهائي",
                "stadium": "TBD",
                "venue": "TBD",
                "opponent": "TBD"
            },
            {
                "date": "2026-02-08",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد مايوركا",
                "competition": "الدوري الإسباني",
                "round": "الجولة 23",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "مايوركا"
            },
            {
                "date": "2026-02-11",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد TBD",
                "competition": "كأس الملك",
                "round": "نصف النهائي (الذهاب)",
                "stadium": "TBD",
                "venue": "TBD",
                "opponent": "TBD"
            },
            {
                "date": "2026-02-15",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "جيرونا ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 24",
                "stadium": "مونتيليفي",
                "venue": "خارج الديار",
                "opponent": "جيرونا"
            },
            {
                "date": "2026-02-22",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد ليفانتي",
                "competition": "الدوري الإسباني",
                "round": "الجولة 25",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "ليفانتي"
            },
            {
                "date": "2026-03-01",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد فياريال",
                "competition": "الدوري الإسباني",
                "round": "الجولة 26",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "فياريال"
            },
            {
                "date": "2026-03-04",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "TBD ضد نادي برشلونة",
                "competition": "كأس الملك",
                "round": "نصف النهائي (الإياب)",
                "stadium": "TBD",
                "venue": "خارج الديار",
                "opponent": "TBD"
            },
            {
                "date": "2026-03-08",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "أتلتيك بيلباو ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 27",
                "stadium": "سان ماميس",
                "venue": "خارج الديار",
                "opponent": "أتلتيك بيلباو"
            },
            {
                "date": "2026-03-15",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد إشبيلية",
                "competition": "الدوري الإسباني",
                "round": "الجولة 28",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "إشبيلية"
            },
            {
                "date": "2026-03-22",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد رايو فاليكانو",
                "competition": "الدوري الإسباني",
                "round": "الجولة 29",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "رايو فاليكانو"
            },
            {
                "date": "2026-04-05",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "أتلتيكو مدريد ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 30",
                "stadium": "متروبوليتانو",
                "venue": "خارج الديار",
                "opponent": "أتلتيكو مدريد"
            },
            {
                "date": "2026-04-12",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد إسبانيول",
                "competition": "الدوري الإسباني",
                "round": "الجولة 31",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "إسبانيول"
            },
            {
                "date": "2026-04-19",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "خيتافي ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 32",
                "stadium": "كوليسيوم",
                "venue": "خارج الديار",
                "opponent": "خيتافي"
            },
            {
                "date": "2026-04-22",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد سيلتا فيغو",
                "competition": "الدوري الإسباني",
                "round": "الجولة 33",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "سيلتا فيغو"
            },
            {
                "date": "2026-04-25",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نهائي كأس الملك",
                "competition": "كأس الملك",
                "round": "النهائي",
                "stadium": "لا كارتوخا، إشبيلية",
                "venue": "محايد",
                "opponent": "TBD"
            },
            {
                "date": "2026-05-03",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "أوساسونا ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 34",
                "stadium": "الساد",
                "venue": "خارج الديار",
                "opponent": "أوساسونا"
            },
            {
                "date": "2026-05-10",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد ريال مدريد",
                "competition": "الدوري الإسباني",
                "round": "الجولة 35",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "ريال مدريد"
            },
            {
                "date": "2026-05-13",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "ألافيس ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 36",
                "stadium": "مندايروتزا",
                "venue": "خارج الديار",
                "opponent": "ألافيس"
            },
            {
                "date": "2026-05-17",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "نادي برشلونة ضد ريال بيتيس",
                "competition": "الدوري الإسباني",
                "round": "الجولة 37",
                "stadium": "كامب نو",
                "venue": "الوطن",
                "opponent": "ريال بيتيس"
            },
            {
                "date": "2026-05-24",
                "time": "سيحدد لاحقاً",
                "originalTime": "TBD",
                "match": "فالنسيا ضد نادي برشلونة",
                "competition": "الدوري الإسباني",
                "round": "الجولة 38",
                "stadium": "ميستايا",
                "venue": "خارج الديار",
                "opponent": "فالنسيا"
            }
        ];
        
        // تحديد المباراة القادمة وحفظ بياناتها للمقارنة الموثوقة
        this.findNextMatch();
        
        this.filteredMatches = [...this.matches];
        this.hideLoading();
        this.renderMatches();
        this.updateMatchesCount();
        this.startCountdowns();
    }
    
    findNextMatch() {
        const now = new Date('2025-08-28T14:00:00+03:00'); // التاريخ الحالي
        this.nextMatchIndex = -1;
        this.nextMatchData = null;
        
        for (let i = 0; i < this.matches.length; i++) {
            const match = this.matches[i];
            if (match.time === 'سيحدد لاحقاً') {
                // للمباريات التي لم يحدد وقتها، نعتبر تاريخ المباراة فقط
                const matchDate = new Date(match.date + 'T23:59:59+03:00');
                if (matchDate > now) {
                    this.nextMatchIndex = i;
                    this.nextMatchData = { ...match }; // نسخة من بيانات المباراة
                    break;
                }
            } else {
                // للمباريات التي لها وقت محدد
                const matchDateTime = new Date(match.date + 'T' + match.time + ':00+03:00');
                if (matchDateTime > now) {
                    this.nextMatchIndex = i;
                    this.nextMatchData = { ...match }; // نسخة من بيانات المباراة
                    break;
                }
            }
        }
        
        console.log('المباراة القادمة في الفهرس:', this.nextMatchIndex);
        if (this.nextMatchData) {
            console.log('المباراة القادمة:', this.nextMatchData.match, 'التاريخ:', this.nextMatchData.date);
        }
    }
    
    // دالة للتحقق من أن المباراة هي المباراة القادمة بشكل موثوق
    isNextMatch(match) {
        if (!this.nextMatchData) return false;
        
        return (
            match.date === this.nextMatchData.date &&
            match.time === this.nextMatchData.time &&
            match.opponent === this.nextMatchData.opponent &&
            match.competition === this.nextMatchData.competition
        );
    }
    
    setupEventListeners() {
        // علامات التبويب للتنقل
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('تم النقر على تبويب:', e.target.dataset.filter);
                this.handleFilterChange(e.target.dataset.filter);
            });
        });
        
        // حقل البحث
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }
        
        // زر البحث
        const searchButton = document.querySelector('.search-button');
        if (searchButton) {
            searchButton.addEventListener('click', (e) => {
                e.preventDefault();
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    this.handleSearch(searchInput.value);
                }
            });
        }
        
        // تبديل السمة
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTheme();
            });
        }
        
        // التحكم في النافذة المنبثقة
        const modalClose = document.getElementById('modalClose');
        const modal = document.getElementById('matchModal');
        
        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal();
            });
        }
        
        if (modal) {
            const modalBackdrop = modal.querySelector('.modal-backdrop');
            if (modalBackdrop) {
                modalBackdrop.addEventListener('click', () => this.closeModal());
            }
        }
        
        // إغلاق النافذة المنبثقة بمفتاح الهروب
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });
    }
    
    setupTheme() {
        const savedTheme = 'light'; // الافتراضي للوضع الفاتح
        this.setTheme(savedTheme);
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-color-scheme', theme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }
    
    handleFilterChange(filter) {
        console.log('تم تغيير التصفية إلى:', filter);
        this.activeFilter = filter;
        
        // تحديث علامة التبويب النشطة
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`[data-filter="${filter}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        this.applyFilters();
    }
    
    handleSearch(query) {
        console.log('استعلام البحث:', query);
        this.searchQuery = query.toLowerCase().trim();
        this.applyFilters();
    }
    
    applyFilters() {
        console.log('تطبيق المرشحات - المرشح:', this.activeFilter, 'البحث:', this.searchQuery);
        
        this.filteredMatches = this.matches.filter(match => {
            // التصفية حسب البطولة - التأكد من التطابق الصحيح
            let competitionMatch = true;
            if (this.activeFilter !== 'all') {
                competitionMatch = match.competition === this.activeFilter;
            }
            
            // التصفية حسب استعلام البحث
            let searchMatch = true;
            if (this.searchQuery) {
                searchMatch = 
                    match.opponent.toLowerCase().includes(this.searchQuery) ||
                    match.competition.toLowerCase().includes(this.searchQuery) ||
                    match.stadium.toLowerCase().includes(this.searchQuery) ||
                    match.match.toLowerCase().includes(this.searchQuery) ||
                    this.formatDate(match.date).toLowerCase().includes(this.searchQuery);
            }
                
            return competitionMatch && searchMatch;
        });
        
        console.log('عدد المباريات المصفاة:', this.filteredMatches.length);
        
        this.renderMatches();
        this.updateMatchesCount();
        this.startCountdowns();
    }
    
    renderMatches() {
        const matchesGrid = document.getElementById('matchesGrid');
        const noResults = document.getElementById('noResults');
        
        if (!matchesGrid) return;
        
        if (this.filteredMatches.length === 0) {
            matchesGrid.innerHTML = '';
            if (noResults) {
                noResults.classList.remove('hidden');
            }
            return;
        }
        
        if (noResults) {
            noResults.classList.add('hidden');
        }
        
        matchesGrid.innerHTML = this.filteredMatches.map((match, index) => {
            // استخدام الدالة الجديدة للتحقق من المباراة القادمة
            const isNextMatch = this.isNextMatch(match);
            
            return this.createMatchCard(match, index, isNextMatch);
        }).join('');
        
        // إضافة مستمعي النقر لبطاقات المباريات بعد العرض
        this.attachMatchCardListeners();
    }
    
    attachMatchCardListeners() {
        const matchCards = document.querySelectorAll('.match-card');
        matchCards.forEach((card, index) => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('تم النقر على بطاقة المباراة:', index);
                this.showMatchDetails(this.filteredMatches[index]);
            });
            
            // إضافة دعم لوحة المفاتيح أيضاً
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.showMatchDetails(this.filteredMatches[index]);
                }
            });
        });
    }
    
    createMatchCard(match, index, isNextMatch = false) {
        const competitionClass = this.getCompetitionClass(match.competition);
        const venueClass = this.getVenueClass(match.venue);
        const formattedDate = this.formatDate(match.date);
        const formattedTime = this.formatTime(match.time);
        const countdownId = `countdown-${index}`;
        const nextMatchClass = isNextMatch ? ' next-match' : '';
        
        return `
            <div class="match-card${nextMatchClass}" tabindex="0" role="button" aria-label="عرض تفاصيل ${match.match}">
                <div class="competition-badge ${competitionClass}">
                    ${match.competition}
                </div>
                
                <div class="match-date">${formattedDate}</div>
                <div class="match-time">${formattedTime}</div>
                
                <div class="match-teams">${match.match}</div>
                
                <div class="match-venue">
                    <span class="venue-badge ${venueClass}">${match.venue}</span>
                    <span>${match.stadium}</span>
                </div>
                
                ${this.shouldShowCountdown(match) ? `
                    <div class="countdown">
                        <div class="countdown-label">الوقت المتبقي</div>
                        <div class="countdown-time" id="${countdownId}">جاري الحساب...</div>
                    </div>
                ` : ''}
                
                ${isNextMatch ? '<div style="text-align: center; margin-top: 12px; font-size: 12px; color: var(--fcb-gold); font-weight: bold;">⭐ المباراة القادمة ⭐</div>' : ''}
            </div>
        `;
    }
    
    getCompetitionClass(competition) {
        const classMap = {
            'الدوري الإسباني': 'الدوري-الإسباني',
            'دوري الأبطال': 'دوري-الأبطال',
            'كأس الملك': 'كأس-الملك'
        };
        return classMap[competition] || 'الدوري-الإسباني';
    }
    
    getVenueClass(venue) {
        const classMap = {
            'الوطن': 'الوطن',
            'خارج الديار': 'خارج-الديار',
            'محايد': 'محايد',
            'TBD': 'محايد'
        };
        return classMap[venue] || 'محايد';
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        const arabicMonths = [
            'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
            'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
        ];
        const arabicDays = [
            'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'
        ];
        
        const dayName = arabicDays[date.getDay()];
        const day = date.getDate();
        const month = arabicMonths[date.getMonth()];
        const year = date.getFullYear();
        
        return `${dayName}, ${day} ${month} ${year}`;
    }
    
    formatTime(timeString) {
        if (timeString === 'سيحدد لاحقاً') return 'سيحدد لاحقاً - توقيت السعودية';
        return `${timeString} - بتوقيت السعودية`;
    }
    
    shouldShowCountdown(match) {
        if (match.time === 'سيحدد لاحقاً') return false;
        const matchDateTime = new Date(`${match.date}T${match.time}:00+03:00`);
        return matchDateTime > new Date();
    }
    
    startCountdowns() {
        // مسح الفواصل الزمنية الموجودة
        this.countdownIntervals.forEach(interval => clearInterval(interval));
        this.countdownIntervals = [];
        
        this.filteredMatches.forEach((match, index) => {
            if (this.shouldShowCountdown(match)) {
                const countdownElement = document.getElementById(`countdown-${index}`);
                if (countdownElement) {
                    const interval = setInterval(() => {
                        this.updateCountdown(match, countdownElement);
                    }, 1000);
                    this.countdownIntervals.push(interval);
                    
                    // التحديث الأولي
                    this.updateCountdown(match, countdownElement);
                }
            }
        });
    }
    
    updateCountdown(match, element) {
        const matchDateTime = new Date(`${match.date}T${match.time}:00+03:00`);
        const now = new Date();
        const diff = matchDateTime.getTime() - now.getTime();
        
        if (diff <= 0) {
            element.textContent = 'بدأت المباراة';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        let countdownText = '';
        if (days > 0) {
            countdownText = `${days} يوم ${hours} ساعة ${minutes} دقيقة`;
        } else if (hours > 0) {
            countdownText = `${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;
        } else {
            countdownText = `${minutes} دقيقة ${seconds} ثانية`;
        }
        
        element.textContent = countdownText;
    }
    
    updateMatchesCount() {
        const matchesCount = document.getElementById('matchesCount');
        if (matchesCount) {
            const count = this.filteredMatches.length;
            matchesCount.textContent = `${count} ${count === 1 ? 'مباراة' : 'مباراة'}`;
        }
    }
    
    showMatchDetails(match) {
        console.log('عرض تفاصيل المباراة لـ:', match.match);
        
        const modal = document.getElementById('matchModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        if (!modal || !modalTitle || !modalBody) {
            console.error('عناصر النافذة المنبثقة غير موجودة');
            return;
        }
        
        modalTitle.textContent = match.match;
        
        modalBody.innerHTML = `
            <div style="display: grid; gap: 1rem;">
                <div>
                    <h4 style="margin-bottom: 0.5rem; color: var(--fcb-blue);">البطولة</h4>
                    <p>${match.competition} - ${match.round}</p>
                </div>
                
                <div>
                    <h4 style="margin-bottom: 0.5rem; color: var(--fcb-blue);">التاريخ والوقت</h4>
                    <p>${this.formatDate(match.date)}</p>
                    <p>${this.formatTime(match.time)}</p>
                </div>
                
                <div>
                    <h4 style="margin-bottom: 0.5rem; color: var(--fcb-blue);">الملعب</h4>
                    <p><strong>${match.stadium}</strong></p>
                    <p>اللعب ${match.venue.toLowerCase()}</p>
                </div>
                
                <div>
                    <h4 style="margin-bottom: 0.5rem; color: var(--fcb-blue);">الخصم</h4>
                    <p>${match.opponent}</p>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        
        // إدارة التركيز لإمكانية الوصول
        setTimeout(() => {
            const closeButton = document.getElementById('modalClose');
            if (closeButton) {
                closeButton.focus();
            }
        }, 100);
    }
    
    closeModal() {
        const modal = document.getElementById('matchModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    hideLoading() {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.add('hidden');
        }
    }
}

// تهيئة متتبع المباريات عند تحميل DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('تم تحميل DOM، تهيئة MatchTracker');
    new MatchTracker();
});

// Service Worker للوظائف غير المتصلة (تحسين اختياري)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('تم تسجيل SW: ', registration);
            })
            .catch(registrationError => {
                console.log('فشل تسجيل SW: ', registrationError);
            });
    });
}