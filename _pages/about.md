---
layout: about
title: about
permalink: /
subtitle: Undergraduate student at <a href="https://english.hust.edu.cn/">Huazhong University of Science and Technology</a>

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>Artificial Intelligence and Automation</p>
    <p>Huazhong University of Science and Technology</p>

selected_papers: false
social: true

announcements:
  enabled: false
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

I am an undergraduate at Huazhong University of Science and Technology (HUST), where I am pursuing a B.Sc. in Artificial Intelligence and Automation. I work on robot learning, with a focus on legged locomotion, physical human–robot interaction, and manipulation.

I am currently working with Prof. Lijun Zhu on a force-interactive quadruped guide robot. The project uses joint torque feedback to estimate a person's guidance forces and a depth camera to help the robot navigate around obstacles. I have also worked on multi-floor quadruped inspection, humanoid locomotion, and tabletop manipulation with imitation learning.

See my [projects]({{ '/projects/' | relative_url }}) and [CV]({{ '/cv/' | relative_url }}) for more about my work demos and education.

<link rel="stylesheet" href="{{ '/assets/css/home-carousel.css' | relative_url }}">
<div id="home-carousel" class="home-carousel" role="region" aria-label="Selected robotics project images">
  <div class="home-carousel-frame">
    <img src="{{ '/assets/main/guide.png' | relative_url }}" alt="Quadruped guide robot project">
    <img src="{{ '/assets/main/vla.png' | relative_url }}" alt="Robot manipulation project" hidden>
    <img src="{{ '/assets/main/UAV.jpg' | relative_url }}" alt="Reconnaissance and rescue UAV project" hidden>
    <img src="{{ '/assets/main/UAV2.jpg' | relative_url }}" alt="Second view of the reconnaissance and rescue UAV project" hidden>
    <img src="{{ '/assets/main/leisaac.png' | relative_url }}" alt="LeIsaac robotics simulation" hidden>
    <img src="{{ '/assets/main/qr.png' | relative_url }}" alt="QR robotics project" hidden>
  </div>
  <div class="home-carousel-controls" hidden>
    <button type="button" data-step="-1" aria-label="Previous slide" title="Previous slide"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
    <button type="button" data-toggle aria-label="Pause slideshow" title="Pause slideshow"><i class="fa-solid fa-pause" aria-hidden="true"></i></button>
    <button type="button" data-step="1" aria-label="Next slide" title="Next slide"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
    <span class="home-carousel-position" aria-live="off">1 / 6</span>
  </div>
</div>
<script src="{{ '/assets/js/home-carousel.js' | relative_url }}" defer></script>
