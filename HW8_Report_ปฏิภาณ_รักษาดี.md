# 📝 รายงานส่งงาน HW8: HTML + CSS + Cloud Deployment
### Personal Homepage — ปฏิภาณ รักษาดี

---

## === Student Info ===
- **Name:** นายปฏิภาณ รักษาดี (ไนท์)
- **Student ID:** 6810301015

---

## === Website Info ===
- **URL:** http://localhost:8080  ⚠️ *[เปลี่ยนเป็น IP เครื่องจริงก่อนส่งให้ผู้ตรวจ เช่น http://192.168.x.x:8080]*
- **Number of Pages:** 8 หน้า (Home, About, Education, Skills, CV, Portfolio, Gallery, Contact)
- **Menu Structure:** Home | About | Education | Skills | CV | Portfolio | Gallery | Contact
  (เมนูเดียวกันแสดงอยู่ทุกหน้า ผ่าน `<nav class="menu">`)

---

## === Pages Detail ===

### --- Page ---
- **File Name:** `index.html`
- **Description:** หน้าแรกของเว็บไซต์ แนะนำตัวผู้จัดทำ (ชื่อ, รหัสนักศึกษา, สาขา) พร้อม terminal boot-sequence แสดงข้อมูลแบบพิมพ์อัตโนมัติ และทางลัดไปยังหน้า About, Portfolio, CV

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Home | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html" aria-current="page">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section class="hero">
    <div>
      <p class="eyebrow">// Personal Homepage — HW8</p>
      <h1>สวัสดีครับ ผม<br>ปฏิภาณ รักษาดี <span class="muted">(ไนท์)</span></h1>
      <p>นักศึกษาชั้นปีที่ 2 สาขาวิศวกรรมคอมพิวเตอร์ คณะเทคโนโลยีดิจิทัล
        สถาบันเทคโนโลยีจิตรลดา สนใจด้าน Python, Network และการพัฒนาเว็บไซต์
        ด้วย HTML/CSS ชอบลงมือทำโปรเจกต์จำลองระบบจริง เช่น
        เครื่องจำหน่ายสินค้าอัตโนมัติ (Vending Machine Simulator)</p>
      <div class="tags">
        <span class="tag">Python</span>
        <span class="tag">Network</span>
        <span class="tag">HTML5</span>
        <span class="tag">CSS3</span>
      </div>
      <p style="margin-top:1rem">
        <a class="btn primary" href="portfolio.html">ดูผลงาน</a>
        <a class="btn" href="contact.html">ติดต่อผม</a>
      </p>
    </div>
    <div class="hero-photo">
      <img src="images/profile.jpg" alt="รูปนักศึกษา ปฏิภาณ รักษาดี" loading="lazy">
    </div>
  </section>

  <section>
    <p class="eyebrow">// boot sequence</p>
    <div class="terminal" data-terminal data-lines='["> user: night_patiphan", "> student_id: 6810301015", "> program: computer_engineering @ chandra_digital_tech", "> status: year 2 — building things", "> loading portfolio... done"]'></div>
  </section>

  <section>
    <h2>ทางลัด</h2>
    <div class="cards">
      <div class="card">
        <h3>About</h3>
        <p class="muted">รู้จักผมเพิ่มเติม และแรงบันดาลใจในการเรียน</p>
        <a class="btn" href="about.html">ไปที่หน้า About</a>
      </div>
      <div class="card">
        <h3>Portfolio</h3>
        <p class="muted">รวมการบ้านและโปรเจกต์ เช่น Vending Machine Simulator</p>
        <a class="btn" href="portfolio.html">ไปที่หน้า Portfolio</a>
      </div>
      <div class="card">
        <h3>CV / Resume</h3>
        <p class="muted">ประวัติการศึกษา ทักษะ และช่องทางติดต่อแบบย่อ</p>
        <a class="btn" href="cv.html">ไปที่หน้า CV</a>
      </div>
    </div>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `about.html`
