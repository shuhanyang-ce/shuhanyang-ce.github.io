---
layout: about
title: About
permalink: /
subtitle: Ph.D. Candidate in Engineering <span aria-hidden="true">·</span> <a href="https://www.uga.edu/">University of Georgia</a>
selected_papers: true
social: false

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<div class="sy-intro">
  <picture class="sy-portrait">
    <source type="image/webp" srcset="{{ '/assets/img/prof_pic-480.webp' | relative_url }} 480w, {{ '/assets/img/prof_pic-800.webp' | relative_url }} 800w" sizes="(max-width: 639px) 24vw, (max-width: 980px) 27vw, 258px">
    <img src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Shuhan Yang" fetchpriority="high">
  </picture>
  <nav class="sy-contact" aria-label="Contact and academic profiles">
    <a class="sy-email" href="mailto:{{ site.data.socials.email }}"><i class="fa-regular fa-envelope" aria-hidden="true"></i>{{ site.data.socials.email }}</a>
    <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}"><i class="fa-brands fa-google-scholar" aria-hidden="true"></i>Google Scholar</a>
    <a href="https://github.com/{{ site.data.socials.github_username }}"><i class="fa-brands fa-github" aria-hidden="true"></i>GitHub</a>
    <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}/"><i class="fa-brands fa-linkedin" aria-hidden="true"></i>LinkedIn</a>
    <a href="{{ '/cv/' | relative_url }}"><i class="fa-regular fa-file-lines" aria-hidden="true"></i>CV</a>
  </nav>
  <h2>Reliable Perception for Human Safety</h2>
  <p>I study how sensing and AI can help protect people in the built environment. My research asks how reliably we can track people and machines, understand their interactions, and recognize when someone is at risk.</p>
  <p>In highway work zones, I use a single equipment-mounted camera to estimate the distance to each worker. On city sidewalks, I use vibrations recorded by an optical fiber to distinguish e-scooter riding from walking.</p>
  <a class="sy-more" href="{{ '/research/' | relative_url }}">Explore my research <span aria-hidden="true">→</span></a>
  <p class="sy-bio">I work with Prof. Linbing Wang in the Sensing and Perception Lab at Georgia and expect to complete my Ph.D. in June 2027. I earned my M.S. in Civil and Environmental Engineering at Carnegie Mellon University and my B.S. in Civil Engineering at Beijing University of Technology.</p>
</div>
