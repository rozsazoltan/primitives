# Stack Overflow Question 79674351 — Answers

- Question ID: 79674351
- Question title: Footer not at bottom of the page
- Question URL: https://stackoverflow.com/questions/79674351/footer-not-at-bottom-of-the-page
- Question author: El Pandario
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79674432
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79674351/footer-not-at-bottom-of-the-page/79674432#79674432
- Question author: El Pandario

### Answer Markdown

I tried running your code, but it threw an error. The problem was an incorrect HTML structure. Once I fixed it, the result was correct, and the footer appeared at the bottom of the page. I believe it worked on your local environment even with the incorrect structure because the browser tried to fix the error by itself, but it ended up closing the `<div>` tags incorrectly.

The error was in the `Home` component: the closing tag for `div.relative.w-full.h-screen` was in the wrong place. It should have been before the first `<section>`, but instead, it was placed after the second `<section>`.

I marked with comments the change in the example.

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    function Home() {
      return (
        <main className="min-h-screen bg-gray-50">
          <section>
            <div className="relative w-full h-screen">
              <div className="absolute inset-0 bg-cover bg-center z-0 filter brightness-60">
                <img
                  src="https://picsum.photos/500/300"
                  alt="Background"
                  class="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="relative z-20 flex flex-col items-center justify-center h-full px-4">
                <div className="max-w-3xl text-center mb-8">
                  <h1 className="text-5xl font-bold mb-4 text-white">
                    The exchange site for vacations between trusted individuals
                  </h1>
                </div>
                <button
                  className="px-6 py-3 bg-[#6aa086] hover:bg-blue-700 rounded-md text-lg text-white"
                >
                  Get Started
                </button>
              </div>
            </div> {/* CHANGED: Added missing closing </div> */}
          </section>

          <section className="bg-white py-16 px-4 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4 text-black">Get in Touch</h2>
              <button>
                Explore Listings
              </button>
            </div>
          </section>
          
          {/* </div> */} {/* CHANGED:  Removed unnecessary </div> */}
        </main>
      );
    }

    function Footer() {
      return (
        <footer className="bg-gray-200 py-8 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Company name. All rights reserved.
        </footer>
      );
    };


    function App() {
      return (
        <div>
          <Home />
          <Footer />
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->
