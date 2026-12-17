---
layout: page
title: Tabletop Apple Pick-and-Place
description: Imitation learning with MuJoCo and LeRobot
importance: 2
category: research
---

Independent lab practice, September 2026.

I collected and validated a multi-view dataset with a simulated UR3e and AG95 gripper, then trained an Action Chunking Transformer policy using LeRobot. The policy placed the apple on the target plate in 90% of simulation rollouts.

<video class="img-fluid rounded" controls playsinline preload="metadata">
  <source src="{{ '/assets/video/act_mul.webm' | relative_url }}" type="video/webm">
</video>