- **Description:** รายละเอียดเกี่ยวกับผู้จัดทำ ความสนใจด้าน Python, Network และ Web Development

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>About | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html" aria-current="page">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// about me</p>
    <h1>เกี่ยวกับผม</h1>
    <p>ผมชื่อ <strong>ปฏิภาณ รักษาดี</strong> ชื่อเล่น <strong>ไนท์</strong>
      รหัสนักศึกษา 6810301015 กำลังศึกษาอยู่ชั้นปีที่ 2
      สาขาวิศวกรรมคอมพิวเตอร์ คณะเทคโนโลยีดิจิทัล
      สถาบันเทคโนโลยีจิตรลดา</p>
    <p>ผมสนใจงานด้าน <strong>Python</strong> และ <strong>Network</strong> เป็นพิเศษ
      ชอบทดลองเขียนโปรแกรมจำลองระบบที่ใช้งานได้จริงในชีวิตประจำวัน
      อย่างโปรเจกต์เครื่องจำหน่ายสินค้าอัตโนมัติ (Vending Machine Simulator)
      ที่ผมพัฒนาด้วย Python เพื่อฝึกฝนตรรกะการเขียนโปรแกรมและการจัดการสถานะของระบบ</p>
    <p>นอกจากงานเขียนโค้ด ผมกำลังฝึกฝนการพัฒนาเว็บไซต์ด้วย HTML5 และ CSS
      ผ่านวิชานี้ เพื่อสามารถนำเสนอผลงานของตัวเองผ่านเว็บไซต์ส่วนตัวได้อย่างเป็นระบบ</p>
  </section>

  <section>
    <h2>สิ่งที่ผมสนใจ</h2>
    <div class="cards">
      <div class="card">
        <h3>🐍 Python</h3>
        <p class="muted">เขียนโปรแกรมจำลองระบบ, โครงสร้างข้อมูล, automation</p>
      </div>
      <div class="card">
        <h3>🌐 Network</h3>
        <p class="muted">พื้นฐานเครือข่าย, การตั้งค่า IIS, การ deploy เว็บไซต์</p>
      </div>
      <div class="card">
        <h3>💻 Web Dev</h3>
        <p class="muted">HTML5, CSS3 (Flexbox/Grid), ออกแบบเว็บไซต์หลายหน้า</p>
      </div>
    </div>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `education.html`
- **Description:** ประวัติการศึกษาในรูปแบบ timeline และหัวข้อวิชาที่กำลังเรียนรู้

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Education | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html" aria-current="page">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// education</p>
    <h1>การศึกษา</h1>
    <div class="timeline">
      <div class="tl-item">
        <time>2024 – ปัจจุบัน</time>
        <div>
          <h3>ชั้นปีที่ 2 — วิศวกรรมคอมพิวเตอร์</h3>
          <p class="muted">คณะเทคโนโลยีดิจิทัล สถาบันเทคโนโลยีจิตรลดา<br>
            รหัสนักศึกษา 6810301015</p>
        </div>
      </div>
      <div class="tl-item">
        <time>ก่อนหน้า</time>
        <div>
          <h3>มัธยมศึกษาตอนปลาย</h3>
          <p class="muted">พื้นฐานด้านวิทยาศาสตร์-คณิตศาสตร์ ก่อนเข้าศึกษาต่อสาขาวิศวกรรมคอมพิวเตอร์</p>
        </div>
      </div>
    </div>
  </section>

  <section>
    <h2>วิชา / หัวข้อที่กำลังเรียนรู้</h2>
    <div class="tags">
      <span class="tag">HTML/CSS</span>
      <span class="tag">Cloud Deployment</span>
      <span class="tag">IIS Server</span>
      <span class="tag">Python Programming</span>
      <span class="tag">Computer Network</span>
    </div>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `skills.html`
