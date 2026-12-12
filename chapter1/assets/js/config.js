/* ==========================================================
   CẤU HÌNH NỘI DUNG — chị Hà sửa chữ ở file này là đủ,
   không cần đụng vào HTML/CSS/JS khác.
   ========================================================== */
window.SITE_CONFIG = {
  name: "Nguyễn Thùy Hương",
  nickname: "Hương",
  dob: "30.09.2009",
  zodiac: "Thiên Bình",       // 23/9 – 22/10
  zodiacIcon: "♎",
  lunarYear: "Kỷ Sửu",        // 2009 – tuổi con trâu, đúng như bé bò trên thiệp
  classOf: "2027",
  from: "Chị Hà",

  /* Nhạc nền: nếu có file mp3 đặt đúng đường dẫn `file` thì phát file đó,
     không có thì tự chuyển sang MV chính thức trên YouTube (cần mở bằng http/https). */
  music: {
    title: "A Thousand Years",
    artist: "Christina Perri",
    file: "assets/music/a-thousand-years.mp3",
    youtubeId: "rtOvBOTyX00",        // có thể dán cả link YouTube vào đây
    volume: 0.55
  },

  driveFolder: "https://drive.google.com/drive/folders/1aMYZm0gnPlqLW8CMvCGdIoLUyTHqjxlQ",

  /* Ảnh cố định ở giữa mục "Thanh xuân là…": ảnh đại gia đình ở Tam Đảo */
  featuredPhoto: "1nC0id7jMLwihFqbGvUqFAiPjdKLTeE__",

  /* Ảnh Hương với gia đình (bố, mẹ, chị, cháu…) — được đẩy lên đầu trong "All Memories".
     Mình chọn theo nội dung ảnh, chị thêm/bớt ID cho đúng nhé. */
  familyPhotos: [
    "1nC0id7jMLwihFqbGvUqFAiPjdKLTeE__",
    "1P6bmVRern1D6uA3y6AiRxRXiYj4vyqpe",
    "1t-LzblGskN1lWMhZ5p1Pa43vURnBtzsm",
    "1SqReBGX6nphVVuV8jYUti5L7yJBbwJ1s",
    "1sEbjtHSRhLJjItKvzbTnbI0f3HxUva6B",
    "11KQXSV3haD9Duq1vgNzMjMk93Ws3JtR3",
    "15EemQKhydWM1Gt6tsO0ZKBUOzyF7-h2N",
    "1zgjFvP6FjzYaTPww8gFNbwUh1ryBQiKN",
    "1DFGLw1kFADCb1NlLCtvqVSlRcse1704G",
    "1CZJgpqw2nacBbL0YcN6Q261xXODZ73dt",
    "1BKt5aT2f6tA_7kIMCqwyEfbm3vqhDV1A",
    "1YeucgSJeIDiYpBNnO3d4-3tJ9JgeNCe7",
    "1fSqzYIvmhfnE9gfW1lFiXsCi_p2Gd63c",
    "1y96zSLARcyAJ3kpNFZnklCtNx-07XW7z",
    "1X3WMZpn8TRMWO-KJAJnaE3MZN8ycmvrK",
    "1h3GT8VDjLei1cSCmueUhkpgH929Ig8HJ",
    "1XZAML1wbnt0-v6B72JOqeJivrE0zBJSZ",
    "1CuamGn3Y8OY9FWVqycFR0d6TD0AeR2GI",
    "1TtgTi13z54DvZVTT3ENNF0NXpr8fTmj8",
    "1sCe2z6tV_9FAm9fiHQHUKdT5h1mSkxWA",
    "1y4Wr90Hld6Z_2k9Day2YMWp77KSrQInq",
    "1nak8YxT1yEcu1AIbhkTJ2tjCGYh6ha4M",
    "1aGV0zp3kAjiA-iTQbZ0wwqhJa2wxtJgo",
    "12sLxy7z5DB3scJaNaBrE6ZTcwliAQOK9",
    "1fTKFSP5173JwMhi7u9lp_mKEefkTtG8a",
    "1th8ALK6mwSXgLtMOmVCbb6OYTpDZpd_6",
    "1BetG28ukdEAEb3l4Dwn2vHVNRCPG9ZbS",
    "1hip6KrjvPu2CFrqgiIWadylugE9H6Pha",
    "16QLtPIOMrfYc3FWmbdPvN0Mui2xgQRkh",
    "1aCHNBs6qdoMh3yYdGcbPWmvRDgcRMXT9",
    "1V-N3cTTdg_aosYVMG3d857QDviEw5Xag",
    "1O2Y4DSCqlI3S89C-TIYRRCYp5_6Bh2ep",
    "1pQIwcEA1O5lFS8LilEaNta4AN-l3M5Aa",
    "1iz0cpFo6WvafLU11yJ5RQ9aZTwxPqLB7"
  ],

  hero: {
    quote: "“Có những năm tháng khi đi qua rồi,<br>chúng ta mới biết đó là thanh xuân đẹp nhất.”"
  },

  thanhXuanLa: [
    "...là những rung động đầu đời,",
    "là những người bạn luôn ở bên,",
    "là những ước mơ chưa kịp nói,",
    "và là những khoảnh khắc dù nhỏ bé",
    "cũng khiến ta nhớ mãi..."
  ],

  memoryCaptions: [
    "Những ngày nắng", "Những buổi chiều", "Những ước mơ",
    "Những người bạn", "Những điều nhỏ bé", "Những nụ cười",
    "Những lần ngẩn ngơ", "Những mùa hè"
  ],

  moments: [
    { icon: "camera", title: "Những bức ảnh<br>đẹp nhất", line: "Mỗi tấm ảnh là một lần tim mình khẽ mỉm cười." },
    { icon: "music",  title: "Những bài hát<br>cùng nhau", line: "Giai điệu nào nghe lại cũng thấy một mùa hè." },
    { icon: "film",   title: "Những bộ phim<br>đã xem",     line: "Có những thước phim xem mãi không chán — như thanh xuân vậy." },
    { icon: "cup",    title: "Những món ngon<br>đã thử",    line: "Trà sữa cổng trường và những tràng cười giòn tan." },
    { icon: "star",   title: "Những kỷ niệm<br>khó quên",   line: "Có những ngày rất bình thường, bỗng thành kỷ niệm." }
  ],

  /* Thiệp trong mục My Wish — mỗi phần tử là 1 trang */
  letters: [
    {
      greeting: "Thanh xuân ơi,",
      paragraphs: [
        "Cảm ơn vì đã xuất hiện,<br>đã cho chúng ta những ước mơ,<br>những rung động đầu đời,<br>và cả những người bạn tuyệt vời ♡",
        "Dù sau này có đi xa đến đâu,<br>chúng ta vẫn sẽ luôn nhớ về nhau..."
      ],
      highlight: "vì thanh xuân, thật đẹp!",
      sign: "From us ♡"
    }
  ],

  /* GUESTBOOK lưu vào Google Sheet:
     Sheet: https://docs.google.com/spreadsheets/d/1Ln3waszvd1dLIQAm0deYa7bqldDCmFJMnehlEsKb-jY/edit
     Làm theo file google-apps-script/HUONG-DAN.md rồi dán link Web app (…/exec) vào đây.
     Để trống thì lời chúc chỉ lưu tạm trên máy người viết. */
  guestbookApi: "https://script.google.com/macros/s/AKfycbyeHxUpdqiNRy_fskkat0ty719-9J6bt6sByO_mb24e50B0qGbLZAfZNZphUIZbU3Qw/exec",

  /* Lời chúc mặc định trong Guestbook (khách mới viết sẽ lưu trên trình duyệt của họ) */
  guestbook: []
};
