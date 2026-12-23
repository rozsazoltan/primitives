# Stack Overflow Question 77653959

- Question ID: 77653959
- Title: DIV not resizing with window due to flexbox align-items
- URL: https://stackoverflow.com/questions/77653959/div-not-resizing-with-window-due-to-flexbox-align-items
- Question author: Javi Albors
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have the following HTML structure:

<div class="container">

    <div class="content">
      <div class="wrapper">
        <canvas id="myCanvas"></canvas>
      </div>

      <div class="images">
        <img class="image" src="Test/0001.png" alt="Option">
        <img class="image" src="Test/0002.png" alt="Option">
        <img class="image" src="Test/0012.png" alt="Option">
        <img class="image" src="Test/0014.png" alt="Option">
      </div>
    </div>
  </div>


And the following JS function I use to resize a canvas using Fabric JS functions:

    window.onresize = () => {
        const wrapper = document.querySelector('.wrapper');
    
        const ratio          = canvas.getWidth() / canvas.getHeight();
        const wrapperWidth = wrapper.clientWidth;
        const scale          = wrapperWidth / canvas.getWidth();
        const zoom           = canvas.getZoom() * scale;
    
        canvas.setDimensions({width: wrapperWidth, height: wrapperWidth / ratio});
        canvas.setViewportTransform([zoom, 0, 0, zoom, 0, 0]);
    }

This HTML + JavaScript works and resizes my canvas properly, but the issue comes when I want to add this CSS so the `content` and `images` divs are centered on the screen:

    .container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    
      gap: 5vh;
    }

I've seen the issue is with the line `align-items: center`, when I delete it, the canvas resizes accordingly to the JavaScript listener I declared but when it's present, it breaks the functionality and the canvas doesn't resize anymore because the `wrapper` div doesn't change it's width with the window resize anymore.

Why's that? How can I align the items to the center without breaking the canvas resizing function?

**Edit**

index.html:

    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Fabric.js Image Editor</title>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/4.5.0/fabric.min.js"></script>
      <link rel="stylesheet" href="styles.css">
    </head>
    <body>
      <div class="container">
    
        <div class="wrapper">
          <canvas id="myCanvas"></canvas>
        </div>
    
        <div class="images">
          <img class="image" src="Test/0001.png" alt="Option">
          <img class="image" src="Test/0002.png" alt="Option">
          <img class="image" src="Test/0012.png" alt="Option">
          <img class="image" src="Test/0014.png" alt="Option">
        </div>
      </div>
    
      <script src="index.js"></script>
    </body>
    </html>

styles.css:

    .container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    
      gap: 5vh;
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

index.js:

    var canvas = new fabric.Canvas('myCanvas');
    
    fabric.Image.fromURL("Test/IMG_0008.jpg", function(img) {
      var scaleFactor = Math.min(window.innerWidth / img.width, window.innerHeight / img.height);
      scaleFactor *= 0.8;
    
      canvas.setWidth(img.width * scaleFactor);
      canvas.setHeight(img.height * scaleFactor);
    
      img.scaleToWidth(canvas.width);
      img.scaleToHeight(canvas.height);
      canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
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
    
        const ratio          = canvas.getWidth() / canvas.getHeight();
        const wrapperWidth = wrapper.clientWidth;
        const scale          = wrapperWidth / canvas.getWidth();
        const zoom           = canvas.getZoom() * scale;
    
        canvas.setDimensions({width: wrapperWidth, height: wrapperWidth / ratio});
        canvas.setViewportTransform([zoom, 0, 0, zoom, 0, 0]);
    }
    
    window.onresize = resizeCanvas;
    window.onload = resizeCanvas;