- **Description:** ทักษะหลัก (Python, Network, HTML/CSS) พร้อมระดับความชำนาญโดยประมาณ และเครื่องมือที่ใช้งาน

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Skills | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html" aria-current="page">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// skills</p>
    <h1>ทักษะของผม</h1>
    <p class="muted">ทักษะหลักที่ผมมีและกำลังพัฒนาเพิ่มเติมในระหว่างเรียน</p>
  </section>

  <section class="cards">
    <div class="card">
      <h3>Python <span class="mono muted">75%</span></h3>
      <p class="muted">เขียนโปรแกรมเชิงตรรกะ, จำลองระบบ (เช่น Vending Machine), จัดการ input/output</p>
    </div>
    <div class="card">
      <h3>Network <span class="mono muted">60%</span></h3>
      <p class="muted">พื้นฐาน TCP/IP, การตั้งค่า Local Server ด้วย IIS, port &amp; URL configuration</p>
    </div>
    <div class="card">
      <h3>HTML5 / CSS <span class="mono muted">65%</span></h3>
      <p class="muted">โครงสร้างหน้าเว็บหลายหน้า, Flexbox, Grid, Responsive layout</p>
    </div>
  </section>

  <section>
    <h2>เครื่องมือที่ใช้งาน</h2>
    <div class="tags">
      <span class="tag">VS Code</span>
      <span class="tag">IIS</span>
      <span class="tag">GitHub</span>
      <span class="tag">Python 3</span>
    </div>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `cv.html`
- **Description:** ประวัติย่อ (Resume) รวมข้อมูลส่วนตัว การศึกษา ทักษะ ประสบการณ์โปรเจกต์ และช่องทางติดต่อในหน้าเดียว

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CV | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html" aria-current="page">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// curriculum vitae</p>
    <h1>CV / Resume</h1>
    <p class="muted">สรุปประวัติโดยย่อ — ดูรายละเอียดเพิ่มเติมได้ที่หน้า
      <a href="education.html">Education</a> และ <a href="skills.html">Skills</a></p>
  </section>

  <section>
    <h2>ข้อมูลส่วนตัว</h2>
    <ul class="contact-list">
      <li><span class="k">ชื่อ</span> นายปฏิภาณ รักษาดี (ไนท์)</li>
      <li><span class="k">รหัสนักศึกษา</span> 6810301015</li>
      <li><span class="k">สถาบัน</span> สถาบันเทคโนโลยีจิตรลดา</li>
      <li><span class="k">สาขา</span> วิศวกรรมคอมพิวเตอร์ / คณะเทคโนโลยีดิจิทัล</li>
      <li><span class="k">ชั้นปี</span> ปีที่ 2</li>
    </ul>
  </section>

  <section>
    <h2>การศึกษา</h2>
    <div class="timeline">
      <div class="tl-item">
        <time>2024 – ปัจจุบัน</time>
        <p>วิศวกรรมคอมพิวเตอร์ คณะเทคโนโลยีดิจิทัล สถาบันเทคโนโลยีจิตรลดา (ชั้นปีที่ 2)</p>
      </div>
    </div>
  </section>

  <section>
    <h2>ทักษะ (Skills)</h2>
    <div class="tags">
      <span class="tag">Python</span>
      <span class="tag">Network</span>
      <span class="tag">HTML</span>
      <span class="tag">CSS</span>
    </div>
  </section>

  <section>
    <h2>ประสบการณ์ / โปรเจกต์</h2>
    <div class="cards">
      <div class="card">
        <h3>Vending Machine Simulator</h3>
        <p class="muted">พัฒนาโปรแกรมจำลองการทำงานของเครื่องจำหน่ายสินค้าอัตโนมัติด้วย Python
          ฝึกฝนการออกแบบ logic, การจัดการสถานะ (state) ของเครื่อง และการรับ-จ่ายเงินทอน</p>
      </div>
    </div>
  </section>

  <section>
    <h2>ช่องทางติดต่อ</h2>
    <ul class="contact-list">
      <li><span class="k">อีเมล</span> 6810301015@cdti.ac.th</li>
      <li><span class="k">โทร</span> 081-779-1810</li>
      <li><span class="k">Line ID</span> 2710254900</li>
    </ul>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `portfolio.html`
