# Stack Overflow Question 79487838 — Answers

- Question ID: 79487838
- Question title: What am I doing wrong in my Tailwind timeline where my even items are not displaying over the line correctly?
- Question URL: https://stackoverflow.com/questions/79487838/what-am-i-doing-wrong-in-my-tailwind-timeline-where-my-even-items-are-not-displa
- Question author: GʀᴜᴍᴘʏCᴀᴛ
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79488598
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79487838/what-am-i-doing-wrong-in-my-tailwind-timeline-where-my-even-items-are-not-displa/79488598#79488598
- Question author: GʀᴜᴍᴘʏCᴀᴛ

### Answer Markdown

### Illustrate problem

<!-- begin snippet: js hide: true console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function TimelineExperiement() {
      const timeline = [
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Monday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Tuesday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Wednesday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Thursday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
      ];

      return (
        <section id="process" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Timeline</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Landjaeger alcatra shankle, buffalo cupim kielbasa short ribs
                burgdoggen.
              </p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-red-200 transform -translate-x-1/2" />
              <div className="space-y-12 relative">
                {timeline.map((tl, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row items-center"
                  >
                    <div
                      className={`md:w-1/2 ${
                        index % 2 === 0
                          ? "md:pr-12 md:text-right"
                          : "md:order-2 md:pl-12 "
                      }`}
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {tl.title}
                      </h3>
                      <p className="text-gray-600">{tl.description}</p>
                    </div>

                    <div
                      className={`my-4 md:my-0 z-10 bg-white rounded-full p-4 shadow-md`}
                    >
                      {tl.icon}
                    </div>

                    <div
                      className={`md:w-1/2 ${
                        index % 2 === 0 ? "md:order-2" : "md:text-right"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<TimelineExperiement />);


<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

    <div id="root"></div>

<!-- end snippet -->

### Solution

Actually, you have 3 child elements. The issue arises in the equation because you incorrectly placed the text on `order-2`.

Always place the icon on `order-2`. Place the empty div and the text div properly on `order-1` or `order-3`.

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function TimelineExperiement() {
      const timeline = [
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Monday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Tuesday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Wednesday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Thursday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
      ];

      return (
        <section id="process" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Timeline</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Landjaeger alcatra shankle, buffalo cupim kielbasa short ribs
                burgdoggen.
              </p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-red-200 transform -translate-x-1/2" />
              <div className="space-y-12 relative">
                {timeline.map((tl, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row items-center"
                  >
                    {/* TEXT - 1. order-1; 2. order-3 */}
                    <div
                      className={`md:w-1/2 ${
                        index % 2 === 0
                          ? "md:pr-12 md:text-right"
                          : "md:order-3 md:pl-12 "
                      }`}
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {tl.title}
                      </h3>
                      <p className="text-gray-600">{tl.description}</p>
                    </div>

                    {/* ICON - order 2 */}
                    <div
                      className={`my-4 md:my-0 z-10 bg-white rounded-full p-4 shadow-md md:order-2`}
                    >
                      {tl.icon}
                    </div>

                    {/* EMPTY - 1. order-3; 2. order-1 */}
                    <div
                      className={`md:w-1/2 ${
                        index % 2 === 0 ? "md:order-3" : "md:order-1 md:text-right"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<TimelineExperiement />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

    <div id="root"></div>

<!-- end snippet -->

## Answer 2 of 2

- Answer ID: 79488868
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79487838/what-am-i-doing-wrong-in-my-tailwind-timeline-where-my-even-items-are-not-displa/79488868#79488868
- Question author: GʀᴜᴍᴘʏCᴀᴛ

### Answer Markdown

As an alternative solution, swapping the `md:flex-row` and `md:flex-row-reverse` classes could be perfect instead of adjusting the order.

* [Flex Direction](https://v3.tailwindcss.com/docs/flex-direction) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function TimelineExperiement() {
      const timeline = [
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Monday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Tuesday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Wednesday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
        {
          icon: <div className="h-10 w-10 text-red-600" />,
          title: "Thursday",
          description:
            "Bacon ipsum dolor amet shankle bresaola venison corned beef frankfurter short ribs pastrami pancetta porchetta tri-tip sausage fatback pork loin rump.",
        },
      ];

      return (
        <section id="process" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Timeline</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Landjaeger alcatra shankle, buffalo cupim kielbasa short ribs
                burgdoggen.
              </p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-red-200 transform -translate-x-1/2" />
              <div className="space-y-12 relative">
                {timeline.map((tl, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center ${
                        /* HERE */
                        index % 2 === 0
                          ? "md:flex-row"
                          : "md:flex-row-reverse"
                      }`}
                  >
                    {/* TEXT */}
                    <div
                      className={`md:w-1/2 ${
                        index % 2 === 0
                          ? "md:pr-12 md:text-right"
                          : "md:pl-12"
                      }`}
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {tl.title}
                      </h3>
                      <p className="text-gray-600">{tl.description}</p>
                    </div>

                    {/* ICON */}
                    <div
                      className={`my-4 md:my-0 z-10 bg-white rounded-full p-4 shadow-md`}
                    >
                      {tl.icon}
                    </div>

                    {/* EMPTY */}
                    <div
                      className={`md:w-1/2 ${
                        index % 2 === 0 ? "" : "md:text-right"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<TimelineExperiement />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

    <div id="root"></div>

<!-- end snippet -->
