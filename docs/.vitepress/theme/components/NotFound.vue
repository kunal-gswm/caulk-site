<script setup lang="ts">
import { withBase } from 'vitepress'
import { ArrowLeft, Terminal } from 'lucide-vue-next'
</script>

<template>
  <div class="nf-wrap caulk-grid-bg">
    <div class="nf-card">
      <div class="nf-code caulk-mono">HTTP 404 // ROUTE_NOT_FOUND</div>
      <h1 class="nf-title">Page not found.</h1>
      <p class="nf-desc">
        The requested documentation path does not exist. Use the navigation or search bar, or return to the Caulk home page.
      </p>
      <div class="nf-actions">
        <a :href="withBase('/')" class="caulk-btn caulk-btn-primary">
          <ArrowLeft :size="16" />
          Back to Home
        </a>
        <a :href="withBase('/docs/getting-started/introduction')" class="caulk-btn caulk-btn-secondary">
          <Terminal :size="16" />
          Read Documentation
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nf-wrap {
  min-height: calc(100vh - 140px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.25rem;
}
.nf-card {
  max-width: 520px;
  width: 100%;
  background: var(--caulk-surface);
  border: 1px solid var(--caulk-border);
  border-radius: 8px;
  padding: 2.25rem;
}
.nf-code {
  font-size: 0.8rem;
  color: var(--caulk-accent);
  margin-bottom: 0.75rem;
}
.nf-title {
  margin: 0 0 0.75rem;
  font-size: 1.85rem;
  font-weight: 700;
  color: var(--caulk-text);
}
.nf-desc {
  margin: 0 0 1.5rem;
  color: var(--caulk-text-muted);
  line-height: 1.6;
}
.nf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
