# Personal Portfolio, Resume and Bio-data Website

## 1. Project Overview

The **Personal Portfolio, Resume and Bio-data Website** is a responsive, multi-page website developed as part of the Web Technologies Programming Assignment.

The main objective of this project is to create a professional online platform that presents personal information, educational qualifications, technical skills, projects, achievements, certifications and contact details in an organised and user-friendly manner.

The website provides separate pages for different categories of information, allowing visitors to navigate easily and understand the individual's academic background, technical knowledge and accomplishments.

The project is developed using HTML5, CSS3, JavaScript and jQuery.

## 2. Objectives

The major objectives of this project are:

- To design and develop a professional personal portfolio website.
- To demonstrate the use of HTML5 for structuring web pages.
- To apply CSS3 for styling and responsive layouts.
- To implement JavaScript for interactive functionality.
- To use jQuery for selected DOM manipulation and event handling.
- To organise personal, academic and professional information across multiple pages.
- To provide an easy-to-use navigation system.
- To implement resume and bio-data printing functionality.
- To understand website hosting and deployment.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure and content of web pages |
| CSS3 | Styling, layouts, colours and responsiveness |
| JavaScript | Interactive functionality |
| jQuery | DOM manipulation and event handling |
| Flexbox | Flexible page layouts |
| CSS Grid | Structured content layouts |
| Vercel | Static website deployment |

## 4. Project Structure

The project is organised into the following folders and files:

```text
manoj-vadiraj-y---portfolio/
│
├── css/
│   └── style.css
│
├── html/
│   ├── index.html
│   ├── about.html
│   ├── resume.html
│   ├── biodata.html
│   ├── projects.html
│   ├── skills.html
│   ├── achievements.html
│   ├── certifications.html
│   ├── clubs.html
│   └── contact.html
│
├── images/
│   └── Manoj Photo.jpg
│
├── js/
│   └── script.js
│
└── README.md
```

### Folder Description