- **Description:** หน้าแสดงผลงานการบ้าน ออกแบบเป็นช่องหยอดเหรียญ (Vending Machine Slot) แต่ละชิ้นมีชื่อ คำอธิบาย ปุ่ม View และปุ่ม Download ออกแบบให้เพิ่มผลงานใหม่ได้ง่าย

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Portfolio | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html" aria-current="page">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// portfolio</p>
    <h1>ผลงานการบ้าน</h1>
    <p class="muted">เลือกดูผลงานได้จากช่อง (slot) ด้านล่าง — ออกแบบให้เพิ่มการบ้านชิ้นใหม่ได้ง่าย
      โดยเพียงเพิ่ม slot ใหม่ในรายการ</p>
  </section>

  <section class="vending">
    <h2>🛒 Vending Machine — เลือกผลงาน</h2>
    <div class="slot-grid">

      <div class="slot">
        <span class="slot-code mono">A1</span>
        <h3>Vending Machine Simulator</h3>
        <p class="muted">โปรแกรมจำลองการทำงานของเครื่องจำหน่ายสินค้าอัตโนมัติ
          เขียนด้วย Python จำลองการหยอดเหรียญ เลือกสินค้า และทอนเงิน</p>
        <div class="slot-actions">
          <a class="btn primary" data-view href="#">View</a>
          <a class="btn" href="#" download>Download</a>
        </div>
      </div>

      <div class="slot">
        <span class="slot-code mono">A2</span>
        <h3>HW8 — Personal Homepage</h3>
        <p class="muted">เว็บไซต์ส่วนตัวหน้านี้เอง พัฒนาด้วย HTML5 + CSS
          (Flexbox + Grid) พร้อม deploy บน IIS และ Cloud</p>
        <div class="slot-actions">
          <a class="btn primary" data-view href="index.html">View</a>
          <a class="btn" href="#" download>Download</a>
        </div>
      </div>

      <div class="slot">
        <span class="slot-code mono">B1</span>
        <h3>การบ้านชิ้นถัดไป</h3>
        <p class="muted">พื้นที่ว่างสำหรับเพิ่มผลงานการบ้านในอนาคต —
          เพียง copy โครงสร้าง .slot นี้แล้วใส่ข้อมูลใหม่</p>
        <div class="slot-actions">
          <a class="btn" href="#">View</a>
          <a class="btn" href="#" download>Download</a>
        </div>
      </div>

    </div>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `gallery.html`
- **Description:** รวมรูปภาพประกอบเว็บไซต์ อย่างน้อย 3 รูป ได้แก่ รูปนักศึกษา รูปผลงาน และรูปประกอบ

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Gallery | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html" aria-current="page">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// gallery</p>
    <h1>รูปภาพประกอบ</h1>
    <p class="muted">ภาพนักศึกษา ภาพผลงาน และภาพประกอบของเว็บไซต์นี้</p>
  </section>

  <section class="gallery-grid">
    <figure>
      <img src="images/profile.jpg" alt="รูปนักศึกษา ปฏิภาณ รักษาดี" loading="lazy">
      <figcaption>รูปนักศึกษา — ปฏิภาณ รักษาดี</figcaption>
    </figure>
    <figure>
      <img src="images/vending-machine.jpg" alt="หน้าจอโปรแกรม Vending Machine Simulator" loading="lazy">
      <figcaption>ผลงาน — Vending Machine Simulator</figcaption>
    </figure>
    <figure>
      <img src="images/campus.jpg" alt="ภาพประกอบสถาบันเทคโนโลยีจิตรลดา" loading="lazy">
      <figcaption>ภาพประกอบ — สถาบันเทคโนโลยีจิตรลดา</figcaption>
    </figure>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

### --- Page ---
- **File Name:** `contact.html`
- **Description:** แบบฟอร์มติดต่อ (ชื่อ, อีเมล, ข้อความ) พร้อมช่องทางติดต่อโดยตรง (อีเมล, เบอร์โทร, Line ID)

**Code:**

