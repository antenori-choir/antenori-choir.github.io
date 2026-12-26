---
layout: default
title: Links
lang: en
linktree: true
description: "Watch, listen and find the next concert of Antènori, male voice choir from Padua, Italy."
---

{% assign d = site.data.linktree_page %}
{% assign oggi = 'now' | date: '%Y-%m-%d' %}
{% assign eventi_ordinati = site.data.eventi | sort: 'data' %}
{% for e in eventi_ordinati %}
  {% assign data_e = e.data | date: '%Y-%m-%d' %}
  {% if data_e >= oggi %}
    {% unless prossimo %}{% assign prossimo = e %}{% endunless %}
  {% endif %}
{% endfor %}

<div class="linktree">
  <div class="linktree-container">

    <div class="linktree-header">
      <img src="/assets/images/logo_nero_orizzontale.png" class="linktree-logo" alt="Antènori">
    </div>

    <div class="linktree-social">
      {% for item in d.social %}
      <a href="{{ item.url }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.label }}" title="{{ item.label }}">
        <img src="/assets/images/{{ item.icon }}" alt="">
      </a>
      {% endfor %}
    </div>

    <div class="linktree-links">

      <a href="/it/" class="linktree-item">
        <img src="/assets/images/favicon.png" alt="">
        <span>Website</span>
      </a>

      {% if prossimo %}
      <a href="/it/#prossimi-eventi" class="linktree-item linktree-item-featured">
        <span class="linktree-item-text">
          <span class="linktree-item-label">Next concert</span>
          <span class="linktree-item-sub">{{ prossimo.titolo_en | default: prossimo.titolo }}<br>{{ prossimo.data | date: "%-d %B %Y" }}</span>
        </span>
      </a>
      {% endif %}

      <h2 class="linktree-section-title">Watch</h2>

      {% for video in d.videos %}
      <a href="https://www.youtube.com/watch?v={{ video.id }}" class="linktree-video" target="_blank" rel="noopener noreferrer">
        <span class="linktree-video-thumb">
          <img src="https://i.ytimg.com/vi/{{ video.id }}/hqdefault.jpg" alt="" loading="lazy">
          <span class="linktree-play" aria-hidden="true"></span>
        </span>
        {% if video.title != blank %}<span class="linktree-video-title">{{ video.title }}</span>{% endif %}
      </a>
      {% endfor %}

      <a href="{{ d.channel_url }}" class="linktree-item" target="_blank" rel="noopener noreferrer">
        <img src="/assets/images/youtube.svg" alt="">
        <span>Subscribe on YouTube</span>
      </a>

      <h2 class="linktree-section-title">Listen</h2>

      {% assign album_ordinati = site.data.albums | sort: 'year' | reverse %}
      {% for album in album_ordinati %}
      <a href="{{ album.link }}" class="linktree-release" target="_blank" rel="noopener noreferrer">
        <img src="{{ album.image }}" alt="" loading="lazy">
        <span class="linktree-release-text">
          <span class="linktree-release-title">{{ album.title }}</span>
          <span class="linktree-release-sub">{{ album.year }} · Spotify</span>
        </span>
      </a>
      {% endfor %}

      <h2 class="linktree-section-title">Follow</h2>

      {% for item in d.follow %}
      <a href="{{ item.url }}" class="linktree-item" target="_blank" rel="noopener noreferrer">
        <img src="/assets/images/{{ item.icon }}" alt="">
        <span>{{ item.label }}</span>
      </a>
      {% endfor %}

      <h2 class="linktree-section-title">Get involved</h2>

      {% for item in d.involved %}
      <a href="{{ item.url }}" class="linktree-item"{% unless item.same_tab %} target="_blank" rel="noopener noreferrer"{% endunless %}>
        <img src="/assets/images/{{ item.icon }}" alt="">
        <span>{{ item.label }}</span>
      </a>
      {% endfor %}

    </div>

  </div>
</div>
