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
    messenger: "https://www.facebook.com/messages/t/565743097110690",
    instagram: "https://www.instagram.com/vnua.eec/",
    email: "vnua.eec@gmail.com" // để trống thì sẽ ẩn
  },

  /* ------------------------------------------------------------------
     2. SỰ KIỆN SẮP DIỄN RA (pop-up + thanh thông báo + đếm ngược)
     - enabled: true để bật, false để tắt
     - start / end: thời gian theo định dạng "YYYY-MM-DDTHH:mm:ss+07:00"
     - Pop-up tự ẩn sau khi sự kiện kết thúc.
     ------------------------------------------------------------------ */
  upcomingEvent: {
    enabled: false, // TẠM TẮT – bật lại (true) khi có sự kiện sắp tới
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
    foundedYear: 2018,          // dùng để tính "số năm hoạt động"
    foundedDate: { vi: "18/01/2018", en: "January 18, 2018" },
    story: {
      vi: [
        "EEC (Economics English Club) là câu lạc bộ tiếng Anh trực thuộc Khoa Kinh tế và Quản lý, Học viện Nông nghiệp Việt Nam, thành lập ngày 18/01/2018.",
        "Ngay năm đầu, EEC cùng các CLB trong Khoa tổ chức đêm hội Passion 2018 và có chuyến đi đầu tiên tới Bảo tàng Dân tộc học Việt Nam. Từ một nhóm nhỏ, EEC dần trở thành ngôi nhà chung của nhiều thế hệ sinh viên yêu tiếng Anh.",
        "Những năm gần đây, EEC mở rộng giao lưu quốc tế cùng sinh viên Đại học Aoyama Gakuin (Nhật Bản), sinh viên Tasmania (Úc) và nhiều workshop, chương trình hội nhập.",
        "Với tinh thần “Together to the Best”, EEC đồng hành cùng sinh viên trên hành trình tự tin sử dụng tiếng Anh và hội nhập."
      ],
      en: [
        "EEC (Economics English Club) is an English club under the Faculty of Economics and Management, Vietnam National University of Agriculture, founded on January 18, 2018.",
        "In its very first year, EEC co-hosted Passion 2018 with the faculty's clubs and took its first trip to the Vietnam Museum of Ethnology. From a small group, EEC has grown into a home for generations of English-loving students.",
        "In recent years, EEC has expanded its international exchanges with students from Aoyama Gakuin University (Japan) and Tasmania (Australia), alongside workshops and integration programmes.",
        "With the spirit of “Together to the Best”, EEC helps students use English with confidence and connect with the world."
      ]
    },
    facts: [
      { icon: "calendar", label: { vi: "Ngày thành lập", en: "Founded" }, value: { vi: "18/01/2018", en: "January 18, 2018" } },
      { icon: "building", label: { vi: "Trực thuộc", en: "Under" }, value: { vi: "Liên chi đoàn Khoa Kinh tế và Quản lý", en: "Youth Union of the Faculty of Economics and Management" } },
      { icon: "school", label: { vi: "Đơn vị", en: "Institution" }, value: { vi: "Khoa Kinh tế và Quản lý – Học viện Nông nghiệp Việt Nam", en: "Faculty of Economics and Management – Vietnam National University of Agriculture" } },
      { icon: "pin", label: { vi: "Địa chỉ", en: "Address" }, value: { vi: "Trâu Quỳ, Gia Lâm, Hà Nội", en: "Trau Quy, Gia Lam, Hanoi" } },
      { icon: "quote", label: { vi: "Khẩu hiệu", en: "Slogan" }, value: { vi: "Together to the Best", en: "Together to the Best" } }
    ],
    stats: [
      { value: "auto-years", suffix: "+", label: { vi: "Năm hoạt động", en: "Years active" } },
      { value: "auto-events", suffix: "", label: { vi: "Sự kiện tiêu biểu", en: "Signature events" } },
      { value: 8, suffix: "", label: { vi: "Thế hệ Ban chủ nhiệm", en: "Leadership generations" } },
      { value: 3, suffix: "", label: { vi: "Mùa giao lưu cùng ĐH Aoyama Gakuin", en: "Exchange seasons with Aoyama Gakuin" } }
    ],
    /* Các đời Chủ nhiệm (tên chính) & Phó chủ nhiệm (trong note) – sắp xếp từ cũ đến mới */
    leaders: [
      { term: "2018 – 2019", name: "Lê Văn Dũng", note: { vi: "Chủ nhiệm sáng lập", en: "Founding President" } },
      { term: "2019 – 2020", name: "Tạ Quốc Anh", note: { vi: "Phó CN: Nguyễn Thu Bình", en: "Vice President: Nguyễn Thu Bình" } },
      { term: "2020 – 2022", name: "Nguyễn Thị Thu Huyền", note: { vi: "Phó CN: Nguyễn Thị Linh, Hoàng Linh Anh", en: "Vice Presidents: Nguyễn Thị Linh, Hoàng Linh Anh" } },
      { term: "2022 – 2023", name: "Nguyễn Đình Anh Duy", note: { vi: "Phó CN: Hoàng Hồng Nhung", en: "Vice President: Hoàng Hồng Nhung" } },
      { term: "2023 – 2024", name: "Vũ Việt Trung", note: { vi: "Phó CN: Bùi Thị Thu Hường, Nguyễn Văn Phú", en: "Vice Presidents: Bùi Thị Thu Hường, Nguyễn Văn Phú" } },
      { term: "2024 – 2025", name: "Nguyễn Minh Chinh", note: { vi: "Phó CN: Bùi Thị Bích Ngọc, Đỗ Tiến Đạt", en: "Vice Presidents: Bùi Thị Bích Ngọc, Đỗ Tiến Đạt" } },
      { term: "2025 – 2026", name: "Nguyễn Trường Xuan", note: { vi: "Đương nhiệm · Phó CN: Dương Thị Kim Ngân, Trần Đức Duy", en: "Current · Vice Presidents: Dương Thị Kim Ngân, Trần Đức Duy" } }
    ]
  },

  /* ------------------------------------------------------------------
     4. THÀNH TÍCH
     icon: trophy | medal | star | users | handshake | globe
     ------------------------------------------------------------------ */
  achievements: [
    {
      icon: "medal", year: "2019",
      title: { vi: "Giải Nhất Cặp đôi Kinh tế", en: "1st Prize – “Economics Couple”" },
      desc: { vi: "Thành viên Koemseang Boray (K62KTNNE) – đại diện duy nhất của EEC – giành giải Nhất cuộc thi Cặp đôi Kinh tế.", en: "Koemseang Boray (K62KTNNE), EEC's only contestant, won 1st prize at the “Economics Couple” contest." }
    },
    {
      icon: "globe", year: "2024 – 2026",
      title: { vi: "3 mùa giao lưu cùng Aoyama Gakuin", en: "3 exchange seasons with Aoyama Gakuin" },
      desc: { vi: "Đồng hành cùng chương trình giao lưu sinh viên với Đại học Aoyama Gakuin (Nhật Bản) trong 3 năm liên tiếp.", en: "Partnered in the student exchange programme with Aoyama Gakuin University (Japan) three years in a row." }
    },
    {
      icon: "handshake", year: "2024 – 2025",
      title: { vi: "Kết nối sinh viên quốc tế", en: "Connecting with international students" },
      desc: { vi: "Giao lưu cùng sinh viên Tasmania (Úc) và tham gia Triển lãm Nghệ thuật Công nghệ Nông nghiệp Argentina.", en: "Met students from Tasmania (Australia) and joined the Argentine Agricultural Technology Art Exhibition." }
    },
    {
      icon: "star", year: "2024 – 2025",
      title: { vi: "Workshop cùng doanh nghiệp & SDGs", en: "Workshops with partners & on SDGs" },
      desc: { vi: "Tổ chức AEON Workshop (2024) và SDGs Workshop về các Mục tiêu Phát triển Bền vững (2025).", en: "Hosted the AEON Workshop (2024) and an SDGs Workshop on the Sustainable Development Goals (2025)." }
    },
    {
      icon: "users", year: "2018 – nay",
      title: { vi: "8 thế hệ Ban chủ nhiệm", en: "8 leadership generations" },
      desc: { vi: "Từ người sáng lập Lê Văn Dũng đến nay, mỗi thế hệ Ban chủ nhiệm đều tiếp nối và phát triển CLB.", en: "From founder Lê Văn Dũng to today, every leadership team has carried the club forward." }
    },
    {
      icon: "trophy", year: "2018 – 2026",
      title: { vi: "20 sự kiện tiêu biểu", en: "20 signature events" },
      desc: { vi: "Từ Passion 2018 đến UniGO Program 2026: giao lưu văn hoá, workshop, định hướng thành viên và nhiều hơn nữa.", en: "From Passion 2018 to UniGO Program 2026: cultural exchanges, workshops, member orientations and more." }
    }
  ],

  /* ------------------------------------------------------------------
     5. SỰ KIỆN ĐÃ TỔ CHỨC (ghi từ cũ nhất → mới nhất; số EVENT đánh theo thứ tự này, web tự hiển thị mới nhất lên trên)
     - Mỗi sự kiện có thể có BAO NHIÊU ẢNH CŨNG ĐƯỢC.
       Thẻ ngoài trang hiện vài ảnh đại diện, bấm vào để xem cả bộ.
     - Ảnh đặt trong images/events/<tên-thư-mục>/1.jpg, 2.jpg, ...
     - activities: các hoạt động đã làm (để trống thì ẩn mục này)
     ------------------------------------------------------------------ */
  events: [
    // Thêm sự kiện mới vào CUỐI danh sách
    {
      year: 2018,
      title: { vi: "Passion 2018", en: "Passion 2018" },
      summary: { vi: "Đêm prom đầu tiên của khối CLB Khoa Kinh tế & PTNT – dấu mốc mở đầu hành trình của EEC.", en: "The first prom night of the faculty's clubs – the milestone that began EEC's journey." },
      activities: { vi: ["Đêm tiệc prom cùng các CLB trong Khoa", "Bình chọn King & Queen của đêm hội", "Gắn kết thành viên EEC từ những ngày đầu"], en: ["A prom night with the faculty's clubs", "Crowning the night's King & Queen", "Bonding EEC members from day one"] },
      images: [
        "images/events/2018-passion/1.jpg",
        "images/events/2018-passion/2.jpg",
        "images/events/2018-passion/3.jpg",
        "images/events/2018-passion/4.jpg",
        "images/events/2018-passion/5.jpg",
        "images/events/2018-passion/6.jpg"
      ]
    },
    {
      year: 2018,
      title: { vi: "Chuyến đi đầu tiên của EEC", en: "EEC's 1st Trip" },
      summary: { vi: "Chuyến đi đầu tiên của EEC tới Bảo tàng Dân tộc học Việt Nam.", en: "EEC's first trip, to the Vietnam Museum of Ethnology." },
      activities: { vi: ["Tìm hiểu văn hoá các dân tộc Việt Nam", "Thuyết trình bằng tiếng Anh về điều mỗi người ấn tượng"], en: ["Learning about Vietnam's ethnic cultures", "English presentations on what impressed each member"] },
      images: [
        "images/events/2018-trip/1.jpg",
        "images/events/2018-trip/2.jpg",
        "images/events/2018-trip/3.jpg",
        "images/events/2018-trip/4.jpg"
      ]
    },
    {
      year: 2019,
      title: { vi: "Cặp đôi Kinh tế", en: "Economics Couple Contest" },
      summary: { vi: "Đại diện duy nhất của EEC – Koemseang Boray (K62KTNNE) – giành giải Nhất cuộc thi.", en: "EEC's only contestant, Koemseang Boray (K62KTNNE), won 1st prize." },
      activities: { vi: ["Giải Nhất cuộc thi Cặp đôi Kinh tế", "Koemseang Boray – Kinh tế Nông nghiệp, sau học thạc sĩ tại Chiang Mai University"], en: ["1st prize at the Economics Couple contest", "Koemseang Boray – Agricultural Economics, later a master's student at Chiang Mai University"] },
      images: [
        "images/events/2019-cap-doi-kinh-te/1.jpg",
        "images/events/2019-cap-doi-kinh-te/2.jpg",
        "images/events/2019-cap-doi-kinh-te/3.jpg",
        "images/events/2019-cap-doi-kinh-te/4.jpg"
      ]
    },
    {
      year: 2019,
      title: { vi: "Sinh nhật 1 tuổi EEC", en: "EEC's 1st Birthday" },
      summary: { vi: "Gặp mặt đầu năm và mừng sinh nhật 1 tuổi của CLB (17/01/2019).", en: "New Year gathering and the club's 1st birthday (January 17, 2019)." },
      activities: { vi: ["Sự góp mặt của anh Lê Văn Dũng – Chủ nhiệm sáng lập", "Văn nghệ và trò chơi giữa các thành viên", "Tri ân Nhà trường, Khoa và thầy cô đã đồng hành"], en: ["Founding president Lê Văn Dũng joined the celebration", "Performances and games among members", "Thanks to the university, faculty and teachers for their support"] },
      images: [
        "images/events/2019-sinh-nhat/1.jpg",
        "images/events/2019-sinh-nhat/2.jpg"
      ]
    },
    {
      year: 2020,
      title: { vi: "XMAS PRO x EEC", en: "XMAS PRO x EEC" },
      summary: { vi: "Buổi sinh hoạt Giáng sinh ấm áp của đại gia đình EEC.", en: "A cosy Christmas gathering of the EEC family." },
      activities: { vi: ["Cây thông, bánh kẹo và trò chơi Giáng sinh", "Âm nhạc và giao lưu giữa các thành viên"], en: ["Christmas tree, sweets and games", "Music and time together"] },
      images: [
        "images/events/2020-noel/1.jpg",
        "images/events/2020-noel/2.jpg",
        "images/events/2020-noel/3.jpg",
        "images/events/2020-noel/4.jpg",
        "images/events/2020-noel/5.jpg"
      ]
    },
    {
      year: 2023,
      title: { vi: "Cultural Exchange: Tết Khmer", en: "Cultural Exchange: Khmer New Year" },
      summary: { vi: "Giao lưu văn hoá, cùng tìm hiểu Tết cổ truyền của người Khmer.", en: "A cultural exchange exploring the traditional Khmer New Year." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm, VD: ["Hoạt động 1", "Hoạt động 2"]
      images: [
        "images/events/2023-tet-khmer/1.jpg",
        "images/events/2023-tet-khmer/2.jpg",
        "images/events/2023-tet-khmer/3.jpg"
      ]
    },
    {
      year: 2023,
      title: { vi: "Orientation 2023", en: "Orientation 2023" },
      summary: { vi: "Buổi Orientation 2023 – định hướng và gắn kết các thành viên EEC.", en: "Orientation 2023 – welcoming and connecting EEC members." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm, VD: ["Hoạt động 1", "Hoạt động 2"]
      images: [
        "images/events/2023-orientation/1.jpg",
        "images/events/2023-orientation/2.jpg",
        "images/events/2023-orientation/3.jpg",
        "images/events/2023-orientation/4.jpg",
        "images/events/2023-orientation/5.jpg",
        "images/events/2023-orientation/6.jpg",
        "images/events/2023-orientation/7.jpg",
        "images/events/2023-orientation/8.jpg"
      ]
    },
    {
      year: 2024,
      title: { vi: "Gặp gỡ sinh viên Tasmania", en: "Meeting Tasmania Students" },
      summary: { vi: "Buổi gặp gỡ, giao lưu với sinh viên đến từ Tasmania (Úc).", en: "A meet-up and exchange with students from Tasmania, Australia." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm, VD: ["Hoạt động 1", "Hoạt động 2"]
      images: [
        "images/events/2024-tasmania/1.jpg",
        "images/events/2024-tasmania/2.jpg",
        "images/events/2024-tasmania/3.jpg",
        "images/events/2024-tasmania/4.jpg",
        "images/events/2024-tasmania/5.jpg"
      ]
    },
    {
      year: 2024,
      title: { vi: "Get Ready for English 2024", en: "Get Ready for English 2024" },
      summary: { vi: "Sự kiện Get Ready for English 2024 của EEC.", en: "EEC's Get Ready for English 2024 event." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm, VD: ["Hoạt động 1", "Hoạt động 2"]
      images: [
        "images/events/2024-get-ready-for-english/1.jpg",
        "images/events/2024-get-ready-for-english/2.jpg",
        "images/events/2024-get-ready-for-english/3.jpg",
        "images/events/2024-get-ready-for-english/4.jpg"
      ]
    },
    {
      year: 2024,
      title: { vi: "Giao lưu văn hoá cùng ĐH Aoyama Gakuin (lần 1)", en: "Aoyama Gakuin University Cultural Exchange (1st)" },
      summary: { vi: "Chương trình giao lưu văn hoá lần thứ nhất với sinh viên Đại học Aoyama Gakuin (Nhật Bản).", en: "The first cultural exchange programme with students of Aoyama Gakuin University (Japan)." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm, VD: ["Hoạt động 1", "Hoạt động 2"]
      images: [
        "images/events/2024-aoyama-gakuin/1.jpg",
        "images/events/2024-aoyama-gakuin/2.jpg",
        "images/events/2024-aoyama-gakuin/3.jpg",
        "images/events/2024-aoyama-gakuin/4.jpg",
        "images/events/2024-aoyama-gakuin/5.jpg",
        "images/events/2024-aoyama-gakuin/6.jpg",
        "images/events/2024-aoyama-gakuin/7.jpg",
        "images/events/2024-aoyama-gakuin/8.jpg",
        "images/events/2024-aoyama-gakuin/9.jpg"
      ]
    },
    {
      year: 2024,
      title: { vi: "AEON Workshop", en: "AEON Workshop" },
      summary: { vi: "Buổi workshop AEON do EEC tổ chức dành cho sinh viên.", en: "The AEON Workshop organised by EEC for students." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm, VD: ["Hoạt động 1", "Hoạt động 2"]
      images: [
        "images/events/2024-aeon-workshop/1.jpg",
        "images/events/2024-aeon-workshop/2.jpg",
        "images/events/2024-aeon-workshop/3.jpg",
        "images/events/2024-aeon-workshop/4.jpg",
        "images/events/2024-aeon-workshop/5.jpg",
        "images/events/2024-aeon-workshop/6.jpg",
        "images/events/2024-aeon-workshop/7.jpg",
        "images/events/2024-aeon-workshop/8.jpg",
        "images/events/2024-aeon-workshop/9.jpg",
        "images/events/2024-aeon-workshop/10.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "Giao lưu cùng ĐH Aoyama Gakuin (lần 2)", en: "Aoyama Gakuin University Student Exchange (2nd)" },
      summary: { vi: "Chương trình giao lưu sinh viên lần thứ hai với Đại học Aoyama Gakuin (Nhật Bản).", en: "The second student exchange programme with Aoyama Gakuin University (Japan)." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-aoyama-gakuin-2/1.jpg",
        "images/events/2025-aoyama-gakuin-2/2.jpg",
        "images/events/2025-aoyama-gakuin-2/3.jpg",
        "images/events/2025-aoyama-gakuin-2/4.jpg",
        "images/events/2025-aoyama-gakuin-2/5.jpg",
        "images/events/2025-aoyama-gakuin-2/6.jpg",
        "images/events/2025-aoyama-gakuin-2/7.jpg",
        "images/events/2025-aoyama-gakuin-2/8.jpg",
        "images/events/2025-aoyama-gakuin-2/9.jpg",
        "images/events/2025-aoyama-gakuin-2/10.jpg",
        "images/events/2025-aoyama-gakuin-2/11.jpg",
        "images/events/2025-aoyama-gakuin-2/12.jpg",
        "images/events/2025-aoyama-gakuin-2/13.jpg",
        "images/events/2025-aoyama-gakuin-2/14.jpg",
        "images/events/2025-aoyama-gakuin-2/15.jpg",
        "images/events/2025-aoyama-gakuin-2/16.jpg",
        "images/events/2025-aoyama-gakuin-2/17.jpg",
        "images/events/2025-aoyama-gakuin-2/18.jpg",
        "images/events/2025-aoyama-gakuin-2/19.jpg",
        "images/events/2025-aoyama-gakuin-2/20.jpg",
        "images/events/2025-aoyama-gakuin-2/21.jpg",
        "images/events/2025-aoyama-gakuin-2/22.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "Get Ready for English 2025", en: "Get Ready for English 2025" },
      summary: { vi: "Sự kiện Get Ready for English 2025 của EEC.", en: "EEC's Get Ready for English 2025 event." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-get-ready-for-english/1.jpg",
        "images/events/2025-get-ready-for-english/2.jpg",
        "images/events/2025-get-ready-for-english/3.jpg",
        "images/events/2025-get-ready-for-english/4.jpg",
        "images/events/2025-get-ready-for-english/5.jpg",
        "images/events/2025-get-ready-for-english/6.jpg",
        "images/events/2025-get-ready-for-english/7.jpg",
        "images/events/2025-get-ready-for-english/8.jpg",
        "images/events/2025-get-ready-for-english/9.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "Triển lãm Nghệ thuật Công nghệ Nông nghiệp Argentina", en: "The Argentine Agricultural Technology Art Exhibition" },
      summary: { vi: "Triển lãm nghệ thuật về công nghệ nông nghiệp của Argentina.", en: "An art exhibition on Argentine agricultural technology." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-argentine-exhibition/1.jpg",
        "images/events/2025-argentine-exhibition/2.jpg",
        "images/events/2025-argentine-exhibition/3.jpg",
        "images/events/2025-argentine-exhibition/4.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "Sinh viên 5 Tốt 2025", en: "Five-Merit Student 2025" },
      summary: { vi: "Sinh viên 5 Tốt năm 2025.", en: "Five-Merit Student 2025." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-sinh-vien-5-tot/1.jpg",
        "images/events/2025-sinh-vien-5-tot/2.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "SDGs Workshop", en: "SDGs Workshop" },
      summary: { vi: "Workshop về các Mục tiêu Phát triển Bền vững (SDGs) của Liên Hợp Quốc.", en: "A workshop on the United Nations Sustainable Development Goals (SDGs)." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-sdgs-workshop/1.jpg",
        "images/events/2025-sdgs-workshop/2.jpg",
        "images/events/2025-sdgs-workshop/3.jpg",
        "images/events/2025-sdgs-workshop/4.jpg",
        "images/events/2025-sdgs-workshop/5.jpg",
        "images/events/2025-sdgs-workshop/6.jpg",
        "images/events/2025-sdgs-workshop/7.jpg",
        "images/events/2025-sdgs-workshop/8.jpg",
        "images/events/2025-sdgs-workshop/9.jpg",
        "images/events/2025-sdgs-workshop/10.jpg",
        "images/events/2025-sdgs-workshop/11.jpg",
        "images/events/2025-sdgs-workshop/12.jpg",
        "images/events/2025-sdgs-workshop/13.jpg",
        "images/events/2025-sdgs-workshop/14.jpg",
        "images/events/2025-sdgs-workshop/15.jpg",
        "images/events/2025-sdgs-workshop/16.jpg",
        "images/events/2025-sdgs-workshop/17.jpg",
        "images/events/2025-sdgs-workshop/18.jpg",
        "images/events/2025-sdgs-workshop/19.jpg",
        "images/events/2025-sdgs-workshop/20.jpg",
        "images/events/2025-sdgs-workshop/21.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "Orientation 2025", en: "Orientation 2025" },
      summary: { vi: "Buổi Orientation 2025 – định hướng và gắn kết các thành viên EEC.", en: "Orientation 2025 – welcoming and connecting EEC members." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-orientation/1.jpg",
        "images/events/2025-orientation/2.jpg",
        "images/events/2025-orientation/3.jpg",
        "images/events/2025-orientation/4.jpg",
        "images/events/2025-orientation/5.jpg",
        "images/events/2025-orientation/6.jpg",
        "images/events/2025-orientation/7.jpg",
        "images/events/2025-orientation/8.jpg",
        "images/events/2025-orientation/9.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "UniGO Program 2025", en: "UniGO Program 2025" },
      summary: { vi: "Chương trình UniGO Program 2025 cùng EEC.", en: "The UniGO Program 2025 with EEC." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2025-unigo-program/1.jpg",
        "images/events/2025-unigo-program/2.jpg",
        "images/events/2025-unigo-program/3.jpg",
        "images/events/2025-unigo-program/4.jpg",
        "images/events/2025-unigo-program/5.jpg",
        "images/events/2025-unigo-program/6.jpg",
        "images/events/2025-unigo-program/7.jpg",
        "images/events/2025-unigo-program/8.jpg",
        "images/events/2025-unigo-program/9.jpg"
      ]
    },
    {
      year: 2026,
      title: { vi: "Giao lưu cùng ĐH Aoyama Gakuin (lần 3)", en: "Aoyama Gakuin University Student Exchange (3rd)" },
      summary: { vi: "Chương trình giao lưu sinh viên lần thứ ba với Đại học Aoyama Gakuin (Nhật Bản), tháng 3/2026.", en: "The third student exchange programme with Aoyama Gakuin University (Japan), March 2026." },
      activities: { vi: ["Cùng sinh viên Nhật Bản tham quan Lăng Chủ tịch Hồ Chí Minh (08/03/2026)"], en: ["Visited the Ho Chi Minh Mausoleum with Japanese students (March 8, 2026)"] },
      images: [
        "images/events/2026-aoyama-gakuin-3/1.jpg",
        "images/events/2026-aoyama-gakuin-3/2.jpg",
        "images/events/2026-aoyama-gakuin-3/3.jpg",
        "images/events/2026-aoyama-gakuin-3/4.jpg",
        "images/events/2026-aoyama-gakuin-3/5.jpg",
        "images/events/2026-aoyama-gakuin-3/6.jpg",
        "images/events/2026-aoyama-gakuin-3/7.jpg",
        "images/events/2026-aoyama-gakuin-3/8.jpg",
        "images/events/2026-aoyama-gakuin-3/9.jpg",
        "images/events/2026-aoyama-gakuin-3/10.jpg",
        "images/events/2026-aoyama-gakuin-3/11.jpg",
        "images/events/2026-aoyama-gakuin-3/12.jpg",
        "images/events/2026-aoyama-gakuin-3/13.jpg",
        "images/events/2026-aoyama-gakuin-3/14.jpg",
        "images/events/2026-aoyama-gakuin-3/15.jpg",
        "images/events/2026-aoyama-gakuin-3/16.jpg",
        "images/events/2026-aoyama-gakuin-3/17.jpg",
        "images/events/2026-aoyama-gakuin-3/18.jpg",
        "images/events/2026-aoyama-gakuin-3/19.jpg",
        "images/events/2026-aoyama-gakuin-3/20.jpg",
        "images/events/2026-aoyama-gakuin-3/21.jpg",
        "images/events/2026-aoyama-gakuin-3/22.jpg",
        "images/events/2026-aoyama-gakuin-3/23.jpg",
        "images/events/2026-aoyama-gakuin-3/24.jpg",
        "images/events/2026-aoyama-gakuin-3/25.jpg",
        "images/events/2026-aoyama-gakuin-3/26.jpg",
        "images/events/2026-aoyama-gakuin-3/27.jpg",
        "images/events/2026-aoyama-gakuin-3/28.jpg",
        "images/events/2026-aoyama-gakuin-3/29.jpg",
        "images/events/2026-aoyama-gakuin-3/30.jpg"
      ]
    },
    {
      year: 2026,
      title: { vi: "UniGO Program 2026", en: "UniGO Program 2026" },
      summary: { vi: "Chương trình UniGO Program 2026 cùng EEC.", en: "The UniGO Program 2026 with EEC." },
      activities: { vi: [], en: [] }, // ⚠️ thêm các hoạt động đã làm
      images: [
        "images/events/2026-unigo-program/1.jpg",
        "images/events/2026-unigo-program/2.jpg",
        "images/events/2026-unigo-program/3.jpg",
        "images/events/2026-unigo-program/4.jpg",
        "images/events/2026-unigo-program/5.jpg",
        "images/events/2026-unigo-program/6.jpg",
        "images/events/2026-unigo-program/7.jpg",
        "images/events/2026-unigo-program/8.jpg",
        "images/events/2026-unigo-program/9.jpg",
        "images/events/2026-unigo-program/10.jpg",
        "images/events/2026-unigo-program/11.jpg",
        "images/events/2026-unigo-program/12.jpg",
        "images/events/2026-unigo-program/13.jpg",
        "images/events/2026-unigo-program/14.jpg",
        "images/events/2026-unigo-program/15.jpg",
        "images/events/2026-unigo-program/16.jpg",
        "images/events/2026-unigo-program/17.jpg",
        "images/events/2026-unigo-program/18.jpg",
        "images/events/2026-unigo-program/19.jpg",
        "images/events/2026-unigo-program/20.jpg",
        "images/events/2026-unigo-program/21.jpg",
        "images/events/2026-unigo-program/22.jpg",
        "images/events/2026-unigo-program/23.jpg",
        "images/events/2026-unigo-program/24.jpg",
        "images/events/2026-unigo-program/25.jpg"
      ]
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
    "ev.photos": { vi: "{n} ảnh", en: "{n} photos" },
    "ev.did": { vi: "Chúng mình đã làm gì?", en: "What we did" },
    "ev.prev": { vi: "Ảnh trước", en: "Previous photo" },
    "ev.next": { vi: "Ảnh sau", en: "Next photo" },

    "join.title": { vi: "Sẵn sàng nói tiếng Anh tự tin hơn?", en: "Ready to speak English with confidence?" },
    "join.text": { vi: "Nhắn tin cho EEC để nhận thông tin tuyển thành viên và các sự kiện sắp tới.", en: "Message EEC to hear about recruitment and upcoming events." },
    "join.btn": { vi: "Nhắn tin qua Messenger", en: "Message us on Messenger" },

    "ft.desc": { vi: "CLB Tiếng Anh Khoa Kinh tế và Quản lý – Học viện Nông nghiệp Việt Nam. Together to the Best.", en: "English Club of the Faculty of Economics and Management – Vietnam National University of Agriculture. Together to the Best." },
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
