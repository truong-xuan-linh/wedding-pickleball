# 🏓 The Perfect Dink — Wedding Pickleball

> Thiệp cưới online phong cách **Pickleball** — năng động, Pop-art, đầy màu sắc.
> Dành cho **Đức Anh & Minh Châu** — 20.06.2026

Được tạo bởi [**l'amour**](https://www.lamour.com.vn) — Thiệp Cưới Online.

---

## ✨ Tính Năng

| Tính năng | Mô tả |
|---|---|
| 🎬 Intro Animation | Màn hình mở đầu với hiệu ứng curtain reveal |
| 🏓 Custom Cursor | Con trỏ chuột biến thành chiếc vợt Pickleball (desktop) |
| 🎵 Nhạc nền | Tự động phát, có nút bật/tắt |
| 👤 Personalization | Tùy chỉnh tên người nhận qua URL (`?guest=Tên`) |
| ⏱️ Đếm ngược | Countdown đến ngày cưới theo phong cách scoreboard |
| 📖 Chuyện tình | Timeline của cặp đôi với ảnh và câu chuyện |
| 📅 Lịch trình | Chi tiết lễ cưới, tiệc cưới, after party |
| 📸 Album ảnh | Gallery với lightbox fullscreen |
| 🃏 Hồ sơ cặp đôi | Player Pass phong cách vận động viên Pickleball |
| 🎮 Dink Challenge | Minigame: Giữ bóng không rơi khỏi vợt |
| 💌 Sổ lưu bút | Side-out View — lời chúc hiện theo phong cách bảng đấu |
| 📱 Responsive | Tối ưu hoàn toàn cho mobile và desktop |

---

## 🎨 Thiết Kế

- **Tông màu chính:** Lime Green `#BEFF00` · Deep Blue `#0D1B4B` · White
- **Phong cách:** Pop-art + Sports Court
- **Cảm hứng:** Pickleball — môn thể thao đang là trend toàn cầu
- **Font:** System UI / Courier New (scoreboard)

---

## 🚀 Chạy Dự Án

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build

# Chạy production
npm start
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

---

## 🔗 Personalization — Tên Người Nhận

Thêm tham số `?guest=` hoặc `?khach=` vào URL để hiển thị tên người nhận:

```
http://localhost:3000?guest=Nguyễn Văn A
http://localhost:3000?khach=Chị Mai Hương
```

Tên sẽ xuất hiện trên "Bảng danh sách hạt giống" của giải đấu tại phần Hero.

---

## 🏓 Mini Game — Dink Challenge

- **Cách chơi:** Di chuyển chuột (desktop) hoặc ngón tay (mobile) để điều khiển vợt
- **Mục tiêu:** Giữ bóng không rơi xuống đất, càng lâu điểm càng cao
- **Độ khó:** Tăng dần theo điểm số (bóng nảy cao hơn)
- **Thành tích:** 15+ điểm = Pro Player, 30+ điểm = Champion!

---

## 📁 Cấu Trúc Dự Án

```
wedding-pickleball/
├── app/
│   ├── components/
│   │   ├── MainContent.tsx       # Component wrapper chính
│   │   ├── CustomCursor.tsx      # Con trỏ vợt Pickleball
│   │   ├── IntroAnimation.tsx    # Màn hình mở đầu (curtain)
│   │   ├── NavBar.tsx            # Navigation bar
│   │   ├── ScoreboardTicker.tsx  # Ticker banner
│   │   ├── HeroSection.tsx       # Hero + Player Cards
│   │   ├── Countdown.tsx         # Đếm ngược scoreboard
│   │   ├── OurStory.tsx          # Chuyện tình timeline
│   │   ├── WeddingDetails.tsx    # Lịch trình sự kiện
│   │   ├── PhotoAlbum.tsx        # Album ảnh + lightbox
│   │   ├── PlayerPass.tsx        # Hồ sơ cặp đôi
│   │   ├── DinkGame.tsx          # Mini game canvas
│   │   ├── Guestbook.tsx         # Sổ lưu bút sidebar
│   │   ├── BackgroundMusic.tsx   # Nhạc nền
│   │   └── Footer.tsx            # Footer + l'amour brand
│   ├── lib/
│   │   └── weddingData.ts        # Mock data
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   ├── 1.webp ~ 20.webp          # Ảnh cưới
│   └── background-music.mp3      # Nhạc nền
└── package.json
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript
- **Game:** Canvas API (vanilla JavaScript)

---

## 🌐 Tạo Bởi

**l'amour** — Thiệp Cưới Online

- 🌐 [lamour.com.vn](https://www.lamour.com.vn)
- 🎵 [TikTok @lamourlink](https://www.tiktok.com/@lamourlink)
- 📸 [Instagram @lamourlink](https://www.instagram.com/lamourlink/)
- 👥 [Facebook](https://www.facebook.com/profile.php?id=61579532994773)
