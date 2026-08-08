// Translation Dictionary
const translations = {
    en: {
        "nav-about": "About",
        "nav-projects": "Projects",
        "nav-experience": "Experience",
        "nav-skills": "Skills",
        "nav-certifications": "Certificates",
        "nav-resume": "Resume",
        "nav-contact": "Contact",
        "hero-tagline": "Embedded IoT Student | Electronics & Communication Engineering Undergrad",
        "hero-desc": "An enthusiastic student specializing in Embedded Systems and IoT. Passionate about hardware architecture (STM32, ESP32), sensor networks, and microcontroller programming. JLPT N5 certified in Japanese.",
        "hero-cta-projects": "View Projects",
        "hero-cta-contact": "Get In Touch",
        "hero-cta-resume": "View Resume",
        "education-title": "Education",
        "hero-name": "Prakatheesh S",
        "about-title": "About & Education",
        "about-subtitle": "Who I Am",
        "about-p1": "I am currently pursuing my Bachelor of Engineering in Electronics and Communication Engineering (BE.ECE) at Sri Eshwar College of Engineering, with a main focus on Embedded Systems and Internet of Things (IoT).",
        "about-p2": "I love designing end-to-end IoT systems, programming microcontrollers, and working on hardware projects. My curiosity for tech and culture also led me to obtain the Japanese Language Proficiency Test N5 certification.",
        "stat-skillrack": "SkillRack Problems",
        "stat-codechef": "CodeChef Solved",
        "stat-leetcode": "LeetCode Solved",
        "edu-college": "Sri Eshwar College of Engineering",
        "edu-college-degree": "BE.ECE (Electronics and Communication Engineering)",
        "edu-college-cgpa-sub": "(Till 4th Sem)",
        "edu-hsc": "Akshaya Academy Matric Higher Secondary School",
        "edu-hsc-degree": "HSC (Higher Secondary Certificate)",
        "edu-sslc": "Christian Matriculation Higher Secondary School",
        "edu-sslc-degree": "SSLC (Secondary School Leaving Certificate)",
        "projects-title": "Featured Projects",
        "proj1-cat": "IoT & Embedded Systems",
        "proj1-title": "Smart Water Quality Management System",
        "proj1-desc": "Developed a Smart Water Quality Management System designed to automatically monitor and manage household water safety using advanced sensors. Implemented real-time water analysis, automated diversion of unsafe water, and filter integration for reuse.",
        "proj2-cat": "IoT & Machine Learning",
        "proj2-title": "Smart Waste Segregation System",
        "proj2-desc": "Developed a smart waste segregation system using ESP32-CAM, ESP32, and Edge Impulse ML to automatically classify waste as organic, recyclable, or hazardous. Integrated image-based classification, sensor detection, and servo-based sorting for real-time automated waste management.",
        "exp-title": "Internships & Achievements",
        "exp-internship-title": "Internships",
        "exp-internship-date": "Completed",
        "exp-internship-role": "React.js & Cloud Intern",
        "exp-internship-details": "Gained hands-on experience in React.js for frontend web development and AWS Cloud fundamentals, including basic deployment concepts.",
        "exp-achievements-title": "Key Accomplishments",
        "ach1-title": "Caterpillar Tech Challenge 2025",
        "ach1-desc": "Shortlisted for Round 2 (Top 30 teams among 1,500+ teams).",
        "ach2-title": "Embeddathon 2025",
        "ach2-desc": "Shortlisted for Finals (On-Campus hardware hackathon).",
        "ach3-title": "Phantom Detection (PSG Tech)",
        "ach3-desc": "Finalist in AIML Phantom detection hackathon.",
        "ach4-title": "Japanese Language Proficiency Test (JLPT)",
        "ach4-desc": "Successfully certified in JLPT N5 level.",
        "skills-title": "Technical Skills",
        "skills-lang-title": "Languages",
        "skills-web-title": "Web Technologies",
        "skills-mcu-title": "Microcontrollers & Hardware",
        "skills-ide-title": "IDEs & Simulators",
        "skills-tools-title": "Tools & Others",
        "certs-title": "Certifications",
        "cert-mcu": "Bit Microcontrollers: Architecture of the PIC16",
        "cert-mplab": "Introduction to MPLAB® X IDE",
        "cert-java": "The Complete Java Programmer: From Scratch To Advanced",
        "cert-analog": "Analog Circuits From Scratch",
        "cert-c": "Certified in C Beginner Course",
        "contact-title": "Get In Touch",
        "contact-heading": "Let's build something amazing together!",
        "contact-desc": "I am currently open to internship opportunities, research collaborations, and projects in IoT and embedded systems. Whether you want to talk hardware, microcontrollers, or practice Japanese, feel free to drop a message!",
        "footer-copy": "All rights reserved.",
        "footer-credit": "Handcrafted with HTML, Vanilla CSS & Vanilla JS",
        "photo-badge": "Embedded Engineer"
    },
    ja: {
        "nav-about": "じこしょうかい",
        "nav-projects": "プロジェクト",
        "nav-experience": "けいけん・じっせき",
        "nav-skills": "スキル",
        "nav-certifications": "しかく",
        "nav-resume": "レジュメ",
        "nav-contact": "れんらく",
        "hero-tagline": "組み込みエンジニア学生 ｜ 電子通信工学",
        "hero-desc": "組み込みシステムと IoT を専門に学ぶ学生です。マイコン（STM32、ESP32）やセンサーネットワークの開発が得意です。日本語能力試験（JLPT）N5 合格。",
        "hero-cta-projects": "プロジェクトを見る",
        "hero-cta-contact": "お問い合わせ",
        "hero-cta-resume": "レジュメを見る",
        "education-title": "学歴",
        "hero-name": "プラカティーシュ S",
        "about-title": "じこしょうかい ＆ 学歴",
        "about-subtitle": "プロフィール",
        "about-p1": "今、Sri Eshwar 工科大学で電子通信工学（BE.ECE）を勉強しています。組み込みシステムと IoT（モノのインターネット）を中心に学んでいます。",
        "about-p2": "IoT システムの設計やマイコンのプログラミングが大好きです。技術と文化への好奇心から、日本語能力試験（JLPT）N5 も合格しました。",
        "stat-skillrack": "SkillRack 問題数",
        "stat-codechef": "CodeChef 解答数",
        "stat-leetcode": "LeetCode 解答数",
        "edu-college": "Sri Eshwar 工科大学",
        "edu-college-degree": "電子通信工学（学士）",
        "edu-college-cgpa-sub": "（4学期まで）",
        "edu-hsc": "Akshaya Academy 高校",
        "edu-hsc-degree": "高校 卒業",
        "edu-sslc": "Christian Matriculation 高校",
        "edu-sslc-degree": "中学校 卒業",
        "projects-title": "主なプロジェクト",
        "proj1-cat": "IoT ＆ 組み込みシステム",
        "proj1-title": "スマート 水 管理システム",
        "proj1-desc": "センサーを使って、家の水の安全をじどうで見守るシステムを作りました。リアルタイムで水を分析し、きたない水を自動でわけ、フィルターで再利用できます。",
        "proj2-cat": "IoT ＆ 機械学習",
        "proj2-title": "スマート ゴミ 分別システム",
        "proj2-desc": "ESP32-CAM、ESP32、Edge Impulse ML を使って、ゴミを「有機」「リサイクル」「有害」に自動で分けるシステムを作りました。画像分類、センサー、サーボモーターでリアルタイム分別を実現しました。",
        "exp-title": "けいけん ＆ じっせき",
        "exp-internship-title": "インターンシップ",
        "exp-internship-date": "修了",
        "exp-internship-role": "React.js ＆ クラウド インターン",
        "exp-internship-details": "React.js と AWS クラウドの基本について、実践的な経験を積みました。",
        "exp-achievements-title": "主な じっせき",
        "ach1-title": "Caterpillar テックチャレンジ 2025",
        "ach1-desc": "ラウンド2 進出（1,500 以上のチームの中でトップ30）",
        "ach2-title": "Embeddathon 2025",
        "ach2-desc": "決勝 進出（学内 ハードウェア ハッカソン）",
        "ach3-title": "ファントム 検出（PSG Tech）",
        "ach3-desc": "AIML 画像検出 ハッカソン ファイナリスト",
        "ach4-title": "日本語能力試験（JLPT）",
        "ach4-desc": "日本語能力試験 N5 合格",
        "skills-title": "技術スキル",
        "skills-lang-title": "プログラミング言語",
        "skills-web-title": "Web 技術",
        "skills-mcu-title": "マイコン ＆ ハードウェア",
        "skills-ide-title": "開発環境 ＆ シミュレータ",
        "skills-tools-title": "ツール ＆ その他",
        "certs-title": "しかく・修了証",
        "cert-mcu": "マイコン：PIC16 アーキテクチャ",
        "cert-mplab": "MPLAB® X IDE 入門",
        "cert-java": "Java プログラミング 完全コース",
        "cert-analog": "アナログ回路 入門",
        "cert-c": "C 言語 入門コース 修了",
        "contact-title": "お問い合わせ",
        "contact-heading": "一緒にすごいものを作りましょう！",
        "contact-desc": "今、IoT や 組み込みシステムに関する インターンシップ、共同研究、プロジェクトを探しています。ハードウェア設計のご相談や 日本語の練習など、お気軽にご連絡ください！",
        "footer-copy": "All rights reserved.",
        "footer-credit": "HTML、Vanilla CSS ＆ Vanilla JS で作りました",
        "photo-badge": "組み込みエンジニア"
    }
};

