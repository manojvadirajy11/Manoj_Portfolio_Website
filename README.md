# Personal Portfolio, Resume & Bio-data Website

**VTU Web Technologies – Programming Assignment 1**  
**Author:** Manoj Vadiraj Y  
**Institution:** Bangalore Institute of Technology, Bangalore (B.E. Computer Science)

---

## 1. Objective

To design and develop a responsive, interconnected 10-page personal portfolio website containing a Home page, About Me, digital Resume, formal Bio-data, Projects showcase, Technical Skills, Achievements, Certifications, Clubs & Activities, and Contact page using semantic HTML5, CSS3, Vanilla JavaScript, and jQuery, ready for static deployment on Vercel.

---

## 2. Technologies Used

- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`, `<h1>`–`<h6>`, tables, ordered and unordered lists, links, images, and buttons).
- **CSS3:** Shared stylesheet (`css/style.css`) with CSS custom properties (`:root`), Flexbox, CSS Grid, dropdown navigation, responsive media queries, interactive hover transitions, and `@media print` rules.
- **Vanilla JavaScript:** Mobile navigation drawer toggle, accessible dropdown menu toggle, back-to-top scroll control, dedicated `printResume()` / `printBiodata()` `window.print()` handlers, copy-to-clipboard (email & phone), smooth anchor scrolling, and dynamic copyright year.
- **jQuery (3.7.1 via Official CDN):** Active navigation state management (including parent dropdown highlighting), multi-category project filtering (`fadeIn`/`fadeOut` across 7 categories), collapsible Resume sections (`slideToggle`), and project detail toggles.

No frontend frameworks, CSS frameworks, or backend servers are used.

---

## 3. Key Features (10 Interconnected Pages)

1. **`index.html` (Home):** Central entry point with personal introduction, profile visual, education & achievement highlights (`CGPA: 9.71`, hackathon prizes), about preview, filterable featured projects with link to view all 7 projects, and quick page directory.
2. **`about.html` (About Me):** Academic background (`CGPA: 9.71`), programming journey, AI/ML and Full Stack interests, competitive programming, hackathon experiences, technical content writing, club participation, and personal strengths.
3. **`resume.html` (Resume):** Structured digital resume with summary, education (`CGPA: 9.71`), technical skills table, awards, all 7 projects, Udemy certifications, club involvement, technical interests, collapsible sections, and Print / Save as PDF support (`printResume()`).
4. **`biodata.html` (Bio-data):** Formal tabular Bio-data document populated with verified personal details (DOB, gender, nationality, languages known), academic records (`CGPA: 9.71`), technical background, privacy-friendly city/state location with an editable street address field for printing, declaration block, and Print Bio-data support (`printBiodata()`).
5. **`projects.html` (Projects):** Dedicated showcase for all seven projects (*LinkedIn Automator – Ideaverse 2K25*, *Morse Code Translator Using IoT*, *Prometheum Opus*, *AI for Defense & Rural Development*, *MarketLens AI*, *GramSethu*, and *Property Comparison Website*) with jQuery category filters (`All`, `AI/ML`, `Web Development`, `IoT`, `Automation`, `Financial Technology`, `Real Estate`).
6. **`skills.html` (Technical Skills):** Categorized presentation of Programming Languages, Web Technologies, AI & Machine Learning, Databases, Tools & Platforms, Coding Platforms, and Soft Skills without arbitrary percentage bars.
7. **`achievements.html` (Achievements):** Highlights **1st Prize – Ideaverse 2K25** and **3rd Prize – Morse Code Translator Using IoT**, alongside academic (`CGPA: 9.71`) and multi-domain project accomplishments.
8. **`certifications.html` (Certifications):** Displays all four Udemy certifications (*C, C++ and Python Programming*, *Data Structures and Algorithms*, *Full Stack Web Development*, *AI, ML and DL*).
9. **`clubs.html` (Clubs & Activities):** Highlights roles as Technical Core Member at **BIT Robolution Club** (event coordination and website development) and **OSCode Club**, plus public speaking and event anchoring.
10. **`contact.html` (Contact):** Direct contact channels with working `mailto:` and `tel:` links, Copy Email and Copy Phone buttons, location, plain-text LinkedIn name, and direct GitHub link (`https://github.com/manojvadirajy11`).

