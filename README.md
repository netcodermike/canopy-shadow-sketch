# Canopy Shadow Sketch

Sketch a rectangular canopy's shadow from sun elevation, compass bearing and canopy height.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/canopy-shadow-sketch/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Use compass degrees clockwise from north. The model assumes flat ground, a horizontal rectangular canopy with adjustable orientation, and parallel sun rays. The diagram zooms automatically to fit the canopy and shadow.

Use Canopy rotation to turn the rectangle clockwise from its default east–west orientation. The sun controls move the shadow independently.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
