---
title: Home
layout: default
alt_url: /it/
description: "Antènori, a male voice choir from Padua, Italy, conducted by Francesco Valandro: folk song, sacred music and international repertoire. Concerts, videos and recordings."
---

{% include home-hero.html %}

{% if concerti_in_programma > 0 %}{% include events.html %}{% endif %}

<section class="awards">
  <div class="container narrow">
    <h2>Three awards at the 12th Festival della Coralità Veneta, 2024</h2>
    <ul>
      <li><strong>1st prize</strong> in its category</li>
      <li><strong>Critics' Award</strong> “Carlo Bologna”</li>
      <li><strong>Best</strong> interpretation</li>
    </ul>
  </div>
</section>

<section class="quote">
  <div class="container narrow">
    <p class="quote-text">
      “Their repertoire shows a gift for preserving tradition while also looking ahead: a narrative that makes you think and meditate deeply.”
    </p>
    <p class="quote-author">
      -- Dino Bridda, Jury of the “Carlo Bologna” Critics' Award, 12th Festival della Coralità Veneta (translated from Italian)
    </p>
  </div>
</section>

<section class="intro">
  <div class="container narrow">
    <p>
      A male-voice vocal ensemble founded in Padua in 2016, Coro Antènori blends folk song, sacred music and international repertoire. Led by maestro Francesco Valandro, it has developed a contemporary sound rooted in tradition. The choir has also performed abroad and has released the albums Tales and Tales II.
    </p>
  </div>
</section>

<section class="media">
  <div class="container narrow">
    <div class="video">
      <iframe 
        width="100%" 
        height="350" 
        src="https://www.youtube.com/embed/Wpz74tFoUWI?rel=0&modestbranding=1"
        title="Coro Antènori"
        frameborder="0" 
        allowfullscreen>
      </iframe>
    </div>
  </div>
</section>

{% unless concerti_in_programma > 0 %}{% include events.html %}{% endunless %}

<!-- SEZIONE IMMERSIVA (disabilitata)
<section class="immersive" style="background-image:url('/assets/images/section.jpg')"></section>
-->

<section class="media-links">
  <div class="container narrow">
    <h2>Media Channels</h2>

    <div class="media-grid">

      <a href="https://www.youtube.com/@antenori_ita" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/youtube.svg" alt="YouTube">
        <span>YouTube</span>
      </a>

      <a href="https://open.spotify.com/artist/2gCHa0jcrMyr2EAPoE8W5P" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/spotify.svg" alt="Spotify">
        <span>Spotify</span>
      </a>

      <a href="https://music.youtube.com/@antenori_ita" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/youtubemusic.svg" alt="YouTube Music">
        <span>YouTube Music</span>
      </a>

      <a href="https://www.instagram.com/gli_antenori?igsh=dXpsdm9xaDdmYnI=" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/instagram.svg" alt="Instagram">
        <span>Instagram</span>
      </a>

      <a href="https://www.facebook.com/gliantenori/" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/facebook.svg" alt="Facebook">
        <span>Facebook</span>
      </a>

      <a href="https://www.tiktok.com/@antenori_coro" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/tiktok.svg" alt="TikTok">
        <span>TikTok</span>
      </a>

    </div>
  </div>
</section>

<section>
  <div class="container narrow">
    <h2>Contact</h2>
    <p>
      <a href="mailto:corogliantenori@gmail.com">corogliantenori@gmail.com</a>
    </p>
  </div>
</section>

