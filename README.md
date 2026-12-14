# Shuhan Yang homepage

Personal academic site built with the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme. GitHub Actions builds and publishes the site on every push to `main`.

## Where things live

| To change                    | Edit                                                    |
| ---------------------------- | ------------------------------------------------------- |
| Home page text and news      | `_pages/about.md`, `_news/`                             |
| Publications                 | `_bibliography/papers.bib`                              |
| Publication thumbnails       | `assets/img/publication_preview/`                       |
| Research pages               | `_projects/`, figures in `assets/img/research/`         |
| CV page                      | `_data/cv.yml`                                          |
| Email, Scholar, GitHub links | `_data/socials.yml`                                     |
| Site name, address, settings | `_config.yml`                                           |
| Link and accent color        | `_sass/_themes.scss` (`--global-theme-color`)           |
| Blog posts                   | `_posts/YYYY-MM-DD-title.md`                            |

## Turning on the blog

1. Add a post to `_posts/`.
2. In `_pages/blog.md`, set `nav: true`.
3. In `_pages/about.md`, set `latest_posts.enabled: true` to list recent posts on the home page.

## Adding a headshot and a CV PDF

- Put the photo in `assets/img/` as `prof_pic.jpg` and uncomment the `profile` block in `_pages/about.md`.
- Put the PDF in `assets/pdf/` and uncomment the `cv_pdf` lines in `_data/socials.yml` and `_pages/cv.md`.