```html
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Contact | ปฏิภาณ รักษาดี</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site">
  <div class="nav-wrap">
    <a class="brand" href="index.html"><span class="dot"></span>knight.dev</a>
    <nav class="menu" aria-label="เมนูหลัก">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="education.html">Education</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="cv.html">CV</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html" aria-current="page">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section>
    <p class="eyebrow">// contact</p>
    <h1>ติดต่อผม</h1>
    <p class="muted">สอบถามหรือฝากข้อความถึงผมได้ตามช่องทางด้านล่าง</p>
  </section>

  <section class="contact-grid">
    <div>
      <h2>ส่งข้อความ</h2>
      <form class="contact" action="#" method="post">
        <div class="field">
          <label for="name">ชื่อ-นามสกุล</label>
          <input type="text" id="name" name="name" placeholder="กรอกชื่อของคุณ" required>
        </div>
        <div class="field">
          <label for="email">อีเมล</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required>
        </div>
        <div class="field">
          <label for="message">ข้อความ</label>
          <textarea id="message" name="message" placeholder="พิมพ์ข้อความถึงผมที่นี่..." required></textarea>
        </div>
        <button class="btn primary" type="submit">ส่งข้อความ</button>
      </form>
    </div>

    <div>
      <h2>ช่องทางติดต่อโดยตรง</h2>
      <ul class="contact-list">
        <li><span class="k">อีเมล</span> <a href="mailto:6810301015@cdti.ac.th">6810301015@cdti.ac.th</a></li>
        <li><span class="k">โทร</span> <a href="tel:+66817791810">081-779-1810</a></li>
        <li><span class="k">Line ID</span> 2710254900</li>
        <li><span class="k">สถาบัน</span> สถาบันเทคโนโลยีจิตรลดา</li>
      </ul>
    </div>
  </section>
</main>
<footer class="site">
  <div class="foot-wrap">
    <span>&copy; 2026 ปฏิภาณ รักษาดี (ไนท์) — HW8 HTML+CSS+Cloud</span>
    <span class="status-ok">ระบบพร้อมใช้งาน</span>
  </div>
</footer>
<script src="script.js"></script>
</body>
</html>
```

---

## === CSS Code ===

**File Name:** `style.css`

