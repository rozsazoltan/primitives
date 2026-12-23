# Stack Overflow Question 78992932

- Question ID: 78992932
- Title: React sticky header flickers on scroll - IntersectionObserver and CSS issues
- URL: https://stackoverflow.com/questions/78992932/react-sticky-header-flickers-on-scroll-intersectionobserver-and-css-issues
- Question author: shiro
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm implementing a sticky header in a React application(carbon is the framework in use). The header is supposed to be sticky and have a border bottom when a user scrolls up so that they have context of what they are viewing, and when they scroll down to the original page display, the header should not be sticky and should not have a border bottom. I am using the Intersection Observer API, but I'm experiencing a flickering issue when scrolling. I am using IntersectionObserver to detect when the header should become sticky by applying CSS classes based on the sticky state using a debounced state update to prevent rapid changes.

Any recommendations or advise on how i can achieve the expected behaviour will be appreciated. [Here (drive.google.com)](https://drive.google.com/file/d/1_jqXTFCD38jV5tI6Kl7uAn55JJ6Z9hIB/view?usp=sharing) is the video with the behaviour.

[Reproduction (codesnadbox.io)](https://codesandbox.io/p/live/64aeba5f-2c20-4b6a-ba12-6e8103584961)

```js
const [showStickyHeader, setShowStickyHeader] = useState(false);
const observer = useRef(null);
const debouncedSetShowStickyHeader = useRef(
  debounce((value) => setShowStickyHeader(value), 50)
).current;

const stickyMenuHeaderRef = useCallback(
  (node) => {
    if (observer.current) {
      observer.current.disconnect();
    }

    if (node) {
      observer.current = new IntersectionObserver(
        ([entry]) => {
          const shouldStick = entry.intersectionRatio < 0.95;
          debouncedSetShowStickyHeader(shouldStick);
        },
        {
          threshold: [0, 0.95, 1],
          rootMargin: '0px 0px -5px 0px',
        }
      );
      observer.current.observe(node);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
      debouncedSetShowStickyHeader.cancel();
    };
  },
  [debouncedSetShowStickyHeader]
);
```

```css
.resultsHeader {
  padding: var(--spacing-03) 0;
  z-index: 10;
  background-color: var(--openmrs-background-grey);
  top: var(--spacing-09);
  display: flex;
}

.stickyResultsHeader {
  padding: var(--spacing-03) 0;
  z-index: 10;
  background-color: var(--openmrs-background-grey);
  top: var(--spacing-09);
  display: flex;
  position: sticky;
  border-bottom: 1px solid #e1e1e1e1;
}
```
