/* =====================================================================
   EEC WEBSITE – FILE DỮ LIỆU
   ---------------------------------------------------------------------
   Toàn bộ nội dung website nằm trong file này. Chỉ cần sửa file này,
   KHÔNG cần đụng vào HTML/CSS/JS khác.

   • Mỗi đoạn chữ có 2 phiên bản: { vi: "...", en: "..." } – sửa cả hai.
   • Ảnh sự kiện: images/events/<năm-tên-sự-kiện>/1.jpg, 2.jpg...
     Sau khi thêm ảnh, chạy các lệnh trong README.md (ảnh thu nhỏ, điểm lấy nét).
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
    email: ["vnua.eec", "gmail.com"] // tách đôi để bot không quét được email từ mã nguồn; để [] thì sẽ ẩn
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
        "Ngay từ những ngày đầu tiên thành lập, dưới sự dẫn dắt, định hướng của các thầy cô Khoa Kinh tế và Phát triển Nông thôn (nay là Khoa Kinh tế và Quản lý), từ một nhóm nhỏ, EEC dần trở thành ngôi nhà chung của nhiều thế hệ sinh viên yêu tiếng Anh.",
        "Những năm gần đây, trong xu thế hội nhập quốc tế và nhờ sự kết nối của Khoa Kinh tế và Quản lý, EEC ngày càng mở rộng giao lưu qua nhiều chương trình tiếp đón và trao đổi: Chương trình Trao đổi Sinh viên với Đại học Aoyama Gakuin (Nhật Bản), chương trình UniGO cùng Đại học Tasmania (Úc), giao lưu với Đại học South Dakota (Mỹ) và sinh viên đến từ nhiều quốc gia khác.",
        "Với tinh thần “Together to the Best”, EEC đồng hành cùng các bạn sinh viên trên hành trình tự tin sử dụng tiếng Anh và hội nhập."
      ],
      en: [
        "EEC (Economics English Club) is an English club under the Faculty of Economics and Management, Vietnam National University of Agriculture, founded on January 18, 2018.",
        "From its very first days, guided by the lecturers of the Faculty of Economics and Rural Development (now the Faculty of Economics and Management), EEC grew from a small group into a home for generations of English-loving students.",
        "In recent years, amid growing international integration and with the Faculty of Economics and Management's support, EEC has expanded its exchanges through many hosting and exchange programmes: the Student Exchange Programme with Aoyama Gakuin University (Japan), the UniGO programme with the University of Tasmania (Australia), exchanges with the University of South Dakota (USA) and students from many other countries.",
        "With the spirit of “Together to the Best”, EEC helps students use English with confidence and connect with the world."
      ]
    },
    facts: [
      { icon: "calendar", label: { vi: "Ngày thành lập", en: "Founded" }, value: { vi: "18/01/2018", en: "January 18, 2018" } },
      { icon: "building", label: { vi: "Trực thuộc", en: "Under" }, value: { vi: "Liên chi đoàn Khoa Kinh tế và Quản lý", en: "Youth Union of the Faculty of Economics and Management" } },
      { icon: "school", label: { vi: "Đơn vị", en: "Institution" }, value: { vi: "Khoa Kinh tế và Quản lý – Học viện Nông nghiệp Việt Nam", en: "Faculty of Economics and Management – Vietnam National University of Agriculture" } },
      { icon: "pin", label: { vi: "Địa chỉ", en: "Address" }, value: { vi: "Tòa nhà Bùi Huy Đáp, Học viện Nông nghiệp Việt Nam – 236 Ngô Xuân Quảng, xã Gia Lâm, Hà Nội", en: "Bui Huy Dap Building, Vietnam National University of Agriculture – 236 Ngo Xuan Quang, Gia Lam, Hanoi" } },
      { icon: "quote", label: { vi: "Khẩu hiệu", en: "Slogan" }, value: { vi: "Together to the Best", en: "Together to the Best" } }
    ],
    stats: [
      { value: "auto-years", suffix: "+", label: { vi: "Năm hoạt động", en: "Years active" } },
      { value: "auto-events", suffix: "", label: { vi: "Sự kiện tiêu biểu", en: "Signature events" } },
      { value: 8, suffix: "", label: { vi: "Thế hệ Ban chủ nhiệm", en: "Leadership generations" } },
      { value: 200, suffix: "+", label: { vi: "Thành viên qua nhiều thế hệ", en: "Members across generations" } }
    ],
    /* Các đời Chủ nhiệm (tên chính) & Phó chủ nhiệm (trong note) – sắp xếp từ cũ đến mới */
    leaders: [
      { term: "2018 – 2019", name: "Lê Văn Dũng", note: { vi: "Chủ nhiệm sáng lập", en: "Founding President" } },
      { term: "2019 – 2020", name: "Tạ Quốc Anh", note: { vi: "Phó CN: Nguyễn Thu Bình", en: "Vice President: Nguyễn Thu Bình" } },
      { term: "2020 – 2022", name: "Nguyễn Thị Thu Huyền", note: { vi: "Phó CN: Nguyễn Thị Linh, Hoàng Linh Anh", en: "Vice Presidents: Nguyễn Thị Linh, Hoàng Linh Anh" } },
      { term: "2022 – 2023", name: "Nguyễn Đình Anh Duy", note: { vi: "Phó CN: Hoàng Hồng Nhung", en: "Vice President: Hoàng Hồng Nhung" } },
      { term: "2023 – 2024", name: "Vũ Việt Trung", note: { vi: "Phó CN: Bùi Thị Thu Hường, Nguyễn Văn Phú", en: "Vice Presidents: Bùi Thị Thu Hường, Nguyễn Văn Phú" } },
      { term: "2024 – 2025", name: "Nguyễn Minh Chính", note: { vi: "Phó CN: Bùi Thị Bích Ngọc, Đỗ Tiến Đạt", en: "Vice Presidents: Bùi Thị Bích Ngọc, Đỗ Tiến Đạt" } },
      { term: "2025 – 2026", name: "Nguyễn Trường Xuân", note: { vi: "Đương nhiệm · Phó CN: Dương Thị Kim Ngân, Trần Đức Duy", en: "Current · Vice Presidents: Dương Thị Kim Ngân, Trần Đức Duy" } }
    ]
  },

  /* ------------------------------------------------------------------
     4. THÀNH TÍCH (web tự sắp xếp: mới nhất ở trên, cũ nhất ở dưới – theo năm kết thúc; "nay" = đang tiếp diễn)
     icon: trophy | medal | star | users | handshake | globe
     ------------------------------------------------------------------ */
  achievements: [
    {
      icon: "school", year: "2018 – nay", wide: true,
      title: { vi: "10+ thành viên nhận học bổng mỗi kỳ", en: "10+ members on scholarships every semester" },
      desc: { vi: "Từ 2018 đến nay, mỗi học kỳ có hơn 10 thành viên EEC nhận học bổng khuyến khích học tập – minh chứng cho tinh thần học tập nghiêm túc của các thế hệ EECers.", en: "Since 2018, more than 10 EEC members have earned academic merit scholarships every semester – proof of the serious study spirit of every EEC generation." }
    },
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
      icon: "handshake", year: "2024 – 2026",
      title: { vi: "Đồng hành cùng ĐH Tasmania", en: "Partnering with the University of Tasmania" },
      desc: { vi: "Chương trình UniGO 2025 và 2026 cùng giảng viên, sinh viên ĐH Tasmania (Úc).", en: "The UniGO Programme 2025 and 2026 with University of Tasmania staff and students." }
    },
    {
      icon: "star", year: "2024 – 2025",
      title: { vi: "Workshop cùng doanh nghiệp & SDGs", en: "Workshops with partners & on SDGs" },
      desc: { vi: "AEON Workshop (2024), EUNOIA: SDGs Workshop (2025) và Orientation 2025 cùng diễn giả, doanh nghiệp và cựu thành viên.", en: "The AEON Workshop (2024), EUNOIA: SDGs Workshop (2025) and Orientation 2025 with speakers, companies and alumni." }
    },
    {
      icon: "users", year: "2018 – nay",
      title: { vi: "8 thế hệ Ban chủ nhiệm tài năng", en: "8 generations of talented leaders" },
      desc: { vi: "Từ người sáng lập Lê Văn Dũng đến nay, mỗi thế hệ Ban chủ nhiệm đều tiếp nối và phát triển CLB.", en: "From founder Lê Văn Dũng to today, every leadership team has carried the club forward." }
    },
    {
      icon: "trophy", year: "2024 – 2025",
      title: { vi: "2 lần giải Ba Get Ready for English", en: "Two 3rd places at Get Ready for English" },
      desc: { vi: "Đội THE STAR (2024) giành giải Ba và giải Nhất tiết mục tài năng; đội Baby Shark (2025) giành giải Ba chung cuộc.", en: "Team THE STAR (2024) took 3rd place and the best performance award; team Baby Shark (2025) took 3rd place overall." }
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
      summary: { vi: "Đêm prom đầu tiên do khối các CLB Khoa Kinh tế & PTNT cùng thầy cô tổ chức, với phần bình chọn King & Queen. Đây là sự kiện mở đầu chặng đường của EEC – nơi những người bạn xa lạ trở thành một gia đình.", en: "The first prom night, organised by the clubs of the Faculty of Economics & Rural Development with their teachers, complete with a King & Queen. It opened EEC's journey – where strangers became a family." },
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
      summary: { vi: "Chuyến đi đầu tiên của các thành viên EEC tới Bảo tàng Dân tộc học Việt Nam. Mọi người cùng khám phá văn hoá các dân tộc, hiểu thêm về đất nước và thuyết trình bằng tiếng Anh về chuyến đi.", en: "EEC members' first trip, to the Vietnam Museum of Ethnology. Everyone explored the cultures of Vietnam's ethnic groups, learnt more about the country and presented about the trip in English." },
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
      summary: { vi: "Cuộc thi Cặp đôi Kinh tế do Liên chi hội Khoa Kinh tế & PTNT tổ chức. Đại diện duy nhất của EEC – anh Koemseang Boray (K62KTNNE, Kinh tế Nông nghiệp) – xuất sắc giành giải Nhất.", en: "The Economics Couple contest, organised by the Student Union of the Faculty of Economics & Rural Development. EEC's only contestant, Koemseang Boray (K62KTNNE, Agricultural Economics), won 1st prize." },
      activities: { vi: ["Giải Nhất cuộc thi Cặp đôi Kinh tế", "Koemseang Boray – Kinh tế Nông nghiệp, sau học thạc sĩ tại Chiang Mai University"], en: ["1st prize at the Economics Couple contest", "Koemseang Boray – Agricultural Economics, later a master's student at Chiang Mai University"] },
      images: [
        "images/events/2019-cap-doi-kinh-te/4.jpg",
        "images/events/2019-cap-doi-kinh-te/1.jpg",
        "images/events/2019-cap-doi-kinh-te/2.jpg",
        "images/events/2019-cap-doi-kinh-te/3.jpg"
      ]
    },
    {
      year: 2019,
      title: { vi: "Sinh nhật 1 tuổi EEC", en: "EEC's 1st Birthday" },
      summary: { vi: "Tối 17/01/2019, EEC tổ chức buổi gặp mặt đầu năm và mừng sinh nhật 1 tuổi của CLB. Buổi tối vui vẻ, sôi động với văn nghệ, trò chơi và sự góp mặt của anh Lê Văn Dũng – Chủ nhiệm sáng lập.", en: "On the evening of January 17, 2019, EEC held its New Year gathering and celebrated its 1st birthday. A lively night of performances and games, joined by founding president Lê Văn Dũng." },
      activities: { vi: ["Sự góp mặt của anh Lê Văn Dũng – Chủ nhiệm sáng lập", "Văn nghệ và trò chơi giữa các thành viên", "Tri ân Nhà trường, Khoa và thầy cô đã đồng hành"], en: ["Founding president Lê Văn Dũng joined the celebration", "Performances and games among members", "Thanks to the university, faculty and teachers for their support"] },
      images: [
        "images/events/2019-sinh-nhat/1.jpg",
        "images/events/2019-sinh-nhat/2.jpg"
      ]
    },
    {
      year: 2020,
      title: { vi: "XMAS PRO x EEC", en: "XMAS PRO x EEC" },
      summary: { vi: "Buổi sinh hoạt Giáng sinh “Nhà bao việc nhưng tiệc bao vui” của đại gia đình EEC. Căn phòng đầy ắp bánh kẹo, trò chơi và những bản nhạc bên cây thông Noel – để không ai cô đơn trong mùa lễ hội.", en: "The EEC family's Christmas gathering – busy days, but always time to celebrate. A room full of sweets, games and songs by the Christmas tree, so no one felt alone this festive season." },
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
      title: { vi: "Giao lưu văn hoá – Tết Khmer", en: "Cultural Exchange – Khmer New Year" },
      summary: { vi: "Chiều 16/04/2023, tại KTX Lưu học sinh, EEC tham gia sự kiện văn hoá “Mừng Tết Khmer”. Sinh viên Campuchia được đón Tết cổ truyền, còn sinh viên các nước có dịp trải nghiệm và tìm hiểu bản sắc văn hoá Khmer.", en: "On the afternoon of April 16, 2023, EEC joined the “Celebrating Khmer New Year” cultural event at the international dormitory. Cambodian students welcomed their traditional New Year while students from other countries discovered Khmer culture." },
      activities: { vi: ["Sinh viên Campuchia đón Tết cổ truyền ngay tại Học viện", "Sinh viên các nước trải nghiệm, tìm hiểu văn hoá Khmer", "Mở đầu chuỗi chương trình trao đổi văn hoá năm 2023"], en: ["Cambodian students celebrated their traditional New Year on campus", "Students from many countries experienced Khmer culture", "Kicked off the 2023 series of cultural exchanges"] },
      images: [
        "images/events/2023-tet-khmer/1.jpg",
        "images/events/2023-tet-khmer/2.jpg",
        "images/events/2023-tet-khmer/3.jpg"
      ]
    },
    {
      year: 2023,
      title: { vi: "Orientation 2023", en: "Orientation 2023" },
      summary: { vi: "Ngày 30/11/2023, EEC tổ chức buổi Orientation cho sinh viên mọi khoá, mọi khoa trong Học viện. 4 diễn giả đã mang đến nhiều kiến thức, kinh nghiệm thực tế và định hướng học tập hữu ích.", en: "On November 30, 2023, EEC hosted an orientation for students of all years and faculties. Four speakers shared knowledge, real experience and useful study direction." },
      activities: { vi: ["4 diễn giả: TS. Lê Thị Thanh Loan, ThS. Vũ Thị Mỹ Huệ, chị Nguyễn Thị Ngọc Quỳnh, anh Nguyễn Đình Anh Duy", "Chia sẻ kinh nghiệm và định hướng học tập", "Tường lời chúc trong lễ bế mạc"], en: ["4 speakers: Dr. Le Thi Thanh Loan, M.Econ Vu Thi My Hue, Ms. Nguyen Thi Ngoc Quynh, Mr. Nguyen Dinh Anh Duy", "Practical advice and study direction", "A wishes wall at the closing ceremony"] },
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
      title: { vi: "Trao đổi sinh viên cùng ĐH Aoyama Gakuin (lần 1)", en: "Aoyama Gakuin University Student Exchange (1st)" },
      summary: { vi: "Từ 04 đến 11/03/2024, thành viên EEC tham gia Chương trình Trao đổi Sinh viên Quốc tế giữa VNUA và ĐH Aoyama Gakuin (Nhật Bản). Một cơ hội quý để cùng học tập và kết bạn với sinh viên Nhật Bản, nhờ sự kết nối của Ban chủ nhiệm Khoa.", en: "From March 4 to 11, 2024, EEC members joined the International Student Exchange Programme between VNUA and Aoyama Gakuin University (Japan). A valuable chance to study and make friends with Japanese students, made possible by the Faculty's leadership." },
      activities: { vi: ["Thành viên EEC cùng học tập và kết bạn với sinh viên Nhật Bản", "Cơ hội được Ban chủ nhiệm Khoa kết nối"], en: ["EEC members studied and made friends with Japanese students", "An opportunity made possible by the Faculty's leadership"] },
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
      title: { vi: "AEON Workshop: Bí kíp chinh phục nhà tuyển dụng", en: "AEON Workshop: Winning Over Recruiters" },
      summary: { vi: "Workshop “Bí kíp chinh phục nhà tuyển dụng” do EEC phối hợp cùng AEON Vietnam tổ chức, thu hút đông đảo sinh viên VNUA. Sinh viên được gặp chuyên gia tuyển dụng, trau dồi kỹ năng ứng tuyển và phỏng vấn để tự tin hơn khi tìm việc.", en: "The “Winning Over Recruiters” workshop, co-hosted by EEC and AEON Vietnam, drew a large VNUA audience. Students met recruitment experts and sharpened their application and interview skills to job-hunt with confidence." },
      activities: { vi: ["Giao lưu với chuyên gia tuyển dụng AEON Vietnam", "Bí kíp ứng tuyển và phỏng vấn hiệu quả", "Quà tặng giá trị từ AEON Vietnam"], en: ["Meeting recruitment experts from AEON Vietnam", "Tips for effective applications and interviews", "Gifts from AEON Vietnam"] },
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
      year: 2024,
      title: { vi: "Get Ready for English 2024", en: "Get Ready for English 2024" },
      summary: { vi: "Đội THE STAR của Khoa Kinh tế & PTNT giành giải Ba chung cuộc và giải Nhất tiết mục tài năng tại cuộc thi Get Ready for English 2024. Thành tích là kết quả của sự nỗ lực và tâm huyết của từng thành viên.", en: "Team THE STAR from the Faculty of Economics & Rural Development won 3rd place overall and 1st prize for the most talented performance at Get Ready for English 2024 – the reward for every member's effort and dedication." },
      activities: { vi: ["Thành viên: Bui Thi Thu Huong, Phan Minh Chau, Do Nguyen Minh Duc, Cao Tuan Minh, Nguyen Truong Xuan", "Giải Ba chung cuộc", "Giải Nhất tiết mục tài năng"], en: ["Members: Bui Thi Thu Huong, Phan Minh Chau, Do Nguyen Minh Duc, Cao Tuan Minh, Nguyen Truong Xuan", "3rd place overall", "1st prize – most talented performance"] },
      images: [
        "images/events/2024-get-ready-for-english/1.jpg",
        "images/events/2024-get-ready-for-english/2.jpg",
        "images/events/2024-get-ready-for-english/3.jpg",
        "images/events/2024-get-ready-for-english/4.jpg"
      ]
    },
    {
      year: 2024,
      title: { vi: "Gặp gỡ sinh viên ĐH Tasmania", en: "Meeting a University of Tasmania Student" },
      summary: { vi: "Ngày 08/11, EEC và các bạn sinh viên trò chuyện cùng anh Bharath Dinakaran – du học sinh Ấn Độ tại ĐH Tasmania (Úc). Anh mang đến góc nhìn mới về nông nghiệp bền vững, kèm phần Q&A sôi nổi về các nền văn hoá.", en: "On November 8, EEC and fellow students talked with Bharath Dinakaran, an Indian student at the University of Tasmania (Australia). He brought fresh ideas on sustainable farming, followed by a lively Q&A on cultures." },
      activities: { vi: ["Nông nghiệp bền vững và vai trò của ruồi trong thụ phấn", "Q&A về khác biệt và tương đồng giữa các nền văn hoá"], en: ["Sustainable farming and the role of flies in pollination", "Q&A on cultural differences and similarities"] },
      images: [
        "images/events/2024-tasmania/1.jpg",
        "images/events/2024-tasmania/2.jpg",
        "images/events/2024-tasmania/3.jpg",
        "images/events/2024-tasmania/4.jpg",
        "images/events/2024-tasmania/5.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "UniGO Program 2025 – ĐH Tasmania", en: "UniGO Program 2025 – University of Tasmania" },
      summary: { vi: "Ngày 14–15/01/2025, EEC gặp gỡ nhóm sinh viên ĐH Tasmania (UTAS, Úc). Hai ngày kết hợp toạ đàm học thuật, tham quan vườn ong VNUA và trải nghiệm phong tục Tết Nguyên Đán của người Việt.", en: "On January 14–15, 2025, EEC met a group of students from the University of Tasmania (UTAS, Australia). Two days of academic talks, a visit to the VNUA bee farm and a taste of Vietnamese Lunar New Year customs." },
      activities: { vi: ["Toạ đàm của TS. Nguyễn Hữu Nhuần về chuyển đổi số trong nông hộ nhỏ", "Tham quan vườn ong và khuôn viên VNUA", "Bóc bánh chưng, tìm hiểu Tết cổ truyền Việt Nam"], en: ["Talk by Dr. Nguyen Huu Nhuan on digital transformation for smallholders", "Visiting the VNUA bee farm and campus", "Unwrapping bánh chưng and learning about Vietnamese Tết"] },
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
      year: 2025,
      title: { vi: "Trao đổi sinh viên cùng ĐH Aoyama Gakuin (lần 2)", en: "Aoyama Gakuin University Student Exchange (2nd)" },
      summary: { vi: "Chương trình trao đổi lần 2 kéo dài 8 ngày cùng sinh viên ĐH Aoyama Gakuin (Nhật Bản). Hai bên cùng nghe giảng chuyên đề, thăm JICA, JETRO, Canon và khảo sát thực địa nông thôn tại Bắc Ninh, Bắc Giang, Hải Dương.", en: "The second exchange: eight days with students from Aoyama Gakuin University (Japan). Together they attended specialist lectures, visited JICA, JETRO and Canon, and did rural field study in Bac Ninh, Bac Giang and Hai Duong." },
      activities: { vi: ["Bài giảng của PGS.TS. Nguyễn Phượng Lê, GS. Fujita Koichi, TS. Lưu Văn Duy, TS. Lê Thị Thanh Loan", "Tham quan JICA, JETRO và nhà máy Canon", "Khảo sát nông thôn tại Bắc Ninh, Bắc Giang, Hải Dương", "Khám phá Hà Nội, báo cáo tổng kết và chia tay"], en: ["Lectures by Assoc. Prof. Nguyen Phuong Le, Prof. Fujita Koichi, Dr. Luu Van Duy, Dr. Le Thi Thanh Loan", "Visits to JICA, JETRO and the Canon factory", "Rural field study in Bac Ninh, Bac Giang and Hai Duong", "Exploring Hanoi, final reports and farewell"] },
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
      title: { vi: "EUNOIA: SDGs Workshop", en: "EUNOIA: SDGs Workshop" },
      summary: { vi: "Ngày 17/05/2025, EEC tổ chức EUNOIA: SDGs Workshop về 17 Mục tiêu Phát triển Bền vững của Liên Hợp Quốc. Sự kiện giúp sinh viên nâng cao nhận thức qua chia sẻ của khách mời và phần thi sáng tạo của 4 đội.", en: "On May 17, 2025, EEC hosted EUNOIA: SDGs Workshop on the UN's 17 Sustainable Development Goals. Guest talks and creative performances by four teams helped students build awareness of the SDGs." },
      activities: { vi: ["Diễn giả: TS. Bùi Thị Lâm và anh Nguyễn Đình Anh Duy (nguyên Chủ nhiệm EEC)", "Phần trình bày của 4 đội thi", "Nâng cao nhận thức của sinh viên về SDGs"], en: ["Speakers: Dr. Bui Thi Lam and Nguyen Dinh Anh Duy (former EEC President)", "Presentations by 4 competing teams", "Raising students' awareness of the SDGs"] },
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
      title: { vi: "Get Ready for English 2025", en: "Get Ready for English 2025" },
      summary: { vi: "Đội Baby Shark của EEC giành giải Ba chung cuộc tại Get Ready for English 2025. Đội ghi dấu ấn bằng sự phối hợp ăn ý, tinh thần đồng đội và phong cách trình bày cuốn hút.", en: "EEC's team Baby Shark won 3rd place overall at Get Ready for English 2025, standing out for great coordination, team spirit and an engaging presentation style." },
      activities: { vi: ["Thành viên: Tran Dang Thanh, Nguyen Thi Minh Phuong, Vu Huu Tuan Minh, Nguyen Dinh Huy, Duong Thi Kim Ngan", "Ấn tượng với tinh thần đồng đội và phong cách trình bày cuốn hút"], en: ["Members: Tran Dang Thanh, Nguyen Thi Minh Phuong, Vu Huu Tuan Minh, Nguyen Dinh Huy, Duong Thi Kim Ngan", "Stood out for teamwork and an engaging presentation style"] },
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
      title: { vi: "Orientation 2025", en: "Orientation 2025" },
      summary: { vi: "Ngày 17/12/2025, EEC cùng thầy cô và sinh viên chương trình Chất lượng cao Khoa KT&QL tham gia buổi chia sẻ với chủ đề “ĐỊNH HƯỚNG”. Chương trình giúp sinh viên xây dựng lộ trình học tiếng Anh hiệu quả trong suốt những năm đại học.", en: "On December 17, 2025, EEC joined teachers and the Faculty's high-quality programme students for a session themed “ORIENTATION”, helping students plan an effective English-learning path for their university years." },
      activities: { vi: ["Thầy Nguyễn Quốc Khánh (ODIN) chia sẻ hành trình đạt IELTS 8.0", "Anh Trần Đức Minh và anh Nguyễn Đình Anh Duy kể về học tập và du học Ireland", "Sinh viên viết lại hành trình học tập và đặt mục tiêu"], en: ["Mr. Nguyen Quoc Khanh (ODIN) on his journey to IELTS 8.0", "Alumni Tran Duc Minh and Nguyen Dinh Anh Duy on studying in Ireland", "Students mapped their learning journey and goals"] },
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
      title: { vi: "Triển lãm Tranh Công nghệ Nông nghiệp Argentina", en: "The Argentine Agricultural Technology Art Exhibition" },
      summary: { vi: "Ngày 18/12/2025, EEC tham gia Triển lãm Tranh Công nghệ Nông nghiệp do Đại sứ quán Argentina phối hợp cùng VNUA tổ chức. Các tác phẩm giới thiệu thành tựu, đổi mới sáng tạo và tiềm năng xuất khẩu của nông nghiệp Argentina.", en: "On December 18, 2025, EEC visited the Agricultural Technology Art Exhibition hosted by the Embassy of Argentina and VNUA. The works showcased Argentina's achievements, innovation and export potential in agriculture." },
      activities: { vi: ["Tìm hiểu thành tựu nông nghiệp và công nghệ sinh học của Argentina", "Giao lưu, chụp ảnh cùng Ngài Marcos Antonio Bednarski", "Thưởng thức bánh Empanadas truyền thống"], en: ["Argentina's achievements in agriculture and biotechnology", "Meeting H.E. Marcos Antonio Bednarski", "Tasting traditional empanadas"] },
      images: [
        "images/events/2025-argentine-exhibition/1.jpg",
        "images/events/2025-argentine-exhibition/2.jpg",
        "images/events/2025-argentine-exhibition/3.jpg",
        "images/events/2025-argentine-exhibition/4.jpg"
      ]
    },
    {
      year: 2025,
      title: { vi: "Sinh viên 5 Tốt 2025", en: "Five-Merit Students 2025" },
      summary: { vi: "Danh hiệu Sinh viên 5 Tốt năm 2025 là trái ngọt của các thành viên EEC sau một năm nỗ lực bền bỉ, rèn luyện toàn diện từ học tập, tình nguyện đến hội nhập. Tiêu biểu, anh Nguyễn Minh Chính vinh dự đạt danh hiệu Sinh viên 5 Tốt cấp Thành phố.", en: "The 2025 Five-Merit Student titles reward EEC members for a year of steady, all-round effort – from studies and volunteering to international integration. Notably, Nguyễn Minh Chính was honoured as a city-level Five-Merit Student." },
      activities: { vi: ["Nhiều thành viên EEC đạt danh hiệu Sinh viên 5 Tốt năm 2025", "Tiêu biểu: anh Nguyễn Minh Chính – Sinh viên 5 Tốt cấp Thành phố", "Lễ tuyên dương Sinh viên 5 Tốt cấp Học viện năm học 2024–2025 (08/01/2026)", "Đạo đức tốt – Học tập tốt – Thể lực tốt – Tình nguyện tốt – Hội nhập tốt"], en: ["Many EEC members earned the 2025 Five-Merit Student title", "Notably: Nguyễn Minh Chính – city-level Five-Merit Student", "VNUA-level Five-Merit Student awards ceremony, 2024–2025 school year (January 8, 2026)", "Good ethics, studies, health, volunteering and integration"] },
      images: [
        "images/events/2025-sinh-vien-5-tot/2.jpg",
        "images/events/2025-sinh-vien-5-tot/3.jpg",
        "images/events/2025-sinh-vien-5-tot/1.jpg"
      ]
    },
    {
      year: 2026,
      title: { vi: "UniGO Program 2026 – ĐH Tasmania", en: "UniGO Program 2026 – University of Tasmania" },
      summary: { vi: "Từ 13 đến 16/01/2026, Khoa KT&QL đón đoàn giảng viên, sinh viên ĐH Tasmania (UTAS) trong Chương trình UniGo, với EEC đồng hành suốt chuỗi hoạt động. Bốn ngày kết hợp hội thảo học thuật, thực địa và trải nghiệm văn hoá, ẩm thực Việt Nam.", en: "From January 13 to 16, 2026, the Faculty welcomed University of Tasmania (UTAS) staff and students for the UniGo Programme, with EEC alongside throughout. Four days of seminars, field visits and Vietnamese culture and food." },
      activities: { vi: ["Hội thảo về hệ thống lương thực, thị trường nông nghiệp và chuỗi cung ứng", "Food Tour, trò chơi “Tam sao thất bản tiếng Việt”, nấu món Việt", "Thực địa HTX Quyết Thắng (Hưng Yên) và Ecopark", "Trò chơi dân gian, nhảy sạp và làm gốm Bát Tràng"], en: ["Seminar on food systems, agricultural markets and supply chains", "Food tour, a Vietnamese “telephone” game and cooking Vietnamese dishes", "Field visit to Quyet Thang Cooperative (Hung Yen) and Ecopark", "Folk games, bamboo dance and Bat Trang pottery"] },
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
    },
    {
      year: 2026,
      title: { vi: "Trao đổi sinh viên cùng ĐH Aoyama Gakuin (lần 3)", en: "Aoyama Gakuin University Student Exchange (3rd)" },
      summary: { vi: "Từ 02 đến 09/03/2026, Khoa KT&QL tổ chức Chương trình Trao đổi Sinh viên lần thứ 3 với ĐH Aoyama Gakuin (Nhật Bản), đúng năm kỷ niệm 70 năm thành lập Học viện và 65 năm thành lập Khoa. Sinh viên hai trường cùng học tập, thực tế tại doanh nghiệp, khám phá Mộc Châu và Hà Nội.", en: "From March 2 to 9, 2026, the Faculty hosted the 3rd Student Exchange with Aoyama Gakuin University (Japan), in the year marking VNUA's 70th and the Faculty's 65th anniversaries. Students from both universities studied together, visited companies and explored Moc Chau and Hanoi." },
      activities: { vi: ["Bài giảng về chính quyền địa phương, liên kết sản xuất, FDI Nhật Bản và di cư lao động", "Thực tế tại JETRO, TOTO Việt Nam và “làng di cư” Tân Kỳ (Hải Phòng)", "Khám phá Mộc Châu 3 ngày 2 đêm: các HTX nông nghiệp và trang trại bò sữa", "Viếng Lăng Bác, 6 bài thuyết trình tổng kết và tiệc chia tay"], en: ["Lectures on local government, contract farming, Japanese FDI and labour migration", "Visits to JETRO, TOTO Vietnam and a migrant village in Tan Ky (Hai Phong)", "A 3-day, 2-night trip to Moc Chau: farm cooperatives and a dairy farm", "Ho Chi Minh Mausoleum, 6 final presentations and a farewell party"] },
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
        "images/events/2026-aoyama-gakuin-3/30.jpg",
        "images/events/2026-aoyama-gakuin-3/21.jpg",
        "images/events/2026-aoyama-gakuin-3/22.jpg",
        "images/events/2026-aoyama-gakuin-3/23.jpg",
        "images/events/2026-aoyama-gakuin-3/24.jpg",
        "images/events/2026-aoyama-gakuin-3/25.jpg",
        "images/events/2026-aoyama-gakuin-3/26.jpg",
        "images/events/2026-aoyama-gakuin-3/27.jpg",
        "images/events/2026-aoyama-gakuin-3/28.jpg",
        "images/events/2026-aoyama-gakuin-3/29.jpg"
      ]
    }
  ],

  /* ------------------------------------------------------------------
     6. CHỮ TRÊN GIAO DIỆN (ít khi cần sửa)
     ------------------------------------------------------------------ */
  i18n: {
    "meta.title": { vi: "EEC – CLB Tiếng Anh Khoa Kinh tế và Quản lý · VNUA", en: "EEC – English Club, Faculty of Economics and Management · VNUA" },
    "brand.sub": { vi: "CLB Tiếng Anh Khoa Kinh tế và Quản lý", en: "Economics English Club – FEM" },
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

    "hero.eyebrow": { vi: "CLB Tiếng Anh · Khoa Kinh tế và Quản lý · VNUA", en: "English Club · Faculty of Economics & Management · VNUA" },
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
    "ft.address": { vi: "Tòa nhà Bùi Huy Đáp, Học viện Nông nghiệp Việt Nam – 236 Ngô Xuân Quảng, xã Gia Lâm, Hà Nội", en: "Bui Huy Dap Building, Vietnam National University of Agriculture – 236 Ngo Xuan Quang, Gia Lam, Hanoi" },
    "ft.rights": { vi: "Bản quyền thuộc về EEC – CLB Tiếng Anh Khoa Kinh tế và Quản lý.", en: "All rights reserved by EEC – English Club, Faculty of Economics and Management." },
    "ft.top": { vi: "Lên đầu trang", en: "Back to top" },
    "mail.subject": { vi: "Liên hệ CLB Tiếng Anh EEC", en: "Contact – EEC English Club" },
    "mail.body": { vi: "Chào EEC,\n\n", en: "Hi EEC,\n\n" },
    "hero.srTitle": { vi: "nói tiếng Anh, kết nối, toả sáng và trưởng thành", en: "speak up, connect, shine and grow" },
    "ev.filterGroup": { vi: "Lọc sự kiện theo năm", en: "Filter events by year" },
    "ev.countLabel": { vi: "{label}, {n} sự kiện", en: "{label}, {n} events" },
    "ev.statusAll": { vi: "Đang hiện tất cả {n} sự kiện", en: "Showing all {n} events" },
    "ev.statusYear": { vi: "Đang hiện {n} sự kiện năm {y}", en: "Showing {n} events from {y}" },
    "ribbon.pause": { vi: "Tạm dừng dải chữ chạy", en: "Pause scrolling text" },
    "ribbon.play": { vi: "Chạy tiếp dải chữ", en: "Resume scrolling text" },
    "close": { vi: "Đóng", en: "Close" }
  }
};
