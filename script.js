// 1. Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        mobileBtn.setAttribute('aria-expanded', isActive);
    });
}

// 2. Active Nav Link on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// 3. Scroll Progress Bar
const scrollProgress = document.getElementById('scroll-progress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scroll = `${(totalScroll / windowHeight) * 100}%`;
        scrollProgress.style.width = scroll;
    });
}

// 4. Reveal Animations on Scroll
function revealElements() {
    const reveals = document.querySelectorAll('.reveal, .reveal-timeline');
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    
    reveals.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealElements);
// Trigger once on load
setTimeout(revealElements, 100);

// 5. Copy Email Function
function copyEmail() {
    const email = document.getElementById('contact-email').innerText;
    navigator.clipboard.writeText(email).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.color = 'var(--accent)';
        btn.style.borderColor = 'var(--accent)';
        setTimeout(() => { 
            btn.innerHTML = originalText; 
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy email: ', err);
    });
}

// 6. Form Submit handler
async function handleFormSubmit(event) {
    event.preventDefault();
    const status = document.getElementById('form-status');
    const form = event.target;
    const btn = form.querySelector('button[type="submit"]');
    
    // Simulate loading state
    const originalBtnText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    
    const formData = new FormData(form);
    
    try {
        const response = await fetch("https://formsubmit.co/ajax/nkak9570@gmail.com", {
            method: "POST",
            body: formData
        });
        
        if (response.ok) {
            status.innerText = "Thanks for reaching out! I'll get back to you soon.";
            status.style.color = "var(--accent)";
            form.reset();
        } else {
            throw new Error("Failed to send message");
        }
    } catch (error) {
        status.innerText = "Oops! Something went wrong. Please try again.";
        status.style.color = "#ef4444";
    } finally {
        btn.innerHTML = originalBtnText;
        btn.disabled = false;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            status.innerText = "";
        }, 5000);
    }
}

// 7. GitHub Showcase Fetch
async function fetchGitHubData() {
    const username = '25546akash';
    const profileCard = document.getElementById('github-profile-card');
    const reposContainer = document.getElementById('github-repos-container');
    
    if (!profileCard || !reposContainer) return;

    try {
        // Fetch Profile
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error('Network error');
        const user = await userRes.json();

        profileCard.innerHTML = `
            <div class="github-avatar">
                <img src="${user.avatar_url}" alt="${user.name || username}'s GitHub avatar" loading="lazy">
            </div>
            <h3>${user.name || username}</h3>
            <p class="text-muted" style="margin-bottom: 0.5rem;">Software Engineer</p>
            ${user.bio ? `<p style="font-size: 0.95rem; margin-bottom: 1.5rem;">${user.bio}</p>` : ''}
            <div class="github-stats">
                <div class="stat-col">
                    <strong>${user.public_repos}</strong>
                    <small>Repos</small>
                </div>
                <div class="stat-col">
                    <strong>${user.followers}</strong>
                    <small>Followers</small>
                </div>
                <div class="stat-col">
                    <strong>${user.following}</strong>
                    <small>Following</small>
                </div>
            </div>
            <a href="${user.html_url}" target="_blank" rel="noopener noreferrer" class="btn outline w-full justify-center">View GitHub Profile</a>
        `;

        // Fetch Repos
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`);
        const repos = await reposRes.json();
        
        // Filter out empty/forked repos if needed, but for now take top 2 valid ones
        const validRepos = repos.filter(r => !r.fork).slice(0, 2);

        reposContainer.innerHTML = validRepos.map(repo => {
            const updateDate = new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            return `
            <div class="github-repo-card glass-card">
                <div class="repo-header">
                    <h4>
                        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                            <i class="far fa-bookmark text-muted"></i> ${repo.name}
                        </a>
                    </h4>
                    <span class="repo-badge">Public</span>
                </div>
                <p>${repo.description || 'No description provided for this repository.'}</p>
                <div class="repo-meta">
                    <span style="display: flex; align-items: center; gap: 6px;">
                        <i class="fas fa-circle" style="color: #f1e05a; font-size: 0.6rem;"></i> ${repo.language || 'Code'}
                    </span>
                    ${repo.stargazers_count > 0 ? `<span style="display: flex; align-items: center; gap: 4px;"><i class="far fa-star"></i> ${repo.stargazers_count}</span>` : ''}
                    ${repo.forks_count > 0 ? `<span style="display: flex; align-items: center; gap: 4px;"><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>` : ''}
                    <span style="margin-left: auto;">Updated ${updateDate}</span>
                </div>
            </div>
            `;
        }).join('');

        // Show Stats Widgets
        const widgetsContainer = document.getElementById('github-widgets-container');
        const statsImg = document.getElementById('gh-stats-img');
        const langsImg = document.getElementById('gh-langs-img');
        
        if (widgetsContainer && statsImg && langsImg) {
            statsImg.src = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0f172a`;
            langsImg.src = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=tokyonight&hide_border=true&bg_color=0f172a`;
            widgetsContainer.style.display = 'block';
        }

    } catch (error) {
        console.error("Failed to load GitHub data", error);
        profileCard.innerHTML = `
            <div class="text-center">
                <i class="fab fa-github" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <p>GitHub profile temporarily unavailable.</p>
                <a href="https://github.com/${username}" target="_blank" class="btn outline mt-2">Visit Directly</a>
            </div>`;
        reposContainer.innerHTML = `
            <div class="glass-card" style="padding: 2rem; text-align: center;">
                <p>Repositories could not be loaded.</p>
            </div>`;
    }
}

// Call on load
document.addEventListener('DOMContentLoaded', fetchGitHubData);

// 8. Project Filtering
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                if (filterValue === 'all' || (categories && categories.includes(filterValue))) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
});