```css
/* ============================================================
   ปฏิภาณ รักษาดี — Personal Homepage
   Design tokens
   Color:
     --bg        #0a0f0c  (near-black, slight green tint)
     --surface   #121a16  (card / panel background)
     --surface-2 #1a2620  (raised panel / hover)
     --line      #24352c  (hairline borders)
     --text      #dfeee6  (primary text)
     --muted     #7f9a8d  (secondary text)
     --accent    #39ff88  (neon green — signal / CTA)
     --accent-dim#1f7a4c  (dimmed neon, for secondary emphasis)
   Type:
     Display : 'Space Grotesk' — headings, big numbers
     Body    : 'Inter'         — paragraphs, UI copy
     Mono    : 'JetBrains Mono'— labels, terminal lines, code, slot codes
   Layout:
     Page shell = CSS Grid (nav / main / footer regions)
     Components = Flexbox (nav links, card rows, form rows, tag lists)
   Signature:
     Homepage terminal "boot sequence" + Portfolio as a vending-machine
     slot selector (A1, A2, B1...) — ties the whole site back to the
     student's own project (VendingMachine simulator).
   ============================================================ */

@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');

:root{
  --bg: #0a0f0c;
  --surface: #121a16;
  --surface-2: #1a2620;
  --line: #24352c;
  --text: #dfeee6;
  --muted: #7f9a8d;
  --accent: #39ff88;
  --accent-dim: #1f7a4c;
  --radius: 10px;
  --maxw: 1080px;
}

*{ box-sizing: border-box; }
html{ scroll-behavior: smooth; }

body{
  margin: 0;
  background:
    radial-gradient(ellipse at top, rgba(57,255,136,0.06), transparent 60%),
    var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  line-height: 1.65;
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

h1,h2,h3{
  font-family: 'Space Grotesk', sans-serif;
  line-height: 1.2;
  margin: 0 0 .5em;
  letter-spacing: -0.01em;
}
h1{ font-size: clamp(1.9rem, 4vw, 2.9rem); }
h2{ font-size: clamp(1.3rem, 2.6vw, 1.8rem); color: var(--accent); }
h3{ font-size: 1.05rem; }

a{ color: var(--accent); text-decoration: none; }
a:hover{ text-decoration: underline; }
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible{
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.mono{ font-family: 'JetBrains Mono', monospace; }
.muted{ color: var(--muted); }

/* ---------- Header / Nav (Grid shell + Flex nav row) ---------- */
header.site{
  border-bottom: 1px solid var(--line);
  background: rgba(10,15,12,0.85);
  backdrop-filter: blur(6px);
  position: sticky;
  top: 0;
  z-index: 10;
}
.nav-wrap{
  max-width: var(--maxw);
  margin: 0 auto;
  padding: .9rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.brand{
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: .5rem;
}
.brand .dot{
  width: 9px; height: 9px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
nav.menu ul{
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: .3rem;
  margin: 0; padding: 0;
}
nav.menu a{
  color: var(--muted);
  font-family: 'JetBrains Mono', monospace;
  font-size: .88rem;
  padding: .4rem .7rem;
  border-radius: 6px;
  text-decoration: none;
}
nav.menu a:hover, nav.menu a[aria-current="page"]{
  color: var(--bg);
  background: var(--accent);
}

/* ---------- Main / page grid ---------- */
main{
  max-width: var(--maxw);
  width: 100%;
  margin: 0 auto;
  padding: 2.4rem 1.25rem 3rem;
  display: grid;
  gap: 2.2rem;
}

section{
  display: grid;
  gap: 1rem;
}

.eyebrow{
  font-family: 'JetBrains Mono', monospace;
  color: var(--accent-dim);
  font-size: .78rem;
  letter-spacing: .12em;
  text-transform: uppercase;
}

/* ---------- Terminal boot block (signature, homepage) ---------- */
.terminal{
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.1rem 1.3rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: .92rem;
  color: var(--accent);
  overflow: hidden;
  white-space: pre-wrap;
}
.terminal .caret{
  display: inline-block;
  width: .55em; height: 1.05em;
  background: var(--accent);
  vertical-align: -2px;
  animation: blink 1s steps(1) infinite;
}
@keyframes blink{ 50%{ opacity: 0; } }

/* ---------- Hero ---------- */
.hero{
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 2rem;
  align-items: center;
}
@media (max-width: 720px){ .hero{ grid-template-columns: 1fr; } }

.hero-photo{
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--surface);
  aspect-ratio: 4/5;
  display: flex; align-items: center; justify-content: center;
}
.hero-photo img{ width: 100%; height: 100%; object-fit: cover; display: block; }

/* ---------- Cards (Flexbox rows -> grid of cards) ---------- */
.cards{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1rem;
}
.card{
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.1rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: .5rem;
}
.card:hover{ border-color: var(--accent-dim); }

/* ---------- Vending machine slot grid (Portfolio signature) ---------- */
.vending{
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.4rem;
}
.slot-grid{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
.slot{
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: .6rem;
  position: relative;
}
.slot-code{
  font-family: 'JetBrains Mono', monospace;
  color: var(--accent);
  font-size: .8rem;
  position: absolute;
  top: .7rem; right: .8rem;
}
.slot-actions{
  display: flex;
  gap: .6rem;
  flex-wrap: wrap;
  margin-top: auto;
}

/* ---------- Buttons ---------- */
.btn{
  font-family: 'JetBrains Mono', monospace;
  font-size: .82rem;
  padding: .5rem .9rem;
  border-radius: 6px;
  border: 1px solid var(--accent-dim);
  color: var(--accent);
  background: transparent;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: .4rem;
}
.btn:hover{
  background: var(--accent);
  color: var(--bg);
  text-decoration: none;
}
.btn.primary{
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
}
.btn.primary:hover{ filter: brightness(1.1); }

/* ---------- Tags / skills ---------- */
.tags{ display: flex; flex-wrap: wrap; gap: .5rem; }
.tag{
  font-family: 'JetBrains Mono', monospace;
  font-size: .78rem;
  padding: .3rem .6rem;
  border: 1px solid var(--accent-dim);
  border-radius: 999px;
  color: var(--accent);
}

/* ---------- Timeline (CV / education) ---------- */
.timeline{ display: grid; gap: 1rem; }
.tl-item{
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 1rem;
  border-left: 2px solid var(--accent-dim);
  padding-left: 1rem;
}
.tl-item time{ font-family: 'JetBrains Mono', monospace; color: var(--muted); font-size: .85rem; }
@media (max-width: 560px){ .tl-item{ grid-template-columns: 1fr; } }

/* ---------- Gallery ---------- */
.gallery-grid{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
.gallery-grid figure{
  margin: 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}
.gallery-grid img{ width: 100%; display: block; aspect-ratio: 4/3; object-fit: cover; }
.gallery-grid figcaption{
  padding: .6rem .8rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: .8rem;
  color: var(--muted);
}

/* ---------- Contact form (Flexbox rows) ---------- */
form.contact{
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 560px;
}
.field{ display: flex; flex-direction: column; gap: .4rem; }
label{ font-family: 'JetBrains Mono', monospace; font-size: .8rem; color: var(--muted); }
input, textarea{
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: .65rem .8rem;
  color: var(--text);
  font-family: 'Inter', sans-serif;
  font-size: .95rem;
}
textarea{ resize: vertical; min-height: 120px; }
input:focus, textarea:focus{ border-color: var(--accent); }

.contact-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
@media (max-width: 720px){ .contact-grid{ grid-template-columns: 1fr; } }

.contact-list{ list-style: none; padding: 0; margin: 0; display: grid; gap: .7rem; }
.contact-list li{ display: flex; gap: .6rem; align-items: baseline; }
.contact-list span.k{ font-family:'JetBrains Mono', monospace; color: var(--muted); min-width: 90px; }

/* ---------- Footer ---------- */
footer.site{
  border-top: 1px solid var(--line);
  padding: 1.4rem 1.25rem;
}
footer.site .foot-wrap{
  max-width: var(--maxw);
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: .5rem;
  font-size: .82rem;
  color: var(--muted);
  font-family: 'JetBrains Mono', monospace;
}

/* ---------- Utility ---------- */
.status-ok::before{ content: "● "; color: var(--accent); }
.divider{ height: 1px; background: var(--line); border: 0; margin: .5rem 0; }

@media (prefers-reduced-motion: reduce){
  .terminal .caret{ animation: none; }
}
```

