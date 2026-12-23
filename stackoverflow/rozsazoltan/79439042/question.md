# Stack Overflow Question 79439042

- Question ID: 79439042
- Title: TailwindCSS md:relative Not Overriding absolute at md Breakpoint or any other styles
- URL: https://stackoverflow.com/questions/79439042/tailwindcss-mdrelative-not-overriding-absolute-at-md-breakpoint-or-any-other-st
- Question author: Emily
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown


### **Question Explanation:**  

I'm building a responsive navbar using TailwindCSS, and I'm trying to switch its positioning from `absolute` on mobile (`sm`) to `relative` at the `md` breakpoint and larger. However, when inspecting the styles in DevTools, the `absolute` class is still applied even when the screen width exceeds `768px`.  

Here’s my navigation bar code:  

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <nav class="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex-shrink-0">
                    <a href="#" class="text-2xl font-bold text-gray-800">Logo</a>
                </div>
                <button id="menu-button" class="md:hidden text-gray-800 focus:outline-none">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                    </svg>
                </button>
                <!-- Shared Navigation Menu -->
                <ul id="menu" class="absolute md:relative hidden md:flex md:space-x-6 flex-col md:flex-row items-center w-full md:w-auto top-16 md:top-0 left-0 md:left-auto bg-white shadow-md md:shadow-none md:bg-transparent">
                    <li><a href="#" class="nav-link px-4 py-2">Home</a></li>
                    <li><a href="#" class="nav-link px-4 py-2">About</a></li>
                    <li><a href="#" class="nav-link px-4 py-2">Services</a></li>
                    <li><a href="#" class="nav-link px-4 py-2">Contact</a></li>
                </ul>
            </div>
        </div>
    </nav>

<!-- end snippet -->

### **What I Expected to Happen:**  
- On mobile (`sm` and smaller), the `ul` should be `absolute`, positioned below the navbar.
- At `md` (`768px` and larger), `md:relative` should override `absolute`, making the `ul` a normal part of the document flow.

### **What Actually Happens:**  
- The `absolute` class remains applied even at the `md` breakpoint.  
- `md:relative` does not override `absolute` as expected.  
- Other `md:` styles (like `md:flex`) are working, but not `md:relative`.  

### **Troubleshooting Steps I Tried:**  
1. **Checked Tailwind's Breakpoints:** `md` starts at `768px`, which should work.  
2. **Checked DevTools:** `absolute` is still applied, and `relative` does not override it.  
3. **Tried Reordering Classes:** Placing `md:relative` after `absolute` did not help.  
4. **Explicitly Included Position in Variants:**  
   ```js
   variants: {
       extend: {
           position: ['responsive']
       }
   }
   ```
5. **Forced Rebuild of Tailwind (`npm run dev` + cleared cache).**  
6. **Manually Applied `relative` in a Media Query (`@media (min-width: 768px) {}`)** – this worked, but I want Tailwind to handle it.

### **Question:**  
Why is `md:relative` not overriding `absolute` at the `md` breakpoint in TailwindCSS? How can I fix this so that `relative` correctly applies when the screen width reaches `768px`? And other styles that in need in the md breakpoint too?
