---
title: Alex Yorke
description: Personal website of Alex Yorke. Writing on CI/CD, testing, reliability, shell tooling, and functional programming.
permalink: /
---
<section class="home-intro">
  <p class="eyebrow">Software engineering writing</p>
  <h1>Alex Yorke</h1>
  <p>
    <strong>Alex Yorke</strong> writes practical articles on CI/CD, testing, debugging, shell tooling, reliability, and functional programming.
  </p>
  <p>This is the personal website of Alex Yorke, with long-form technical notes, investigations, and essays for working software engineers.</p>
  <p class="home-links">
    <a href="{{ '/about/' | relative_url }}">About Alex Yorke</a>
    <span>/</span>
    <a href="{{ '/blog/' | relative_url }}">Browse the blog</a>
    <span>/</span>
    <a href="{{ '/feed.xml' | relative_url }}">RSS</a>
  </p>
</section>

<section class="section-heading">
  <div>
    <p class="eyebrow">Things I've built</p>
    <h2>Selected projects</h2>
  </div>
  <a class="text-link" href="{{ site.profiles.github }}">More on GitHub</a>
</section>

<div class="home-post-list">
  <article class="home-post-item">
    <p class="post-card-meta">C# &middot; Z3</p>
    <h3><a href="https://github.com/alexyorke/SharpProof">SharpProof</a></h3>
    <p>Checks C# contracts at build time. An SMT solver proves them or finds inputs that break them.</p>
    <a class="text-link" href="https://github.com/alexyorke/SharpProof">View the code</a>
  </article>
  <article class="home-post-item">
    <p class="post-card-meta">Python &middot; Audio synthesis</p>
    <h3><a href="https://alexyorke.github.io/clatterdrive/">ClatterDrive</a></h3>
    <p>Gives an ordinary folder the timing and sound of a mechanical hard drive. Every sound is synthesized.</p>
    <a class="text-link" href="https://alexyorke.github.io/clatterdrive/">Listen in your browser</a>
  </article>
  <article class="home-post-item">
    <p class="post-card-meta">Python &middot; Fuzz testing</p>
    <h3><a href="https://github.com/alexyorke/butter-fingers">butter-fingers</a></h3>
    <p>A keyboard-typo generator, cited in NLP research including NL-Augmenter and the GEM benchmark.</p>
    <a class="text-link" href="https://github.com/alexyorke/butter-fingers">View the code</a>
  </article>
  <article class="home-post-item">
    <p class="post-card-meta">TypeScript &middot; Python notebooks</p>
    <h3><a href="https://github.com/alexyorke/branch-pad">branch-pad</a></h3>
    <p>An interactive Python notebook environment for exploring multiple branches of code execution.</p>
    <a class="text-link" href="https://alexyorke.github.io/branch-pad/">Try the demo</a>
  </article>
</div>

<section class="section-heading">
  <div>
    <p class="eyebrow">Recent writing</p>
    <h2>Latest posts</h2>
  </div>
  <a class="text-link" href="{{ '/blog/' | relative_url }}">See the full archive</a>
</section>

<div class="home-post-list">
  {% assign recent_posts = site.posts | slice: 0, 3 %}
  {% for post in recent_posts %}
    <article class="home-post-item">
      <p class="post-card-meta">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time>
      </p>
      <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
      <p>{{ post.description | default: post.excerpt | strip_html | normalize_whitespace | escape | truncatewords: 36 }}</p>
      <a class="text-link" href="{{ post.url | relative_url }}">Read article</a>
    </article>
  {% endfor %}
</div>
