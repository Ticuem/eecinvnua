/* =====================================================================
   EEC WEBSITE – FILE DỮ LIỆU
   ---------------------------------------------------------------------
   Toàn bộ nội dung website nằm trong file này. Chỉ cần sửa file này,
   KHÔNG cần đụng vào HTML/CSS/JS khác.

   • Mỗi đoạn chữ có 2 phiên bản: { vi: "...", en: "..." }
   • ⚠️ Các thông tin dưới đây là DỮ LIỆU MẪU – hãy thay bằng thông tin thật
     của CLB (ngày thành lập, các đời chủ nhiệm, thành tích, sự kiện...).
   • Ảnh: chép ảnh vào thư mục /images theo đúng tên file ghi bên dưới.
     Nếu thiếu ảnh, website tự hiển thị ảnh minh hoạ thay thế.
   ===================================================================== */

window.SITE_DATA = {
  /* ------------------------------------------------------------------
     1. LIÊN KẾT MẠNG XÃ HỘI
     ------------------------------------------------------------------ */
  social: {
    facebook: "https://www.facebook.com/eecinvnua",
    messenger: "https://m.me/eecinvnua",
    instagram: "https://www.instagram.com/eecinvnua", // ⚠️ kiểm tra lại đúng tài khoản Instagram
    email: "" // ví dụ: "eec.vnua@gmail.com" – để trống thì sẽ ẩn
  },

  /* ------------------------------------------------------------------
     2. SỰ KIỆN SẮP DIỄN RA (pop-up + thanh thông báo + đếm ngược)
     - enabled: true để bật, false để tắt
     - start / end: thời gian theo định dạng "YYYY-MM-DDTHH:mm:ss+07:00"
     - Pop-up tự ẩn sau khi sự kiện kết thúc.
     ------------------------------------------------------------------ */
  upcomingEvent: {
    enabled: true,
    start: "2026-12-20T18:00:00+07:00",
    end: "2026-12-20T21:30:00+07:00",
    title: { vi: "EEC Christmas Night 2026", en: "EEC Christmas Night 2026" },
    topic: {
      vi: "“Christmas Around the World” – Khám phá Giáng sinh qua các nền văn hoá",
      en: "“Christmas Around the World” – Exploring Christmas across cultures"
    },
    location: {
      vi: "Hội trường Khoa Kinh tế và Quản lý, Học viện Nông nghiệp Việt Nam",
      en: "Faculty of Economics and Management Hall, Vietnam National University of Agriculture"
    },
    description: {
      vi: "Một đêm hội ấm áp với mini game tiếng Anh, biểu diễn văn nghệ, trao đổi quà Secret Santa và nhiều phần quà hấp dẫn. Hoàn toàn miễn phí cho sinh viên!",
      en: "A cozy night of English mini games, performances, Secret Santa gift exchange and lots of prizes. Free for all students!"
    },
    registerUrl: "https://www.facebook.com/eecinvnua",
    image: "images/upcoming.jpg"
  },

  /* ------------------------------------------------------------------
     3. GIỚI THIỆU (ABOUT US)
     ------------------------------------------------------------------ */
  about: {
    foundedYear: 2017,          // dùng để tính "số năm hoạt động"
    foundedDate: { vi: "15/03/2017", en: "March 15, 2017" },
    story: {
      vi: [
        "CLB Tiếng Anh Khoa Kinh tế và Quản lý (EEC) được thành lập với mong muốn tạo ra một môi trường thân thiện, năng động để sinh viên rèn luyện tiếng Anh và kỹ năng mềm ngay tại giảng đường.",
        "Khởi đầu chỉ với một nhóm nhỏ những sinh viên yêu thích tiếng Anh, đến nay EEC đã trở thành ngôi nhà chung của hàng trăm thành viên qua nhiều thế hệ, với các hoạt động sinh hoạt định kỳ, cuộc thi học thuật, workshop và hoạt động thiện nguyện.",
        "Với tinh thần “Speak up – Stand out”, EEC luôn đồng hành cùng sinh viên trên hành trình tự tin hội nhập."
      ],
      en: [
        "The English Club of the Faculty of Economics and Management (EEC) was founded to create a friendly, dynamic environment where students can practise English and soft skills right on campus.",
        "Starting with a small group of English lovers, EEC has grown into a home for hundreds of members across many generations, with regular meetups, academic contests, workshops and volunteer projects.",
        "With the spirit of “Speak up – Stand out”, EEC walks alongside students on their journey to confident global integration."
      ]
    },
    facts: [
      { icon: "calendar", label: { vi: "Ngày thành lập", en: "Founded" }, value: { vi: "15/03/2017", en: "March 15, 2017" } },
      { icon: "building", label: { vi: "Trực thuộc", en: "Under" }, value: { vi: "Liên chi đoàn Khoa Kinh tế và Quản lý", en: "Youth Union of the Faculty of Economics and Management" } },
      { icon: "school", label: { vi: "Đơn vị", en: "Institution" }, value: { vi: "Khoa Kinh tế và Quản lý – Học viện Nông nghiệp Việt Nam", en: "Faculty of Economics and Management – Vietnam National University of Agriculture" } },
      { icon: "pin", label: { vi: "Địa chỉ", en: "Address" }, value: { vi: "Trâu Quỳ, Gia Lâm, Hà Nội", en: "Trau Quy, Gia Lam, Hanoi" } },
      { icon: "quote", label: { vi: "Khẩu hiệu", en: "Slogan" }, value: { vi: "Speak up – Stand out", en: "Speak up – Stand out" } }
    ],
    stats: [
      { value: "auto-years", suffix: "+", label: { vi: "Năm hoạt động", en: "Years active" } },
      { value: 500, suffix: "+", label: { vi: "Thành viên qua các thế hệ", en: "Members over the years" } },
      { value: 60, suffix: "+", label: { vi: "Sự kiện đã tổ chức", en: "Events organized" } },
      { value: 12, suffix: "", label: { vi: "Giải thưởng & khen thưởng", en: "Awards & honours" } }
    ],
    /* Các đời Chủ nhiệm – sắp xếp từ cũ đến mới */
    leaders: [
      { term: "2017 – 2018", name: "Nguyễn Văn A", note: { vi: "Chủ nhiệm sáng lập · K59", en: "Founding President · K59" } },
      { term: "2018 – 2019", name: "Trần Thị B", note: { vi: "K60 · Kinh tế", en: "K60 · Economics" } },
      { term: "2019 – 2021", name: "Lê Văn C", note: { vi: "K61 · Quản trị kinh doanh", en: "K61 · Business Administration" } },
      { term: "2021 – 2022", name: "Phạm Thị D", note: { vi: "K63 · Kinh tế nông nghiệp", en: "K63 · Agricultural Economics" } },
      { term: "2022 – 2024", name: "Hoàng Văn E", note: { vi: "K65 · Kinh tế đầu tư", en: "K65 · Investment Economics" } },
      { term: "2024 – nay", name: "Vũ Thị F", note: { vi: "Chủ nhiệm đương nhiệm · K67", en: "Current President · K67" } }
    ]
  },

  /* ------------------------------------------------------------------
     4. THÀNH TÍCH
     icon: trophy | medal | star | users | handshake | globe
     ------------------------------------------------------------------ */
  achievements: [
    {
      icon: "trophy", year: "2024",
      title: { vi: "CLB học thuật tiêu biểu", en: "Outstanding Academic Club" },
      desc: { vi: "Được Học viện Nông nghiệp Việt Nam khen thưởng vì những đóng góp cho phong trào học thuật sinh viên.", en: "Honoured by VNUA for contributions to the student academic movement." }
    },
    {
      icon: "medal", year: "2023",
      title: { vi: "Giải Nhất Olympic Tiếng Anh", en: "1st Prize – English Olympiad" },
      desc: { vi: "Thành viên CLB đạt giải Nhất cuộc thi Olympic Tiếng Anh cấp Học viện.", en: "Club members won 1st prize at the university-level English Olympiad." }
    },
    {
      icon: "star", year: "2023",
      title: { vi: "Bằng khen Đoàn Thanh niên", en: "Youth Union Certificate of Merit" },
      desc: { vi: "Ghi nhận thành tích xuất sắc trong công tác Đoàn và phong trào thanh niên.", en: "Recognised for excellent work in Youth Union activities." }
    },
    {
      icon: "users", year: "2017 – nay",
      title: { vi: "500+ thành viên", en: "500+ members" },
      desc: { vi: "Hơn 500 sinh viên đã sinh hoạt và trưởng thành cùng EEC qua các thế hệ.", en: "More than 500 students have grown with EEC across generations." }
    },
    {
      icon: "handshake", year: "2022",
      title: { vi: "Đối tác đồng hành", en: "Trusted partnerships" },
      desc: { vi: "Hợp tác cùng các trung tâm Anh ngữ và doanh nghiệp tổ chức workshop, học bổng cho sinh viên.", en: "Partnering with language centres and companies for workshops and scholarships." }
    },
    {
      icon: "globe", year: "2025",
      title: { vi: "Giao lưu quốc tế", en: "International exchange" },
      desc: { vi: "Tổ chức giao lưu văn hoá với sinh viên quốc tế đang học tập tại Học viện.", en: "Hosted cultural exchanges with international students at VNUA." }
    }
  ],

  /* ------------------------------------------------------------------
     5. SỰ KIỆN ĐÃ TỔ CHỨC (10 sự kiện × 4 ảnh)
     Ảnh đặt tên: images/events/e1-1.jpg, e1-2.jpg, e1-3.jpg, e1-4.jpg ...
     ------------------------------------------------------------------ */
  events: [
    {
      year: 2017,
      title: { vi: "Lễ ra mắt CLB & English Day", en: "Club Launch & English Day" },
      summary: { vi: "Buổi ra mắt chính thức của EEC, mở đầu hành trình lan toả tình yêu tiếng Anh tới sinh viên Khoa.", en: "EEC's official debut, kicking off the journey of spreading the love of English across the faculty." },
      activities: {
        vi: ["Giới thiệu sứ mệnh, cơ cấu tổ chức CLB", "Mini game & thử thách nói tiếng Anh 60 giây", "Tuyển thành viên thế hệ đầu tiên"],
        en: ["Introduced the club's mission and structure", "Mini games & a 60-second English speaking challenge", "Recruited the very first generation of members"]
      },
      images: ["images/events/e1-1.jpg", "images/events/e1-2.jpg", "images/events/e1-3.jpg", "images/events/e1-4.jpg"]
    },
    {
      year: 2018,
      title: { vi: "Cuộc thi hùng biện “Speak Up”", en: "“Speak Up” Speaking Contest" },
      summary: { vi: "Sân chơi hùng biện tiếng Anh dành cho sinh viên toàn Khoa với chủ đề kinh tế – xã hội.", en: "An English public speaking contest for the whole faculty on socio-economic topics." },
      activities: {
        vi: ["Vòng loại online với hơn 80 bài dự thi", "Bán kết thuyết trình trước ban giám khảo", "Chung kết & trao giải tại Hội trường Khoa"],
        en: ["Online qualifier with 80+ entries", "Semi-final presentations before the judges", "Grand final & award ceremony at the faculty hall"]
      },
      images: ["images/events/e2-1.jpg", "images/events/e2-2.jpg", "images/events/e2-3.jpg", "images/events/e2-4.jpg"]
    },
    {
      year: 2019,
      title: { vi: "Halloween Night", en: "Halloween Night" },
      summary: { vi: "Đêm hội hoá trang đầy màu sắc, giúp sinh viên tìm hiểu văn hoá phương Tây qua trò chơi tiếng Anh.", en: "A colourful costume party introducing Western culture through English games." },
      activities: {
        vi: ["Cuộc thi hoá trang ấn tượng", "Kể chuyện kinh dị bằng tiếng Anh", "Trò chơi “Trick or Treat” giành quà"],
        en: ["Costume contest", "Spooky storytelling in English", "“Trick or Treat” games with prizes"]
      },
      images: ["images/events/e3-1.jpg", "images/events/e3-2.jpg", "images/events/e3-3.jpg", "images/events/e3-4.jpg"]
    },
    {
      year: 2020,
      title: { vi: "Chuỗi EEC Online Talks", en: "EEC Online Talks Series" },
      summary: { vi: "Giữ lửa sinh hoạt trong mùa dịch với chuỗi buổi nói chuyện tiếng Anh trực tuyến hằng tuần.", en: "Keeping the spirit alive during the pandemic with weekly online English talks." },
      activities: {
        vi: ["12 buổi talk trực tuyến qua Zoom", "Khách mời là cựu sinh viên & giảng viên", "Phòng luyện nói theo nhóm nhỏ"],
        en: ["12 online sessions via Zoom", "Guest speakers: alumni & lecturers", "Small-group speaking rooms"]
      },
      images: ["images/events/e4-1.jpg", "images/events/e4-2.jpg", "images/events/e4-3.jpg", "images/events/e4-4.jpg"]
    },
    {
      year: 2021,
      title: { vi: "Workshop “Road to IELTS 7.0”", en: "“Road to IELTS 7.0” Workshop" },
      summary: { vi: "Workshop chia sẻ lộ trình và bí quyết ôn luyện IELTS từ các diễn giả đạt band điểm cao.", en: "A workshop sharing IELTS roadmaps and tips from high-band speakers." },
      activities: {
        vi: ["Chia sẻ chiến lược 4 kỹ năng", "Thi thử Speaking 1-1 với diễn giả", "Tặng tài liệu & học bổng khoá học"],
        en: ["Strategies for all 4 skills", "1-on-1 mock Speaking tests", "Free materials & course scholarships"]
      },
      images: ["images/events/e5-1.jpg", "images/events/e5-2.jpg", "images/events/e5-3.jpg", "images/events/e5-4.jpg"]
    },
    {
      year: 2022,
      title: { vi: "English Camping “Green Camp”", en: "“Green Camp” English Camping" },
      summary: { vi: "Chuyến cắm trại 2 ngày 1 đêm, kết hợp rèn luyện tiếng Anh và kỹ năng làm việc nhóm.", en: "A 2-day camping trip combining English practice and teamwork." },
      activities: {
        vi: ["Trò chơi vận động tập thể bằng tiếng Anh", "Đêm lửa trại & văn nghệ", "Thử thách “Survival English”"],
        en: ["Team-building games in English", "Campfire night & performances", "“Survival English” challenges"]
      },
      images: ["images/events/e6-1.jpg", "images/events/e6-2.jpg", "images/events/e6-3.jpg", "images/events/e6-4.jpg"]
    },
    {
      year: 2023,
      title: { vi: "Giải tranh biện “Econ Debate”", en: "“Econ Debate” Tournament" },
      summary: { vi: "Giải tranh biện tiếng Anh theo thể thức British Parliamentary về các vấn đề kinh tế nóng.", en: "A British Parliamentary-style English debate tournament on hot economic issues." },
      activities: {
        vi: ["Training kỹ năng tranh biện cho 16 đội", "Vòng bảng & vòng loại trực tiếp", "Chung kết với giám khảo khách mời"],
        en: ["Debate training for 16 teams", "Group stage & knockout rounds", "Grand final with guest judges"]
      },
      images: ["images/events/e7-1.jpg", "images/events/e7-2.jpg", "images/events/e7-3.jpg", "images/events/e7-4.jpg"]
    },
    {
      year: 2024,
      title: { vi: "Merry EEC-mas", en: "Merry EEC-mas" },
      summary: { vi: "Đêm Giáng sinh ấm áp với âm nhạc, trò chơi và trao đổi quà Secret Santa giữa các thành viên.", en: "A warm Christmas night with music, games and a Secret Santa gift exchange." },
      activities: {
        vi: ["Biểu diễn ca nhạc tiếng Anh", "Secret Santa & bốc thăm may mắn", "Gửi thiệp chúc mừng bằng tiếng Anh"],
        en: ["English music performances", "Secret Santa & lucky draw", "Writing English greeting cards"]
      },
      images: ["images/events/e8-1.jpg", "images/events/e8-2.jpg", "images/events/e8-3.jpg", "images/events/e8-4.jpg"]
    },
    {
      year: 2025,
      title: { vi: "Thiện nguyện “English for Kids”", en: "“English for Kids” Volunteer Trip" },
      summary: { vi: "Chuyến đi thiện nguyện dạy tiếng Anh và trao quà cho các em nhỏ vùng nông thôn.", en: "A volunteer trip teaching English and giving gifts to children in rural areas." },
      activities: {
        vi: ["Lớp học tiếng Anh vui nhộn cho 100+ em nhỏ", "Trao tặng sách vở, đồ dùng học tập", "Trò chơi & văn nghệ giao lưu"],
        en: ["Fun English classes for 100+ children", "Donated books and school supplies", "Games & performances"]
      },
      images: ["images/events/e9-1.jpg", "images/events/e9-2.jpg", "images/events/e9-3.jpg", "images/events/e9-4.jpg"]
    },
    {
      year: 2025,
      title: { vi: "Giao lưu văn hoá quốc tế", en: "International Culture Exchange" },
      summary: { vi: "Buổi giao lưu cùng sinh viên quốc tế, cùng chia sẻ về văn hoá, ẩm thực và cuộc sống du học.", en: "A meetup with international students sharing culture, food and student life abroad." },
      activities: {
        vi: ["Gian hàng văn hoá các quốc gia", "Talkshow “Life as an international student”", "Workshop ẩm thực Việt Nam"],
        en: ["Country culture booths", "Talk show “Life as an international student”", "Vietnamese food workshop"]
      },
      images: ["images/events/e10-1.jpg", "images/events/e10-2.jpg", "images/events/e10-3.jpg", "images/events/e10-4.jpg"]
    }
  ],

  /* ------------------------------------------------------------------
     6. CHỮ TRÊN GIAO DIỆN (ít khi cần sửa)
     ------------------------------------------------------------------ */
  i18n: {
    "meta.title": { vi: "EEC – CLB Tiếng Anh Khoa Kinh tế và Quản lý · VNUA", en: "EEC – English Club, Faculty of Economics and Management · VNUA" },
    "brand.sub": { vi: "CLB Tiếng Anh · Khoa KT&QL", en: "English Club · FEM · VNUA" },
    "nav.about": { vi: "Giới thiệu", en: "About" },
    "nav.achievements": { vi: "Thành tích", en: "Achievements" },
    "nav.events": { vi: "Sự kiện", en: "Events" },
    "nav.contact": { vi: "Liên hệ", en: "Contact" },
    "nav.menu": { vi: "Mở menu", en: "Open menu" },

    "bar.upcoming": { vi: "Sắp diễn ra", en: "Coming up" },
    "bar.live": { vi: "Đang diễn ra", en: "Happening now" },
    "bar.details": { vi: "Xem chi tiết", en: "Details" },
    "bar.close": { vi: "Ẩn thông báo", en: "Dismiss" },

    "up.kicker": { vi: "Sự kiện sắp tới", en: "Upcoming event" },
    "up.topic": { vi: "Chủ đề", en: "Theme" },
    "up.time": { vi: "Thời gian", en: "Time" },
    "up.place": { vi: "Địa điểm", en: "Venue" },
    "up.register": { vi: "Đăng ký tham gia", en: "Register now" },
    "up.calendar": { vi: "Thêm vào lịch", en: "Add to calendar" },
    "up.liveNow": { vi: "Sự kiện đang diễn ra – đến ngay nhé!", en: "The event is live – come join us!" },
    "cd.d": { vi: "Ngày", en: "Days" },
    "cd.h": { vi: "Giờ", en: "Hours" },
    "cd.m": { vi: "Phút", en: "Minutes" },
    "cd.s": { vi: "Giây", en: "Seconds" },
    "cd.short": { vi: "N", en: "d" },

    "hero.eyebrow": { vi: "CLB Tiếng Anh · Khoa Kinh tế và Quản lý · Học viện Nông nghiệp Việt Nam", en: "English Club · Faculty of Economics and Management · VNUA" },
    "hero.title": { vi: "Cùng nhau", en: "Together we" },
    "hero.words": { vi: ["nói tiếng Anh", "kết nối", "toả sáng", "trưởng thành"], en: ["speak up", "connect", "shine", "grow"] },
    "hero.lead": { vi: "EEC là nơi sinh viên Khoa Kinh tế và Quản lý rèn luyện tiếng Anh, phát triển kỹ năng và kết nối với những người bạn cùng đam mê.", en: "EEC is where students of the Faculty of Economics and Management practise English, build skills and connect with like-minded friends." },
    "hero.cta1": { vi: "Khám phá sự kiện", en: "Explore events" },
    "hero.cta2": { vi: "Theo dõi Fanpage", en: "Follow our Fanpage" },

    "about.kicker": { vi: "01 · Về chúng tôi", en: "01 · About us" },
    "about.title": { vi: "Câu chuyện của EEC", en: "The EEC story" },
    "about.lead": { vi: "Hành trình hình thành và phát triển của một cộng đồng yêu tiếng Anh.", en: "How a community of English lovers was born and grew." },
    "about.card": { vi: "Thông tin CLB", en: "Club profile" },
    "about.leaders": { vi: "Các đời Chủ nhiệm", en: "Club Presidents" },

    "ach.kicker": { vi: "02 · Thành tích", en: "02 · Achievements" },
    "ach.title": { vi: "Dấu ấn đã đạt được", en: "Milestones we're proud of" },
    "ach.lead": { vi: "Những ghi nhận cho nỗ lực của các thế hệ thành viên EEC.", en: "Recognition for the efforts of every EEC generation." },

    "ev.kicker": { vi: "03 · Sự kiện", en: "03 · Events" },
    "ev.title": { vi: "Hoạt động nổi bật", en: "Signature events" },
    "ev.lead": { vi: "Nhấn vào từng sự kiện để xem ảnh và chi tiết hoạt động.", en: "Tap an event to see photos and what we did." },
    "ev.all": { vi: "Tất cả", en: "All" },
    "ev.view": { vi: "Xem chi tiết", en: "View details" },
    "ev.photos": { vi: "4 ảnh", en: "4 photos" },
    "ev.did": { vi: "Chúng mình đã làm gì?", en: "What we did" },
    "ev.prev": { vi: "Ảnh trước", en: "Previous photo" },
    "ev.next": { vi: "Ảnh sau", en: "Next photo" },

    "join.title": { vi: "Sẵn sàng nói tiếng Anh tự tin hơn?", en: "Ready to speak English with confidence?" },
    "join.text": { vi: "Nhắn tin cho EEC để nhận thông tin tuyển thành viên và các sự kiện sắp tới.", en: "Message EEC to hear about recruitment and upcoming events." },
    "join.btn": { vi: "Nhắn tin qua Messenger", en: "Message us on Messenger" },

    "ft.desc": { vi: "CLB Tiếng Anh Khoa Kinh tế và Quản lý – Học viện Nông nghiệp Việt Nam. Speak up – Stand out.", en: "English Club of the Faculty of Economics and Management – Vietnam National University of Agriculture. Speak up – Stand out." },
    "ft.links": { vi: "Liên kết nhanh", en: "Quick links" },
    "ft.connect": { vi: "Kết nối với EEC", en: "Connect with EEC" },
    "ft.fb": { vi: "Trang chủ Facebook", en: "Facebook Page" },
    "ft.msg": { vi: "Liên hệ Messenger", en: "Chat on Messenger" },
    "ft.ig": { vi: "Instagram", en: "Instagram" },
    "ft.address": { vi: "Khoa Kinh tế và Quản lý, Học viện Nông nghiệp Việt Nam, Trâu Quỳ, Gia Lâm, Hà Nội", en: "Faculty of Economics and Management, VNUA, Trau Quy, Gia Lam, Hanoi" },
    "ft.rights": { vi: "Bản quyền thuộc về EEC – CLB Tiếng Anh Khoa Kinh tế và Quản lý.", en: "All rights reserved by EEC – English Club, Faculty of Economics and Management." },
    "ft.top": { vi: "Lên đầu trang", en: "Back to top" },
    "close": { vi: "Đóng", en: "Close" }
  }
};
