---
layout: about
title: About
permalink: /
subtitle: Ph.D. Candidate in Engineering <span aria-hidden="true">·</span> <a href="https://www.uga.edu/">University of Georgia</a>
selected_papers: true
social: false

announcements:
  enabled: true # includes a list of news items
  scrollable: false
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
  <h2>From Sensing to Safety</h2>
  <p>I study how sensing can improve human safety in the built environment. My research focuses on the gap between what sensors can measure and what we need to know to recognize hazards and assess risks.</p>
  <p>I work backward from safety needs to identify the information required for hazard recognition and risk assessment. This guides my research on how to obtain more complete, accurate, and reliable information from limited observations, and how uncertainties in that information affect safety decisions.</p>
  <a class="sy-more" href="{{ '/research/' | relative_url }}">Explore my research <span aria-hidden="true">→</span></a>
  <p class="sy-bio">I work with Prof. <a href="https://eeti.uga.edu/people_post/linbing-wang/">Linbing Wang</a> in the Sensing and Perception Lab at Georgia and expect to complete my Ph.D. in June 2027. I earned my M.S. in Civil and Environmental Engineering at Carnegie Mellon University and my B.S. in Civil Engineering at Beijing University of Technology.</p>
</div>
