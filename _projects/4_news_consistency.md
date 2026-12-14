---
layout: page
title: Text–image consistency in accident news
description: A multimodal framework for checking whether news text and images describe the same accident
img: assets/img/research/news-clip.jpg
importance: 4
---

Online news can supplement traffic accident data. Keyword searches return many unrelated articles, and some accident reports carry unrelated images. Methods that use text or images alone cannot verify whether the two describe the same event.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/news-clip.jpg" title="Text and image branches fused for three-class classification." class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Text and image branches fused for three-class classification.
</div>

This study labels more than 2,200 news articles with paired images as consistent accident, non-accident, or text–image mismatch. It compares text-only, image-only, and multimodal models.

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/news-f1.jpg" title="F1 scores of the baseline fusion model and the fine-tuned CLIP-Large model." class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    F1 scores of the baseline fusion model and the fine-tuned CLIP-Large model.
</div>

A fine-tuned CLIP-Large model reached a macro F1 of 0.90 on the three-class task. A simpler text–image fusion baseline reached 0.81.

**Output:** Transportation Research Board 105th Annual Meeting (2026), paper TRBAM-26-00296.

- [Paper on UGA Open Scholar](https://doi.org/10.71927/UGA.28410)