> หมายเหตุ: ไฟล์ `script.js` (JavaScript เสริม สำหรับ terminal typing effect และ interaction ของ Vending Machine slot) แนบไปพร้อมชุดไฟล์เว็บไซต์

---

## === Features Checklist ===

| รายการ | สถานะ |
|---|---|
| Homepage | ✅ มี — แนะนำตัว, terminal boot-sequence, ทางลัดไปหน้าอื่น |
| Menu | ✅ มีเมนูเดียวกันครบทุกหน้า |
| Homework Page (Portfolio) | ✅ มี — รูปแบบ Vending Machine slot, ปุ่ม View/Download, เพิ่มรายการใหม่ได้ง่าย |
| Contact Form | ✅ มี — input ชื่อ, input email, textarea ข้อความ |
| CV Page | ✅ มี — ชื่อ, การศึกษา, Skills, ประสบการณ์, ช่องทางติดต่อ |
| Images | ✅ มีอย่างน้อย 3 รูป — รูปนักศึกษา, รูปผลงาน, รูปประกอบ ⚠️ *[ปัจจุบันเป็น placeholder ควรเปลี่ยนเป็นรูปจริงก่อนส่งงาน]* |

---

## === Cloud Deployment ===
- **Platform:** *[ระบุ เช่น GitHub Pages / Netlify / Azure — ยังไม่ได้เลือก]*
- **Public URL:** *[กรอกหลัง deploy สำเร็จ เช่น https://<username>.github.io/<repo>/]*
- **Description:** เว็บไซต์ Personal Homepage แบบ Static (HTML5 + CSS) จำนวน 8 หน้า พัฒนาโดย ปฏิภาณ รักษาดี รหัสนักศึกษา 6810301015 พร้อมใช้งานผ่าน Cloud Hosting
- **Status:** *[ระบุ เช่น: Deploy สำเร็จ ใช้งานได้จริง / อยู่ระหว่างดำเนินการ]*
