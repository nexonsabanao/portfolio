# Figma Redesign Prompt — Nexon Jr. Y. Sabañao Portfolio

Copy everything below the line into Figma AI / Figma Make (or give it to a designer).

---

## Role

Act as a senior product designer and UI designer. Redesign my personal portfolio website in Figma. The current site is a working React app, but its look is plain and template-like. I want a modern, memorable design that makes recruiters and hiring managers remember me.

## Goal

Design a full redesign of the site: a visual style, a small design system, and high-fidelity frames for desktop and mobile. The content stays the same. The design should look professional, confident, and unique. It must be easy to build in React + TypeScript + Tailwind CSS later.

## About me (content)

- **Name:** Nexon Jr. Y. Sabañao
- **Degree:** Bachelor of Science in Information Technology, Cavite State University. Graduated August 2026.
- **Location:** Trece Martires, Cavite, Philippines
- **Headline:** BS IT graduate with hands-on experience in full-stack web apps (React, TypeScript), mobile apps (Flutter, Android Kotlin), embedded IoT systems (ESP32, C++), and operational data management in Excel. Currently a Document Controller at Asia Structural Developer Corp.
- **Target roles:** Junior Software Developer, Frontend / Full-Stack Web Developer, Android / Mobile Developer, Python & Backend Developer, IoT & Embedded Systems Engineer, IT Operations & Data Specialist.
- **Email:** nexonjrsabanao@gmail.com · **Phone:** +639167306105
- **Links:** GitHub (github.com/nexonsabanao), Facebook, Instagram
- **Photo:** A graduation portrait. Use a placeholder image in the mockup.

## Sections and content (keep this order)

1. **Navigation bar**
   - Text links: Overview, Education, Skills, Projects, Experience, Contact.
   - Buttons: "Resume" and a light/dark theme switch.
   - It sticks to the top of the page when the user scrolls.
   - On mobile it becomes a menu button with a dropdown.
2. **Hero / Overview**
   - Small greeting, my name, degree line, and a short paragraph.
   - Tag badges: React & TypeScript, Flutter & Android, Python, Excel & Data, Cavite, Philippines.
   - Buttons: "Contact Me", "View Resume", and a "GitHub Profile" link.
   - My photo. On mobile it is a round avatar above the text. On desktop it is a photo card on the right.
3. **Academic Background (Education)**
   - One card with the degree, the school, and the graduation date.
   - Two text blocks: "Degree Focus & Coursework" and "Applied Projects & Practicum".
4. **Skills & Toolkit**
   - Filter tabs: All Skills, Programming, Mobile & Cloud, Hardware & IoT, Office & Data.
   - A highlight banner for Python as my main language.
   - A list of skill cards. Each card has the skill name, the level (Intermediate or Familiar), a short description, and small tags.
   - Skills include: TypeScript & JavaScript, React, Tailwind CSS, Python, Kotlin, C++, Flutter & Dart, Android Studio & XML, Firebase Firestore, ESP32 & Arduino (LilyGO TTGO T-SIM), Microsoft Excel (Data Management), and Microsoft Word & PowerPoint.
5. **Featured Projects**
   - Filter tabs: All Projects, Android & Mobile, IoT & Hardware.
   - Two project cards. Each card has a screenshot, category, title, short summary, a "Details & Gallery" button, and GitHub and Live links.
   - Projects:
     1. **Nutriority** — a native Android workout and nutrition planner. Built with Kotlin and Firebase Firestore.
     2. **Briane** — a flood alert system for a barangay. It uses a LilyGO TTGO T-SIM board with C++ firmware and a web dashboard.
   - Each card opens a detail modal. The modal shows:
     - The screenshot with a gallery and a zoom view.
     - Four key facts (platform, backend or hardware, language, repository).
     - A project overview.
     - A list of core technical features and a list of tech tags.
     - Buttons: "Repository (GitHub)" and "Live Web UI".
6. **Work Experience**
   - Two roles, newest first:
     1. **Document Controller**, Asia Structural Developer Corp. November 2026 to Present. This is my current role. Mark it as current.
     2. **Office Assistant**, MDRRMO Indang, Cavite. On-the-job training, February 2026 to May 2026.
   - Each role has a short summary, a list of responsibility bullet points, and a list of tools used.
7. **Contact**
   - Two columns. Left: phone, location, and social links (Facebook, Instagram, GitHub). Right: a message form with fields for name, email, subject, and message, and a "Send Message" button.
   - The form shows a success state after sending.
8. **Footer**
   - My name, degree, and links: Facebook, Instagram, GitHub, ATS Resume, Back to Top.
9. **ATS Resume modal**
   - Shows a plain-text, one-page A4 resume with a copy button and a print button. The printed version must stay simple and black on white.
10. **Accessibility report modal**
    - A short report that shows WCAG 2.1 AA/AAA compliance.

## Current design (what to move away from)

- Dark by default: slate-950 background with a green/emerald accent and small gray text.
- Center-aligned, narrow container, and basic rounded cards.
- Small type sizes (many labels are 10–12 px).
- Simple hover reveals on project cards.
- The look is clean but generic. It feels like a standard developer template.

## What I want from the redesign

- **A strong visual identity.** Choose one clear concept that fits a developer who works on web, mobile and IoT. Examples: an engineering blueprint or circuit theme, a bold editorial typography style, or a clean "terminal meets product" style. Pick one and apply it with discipline.
- **A clear type scale.** Large, confident headings and body text of at least 16 px on desktop. Use one display font and one mono font for code and labels.
- **A color system with light and dark themes.** Include a primary accent, a neutral set, and clear success and error colors. Check contrast for WCAG AA.
- **Better layout.** Use more space, a stronger hierarchy, and more interesting grids. Make the projects section the centerpiece.
- **Meaningful motion.** Plan simple hover and scroll transitions, and note them for the developer.
- **Both themes.** Show every main screen in light mode and dark mode.
- **Mobile first.** Design mobile frames for the main sections, the navigation menu, the project modal and the contact form.
- **Accessible components.** Visible focus states, clearly labeled inputs, and a skip-to-content link.

## Deliverables

1. A cover frame with the design concept, mood, and color palette.
2. A design system frame: colors (light and dark), typography scale, spacing, radius, shadows, and button and tag styles.
3. Desktop frames (1440 px wide) for every section, top to bottom, in light and dark mode.
4. Mobile frames (390 px wide) for every section.
5. Component states: project card (normal and hover), filter tab (selected and default), form fields (normal, focus and error), modals, and buttons.
6. Short notes on motion and interactions for the developer.

## Constraints

- Keep all content and sections listed above. Do not add new features such as a blog, a login, or extra pages.
- Do not use generic stock photos. Use clean placeholder boxes for project screenshots.
- Name layers clearly and group them by section.
- The design must be practical for React + Tailwind CSS. Avoid complex effects that are hard to build.
