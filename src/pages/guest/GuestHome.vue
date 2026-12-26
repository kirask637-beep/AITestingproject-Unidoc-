<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { publicDocuments } from '@/data/mockData'
</script>

<template>
  <PublicLayout>
    <section class="public-hero">
      <div class="public-hero__content">
        <p class="eyebrow">LEARN · SHARE · GROW</p>
        <h1>Knowledge is better when it’s <span>shared.</span></h1>
        <p class="public-hero__description">
          Find learning resources from the UniDoc community, or sign in to share educational
          documents with your classes.
        </p>
        <div class="public-hero__actions">
          <RouterLink to="/public/documents" class="primary-button">Browse public documents <AppIcon name="chevron" /></RouterLink>
          <RouterLink to="/login" class="public-secondary-button">Open demo workspace</RouterLink>
        </div>
        <div class="public-hero__note"><AppIcon name="eye" /> Sample documents only · No account needed to browse</div>
      </div>
      <div class="public-hero__visual" aria-hidden="true">
        <div class="hero-orbit hero-orbit--outer"></div>
        <div class="hero-orbit hero-orbit--inner"></div>
        <div class="hero-document">
          <span class="hero-document__icon"><AppIcon name="documents" /></span>
          <span class="hero-document__line hero-document__line--long"></span>
          <span class="hero-document__line"></span>
          <span class="hero-document__line hero-document__line--short"></span>
          <span class="hero-document__chart"><i></i><i></i><i></i><i></i></span>
          <span class="hero-document__badge"><AppIcon name="check" /> Reviewed resource</span>
        </div>
        <span class="hero-float hero-float--one"><AppIcon name="academic" /> Class resources</span>
        <span class="hero-float hero-float--two"><AppIcon name="users" /> UniDoc community</span>
      </div>
    </section>

    <section class="public-stats">
      <div><strong>{{ publicDocuments.length }}</strong><span>sample public resources</span></div>
      <div><strong>4</strong><span>example study areas</span></div>
      <div><strong>100%</strong><span>frontend mock data</span></div>
    </section>

    <section class="public-feature-section">
      <div class="public-section-heading">
        <p class="eyebrow">A SHARED SCHOOL WORKSPACE</p>
        <h2>Everything organized around learning</h2>
        <p>Browse public resources or explore the role-specific demo workspaces.</p>
      </div>
      <div class="public-feature-grid">
        <article class="public-feature-card"><span class="public-feature-icon"><AppIcon name="documents" /></span><h3>Find useful resources</h3><p>Browse a mock catalogue of learning documents marked public.</p></article>
        <article class="public-feature-card"><span class="public-feature-icon public-feature-icon--green"><AppIcon name="check" /></span><h3>Clear review flow</h3><p>Teacher review states help demonstrate how student assignments can be approved or returned.</p></article>
        <article class="public-feature-card"><span class="public-feature-icon public-feature-icon--purple"><AppIcon name="academic" /></span><h3>Class-aware organization</h3><p>Example resources are grouped by subject and class, without hardcoded backend data.</p></article>
      </div>
    </section>

    <section class="public-cta">
      <div><p class="eyebrow">TRY THE UNI DOC DEMO</p><h2>Explore a workspace</h2><p>Choose a role preview. This is not authentication and does not protect private routes.</p></div>
      <RouterLink to="/login" class="primary-button">Choose demo role <AppIcon name="chevron" /></RouterLink>
    </section>
  </PublicLayout>
</template>