**css/**
- Contains the main stylesheet.
- Defines colours, typography, spacing, layouts, responsive styles and print formatting.

**html/**
- Contains all individual website pages.
- Each page presents a different section of the portfolio.

**images/**
- Stores profile photographs and other visual assets used throughout the website.

**js/**
- Contains JavaScript and jQuery functionality.
- Handles interactions, navigation behaviour and other dynamic features.

**README.md**
- Contains project documentation, setup instructions and implementation details.

## 5. Website Pages and Features

### 5.1 Home Page – index.html

The Home page acts as the main entry point of the website.

It introduces the individual and provides an overview of the portfolio.

Features:
- Personal introduction.
- Profile photograph.
- Short professional summary.
- Navigation to other website sections.
- Overview of skills and interests.
- Featured project information.

### 5.2 About Page – about.html

The About page provides additional information about the individual.

It includes:
- Personal introduction.
- Academic interests.
- Technical interests.
- Personal background.
- Career aspirations.

### 5.3 Resume Page – resume.html

The Resume page presents academic and professional qualifications in a structured format.

Information includes:
- Career objective.
- Educational qualifications.
- Technical skills.
- Academic projects.
- Achievements.
- Activities and experience.

The page also provides resume printing functionality.

### 5.4 Bio-data Page – biodata.html

The Bio-data page displays personal information in a formal format.

It includes:
- Full name.
- Date of birth.
- Gender.
- Nationality.
- Address.
- Languages known.
- Other relevant personal details.

The page is formatted to support printing.

### 5.5 Projects Page – projects.html

The Projects page presents the projects undertaken or developed.

The project list includes:

1. MarketLens AI – Stock Market Analysis Platform.
2. GramSethu – Community-oriented Project.
3. Property Comparison Website.
4. Other academic and technical projects included in the portfolio.

Each project can contain its title, description, technologies used and relevant links where available.

### 5.6 Skills Page – skills.html

Displays technical and professional skills in an organised format.

Examples include:
- Programming languages.
- Web development.
- Database concepts.
- Development tools.
- Problem-solving skills.

### 5.7 Achievements Page – achievements.html

Presents academic achievements, extracurricular accomplishments and other notable activities.

### 5.8 Certifications Page – certifications.html

Displays completed certifications and relevant learning experiences.

### 5.9 Clubs Page – clubs.html

Contains information about club participation, technical communities and extracurricular involvement.

### 5.10 Contact Page – contact.html

Provides contact information and links through which visitors can connect.

Depending on the configured details, this page may include:
- Contact number.
- Email address.
- LinkedIn profile.
- GitHub profile.
- Location.
- Contact-related interactive elements.

## 6. Design and User Interface

The website follows a consistent visual design across its pages.

### Design Characteristics

- Professional dark navy, off-white and teal colour scheme.
- Consistent typography.
- Structured spacing and alignment.
- Responsive layouts.
- Navigation shared across pages.
- Hover effects for interactive elements.
- Consistent headers and footers.

### Responsive Design

The website uses CSS Flexbox, Grid and responsive styling to support different screen sizes.

The layout is intended to work on:
- Desktop computers.
- Laptops.
- Tablets.
- Mobile devices.

## 7. JavaScript and jQuery Functionality

JavaScript and jQuery are used to improve user interaction.

Depending on the implemented features, the website supports:

- Navigation interactions.
- Smooth scrolling.
- Active navigation highlighting.
- Back-to-top functionality.
- Project filtering.
- Collapsible content sections.
- Editable-field highlighting.
- Clipboard interactions.
- Print-related functionality.

These features demonstrate the use of client-side scripting in web development.

## 8. Installation and Execution

### Requirements

- A computer with Windows, Linux or macOS.
- Visual Studio Code or another code editor.
- A modern web browser.
- Live Server extension in VS Code (recommended).

### Steps to Run Locally

**Step 1: Open the project**

Open Visual Studio Code.

Select:

File → Open Folder

Choose the portfolio project folder.

**Step 2: Locate the Home page**

Navigate to:

```text
html/index.html
```

**Step 3: Start Live Server**

1. Install the Live Server extension if it is not already installed.
2. Right-click `index.html`.
3. Select Open with Live Server.

**Step 4: View the website**

The browser will open the local website, typically at:

```text
http://127.0.0.1:5500/html/index.html
```

The exact port may differ depending on the Live Server configuration.

### Important Path Information

Since the HTML pages are inside the `html` folder, their relative resource paths should point to the parent directory.

CSS:

```html
<link rel="stylesheet" href="../css/style.css">
```

JavaScript:

```html
<script src="../js/script.js"></script>
```

Profile image:

```html
<img src="../images/Manoj%20Photo.jpg" alt="Profile Photo">
```

Ensure that the paths are correct when adding or modifying pages.

## 9. Testing and Verification

The following areas should be checked before submission:

| Test Case | Expected Result |
|---|---|
| Home page loading | Home page opens correctly |
| Navigation | Links open the correct pages |
| CSS loading | Styles are applied correctly |
| Image loading | Profile image and other assets appear |
| Responsive layout | Content adapts to screen sizes |
| JavaScript | Interactive features work |
| Project filtering | Projects are filtered correctly, if implemented |
| Resume printing | Resume prints with proper formatting |
| Bio-data printing | Bio-data prints with proper formatting |
| Internal links | Navigation does not lead to broken pages |

## 10. Deployment

The project is a static website and can be deployed using a static hosting platform such as Vercel.

### Deployment Steps

1. Upload the project to a GitHub repository.
2. Sign in to Vercel.
3. Select Add New Project.
4. Import the GitHub repository.
5. Configure the project as a static website.
6. Deploy the project.
7. Open the generated deployment URL.

No PHP backend or database is required for this static portfolio.

The deployed website should be tested to ensure that all pages, images, stylesheets and scripts load correctly.

## 11. Advantages

- Provides a professional online presence.
- Organises information across multiple pages.
- Easy to navigate.
- Responsive across different devices.
- Demonstrates practical knowledge of frontend technologies.
- Provides printable resume and bio-data pages.
- Can be hosted using static hosting platforms.
- Easy to update and maintain.

## 12. Future Enhancements

Possible improvements include:

- Adding more project demonstrations.
- Including downloadable resume functionality.
- Adding additional animations and transitions.
- Improving accessibility.
- Adding a functional contact backend if required.
- Integrating a content management system.
- Adding a dedicated project details page.

## 13. Conclusion

The Personal Portfolio, Resume and Bio-data Website demonstrates the practical application of HTML5, CSS3, JavaScript and jQuery in developing a multi-page website.

The project provides an organised platform to present personal, academic and technical information while demonstrating website design, navigation, responsiveness and client-side interactivity.

It also provides practical experience in developing, testing and deploying a static website.

---

**Project Type:** Web Technologies Programming Assignment 1

**Frontend Technologies:** HTML5, CSS3, JavaScript and jQuery

**Deployment Platform:** Vercel (static hosting)

**Status:** Refer to the deployed project and current source code for the final implementation status.
