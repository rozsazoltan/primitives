# Stack Overflow Question 79520135 — Answers

- Question ID: 79520135
- Question title: Brickwork linearGradient pattern for SVG rect element
- Question URL: https://stackoverflow.com/questions/79520135/brickwork-lineargradient-pattern-for-svg-rect-element
- Question author: alasdair009
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79520196
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79520135/brickwork-lineargradient-pattern-for-svg-rect-element/79520196#79520196
- Question author: alasdair009

### Answer Markdown

As suggested, using a pattern could be a simple solution. I declare a pattern with two rows of bricks. For now, I have only offset them by half.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1500">
        <defs>
            <!-- Define the brick pattern -->
            <pattern id="brickPattern" width="75" height="50" patternUnits="userSpaceOnUse">
                <rect width="50" height="20" x="0" y="0" fill="#b00" />
                <rect width="50" height="20" x="25" y="24" fill="#b00" />
            </pattern>
        </defs>

        <rect fill="url(#brickPattern)" width="500" height="500"/>
    </svg>

<!-- end snippet -->

It is already clear that to achieve the brick pattern, need to split the second row of bricks into two parts for repetition: a starting and an ending element, and the gap between the bricks should be between the starting and ending elements.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1500">
        <defs>
            <!-- Define the brick pattern -->
            <pattern id="brickPattern" width="75" height="50" patternUnits="userSpaceOnUse">
                <rect width="50" height="20" x="0" y="0" fill="#b00" />
                
                <!-- <rect width="50" height="20" x="25" y="24" fill="#b00" /> -->
                <rect width="25" height="20" x="0" y="24" fill="#b00" /> <!-- part end -->
                <rect width="25" height="20" x="50" y="24" fill="#b00" /> <!-- part start -->
            </pattern>
        </defs>

        <rect fill="url(#brickPattern)" width="500" height="500"/>
    </svg>

<!-- end snippet -->

Now just need to set the proper dimensions:
* the height of one brick row is 20, so the total pattern is 40 + the top and bottom parts, which gives a total of 48
* in terms of width, the ending element remains 25 wide and starts at 0; after that, leave a 4-unit gap and start the next brick's starting part at 29, also 25 wide
* the entire pattern's width is 54, since I want to maintain a consistent 4-unit distance between repetitions.
I know this isn't a complete example, but I hope it helps in drawing the brick pattern

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1500">
        <defs>
            <!-- Define the brick pattern -->
            <pattern id="brickPattern" width="54" height="48" patternUnits="userSpaceOnUse">
                <rect width="50" height="20" x="0" y="0" fill="#b00" />
                
                <!-- <rect width="50" height="20" x="25" y="24" fill="#b00" /> -->
                <rect width="25" height="20" x="0" y="24" fill="#b00" /> <!-- part end -->
                <rect width="25" height="20" x="29" y="24" fill="#b00" /> <!-- part start -->
            </pattern>
        </defs>

        <rect fill="url(#brickPattern)" width="500" height="500"/>
    </svg>

<!-- end snippet -->

**Note**: _I just wanted to demonstrate the quick logic, so I scaled down the SVG's size. The logic itself is a 2-row repeating pattern, where the second row needs to be split into a starting and an ending brick._
