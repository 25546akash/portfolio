# Akash Kumar - Professional Portfolio 🚀

Welcome to the source code for my professional portfolio website. This portfolio showcases my journey, skills, and projects as a **Robotics Trainer**, **Product Developer**, and **Software Engineer**.

## 🌐 Live Website
[https://akashportfolios.netlify.app/](https://akashportfolios.netlify.app/)

## 💡 About This Portfolio

This website serves as a comprehensive professional profile combining my expertise in:
- Software Development (Backend & Web)
- Robotics & IoT
- Embedded Systems
- Artificial Intelligence (AI)
- Networking & Cloud Infrastructure

It is designed to be highly responsive, accessible, and fast-loading, with a clean UI and smooth animations.

## 🛠️ Technologies Used

- **HTML5**: Semantic and accessible markup.
- **CSS3**: Custom styling, CSS Variables, Glassmorphism effects, Flexbox/Grid layouts, and responsive media queries.
- **Vanilla JavaScript (ES6)**: Dynamic project filtering, scroll-spy navigation, GitHub API integration, and contact form handling.
- **FontAwesome**: Scalable vector icons.
- **FormSubmit**: Backend-less contact form functionality.
- **Netlify**: Hosting and Deployment.

## ✨ Key Features

- **Project Filtering**: Instantly sort projects by category (Robotics & IoT, AI, Software & Web).
- **GitHub API Integration**: Live fetching of my latest GitHub repositories and profile stats.
- **Scroll Animations**: Elements fade and slide into view as the user scrolls down the page.
- **Fully Responsive**: Optimized for Desktop, Tablet, and Mobile viewing.
- **Contact Form**: Direct email messaging integrated.
- **Resume Download**: Easily access my updated resume.

## 🚀 Running Locally

To run this project locally, you don't need any complex build tools.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/25546akash/portfolio.git
   ```
2. **Navigate to the directory:**
   ```bash
   cd portfolio
   ```
3. **Open `index.html`:**
   You can simply double-click `index.html` to open it in your browser, or use a tool like **Live Server** in VS Code for hot-reloading.

## 📝 How to Update the Portfolio

### Adding a New Project
1. Open `index.html`.
2. Locate the `<!-- OTHER PROJECTS -->` section inside `<section id="projects">`.
3. Copy an existing project card block (e.g., `<div class="project-card glass-card project-item" data-category="...">...</div>`).
4. Paste it and update the `data-category`, title, description, and tech badges. 
   *(Available categories: `robotics`, `ai`, `software`)*

### Updating Experience
1. Open `index.html`.
2. Locate `<section id="experience">`.
3. Add or modify the `<div class="timeline-item reveal-timeline">` blocks.

### Updating the Contact Email
1. The contact form uses FormSubmit. Open `script.js` and locate `fetch("https://formsubmit.co/ajax/YOUR_EMAIL_HERE"`. 
2. Ensure your actual receiving email is correct. (Currently set to `nkak9570@gmail.com`).

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
