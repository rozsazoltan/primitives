# Stack Overflow Question 79220958

- Question ID: 79220958
- Title: Tailwind removes dynamically generated classes when using utilities like cn and custom prefixes
- URL: https://stackoverflow.com/questions/79220958/tailwind-removes-dynamically-generated-classes-when-using-utilities-like-cn-and
- Question author: Misha Nesteruk
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind CSS in my project, and I have a utility function cn for conditional class names and a withPrefix plugin to dynamically generate class prefixes. Here's a snippet of my code:
```import { cn } from "@/modules/shared/lib/utils";
import { withPrefix } from "../../plugins/with-prefix";

const TestPage = () => {
  return (
    <div
      className={cn("text-black", withPrefix("[&_p]:", "bg-red-200 absolute"))}
    >
      Test Page
      <p>asdf</p>
      <span>asdf</span>
      <p>asdflasdf</p>
    </div>
  );
};
export default TestPage;
```
The withPrefix function dynamically generates classes like [&_p]:bg-red-200 and [&_p]:absolute. However, Tailwind's purge mechanism (or JIT mode) removes these dynamically generated classes because it doesn't see them in the source files.

I've tried adding the classes to the safelist in the Tailwind configuration, but since these classes are dynamically generated, I can't know all the possible combinations in advance.

How can I make Tailwind retain these dynamically generated classes? Is there a better way to handle this use case? Any help would be greatly appreciated!