---

## 4. Folder Structure

```text
portfolio-project/
├── html/
│   ├── index.html                # Page 1: Home
│   ├── about.html                # Page 2: About Me
│   ├── resume.html               # Page 3: Digital Resume
│   ├── biodata.html              # Page 4: Formal Bio-data
│   ├── projects.html             # Page 5: Projects Showcase
│   ├── skills.html               # Page 6: Technical Skills
│   ├── achievements.html         # Page 7: Hackathons & Achievements
│   ├── certifications.html       # Page 8: Udemy Certifications
│   ├── clubs.html                # Page 9: Clubs & Activities
│   └── contact.html              # Page 10: Contact Details
├── css/
│   └── style.css                 # Shared CSS3 stylesheet & print styles
├── js/
│   └── script.js                 # Shared Vanilla JS & jQuery scripts
├── images/
│   └── Manoj Photo.jpg           # Profile photo
├── vercel.json                   # Redirects the root URL to the home page
└── README.md                     # Documentation, deployment guide & viva Q&A
```

---

## 5. How to Run Locally

Because this is a pure static HTML/CSS/JS website, you can run it directly on your computer in two ways:

### Option A: Using VS Code Live Server (Recommended)
1. Open the project folder in Visual Studio Code.
2. Install or enable the **Live Server** extension.
3. Right-click `html/index.html` and select **Open with Live Server**.
4. Navigate across all 10 pages using the top header navigation bar and footer links.

### Option B: Using Python's Built-in Static Server
From the project root, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/html/index.html` in your browser.

---

## 6. How to Deploy on Vercel (via GitHub)

This website requires no build step and deploys directly as a static site on Vercel:

1. **Create a GitHub Repository:**
   - Log in to GitHub and create a new public repository (e.g., `vtu-resume-biodata-website`).
2. **Upload or Push the Project Files:**
   ```bash
   git init
   git add html/ css/ js/ images/ README.md vercel.json
   git commit -m "Upgrade to 10-page VTU portfolio, resume, and bio-data static website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vtu-resume-biodata-website.git
   git push -u origin main
   ```
3. **Open Vercel:**
   - Go to [https://vercel.com](https://vercel.com) and sign in with your GitHub account.
4. **Import the GitHub Repository:**
   - Click **Add New... → Project** and select your repository.
5. **Configure as a Static Website:**
   - **Framework Preset:** Select `Other` (no framework).
   - **Build Command:** Leave blank / disabled.
   - **Output Directory:** Leave default (`.`).
6. **Deploy:**
   - Click **Deploy**. Vercel will publish the static files in a few seconds.
7. **Obtain & Test the Public URL:**
   - Open your assigned `https://<project-name>.vercel.app` URL. The root redirects to `/html/index.html`.
   - Verify `/html/about.html`, `/html/resume.html`, `/html/biodata.html`, `/html/projects.html`, `/html/skills.html`, `/html/achievements.html`, `/html/certifications.html`, `/html/clubs.html`, and `/html/contact.html`, along with navigation, project filtering, clipboard copy buttons, and Print functionality.

---

## 7. Lab Implementation Explanation (For VTU Evaluation)

### HTML5
- **Semantic Elements:** `<header>` contains the global navigation bar, `<nav>` wraps navigation links and dropdown controls, `<main>` encloses primary page content, `<section>` groups logical content blocks, `<article>` represents self-contained project/skill/certification cards and Resume/Bio-data sheets, `<aside>` presents summary sidebars, and `<footer>` holds full site links and contact details.
- **Headings (`<h1>`–`<h6>`):** Structured hierarchically across pages for clear document outlines.
- **Tables (`<table>`, `<tr>`, `<th>`, `<td>`):** Used in `resume.html` (Education and Technical Skills) and `biodata.html` (Personal & Contact, Academic, Technical, and Interests tables) with `scope="col"` and `scope="row"`.
- **Lists (`<ul>`, `<ol>`, `<li>`):** Unordered lists organize skills, certifications, clubs, and navigation links; ordered lists organize numbered interests and coding platforms.
- **Hyperlinks & Images (`<a>`, `<img>`):** Relative links connect all 10 HTML pages, `mailto:` and `tel:` launch email and phone handlers, and `<img>` includes descriptive `alt` text and explicit dimensions.