// Global App State
let currentLang = localStorage.getItem('portfolio-lang') || 'en';
let currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

// DOM Elements
const langBtn = document.getElementById('lang-btn');
const langText = document.getElementById('lang-text');
const themeBtn = document.getElementById('theme-btn');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');
const dynamicGreeting = document.getElementById('dynamic-greeting');
const mobileToggle = document.getElementById('mobile-toggle');
const mobileNav = document.getElementById('mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

// 1. Language Toggle Mechanism
function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update Document Language Code & Tab Title
    document.documentElement.lang = lang;
    if (lang === 'ja') {
        document.title = "プラカティーシュ S | ポートフォリオ";
        langText.textContent = "EN"; // Show choice to switch back to English
    } else {
        document.title = "Prakatheesh S | Portfolio";
        langText.textContent = "JA"; // Show choice to switch to Japanese
    }

    // Apply Time-based Greeting
    updateGreeting(lang);
}

function updateGreeting(lang) {
    const hour = new Date().getHours();
    let greeting = "";

    if (lang === 'ja') {
        if (hour >= 5 && hour < 11) {
            greeting = "おはようございます";
        } else if (hour >= 11 && hour < 18) {
            greeting = "こんにちは";
        } else {
            greeting = "こんばんは";
        }
    } else {
        if (hour >= 5 && hour < 12) {
            greeting = "Good morning";
        } else if (hour >= 12 && hour < 18) {
            greeting = "Good afternoon";
        } else {
            greeting = "Good evening";
        }
    }
    
    // Add wave emoji
    dynamicGreeting.textContent = `${greeting} 👋`;
}

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ja' : 'en';
    localStorage.setItem('portfolio-lang', currentLang);
    applyTranslations(currentLang);
});

// 2. Theme Toggle Mechanism
function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
    } else {
        document.body.classList.remove('light-theme');
        moonIcon.style.display = 'block';
        sunIcon.style.display = 'none';
    }
}

themeBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', currentTheme);
    applyTheme(currentTheme);
});

// 3. Mobile Navigation Menu Toggle
mobileToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
});

// Close Mobile Nav on link clicks
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });
});

// Close Mobile Nav on resize if desktop size reached
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        mobileNav.classList.remove('active');
    }
});

// 4. Initial Load Trigger
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    applyTranslations(currentLang);
});
