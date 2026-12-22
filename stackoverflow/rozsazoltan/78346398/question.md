# Stack Overflow Question 78346398

- Question ID: 78346398
- Title: Why don't image load requests show up in network requests for me?
- URL: https://stackoverflow.com/questions/78346398/why-dont-image-load-requests-show-up-in-network-requests-for-me
- Question author: Evgeniy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need an explanation on how browsers (Chrome/FF) load CSS images. 

According to my current knowledge, images used by CSS as background-image, appear in the network tab as requests, with according CSS file as Initiator. 

My current experience doesn't cover this - I experience images, which are loaded by CSS and are visible on the page (non-lazy, above-the-fold, incognito window, DevTools with disabled cache) - but not present in the list of requests in the network tab. Certainly it goes about this page: https://www.arag.de/rechtsschutzversicherung/, about this image, on the very top of the page, as on screenshot - it doesn't appear in the Network tab as request.

[![enter image description here][1]][1]

My issue: I try to count images on the page, with two  console Javascripts. Nor both Javascripts, neither Network tab lists those affected images. 

And so I need an explaination of browser working to understand, how can it happen, that some images don't appear as requests, despite they are loaded by CSS with background:(img).

Here are Javascripts I count images:

1. For background images:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    var elems = document.getElementsByTagName('*'),
      backgrounds = [];
    for (var i = 0, len = elems.length; i < len; i++) {
      if (window.getComputedStyle(elems[i], null).getPropertyValue('background-image') != 'none') {
        backgrounds.push(window.getComputedStyle(elems[i], null).getPropertyValue('background-image'));
      }
    }
    console.log(backgrounds);

<!-- end snippet -->

2. For img

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    var imageSearch = {
      image_array: {},
      valid_image_nodes: ["DIV", "P", "SECTION", "SPAN"],
      scan_for_valid_images: function(node) {
        if (node.nodeType === 1) {
          if (node.nodeName === "IMG") {
            this.image_array[node.getAttribute("src")] = true;
          } else {
            if (this.valid_image_nodes.indexOf(node.nodeName) !== -1) {
              div_style = node.currentStyle || window.getComputedStyle(node, false);
              if (div_style.backgroundImage !== "none") {
                url = div_style.backgroundImage;
                this.image_array[url.slice(4, url.indexOf(')'))] = true;
              }
            }
          }
        }
        var children = node.childNodes;
        for (var i = 0; i < children.length; i++) {
          this.scan_for_valid_images(children[i]);
        }
      },
      get_image_array: function() {
        return Object.keys(this.image_array)
      }
    }
    imageSearch.scan_for_valid_images(document);
    imageSearch.get_image_array()

<!-- end snippet -->


  [1]: https://i.sstatic.net/WkAnM.jpg
