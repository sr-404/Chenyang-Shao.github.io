---
layout: page
title: Multi-Floor Quadruped Inspection
description: Semantic mapping and elevator navigation for a quadruped
importance: 3
category: research
---

Team lead advised by Prof. Lijun Zhu, June to July 2026.

I led development of a quadruped system for multi-floor hazard-source inspection. I designed the locomotion and path-tracking controller and developed elevator recognition and boarding. Semantic mapping reduced exploration time from 15 to 10 minutes, while elevator recognition and boarding success increased from 50% to 90%. The system was deployed on a physical robot for inspection tasks.

<iframe
  src="https://www.youtube.com/embed/hodrrJNOjag?si=7tlEbHpshTPJLKER"
  title="Multi-Floor Quadruped Inspection demo on YouTube"
  width="560"
  height="315"
  style="display: block; width: 100%; max-width: 560px; height: auto; aspect-ratio: 16 / 9; border: 0;"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen
></iframe>

<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; margin-top: 1rem;">
  <figure style="margin: 0;">
    <video class="img-fluid rounded" style="display: block; width: 100%;" controls playsinline preload="metadata" aria-labelledby="elevator-caption">
      <source src="{{ '/assets/video/elevator.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption id="elevator-caption">robot enter the elevator</figcaption>
  </figure>
  <figure style="margin: 0;">
    <video class="img-fluid rounded" style="display: block; width: 100%;" controls playsinline preload="metadata" aria-labelledby="stair-caption">
      <source src="{{ '/assets/video/stair.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption id="stair-caption">robot go upstair</figcaption>
  </figure>
</div>
