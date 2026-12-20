---
layout: page
title: projects
permalink: /projects/
description: Research and engineering projects in robot learning, control, and perception.
nav: true
nav_order: 3
display_categories: [research, engineering]
category_labels:
  research: research&lab projects
  engineering: competition&course projects
horizontal: false
---

<style>
  .projects h2.category {
    color: #595959;
  }

  html[data-theme="dark"] .projects h2.category {
    color: #b5b5b5;
  }

  .projects a[href="{{ '/projects/uav-search-and-rescue/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/main/UAV.jpg' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/uav-search-and-rescue/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/uav-search-and-rescue/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }

  .projects a[href="{{ '/projects/smart-car-control/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/img/smartcar.jpeg' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/smart-car-control/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/smart-car-control/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }

  .projects a[href="{{ '/projects/unitree-g1-locomotion/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/img/h.jpeg' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/unitree-g1-locomotion/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/unitree-g1-locomotion/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }

  .projects a[href="{{ '/projects/warehouse-robot-simulation/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/img/cks.jpeg' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/warehouse-robot-simulation/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/warehouse-robot-simulation/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }

  .projects a[href="{{ '/projects/multi-floor-inspection/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/img/qr_cover.jpeg' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/multi-floor-inspection/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/multi-floor-inspection/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }

  .projects a[href="{{ '/projects/quadruped-guide-robot/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/main/guide.png' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/quadruped-guide-robot/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/quadruped-guide-robot/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }

  .projects a[href="{{ '/projects/apple-pick-and-place/' | relative_url }}"] > .card {
    background-color: #222;
    background-image: linear-gradient(rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.45)), url("{{ '/assets/main/vla.png' | relative_url }}");
    background-position: center;
    background-size: cover;
  }

  .projects a[href="{{ '/projects/apple-pick-and-place/' | relative_url }}"] > .card .card-title,
  .projects a[href="{{ '/projects/apple-pick-and-place/' | relative_url }}"] > .card .card-text {
    color: #fff;
  }
</style>

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ page.category_labels[category] | default: category | escape }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
