---
title: Home
layout: default
alt_url: /en/
description: "Antènori, coro di voci maschili di Padova diretto da Francesco Valandro: canto popolare, musica sacra e repertori internazionali. Prossimi concerti, video e dischi."
---

{% include home-hero.html %}

{% if concerti_in_programma > 0 %}{% include events.html %}{% endif %}

<section class="awards">
  <div class="container narrow">
    <h2>Tre premi al 12° Festival della Coralità Veneta, 2024</h2>
    <ul>
      <li><strong>1° premio</strong> di categoria</li>
      <li><strong>Premio della Critica</strong> “Carlo Bologna”</li>
      <li><strong>Migliore</strong> interpretazione</li>
    </ul>
  </div>
</section>

<section class="quote">
  <div class="container narrow">
    <p class="quote-text">
      “Nel loro repertorio c’è la capacità di conservare la tradizione, ma anche lo sviluppo di un guardare avanti: un racconto capace di far pensare e meditare profondamente.”
    </p>
    <p class="quote-author">
      -- Dino Bridda, Commissione Premio della Critica “Carlo Bologna”, 12° Festival della Coralità Veneta
    </p>
  </div>
</section>

<section class="intro">
  <div class="container narrow">
    <p>
      Formazione vocale a voci maschili nata nel 2016 a Padova, il Coro Antènori unisce canto popolare, musica sacra e repertori internazionali. Guidato dal maestro Francesco Valandro, sviluppa un suono contemporaneo radicato nella tradizione. Ha all’attivo concerti anche all’estero e la pubblicazione degli album Tales e Tales II.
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
    <h2>Canali Media</h2>

    <div class="media-grid">

      <a href="https://www.youtube.com/@antenori_ita" target="_blank" rel="noopener noreferrer" class="media-item">
        <img src="/assets/images/youtube.svg" alt="YouTube">
        <span>YouTube</span>
      </a>

      <a href="https://open.spotify.com/intl-it/artist/2gCHa0jcrMyr2EAPoE8W5P" target="_blank" rel="noopener noreferrer" class="media-item">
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
    <h2>Contatti</h2>
    <p>
      <a href="mailto:corogliantenori@gmail.com">corogliantenori@gmail.com</a>
    </p>
  </div>
</section>