### CSS3 (`css/style.css`)
- **Selectors & Box Model:** Uses element, class, descendant, pseudo-class (`:hover`, `:focus-visible`), and pseudo-element (`::after`) selectors with `box-sizing: border-box`.
- **CSS Variables (`:root`):** Centralizes theme colors (`--color-navy`, `--color-bg`, `--color-accent`) and font families across all 10 pages.
- **Flexbox & CSS Grid:** Flexbox powers the navigation bar, action toolbars, and card footers; CSS Grid powers multi-column sections, project cards, skill cards, and the 4-column footer.
- **Media Queries & Print CSS:** Responsive breakpoints (`960px`, `768px`, `480px`) adapt grids and switch the header into a mobile drawer. `@media print` hides web controls and produces clean Resume and Bio-data printouts.

### Vanilla JavaScript (`js/script.js` – Part 1)
- **Functions & Event Listeners:** Uses `initSiteScripts()` (supporting both `DOMContentLoaded` and immediate execution if already loaded) with modular functions (`initMobileNav`, `initNavDropdown`, `initBackToTop`, `initPrintButtons`, `initCopyButtons`, `initSmoothScroll`, `updateCopyrightYear`).
- **Clipboard & Print:** `initCopyButtons` copies email and phone values via `navigator.clipboard.writeText` (with textarea fallback); `printResume()` and `printBiodata()` invoke `window.print()` cleanly from `.print-resume-btn` and `.print-biodata-btn`.

### jQuery (`js/script.js` – Part 2)
- **`$()` & `$(document).ready()`:** Ensures the DOM is ready before attaching handlers.
- **Active Navigation:** Matches `window.location.pathname` against `.nav-link` items across all 10 pages and highlights parent `.nav-dropdown-btn` when a dropdown page is active.
- **Filtering & Show/Hide:** Uses `.fadeIn()` / `.fadeOut()` for multi-category project filtering across `data-categories`, and `.slideToggle()` / `.slideDown()` / `.slideUp()` for project details and Resume sections.

---

## 8. VTU Web Technologies Viva Questions & Answers

1. **What is semantic HTML5, and which semantic tags are used in this project?**  
   Semantic HTML5 tags describe the meaning and role of content to both browsers and developers. This project uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, and `<footer>`.

2. **What is the difference between `<section>` and `<article>`?**  
   `<section>` groups related thematic content within a page (such as "Projects & Hackathons"), while `<article>` represents a self-contained unit that makes sense independently (such as an individual project card or the complete Resume sheet).

3. **Why are `scope="col"` and `scope="row"` used inside `<th>` elements?**  
   The `scope` attribute explicitly associates header cells with their corresponding column (`col`) or row (`row`) data cells, improving table accessibility for assistive technologies.

4. **How do unordered lists (`<ul>`) differ from ordered lists (`<ol>`) in this website?**  
   `<ul>` is used where item order does not denote sequence (skills, certifications, navigation links), whereas `<ol>` is used where numbered progression or ranked items are appropriate (Technical Interests and Coding Platforms).

5. **Why is the `viewport` meta tag included in the `<head>`?**  
   `<meta name="viewport" content="width=device-width, initial-scale=1.0">` instructs mobile browsers to match the page width to the device's screen width and set the initial zoom level to 1, enabling responsive media queries to work properly.

6. **What is the CSS Box Model?**  
   Every HTML element is treated as a rectangular box consisting of four layers from inside out: Content, Padding, Border, and Margin. Setting `box-sizing: border-box` ensures padding and borders are included inside the declared width and height.

7. **Why did you use CSS Custom Properties (`:root` variables)?**  
   Variables like `--color-navy` and `--color-accent` store reusable values in one place, ensuring visual consistency across all ten pages and making theme updates easy.

8. **When did you choose Flexbox over CSS Grid in `css/style.css`?**  
   Flexbox is used for one-dimensional alignment along a single row or column (like `.header-inner`, `.hero-actions`, and `.document-toolbar`), whereas CSS Grid is used for two-dimensional multi-column layouts (like `.hero-grid`, `.projects-grid`, and `.highlights-grid`).

