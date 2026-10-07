const GITHUB_USERNAME = '25546akash';

const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

function initMobileMenu() {
    if (!mobileBtn || !navLinks) return;
    mobileBtn.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        mobileBtn.setAttribute('aria-expanded', String(isActive));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

function initScrollEffects() {
    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
    const scrollProgress = document.getElementById('scroll-progress');
    const reveals = document.querySelectorAll('.reveal, .reveal-timeline');

    function handleScroll() {
        const scrollY = window.scrollY;
        let current = '';

        sections.forEach((section) => {
            if (scrollY >= section.offsetTop - 200) {
                current = section.id;
            }
        });

        navItems.forEach((item) => {
            item.classList.toggle('active', item.getAttribute('href') === `#${current}`);
        });

        if (scrollProgress) {
            const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
            const maxScroll = scrollHeight - clientHeight;
            scrollProgress.style.width = maxScroll > 0 ? `${(scrollTop / maxScroll) * 100}%` : '0%';
        }

        const viewportTrigger = window.innerHeight - 100;
        reveals.forEach((el) => {
            if (el.getBoundingClientRect().top < viewportTrigger) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const emailEl = document.getElementById('contact-email');
    if (!copyBtn || !emailEl) return;

    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(emailEl.textContent.trim());
            const originalHtml = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copied!';
            copyBtn.classList.add('copied');
            setTimeout(() => {
                copyBtn.innerHTML = originalHtml;
                copyBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Failed to copy email:', err);
        }
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const status = document.getElementById('form-status');
        const btn = form.querySelector('button[type="submit"]');
        const originalBtnText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';
        btn.disabled = true;
        status.textContent = '';
        status.className = 'form-status';

        try {
            const response = await fetch('https://formsubmit.co/ajax/nkak9570@gmail.com', {
                method: 'POST',
                body: new FormData(form),
            });

            if (!response.ok) throw new Error('Failed to send message');

            status.textContent = "Thanks for reaching out! I'll get back to you soon.";
            status.classList.add('form-status--success');
            form.reset();
        } catch (error) {
            status.textContent = 'Oops! Something went wrong. Please try again.';
            status.classList.add('form-status--error');
        } finally {
            btn.innerHTML = originalBtnText;
            btn.disabled = false;
            setTimeout(() => {
                status.textContent = '';
                status.className = 'form-status';
            }, 5000);
        }
    });
}

function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    if (!filterBtns.length || !projectItems.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.dataset.filter;

            projectItems.forEach((item) => {
                const categories = item.dataset.category || '';
                const show = filterValue === 'all' || categories.includes(filterValue);
                item.classList.toggle('hidden', !show);
            });
        });
    });
}

function formatRepoDate(isoDate) {
    return new Date(isoDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

function renderGitHubProfile(card, user) {
    const displayName = user.name || GITHUB_USERNAME;
    card.innerHTML = `
        <div class="github-avatar">
            <img src="${user.avatar_url}" alt="${displayName}'s GitHub avatar" width="140" height="140" loading="lazy">
        </div>
        <h3>${displayName}</h3>
        <p class="github-handle text-muted">@${user.login}</p>
        ${user.bio ? `<p class="github-bio">${user.bio}</p>` : ''}
        <dl class="github-stats">
            <div class="stat-col">
                <dt class="sr-only">Public repositories</dt>
                <dd><strong>${user.public_repos}</strong><small>Repos</small></dd>
            </div>
            <div class="stat-col">
                <dt class="sr-only">Followers</dt>
                <dd><strong>${user.followers}</strong><small>Followers</small></dd>
            </div>
            <div class="stat-col">
                <dt class="sr-only">Following</dt>
                <dd><strong>${user.following}</strong><small>Following</small></dd>
            </div>
        </dl>
        <a href="${user.html_url}" target="_blank" rel="noopener noreferrer" class="btn outline github-profile-btn">View GitHub Profile</a>`;
}

function renderGitHubRepos(container, repos) {
    const validRepos = repos.filter((r) => !r.fork).slice(0, 2);
    container.innerHTML = validRepos
        .map((repo) => {
            const stars =
                repo.stargazers_count > 0
                    ? `<span class="repo-stat"><i class="far fa-star" aria-hidden="true"></i> ${repo.stargazers_count}</span>`
                    : '';
            const forks =
                repo.forks_count > 0
                    ? `<span class="repo-stat"><i class="fas fa-code-branch" aria-hidden="true"></i> ${repo.forks_count}</span>`
                    : '';
            return `
            <article class="github-repo-card glass-card">
                <div class="repo-header">
                    <h4><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer"><i class="fas fa-bookmark repo-icon" aria-hidden="true"></i> ${repo.name}</a></h4>
                    <span class="repo-badge">Public</span>
                </div>
                <p>${repo.description || 'No description provided for this repository.'}</p>
                <footer class="repo-meta">
                    <span class="repo-lang-indicator"><span class="repo-lang-dot" aria-hidden="true"></span> ${repo.language || 'Code'}</span>
                    ${stars}${forks}
                    <span class="repo-updated">Updated ${formatRepoDate(repo.updated_at)}</span>
                </footer>
            </article>`;
        })
        .join('');
}

function showGitHubWidgets() {
    const widgetsContainer = document.getElementById('github-widgets-container');
    const statsImg = document.getElementById('gh-stats-img');
    const langsImg = document.getElementById('gh-langs-img');
    if (!widgetsContainer || !statsImg || !langsImg) return;

    statsImg.src = `https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0f172a`;
    langsImg.src = `https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=tokyonight&hide_border=true&bg_color=0f172a`;
    widgetsContainer.hidden = false;
}

function renderGitHubError(profileCard, reposContainer) {
    profileCard.innerHTML = `
        <div class="github-error-state">
            <i class="fab fa-github gh-error-icon" aria-hidden="true"></i>
            <p>GitHub profile temporarily unavailable.</p>
            <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" class="btn outline">Visit Directly</a>
        </div>`;
    reposContainer.innerHTML = `
        <div class="glass-card github-error-card">
            <p>Repositories could not be loaded.</p>
        </div>`;
}

async function fetchGitHubData() {
    const profileCard = document.getElementById('github-profile-card');
    const reposContainer = document.getElementById('github-repos-container');
    if (!profileCard || !reposContainer) return;

    try {
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        if (!userRes.ok) throw new Error('Network error');
        const user = await userRes.json();
        renderGitHubProfile(profileCard, user);

        const reposRes = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`
        );
        if (!reposRes.ok) throw new Error('Repos unavailable');
        const repos = await reposRes.json();
        renderGitHubRepos(reposContainer, repos);
        showGitHubWidgets();
    } catch (error) {
        console.error('Failed to load GitHub data', error);
        renderGitHubError(profileCard, reposContainer);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollEffects();
    initCopyEmail();
    initContactForm();
    initProjectFilters();
    fetchGitHubData();
});
