# Winterlight

An animated Christmas screen saver for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) on LG webOS TVs.

![Six scenes from Winterlight](Winterlight.jpg)

Two penguins dance around a sparkling fir, throw snowballs and skate across a frozen pond. Santa flies over the village, a steam train crosses the viaduct and the penguins build a snowman.

The 84-second loop starts on a random scene. Winterlight uses native Qt Quick animation and the Glasshouse brightness setting. It runs silently and offline.

## Install

1. Open **Screensaver → Community screen savers** in Glasshouse.
2. Choose **Install from a GitHub link or .zip URL** and paste the following release link.

   ```text
   https://github.com/Bigdazza18/glasshouse-winterlight/releases/download/v1.0.2/Winterlight-1.0.2.zip
   ```

3. Select **Winterlight** to use it. If your dashboard offers **Preview on TV**, you can try it first.

## Build

The [winterlight](winterlight/) folder contains the complete saver, including all artwork. To package it from the repository root, run the following command with a fresh output filename.

```sh
zip -X Winterlight-1.0.2.zip winterlight/*.qml winterlight/*.png winterlight/*.jpg winterlight/saver.json winterlight/LICENSE
```

The optional artwork generator uses Node.js and `@napi-rs/canvas@0.1.80`. Run `node art.js` to regenerate the JPEG backgrounds, transparent PNG sprites and the tree light coordinates in `lights.json`. If you change the tree design, copy the new coordinates into the bulbs property in `Fir.qml`.

For a desktop preview, install PySide6-Essentials and imageio-ffmpeg in a Python virtual environment. Run `python render.py` for the preview images or `python render.py video` for a full cycle. The renderer substitutes a desktop Qt window for the webOS window.

## Licence

The code and artwork are available under the [MIT licence](LICENSE).
