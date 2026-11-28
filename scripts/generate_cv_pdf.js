const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Muhammad Amir - Full-Stack Developer CV</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  @page {
    size: A4;
    margin: 8mm 10mm 6mm 10mm;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1e293b;
    background: #ffffff;
    line-height: 1.38;
    font-size: 8.8pt;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .cv-container {
    max-width: 100%;
    margin: 0 auto;
  }

  /* Header */
  .header {
    border-bottom: 2px solid #0f172a;
    padding-bottom: 8px;
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .header-left h1 {
    font-size: 22pt;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #0f172a;
    line-height: 1.05;
    text-transform: uppercase;
  }

  .header-left .title {
    font-size: 10.5pt;
    font-weight: 600;
    color: #2563eb;
    margin-top: 3px;
    letter-spacing: 0.2px;
  }

  .header-right {
    text-align: right;
    font-size: 8pt;
    color: #475569;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .contact-item {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 5px;
  }

  .contact-item a {
    color: #1e293b;
    text-decoration: none;
    font-weight: 500;
  }

  .icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 13px;
    color: #2563eb;
    flex-shrink: 0;
  }

  .icon svg {
    display: block;
    width: 11.5px;
    height: 11.5px;
  }

  /* Summary */
  .summary {
    background: #f8fafc;
    border-left: 3px solid #2563eb;
    padding: 6px 10px;
    font-size: 8.5pt;
    color: #334155;
    margin-bottom: 10px;
    border-radius: 0 4px 4px 0;
    line-height: 1.42;
  }

  /* Layout */
  .main-grid {
    display: grid;
    grid-template-columns: 2.15fr 1fr;
    gap: 14px;
  }

  /* Section Title */
  .section-title {
    font-size: 9.8pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.7px;
    color: #0f172a;
    border-bottom: 1.5px solid #e2e8f0;
    padding-bottom: 3px;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .section-title .bullet {
    width: 5px;
    height: 5px;
    background: #2563eb;
    border-radius: 50%;
  }

  /* Experience Entry */
  .item-block {
    margin-bottom: 8px;
  }

  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1px;
  }

  .item-role {
    font-size: 9.3pt;
    font-weight: 700;
    color: #0f172a;
  }

  .item-company {
    font-weight: 600;
    color: #2563eb;
  }

  .item-date {
    font-size: 7.6pt;
    font-weight: 600;
    color: #64748b;
    background: #f1f5f9;
    padding: 1px 5px;
    border-radius: 3px;
    white-space: nowrap;
  }

  .item-location {
    font-size: 7.6pt;
    color: #64748b;
    margin-bottom: 3px;
  }

  .item-bullets {
    list-style-type: none;
    margin-left: 0;
    padding-left: 0;
  }

  .item-bullets li {
    position: relative;
    padding-left: 11px;
    font-size: 8.2pt;
    color: #334155;
    margin-bottom: 2.5px;
    line-height: 1.36;
  }

  .item-bullets li::before {
    content: "•";
    position: absolute;
    left: 1px;
    color: #2563eb;
    font-weight: bold;
  }

  .tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 3.5px;
    margin-top: 3px;
  }

  .tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    background: #eff6ff;
    color: #1d4ed8;
    border: 1px solid #dbeafe;
    padding: 1px 4.5px;
    border-radius: 3px;
    font-weight: 500;
  }

  /* Projects Section */
  .project-block {
    margin-bottom: 6.5px;
  }

  .project-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1px;
  }

  .project-title {
    font-size: 8.8pt;
    font-weight: 700;
    color: #0f172a;
  }

  .project-link {
    font-size: 7.2pt;
    color: #2563eb;
    text-decoration: none;
    font-weight: 600;
  }

  .project-desc {
    font-size: 8pt;
    color: #475569;
    line-height: 1.35;
    margin-bottom: 2px;
  }

  /* Skills in Sidebar */
  .skill-group {
    margin-bottom: 7px;
  }

  .skill-group-title {
    font-size: 7.8pt;
    font-weight: 700;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 3.5px;
  }

  .skill-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 3.5px;
  }

  .skill-pill {
    font-size: 7.5pt;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    color: #1e293b;
    padding: 1.5px 5.5px;
    border-radius: 3px;
    font-weight: 500;
  }

  .skill-pill.featured {
    background: #f0fdf4;
    border-color: #bbf7d0;
    color: #166534;
    font-weight: 600;
  }

  /* Education & Info */
  .education-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 5px;
    padding: 6px 8px;
    margin-bottom: 6px;
  }

  .edu-degree {
    font-size: 8.4pt;
    font-weight: 700;
    color: #0f172a;
  }

  .edu-meta {
    font-size: 7.6pt;
    color: #64748b;
    margin-top: 1px;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px;
    margin-bottom: 8px;
  }

  .stat-card {
    background: #f1f5f9;
    padding: 5px 6px;
    border-radius: 5px;
    text-align: center;
  }

  .stat-num {
    font-size: 11.5pt;
    font-weight: 800;
    color: #2563eb;
    line-height: 1;
  }

  .stat-label {
    font-size: 6.8pt;
    color: #64748b;
    text-transform: uppercase;
    font-weight: 600;
    margin-top: 2px;
  }