9. **How does `@media print` work on the Resume and Bio-data pages?**  
   `@media print` applies A4 rules (`@page { size: A4; margin: 14mm; }`) only when printing or exporting to PDF. It hides `.site-header`, `.site-footer`, `.document-toolbar`, `.section-toggle`, `.address-edit-hint`, and `.back-to-top`, removes card shadows/borders, forces `.resume-section-body` to display even if collapsed, and allows natural multi-page flow while keeping individual items (`tr`, `.resume-project-item`, `.declaration-box`) intact.

10. **What is the purpose of `@media (max-width: 768px)`?**  
    It is a responsive media query that triggers tablet/mobile layout adjustments when the viewport width is 768px or narrower—collapsing the desktop nav links into a toggleable drawer and adjusting document padding.

11. **Why is `defer` used on the `<script>` tags in the `<head>`?**  
    The `defer` attribute tells the browser to download scripts in parallel with HTML parsing and execute them in order after the HTML document is parsed, avoiding render-blocking while preserving script dependency order (jQuery before `script.js`).

12. **What is the difference between Vanilla JavaScript's `DOMContentLoaded` and jQuery's `$(document).ready()`?**  
    Both run callback code once the HTML DOM tree has finished loading (without waiting for all external images). `DOMContentLoaded` is the native browser event, while `$(document).ready()` is jQuery's cross-browser wrapper around it.

13. **How do `printResume()` and `printBiodata()` work, and why were they used instead of a static PDF link?**  
    `printResume()` and `printBiodata()` invoke `window.print()` to open the browser's native print/Save as PDF dialog directly on the live HTML document, paired with `@media print` CSS so the exported PDF always reflects the current content (including any private address typed into Bio-data prior to printing).

14. **How does the mobile navigation toggle maintain accessibility?**  
    JavaScript toggles the `.open` class on `#site-nav`, updates `aria-expanded` between `"true"` and `"false"` on `#nav-toggle`, and listens for the `Escape` key to close the menu and return focus to the toggle button.

15. **What does `$()` represent in jQuery?**  
    `$` is an alias for the `jQuery` function. Passing a CSS selector string such as `$('.project-card')` queries the DOM and returns a jQuery object containing all matched elements so jQuery methods can be chained on them.

16. **How did you implement project filtering in jQuery without reloading the page?**  
    Each `.project-card` carries a space-separated `data-categories` attribute (such as `fintech ai` or `realestate web`). Clicking a `.filter-btn` reads its `data-filter` value, updates the `.active` button state, splits each card's categories, and calls `.fadeIn()` or `.fadeOut()` on matching cards.

17. **What is the difference between `.hide()` / `.show()` and `.slideToggle()` in jQuery?**  
    `.hide()` and `.show()` immediately or linearly change element visibility/dimensions, whereas `.slideToggle()` smoothly animates the element's height up or down to expand or collapse sections (used in `.resume-section-body` and `.project-extra`).

18. **How is the active page highlighted automatically in the navigation bar?**  
    jQuery extracts the current filename from `window.location.pathname`, iterates over each `.nav-link` using `.each()`, and adds `.active` and `aria-current="page"` when its `href` matches the current page.

19. **Why is `alt` text required on `<img>` elements?**  
    The `alt` attribute provides a text description for screen readers and displays if an image fails to load. The profile photo uses descriptive alt text so screen-reader users understand whose portrait is shown.

20. **Why is this website hosted on Vercel without a build command?**  
    Vercel serves the static project files directly without a compilation step. A root redirect in `vercel.json` sends `/` to `/html/index.html`, and page-relative paths load the shared assets from the parent directories.

21. **How did you avoid duplicating logic between Vanilla JavaScript and jQuery?**  
    Responsibilities are cleanly partitioned: Vanilla JS manages viewport-level UI (mobile menu, scroll-to-top, print trigger, smooth scrolling, copyright year), while jQuery manages DOM state, filtering, collapsible sections, and class toggling.

22. **What security precaution is needed when linking external scripts like the jQuery CDN?**  
    Subresource Integrity (`integrity="sha256-..."` and `crossorigin="anonymous"`) verifies that the fetched jQuery script matches its expected cryptographic hash and has not been tampered with.
