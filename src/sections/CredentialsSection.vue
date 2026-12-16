<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import { articles, openSource } from '../data/articles.ts'
import { education, experience, languageSkill } from '../data/experience.ts'
import { links } from '../data/links.ts'
</script>

<template>
  <section id="credentials" class="section-block">
    <div class="container">
      <header class="section-header" data-reveal>
        <span class="eyebrow">
          <span class="eyebrow-dot" />
          <span>ENGINEERING TIMELINE &amp; CAPABILITY EVOLUTION</span>
        </span>
        <h2 class="section-title">工程履历与能力演化</h2>
        <p class="section-lead">
          按年份阶段呈现 7 年商业交付与架构能力演化，每个阶段直连对应代表作品或开源仓库；精确到月雇佣记录保留在完整 PDF 简历中。
        </p>
      </header>

      <!-- Merged Timeline & Capability Evolution -->
      <div class="credentials-grid" data-reveal>
        <div class="timeline-list">
          <article v-for="job in experience" :key="job.period" class="glass-panel job-card">
            <div class="job-top">
              <div class="job-heading">
                <span class="badge badge-cyan mono job-stage-badge">
                  {{ job.period }}｜{{ job.stageLabel }}
                </span>
                <h3 class="job-company">
                  代表交付：{{ job.company }} · {{ job.department }}
                </h3>
              </div>
              <span class="mono job-role">{{ job.role }}</span>
            </div>

            <ul class="job-highlights">
              <li v-for="line in job.highlights" :key="line">{{ line }}</li>
            </ul>

            <div class="job-footer">
              <div class="tag-row">
                <span v-for="tech in job.stack" :key="tech" class="tech-chip">{{ tech }}</span>
              </div>

              <div v-if="job.relatedLinks.length" class="job-links">
                <a
                  v-for="rel in job.relatedLinks"
                  :key="rel.href"
                  :href="rel.href"
                  :target="rel.external ? '_blank' : undefined"
                  :rel="rel.external ? 'noopener noreferrer' : undefined"
                  class="btn btn-link btn-sm"
                >
                  <span>{{ rel.label }}</span>
                  <AppIcon name="arrow-up-right" :size="13" />
                </a>
              </div>
            </div>
          </article>
        </div>

        <!-- Open Source & Articles (Placed BEFORE Education) -->
        <section id="open-source" class="glass-panel assets-panel" aria-label="开源与文章">
          <div class="assets-head">
            <div>
              <span class="eyebrow">OPEN SOURCE &amp; ARTICLES</span>
              <h3 class="assets-title">开源资产与技术专栏</h3>
            </div>
            <a
              :href="links.repositories"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-link btn-sm"
            >
              <span>全部 GitHub 仓库</span>
              <AppIcon name="arrow-up-right" :size="13" />
            </a>
          </div>

          <div class="pub-grid">
            <a
              v-for="item in [...openSource, ...articles]"
              :key="item.title"
              :href="item.href"
              target="_blank"
              rel="noopener noreferrer"
              class="pub-item"
            >
              <div class="pub-top">
                <span class="pub-title mono">{{ item.title }}</span>
                <span class="badge">{{ item.type }}</span>
              </div>
              <p class="pub-summary">{{ item.summary }}</p>
              <span class="pub-action">
                <span>{{ item.source }} · {{ item.action }}</span>
                <AppIcon name="arrow-up-right" :size="13" />
              </span>
            </a>
          </div>
        </section>

        <!-- Education (De-emphasized, placed AFTER Open Source & Articles) -->
        <section id="education" class="edu-card" aria-label="教育背景">
          <div class="edu-header">
            <span class="eyebrow">EDUCATION · 教育背景</span>
            <span class="edu-lang">{{ languageSkill }}</span>
          </div>
          <div class="edu-list">
            <div v-for="edu in education" :key="edu.school" class="edu-row">
              <p class="edu-line">
                <strong class="edu-school">{{ edu.school }}</strong>
                <span class="edu-sep">·</span>
                <span class="edu-detail">{{ edu.major }}（{{ edu.degree }}，{{ edu.period }}）</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.credentials-grid {
  display: grid;
  gap: 20px;
}

.timeline-list {
  display: grid;
  gap: 14px;
}

.job-card {
  padding: clamp(18px, 2.4vw, 24px);
  display: grid;
  gap: 13px;
}

.job-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.job-heading {
  display: grid;
  gap: 8px;
}

.job-stage-badge {
  width: fit-content;
  font-weight: 600;
}

.job-company {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
  color: var(--ink-primary);
}

.job-role {
  font-size: 12px;
  padding: 4px 9px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--line-subtle);
  background: rgba(6, 11, 24, 0.72);
  color: var(--ink-secondary);
}

.job-highlights {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 6px;
  font-size: 13.5px;
  color: #cad7ef;
}

.job-highlights li::marker {
  color: var(--cyan);
}

.job-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding-top: 6px;
  border-top: 1px solid var(--line-subtle);
}

.job-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}

/* Open source & articles */
.assets-panel {
  padding: clamp(18px, 2.4vw, 24px);
  display: grid;
  gap: 16px;
}

.assets-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
}

.assets-title {
  margin: 4px 0 0;
  font-size: 18.5px;
  color: var(--ink-primary);
}

.pub-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.pub-item {
  display: grid;
  gap: 6px;
  align-content: start;
  padding: 14px 15px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(148, 179, 255, 0.12);
  background: rgba(6, 11, 24, 0.72);
  transition:
    border-color 0.2s var(--ease-out),
    transform 0.2s var(--ease-out);
}

.pub-item:hover {
  border-color: var(--cyan-line);
  transform: translateY(-1px);
}

.pub-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pub-title {
  font-size: 13.8px;
  font-weight: 700;
  color: var(--ink-primary);
}

.pub-summary {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.pub-action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: auto;
  padding-top: 4px;
  font-size: 12px;
  color: var(--cyan);
  font-weight: 500;
}

/* De-emphasized Education Footer Card */
.edu-card {
  padding: 16px 20px;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-subtle);
  background: rgba(7, 13, 27, 0.54);
  display: grid;
  gap: 10px;
}

.edu-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.edu-lang {
  font-size: 12px;
  color: var(--ink-muted);
}

.edu-list {
  display: grid;
  gap: 8px;
}

.edu-row {
  padding-top: 8px;
  border-top: 1px solid rgba(148, 179, 255, 0.08);
}

.edu-row:first-child {
  padding-top: 0;
  border-top: 0;
}

.edu-line {
  margin: 0;
  font-size: 13.5px;
  color: var(--ink-secondary);
}

.edu-school {
  color: var(--ink-primary);
  font-weight: 600;
}

.edu-sep {
  margin-inline: 6px;
  color: var(--ink-muted);
}

.edu-detail {
  color: var(--ink-secondary);
}

@media (max-width: 980px) {
  .pub-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .pub-grid {
    grid-template-columns: 1fr;
  }
}
</style>
