# Stack Overflow Question 79786305 — Answers

- Question ID: 79786305
- Question title: Padding is not applied, as well as hidden class in tailwind css
- Question URL: https://stackoverflow.com/questions/79786305/padding-is-not-applied-as-well-as-hidden-class-in-tailwind-css
- Question author: Dmytro Drapei
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79786326
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79786305/padding-is-not-applied-as-well-as-hidden-class-in-tailwind-css/79786326#79786326
- Question author: Dmytro Drapei

### Answer Markdown

The source of the problem is that you're using the body as a flex container, which has led to inconsistent behavior. In a flex layout, the children's heights - including the button's - stretch to fill the entire space.

And with those strange fixed/absolute positionings, you're trying to hide the properties of the flex parent. It's bizarre. Don't use the body as a flex layout, and don't try to break out of flex - keep your code consistent.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <body>
      <div class="relative min-h-screen overflow-hidden">
        <!-- Background video -->
        <video autoplay muted loop playsinline class="fixed top-0 left-0 w-full h-full object-cover z-0 bg-black">
          <source src="./videos/main-abstract.mp4" type="video/mp4">
        </video>

        <!-- Header-->
        <div class="absolute top-0 left-0 w-full p-6 flex justify-end">
          <button id="openSignInButton" class="text-white backdrop-blur-xl px-7 py-3 font-bodoni italic text-3xl hover:opacity-70 rounded-xl">
            Sign In
          </button>
        </div>
        
        <div class="flex flex-col items-center justify-center">
          <!-- Centre logo and text-->
          <h1 class="relative text-[8rem] font-bodoni text-white italic text-center z-10">
            Price Sentinel
          </h1>
          <h2 class="relative text-2xl text-white font-bodoni italic text-center -mt-16 z-10">
            Track prices of desired products
          </h2>

          <!-- Centered input field -->
          <div class="text-3xl italic backdrop-blur-xl max-w-4xl p-4 rounded-full z-10">
            <div class="flex items-center w-full bg-white/80 rounded-full">
              <button href="main.html" class="flex items-center justify-center w-16 h-16 rounded-full bg-white m-5 hover:bg-gray-100 shrink-0">
                <img src="./icons/search-icon.svg" alt="Search icon" class="w-7 h-7">
              </button>
              <input
                class="flex-grow font-bodoni text-black h-16 px-7 bg-white rounded-full placeholder:italic placeholder:text-black focus:outline-none focus:ring-2 focus:ring-[#001352]/50 hover:bg-gray-50"
                type="text" placeholder="Link to the product..."
              >
              <div class="rounded-full p-4"></div>
            </div>
          </div>
        </div>
      
        <!-- Sign In Blur -->
        <div id="signInBlur" class="fixed top-0 left-0 w-full h-full -z-10 backdrop-blur-xl"></div>

        <!-- Sign In Pop Up -->
        <div id="signInPopUp" class="absolute top-1/2 bg-white p-20 hidden">
          <h1>Sign In</h1>
        </div>
      </div>
    </body>

<!-- end snippet -->