</style>
</head>
<body>

<div class="cv-container">
  <!-- Header -->
  <header class="header">
    <div class="header-left">
      <h1>Muhammad Amir</h1>
      <div class="title">Senior Full-Stack Developer &amp; Web Architect</div>
    </div>
    <div class="header-right">
      <div class="contact-item">
        <a href="mailto:muhammadamircs47@gmail.com">muhammadamircs47@gmail.com</a>
        <span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
      </div>
      <div class="contact-item">
        <a href="tel:+923069609884">+92 306 9609884</a>
        <span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
      </div>
      <div class="contact-item">
        <span>Faisalabad, Punjab, Pakistan</span>
        <span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
      </div>
      <div class="contact-item">
        <a href="https://github.com/muhammadamir128" target="_blank">github.com/muhammadamir128</a>
        <span class="icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span>
      </div>
      <div class="contact-item">
        <a href="https://linkedin.com/feed" target="_blank">linkedin.com/in/muhammadamir</a>
        <span class="icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></span>
      </div>
    </div>
  </header>

  <!-- Executive Summary -->
  <div class="summary">
    <strong>Executive Profile:</strong> Full-Stack Developer with 3+ years of production experience designing and building high-performance, accessible web systems end-to-end. Specialized in <strong>Next.js 15 (App Router), React 19, TypeScript, Node.js</strong>, and relational databases (PostgreSQL, Prisma ORM). Track record of cutting p95 load times by 75%, scaling multi-tenant SaaS architectures, and shipping pixel-crafted, responsive user interfaces.
  </div>

  <div class="main-grid">
    <!-- Left Column: Experience & Key Projects -->
    <main>
      <!-- Work Experience -->
      <section>
        <h2 class="section-title"><span class="bullet"></span> Professional Experience</h2>

        <div class="item-block">
          <div class="item-header">
            <div class="item-role">Senior Full-Stack Developer <span class="item-company">@ Nimbus Labs</span></div>
            <span class="item-date">Feb 2024 – Present</span>
          </div>
          <div class="item-location">Remote · SaaS Analytics Platform (12k+ MAU)</div>
          <ul class="item-bullets">
            <li>Architected the platform migration from legacy monolithic services to a modular <strong>Next.js App Router + tRPC</strong> stack, reducing p95 load times from <strong>3.2s to 0.8s</strong>.</li>
            <li>Engineered scalable database schema and query optimizations with <strong>PostgreSQL &amp; Prisma ORM</strong>, handling over 2.4M monthly data points.</li>
            <li>Designed and maintained a unified internal design system with 100% WCAG AA accessibility compliance and micro-animations.</li>
            <li>Mentored junior developers, spearheaded agile development cycles, and established automated CI/CD pipelines on Vercel.</li>
          </ul>
          <div class="tech-tags">
            <span class="tag">Next.js 15</span>
            <span class="tag">TypeScript</span>
            <span class="tag">tRPC</span>
            <span class="tag">PostgreSQL</span>
            <span class="tag">Prisma</span>
            <span class="tag">Redis</span>
            <span class="tag">Tailwind</span>
          </div>
        </div>

        <div class="item-block">
          <div class="item-header">
            <div class="item-role">Full-Stack Developer <span class="item-company">@ Atlas Studio</span></div>
            <span class="item-date">Jan 2023 – Jan 2024</span>
          </div>
          <div class="item-location">Berlin, DE (Remote) · Fintech &amp; Healthcare Products</div>
          <ul class="item-bullets">
            <li>Engineered client products from concept to production using <strong>React, Node.js, NestJS</strong>, and REST/GraphQL APIs.</li>
            <li>Shipped a zero-friction KYC onboarding workflow that securely processed over <strong>4,200+ identity verifications</strong> in its debut quarter.</li>
            <li>Integrated automated end-to-end testing with Playwright, decreasing production regressions and bug reports by <strong>60%</strong>.</li>
          </ul>
          <div class="tech-tags">
            <span class="tag">React</span>
            <span class="tag">Node.js</span>
            <span class="tag">NestJS</span>
            <span class="tag">GraphQL</span>
            <span class="tag">PostgreSQL</span>
            <span class="tag">Docker</span>
          </div>
        </div>

        <div class="item-block">
          <div class="item-header">
            <div class="item-role">Web Developer <span class="item-company">@ Pixel &amp; Co.</span></div>
            <span class="item-date">Mar 2022 – Dec 2022</span>
          </div>
          <div class="item-location">Remote · Agency Web Solutions</div>
          <ul class="item-bullets">
            <li>Developed high-traffic responsive web applications and integrated headless CMS APIs for rapid marketing iteration.</li>
            <li>Automated continuous integration and deployment pipelines, slashing staging deploy times from <strong>25 min to &lt;4 min</strong>.</li>
          </ul>
          <div class="tech-tags">
            <span class="tag">Next.js</span>
            <span class="tag">Tailwind CSS</span>
            <span class="tag">Headless CMS</span>
            <span class="tag">Git</span>
          </div>
        </div>
      </section>

      <!-- Key Projects -->
      <section style="margin-top: 8px;">
        <h2 class="section-title"><span class="bullet"></span> Featured Production Projects</h2>

        <div class="project-block">
          <div class="project-title-row">
            <span class="project-title">Aurora Analytics — Real-Time SaaS Metrics</span>
            <span class="project-link">Featured Project</span>
          </div>
          <p class="project-desc">Real-time user journey and event-tracking analytics dashboard with sub-100ms queries and custom charting.</p>
          <div class="tech-tags">
            <span class="tag">Next.js</span>
            <span class="tag">TypeScript</span>
            <span class="tag">PostgreSQL</span>
            <span class="tag">Prisma</span>
            <span class="tag">Redis</span>
            <span class="tag">D3.js</span>
          </div>
        </div>

        <div class="project-block">
          <div class="project-title-row">
            <span class="project-title">Lumen Commerce — Headless Storefront</span>
            <span class="project-link">Live Platform</span>
          </div>
          <p class="project-desc">Headless storefront with Stripe checkout and instant search. Achieved 98+ Lighthouse performance score and 40% conversion increase.</p>
          <div class="tech-tags">
            <span class="tag">Next.js 15</span>
            <span class="tag">Shopify API</span>
            <span class="tag">Stripe</span>
            <span class="tag">Tailwind CSS</span>
          </div>
        </div>

        <div class="project-block">
          <div class="project-title-row">
            <span class="project-title">Pulse Chat — WebSocket Messaging Engine</span>
            <span class="project-link">Open Source</span>
          </div>
          <p class="project-desc">Real-time chat platform with typing indicators, presence, and lightning-fast sub-50ms message search across 2M records.</p>
          <div class="tech-tags">
            <span class="tag">Socket.io</span>
            <span class="tag">Node.js</span>
            <span class="tag">Redis</span>
            <span class="tag">Meilisearch</span>
          </div>
        </div>
      </section>
    </main>

    <!-- Right Column: Skills, Highlights & Education -->
    <aside>
      <!-- Stats Highlights -->
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-num">3+</div>
          <div class="stat-label">Years Exp</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">24+</div>
          <div class="stat-label">Projects</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">100%</div>
          <div class="stat-label">Success</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">&lt;24h</div>
          <div class="stat-label">Response</div>
        </div>
      </div>

      <!-- Skills Section -->
      <section>
        <h2 class="section-title"><span class="bullet"></span> Technical Skills</h2>

        <div class="skill-group">
          <div class="skill-group-title">Frontend &amp; UI</div>
          <div class="skill-pills">
            <span class="skill-pill featured">Next.js 15</span>
            <span class="skill-pill featured">React 19</span>
            <span class="skill-pill featured">TypeScript</span>
            <span class="skill-pill">Tailwind CSS</span>
            <span class="skill-pill">Framer Motion</span>
            <span class="skill-pill">HTML5 / CSS3</span>
            <span class="skill-pill">Responsive Design</span>
            <span class="skill-pill">UI / UX Systems</span>
          </div>
        </div>

        <div class="skill-group">
          <div class="skill-group-title">Backend &amp; API</div>
          <div class="skill-pills">
            <span class="skill-pill featured">Node.js</span>
            <span class="skill-pill">Express</span>
            <span class="skill-pill">REST APIs</span>
            <span class="skill-pill">GraphQL</span>
            <span class="skill-pill">tRPC</span>
            <span class="skill-pill">Server Actions</span>
            <span class="skill-pill">Socket.io</span>
            <span class="skill-pill">JWT Auth</span>
          </div>
        </div>

        <div class="skill-group">
          <div class="skill-group-title">Databases &amp; Cloud</div>
          <div class="skill-pills">
            <span class="skill-pill featured">PostgreSQL</span>
            <span class="skill-pill featured">Prisma ORM</span>
            <span class="skill-pill">SQLite</span>
            <span class="skill-pill">Redis Cache</span>
            <span class="skill-pill">Neon DB</span>
            <span class="skill-pill">Supabase</span>
          </div>
        </div>

        <div class="skill-group">
          <div class="skill-group-title">Tools &amp; Workflow</div>
          <div class="skill-pills">
            <span class="skill-pill">Git &amp; GitHub</span>
            <span class="skill-pill">Docker</span>
            <span class="skill-pill">Vercel</span>
            <span class="skill-pill">CI / CD</span>
            <span class="skill-pill">Playwright / Jest</span>
            <span class="skill-pill">Linux / Bash</span>
            <span class="skill-pill">VS Code</span>
          </div>
        </div>
      </section>

      <!-- Education -->
      <section style="margin-top: 10px;">
        <h2 class="section-title"><span class="bullet"></span> Education</h2>
        <div class="education-card">
          <div class="edu-degree">BS in Computer Science</div>
          <div class="edu-meta">Software Engineering &amp; Web Systems</div>
          <div class="edu-meta" style="margin-top: 2px; font-weight: 600; color: #2563eb;">2019 – 2023</div>
        </div>
      </section>

      <!-- Languages -->
      <section style="margin-top: 8px;">
        <h2 class="section-title"><span class="bullet"></span> Languages</h2>
        <div class="skill-pills">
          <span class="skill-pill">English (Professional)</span>
          <span class="skill-pill">Urdu (Native)</span>
        </div>
      </section>
    </aside>
  </div>
</div>

</body>
</html>
`;

const htmlPath = path.join(__dirname, 'cv_template.html');
fs.writeFileSync(htmlPath, htmlContent, 'utf8');

const outputPath = path.resolve('public/cv.pdf');
const chromePath = 'C:\\\\Program Files\\\\Google\\\\Chrome\\\\Application\\\\chrome.exe';
const edgePath = 'C:\\\\Program Files (x86)\\\\Microsoft\\\\Edge\\\\Application\\\\msedge.exe';

const browserExe = fs.existsSync(chromePath) ? chromePath : edgePath;
const tempUserData = 'C:\\\\Users\\\\Muhammad Amir\\\\AppData\\\\Local\\\\Temp\\\\cv_pdf_render';
const cmd = `"${browserExe}" --headless --disable-gpu --user-data-dir="${tempUserData}" --print-to-pdf="${outputPath}" --no-pdf-header-footer "file:///${htmlPath.replace(/\\/g, '/')}"`;

execSync(cmd, { stdio: 'inherit' });
console.log('CV PDF compiled successfully!');
