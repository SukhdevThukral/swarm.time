# swarm.time

>_a small clock visualised beautifully but with a few challenges:(_

<img width="960" height="904" alt="image" src="https://github.com/user-attachments/assets/ad06640d-a733-42f2-8c6f-655600a0f443" />


## what ts is

swarm.time is a canvas-based block that shows time but beautifully visualised using swarm of 2000 particles :D

you can change color (we have a collection of colors), freeze the particles, play with them by scattering and use the same commands using your voice as well!

## how ts was built

i used vanilla HTML, CSS and JavaScript, the Canvas 2D API for rendering and the WebSpeech API for speech recognition and control.

## running ts locally

u dont need to install anything just open index.html in your preferred browser or you can use a local server:

```
npx serve .
```

and then open the localhost on the port 3000 and youre good to go!

## controls
 |key|action|
 |---|------|
 |`s`| scatter the particles |
 |`f`| freeze / unfreeze the particles |
 |`c`| change the color|

 or you can simply allow the microphone access, say **scattter**, **freeze**, or **color** :D

 ## assets

 theres no assets as such this sorry :(

 ##  challenges & key features
 1. Canvas Rendered: that was supposed to be the easiest part but then i realised my normal text WAS NOT PART OF THE CANVAS so i changed tht and boom the entire UI (time, albels, the buttons) is all drawn on canvas  without any HTML elements
 2. Speech Recognition: `VoiceController` uses Web Speech Recognition for the "primary actions"
 3. Zero Markup: THIS WAS IT. this was the feature that was decided at the very last moment so i had to remove the body to keep it empty and canvas was directly created and mounted via `document.createElement('canvas')` in JavaScript
