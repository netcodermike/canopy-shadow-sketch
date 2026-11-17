# Canopy Shadow Sketch

Sketch a rectangular canopy's shadow from sun elevation, compass bearing and canopy height.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/canopy-shadow-sketch/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Use compass degrees clockwise from north. The model assumes flat ground, a horizontal rectangular canopy aligned east–west, and parallel sun rays. The diagram zooms automatically to fit the canopy and shadow.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
