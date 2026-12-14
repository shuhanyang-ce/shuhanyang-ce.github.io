---
layout: page
title: Worker proximity in work zones
description: Distance and safety attributes for each worker from a single equipment-view camera
img: assets/img/research/workzone-calibration.jpg
importance: 2
---

Workers on foot share limited space with moving equipment in highway work zones. This study estimates the distance to each worker from one RGB frame and assigns a proximity zone. It also labels what protection each worker is wearing.

<div class="row justify-content-sm-center">
    <div class="col-sm-12 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/workzone-pipeline.jpg" title="Four-stage pipeline from a single RGB frame to one safety record per worker." class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Four-stage pipeline from a single RGB frame to one safety record per worker.
</div>

A depth model calibrated with LiDAR references estimates distance. A vision-language model labels vest use, helmet use, body orientation, and occlusion. The dataset contains about 1,700 paired RGB and LiDAR-depth images collected with a smartphone in simulated indoor and outdoor work zones.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/workzone-calibration.jpg" title="Predicted distance against LiDAR reference distance before and after calibration." class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Predicted distance against LiDAR reference distance before and after calibration.
</div>

The calibrated depth module estimated distance with a mean absolute error below 0.4 m. Direct distance estimates from the vision-language model were less reliable. This result supports separate modules for distance and safety attributes.

**Output:** Transportation Research Board 106th Annual Meeting (2027), paper TRBAM-27-01671. A journal version is under review. Supported by the USDOT University Transportation Centers Program (CR2C2).

- [Paper on UGA Open Scholar](https://doi.org/10.71927/UGA.28489)
- [Dataset on GitHub](https://github.com/WhiteMuyi/work-zone-safety-rgbd-dataset)
