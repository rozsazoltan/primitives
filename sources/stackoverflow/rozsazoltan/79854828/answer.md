# Stack Overflow Question 79854828 — Answers

- Question ID: 79854828
- Question title: CSS Grid/Flex Layout: Expandable stacked cards that should have specific height below fixed header with scrollable table content
- Question URL: https://stackoverflow.com/questions/79854828/css-grid-flex-layout-expandable-stacked-cards-that-should-have-specific-height
- Question author: Vasilije Bursac
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79854846
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79854828/css-grid-flex-layout-expandable-stacked-cards-that-should-have-specific-height/79854846#79854846
- Question author: Vasilije Bursac

### Answer Markdown

In response to the question of grid or flex, I would choose flex, since it can handle the distribution of height and width more flexibly. However, it is important that the flex container has a fixed height to distribute; it cannot divide an undefined height.

So, if I understand correctly, by default the flex children share the available space, but if you "open" one, it should fill the entire space. You mark the opened card, for example with an `opened` attribute. Then you can reference it using the `[[opened]]` arbitrary variant. You can negate this with a `not-*` variant: `not-[[opened]]:...` So you can say that every non-opened div should have `h-0`, like this: `not-[[opened]]:h-0`.

Okay, now you just need to handle the case when there isn't a single opened card. For that, you mark the flex container as a group and specify that `h-0` is only applied if the `group` contains at least one opened card: `group-has-[[opened]]:not-[[opened]]:h-0`.

I put together a minimal example that focuses on the main part of the question, namely filling space with the three cards. Different colors help distinguish them. Due to my header, I set the flex container height to `100vh - 64px`, but this is fully customizable. The key point is to have a fixed height for the flex container, which can then be inherited and distributed among the children.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const cards = document.querySelectorAll('.card');

    function openCard(index) {
      cards.forEach(card => card.removeAttribute('opened'));
      cards[index].setAttribute('opened', '');
    }

    function closeAll() {
      cards.forEach(card => card.removeAttribute('opened'));
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <!-- Controls -->
    <div class="p-4 flex gap-2">
      <button class="px-3 py-1 bg-gray-200 rounded" onclick="openCard(0)">Open Card 1</button>
      <button class="px-3 py-1 bg-gray-200 rounded" onclick="openCard(1)">Open Card 2</button>
      <button class="px-3 py-1 bg-gray-200 rounded" onclick="openCard(2)">Open Card 3</button>
      <button class="px-3 py-1 bg-red-200 rounded" onclick="closeAll()">Close all</button>
    </div>

    <!-- Flex container -->
    <div class="group flex flex-col h-[calc(100vh-64px)]">
      <div
        class="card flex-1 overflow-hidden transition-all duration-300 bg-red-300
               group-has-[[opened]]:not-[[opened]]:h-0
               group-has-[[opened]]:not-[[opened]]:flex-none">
        <div class="p-4">Card 1</div>
      </div>

      <div
        class="card flex-1 overflow-hidden transition-all duration-300 bg-green-300
               group-has-[[opened]]:not-[[opened]]:h-0
               group-has-[[opened]]:not-[[opened]]:flex-none">
        <div class="p-4">Card 2</div>
      </div>

      <div
        class="card flex-1 overflow-hidden transition-all duration-300 bg-blue-300
               group-has-[[opened]]:not-[[opened]]:h-0
               group-has-[[opened]]:not-[[opened]]:flex-none">
        <div class="p-4">Card 3</div>
      </div>
    </div>

<!-- end snippet -->
