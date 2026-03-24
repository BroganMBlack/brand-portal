# Colors

Color assets have no files — they are defined entirely in `brand.config.json`.

To add a color, add an entry to the `assets` array in `brand.config.json` with:
- `"category": "colors"`
- A `"color"` object containing `hex`, `rgb`, and optionally `cmyk` and `pantone`
- Leave `"files": []` and `"previewFile": null`
