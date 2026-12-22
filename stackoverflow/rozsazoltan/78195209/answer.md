# Stack Overflow Question 78195209 — Answers

- Question ID: 78195209
- Question title: Is it possible to hide fixed element on scroll when it reaches the footer?
- Question URL: https://stackoverflow.com/questions/78195209/is-it-possible-to-hide-fixed-element-on-scroll-when-it-reaches-the-footer
- Question author: jcubic
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78195613
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78195209/is-it-possible-to-hide-fixed-element-on-scroll-when-it-reaches-the-footer/78195613#78195613
- Question author: jcubic

### Answer Markdown

A somewhat cheating solution is to rearrange the DOM slightly and bring the footer forward in the third dimension compared to the arrow using `z-index`.


<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    body {
        margin: 0;
    }
    .arrow {
        position: fixed;
        right: 0;
        top: 100%;
        transform: translateY(-100%);
        margin: -10px 10px 0 0;
        z-index: 100;
        opacity: 0.4;
    }
    .arrow svg {
        width: 80px;
        height: 80px;
    }
    .force-scrollbar {
       height: 1000px;
    }

    footer {
       position: relative; /* here */
       background: black;
       height: 200px;
       z-index: 101; /* here */
    }

    /* 
    You can possibly add a fading layer towards the footer (assuming it's empty space). I created a white shadow effect corresponding to the background. This way it looks like it's "fading out" as you reach the bottom of the page.
    */
    footer::before {
        content: "";
        position: absolute;
        top: -100px; /* height */
        left: 0;
        width: 100%;
        height: 100px; /* height */
        background: linear-gradient(to bottom, rgba(255,255,255,0) 0%,rgba(255,255,255,1) 100%);
    }

<!-- language: lang-html -->

    <div class="force-scrollbar"></div>

    <div class="arrow">
        <svg width="361.514" height="361.514" viewBox="0 0 95.651 95.651" xmlns="http://www.w3.org/2000/svg"><g transform="translate(-58.796 -13.995)"><circle style="fill:#e6e6e6;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:4.79999;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1" cx="106.621" cy="61.821" r="47.825"></circle><path style="fill:#ff5300;fill-rule:evenodd;stroke-width:3.70417;stroke-linecap:square" d="M94.271 32.634a3.252 3.252 0 0 0-3.26 3.26v31.111h-6.33a2.612 2.01 0 0 0-2.194 3.101l21.58 25.686a2.99 2.3 0 0 0 5.02 0l21.685-25.81a2.507 1.929 0 0 0-2.105-2.977h-6.525V35.894a3.252 3.252 0 0 0-3.26-3.26z"></path></g></svg>
    </div>

    <footer>
      
    </footer>

<!-- end snippet -->
