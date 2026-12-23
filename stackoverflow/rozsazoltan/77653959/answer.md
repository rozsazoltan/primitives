# Stack Overflow Question 77653959 — Answers

- Question ID: 77653959
- Question title: DIV not resizing with window due to flexbox align-items
- Question URL: https://stackoverflow.com/questions/77653959/div-not-resizing-with-window-due-to-flexbox-align-items
- Question author: Javi Albors
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77675884
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77653959/div-not-resizing-with-window-due-to-flexbox-align-items/77675884#77675884
- Question author: Javi Albors

### Answer Markdown

If I understood correctly and successfully reproduced your example, then the issue you're experiencing is when you shrink the page and try to zoom it back in. When zooming back in, you cannot achieve the original size.

If you observe in your code, the width of the wrapper always remains fixed to the size of the image. This is problematic because when I shrink the page, you scale down the image, and the wrapper size adjusts to this small size. If I enlarge the page, the small image remains small, and so does the wrapper.

### Solution

When you load the main image into the `canvas`, the `canvas` captures the current page size and sets a specific size based on the image. You can save this as the fixed width of the `wrapper`. In addition, you'll need to set the `max-width` of the `wrapper` to `100vw` in CSS to prevent overflow, and the browser will automatically shrink the `wrapper` width, which your resize function would have already tracked.

```css
.wrapper {
  max-width: 100vw; /* HERE - Maximum 100vw (maximum screen width), so the photo won't overflow */
}
```

```js
fabric.Image.fromURL("https://picsum.photos/1000/1000", function(img) {
  // ...
  
  const wrapper = document.querySelector('.wrapper');

  wrapper.style.width = `${canvas.width}px`; // HERE - Setting a fixed width based on the original size (img.width * scaleFactor)
});
```

I suggested just one example for fixing the wrapper's width. You can fix the original size however you want. In my example, I simply wrote in the CSS, `width: 500px;` which I later made a bit more flexible in JavaScript (what you can see this in the line `wrapper.style.width`).

As @digitalniweb also suggested, using `width: 100%` could be a solution, although I didn't choose this because I don't like distorting images (and in this case, there would be a realistic chance of that happening... **instead, I aligned with the canvas dimensions... (`img.width * scaleFactor`).

### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    var canvas = new fabric.Canvas('myCanvas');

    fabric.Image.fromURL("https://picsum.photos/500/500", function(img) {
      var scaleFactor = Math.min(window.innerWidth / img.width, window.innerHeight / img.height);
      scaleFactor *= 0.8;

      canvas.setWidth(img.width * scaleFactor);
      canvas.setHeight(img.height * scaleFactor);

      img.scaleToWidth(canvas.width);
      img.scaleToHeight(canvas.height);
      canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
      
      const wrapper = document.querySelector('.wrapper');
      wrapper.style.width = `${canvas.width}px`; // HERE - img.width * scaleFactor
    });

    document.querySelectorAll(".image").forEach(element => {
      element.addEventListener("click", () => {
        fabric.Image.fromURL(element.src, function(img) {
          if (img.width > canvas.width || img.height > canvas.height) {
            img.scaleToWidth(canvas.width / 2);
            img.scaleToHeight(canvas.height / 2);
          }

          img.setControlsVisibility({ mt: false, mb: false, ml: false, mr: false });

          canvas.add(img);
          canvas.centerObject(img);
          canvas.setActiveObject(img);
        });
      });
    });

    const resizeCanvas = () => {
      const wrapper = document.querySelector('.wrapper');

      const wrapperWidth = wrapper.clientWidth;
      const canvasWidth = canvas.getWidth();
      const canvasHeight = canvas.getHeight();
      const canvasZoom  = canvas.getZoom();
      
      const ratio = canvasWidth / canvasHeight;
      const scale = wrapperWidth / canvasWidth;
      const zoom =  canvasZoom * scale;
      
      const newCanvasHeight = wrapperWidth / ratio;

      canvas.setDimensions({ width: wrapperWidth, height: newCanvasHeight });
      canvas.setViewportTransform([zoom, 0, 0, zoom, 0, 0]);
    };

    window.addEventListener('resize', () => {
      resizeCanvas();
    });

    window.onload = () => {
      resizeCanvas();
    };

<!-- language: lang-css -->

    .container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      gap: 5vh;
    }

    .wrapper {
      max-width: 100vw; /* HERE */
    }

    .images {
      display: flex;
      width: 100%;
      padding: 20px 0;
      height: 1000px;
    }

    .image {
      border: 1px solid black;
      width: 25%;
      height: 25%;
      margin: 0 10px;
    }

    .image:hover {
      cursor: pointer;
    }

<!-- language: lang-html -->

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js"></script>

    <div class="container">  
      <div class="wrapper">
        <canvas id="myCanvas"></canvas>
      </div>

      <div class="images">
        <img class="image" src="https://picsum.photos/888/888" alt="Option">
        <img class="image" src="https://picsum.photos/555/555" alt="Option">
        <img class="image" src="https://picsum.photos/222/222" alt="Option">
        <img class="image" src="https://picsum.photos/111/111" alt="Option">
      </div>
    </div>

<!-- end snippet -->
