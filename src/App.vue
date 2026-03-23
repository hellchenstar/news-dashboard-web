<template>
  <div class="page-shell">
    <header class="hero">
      <div>
        <p class="eyebrow">Signal Hub</p>
        <h1>{{ dashboardMeta.siteTitle }}</h1>
        <p class="hero-text">{{ dashboardMeta.intro }}</p>
      </div>
      <div class="hero-panel">
        <img class="brand-logo" src="/brand-logo.svg" alt="Signal Hub" />
        <p>更新规则</p>
        <ul>
          <li>{{ dashboardMeta.publishRule }}</li>
          <li>观察窗口：{{ dashboardSummary.window }}</li>
          <li>最近更新时间：{{ dashboardSummary.updatedAt }}</li>
        </ul>
        <a class="ghost-link" :href="backUrl">返回平台</a>
      </div>
    </header>

    <section class="summary-panel">
      <div>
        <p class="eyebrow">Overview</p>
        <h2>今日热榜</h2>
        <p class="panel-text">{{ dashboardSummary.summary }}</p>
      </div>
      <div class="tag-list">
        <span v-for="tag in dashboardSummary.highlights" :key="tag">{{ tag }}</span>
      </div>
    </section>

    <section class="toolbar">
      <button
        v-for="group in groupNames"
        :key="group"
        class="tag-chip"
        :class="{ active: activeGroup === group }"
        @click="activeGroup = group"
      >
        {{ group }}
      </button>
    </section>

    <section class="group-stack">
      <article v-for="group in filteredGroups" :key="group.id" class="group-panel">
        <div class="group-head">
          <div>
            <p class="eyebrow">Feed Group</p>
            <h2>{{ group.name }}</h2>
          </div>
          <span class="group-count">{{ group.items.length }} 条</span>
        </div>

        <div class="content-grid">
          <article v-for="item in group.items" :key="item.id" class="brief-card">
            <div class="card-topline">
              <span class="source">{{ item.source }}</span>
              <div class="card-meta-right">
                <span class="level-badge" :class="item.level === '重点' ? 'hot' : ''">{{ item.level }}</span>
                <span class="time">{{ item.time }}</span>
              </div>
            </div>
            <h3>{{ item.title }}</h3>
            <p class="summary">{{ item.summary }}</p>
            <div class="tag-list compact-tags">
              <span v-for="label in item.tags" :key="label">{{ label }}</span>
            </div>
            <p class="takeaway">{{ item.takeaway }}</p>
          </article>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { dashboardMeta, dashboardSummary, feedGroups } from './data/dashboard'

const activeGroup = ref('全部')
const groupNames = computed(() => ['全部', ...feedGroups.map((group) => group.name)])

const filteredGroups = computed(() => {
  if (activeGroup.value === '全部') {
    return feedGroups
  }
  return feedGroups.filter((group) => group.name === activeGroup.value)
})

const backUrl = computed(() => {
  const params = new URLSearchParams(window.location.search)
  return params.get('back') || '/'
})
</script>
