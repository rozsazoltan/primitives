# Stack Overflow Question 79773856

- Question ID: 79773856
- Title: Auto min width with max width limit in tailwindcss
- URL: https://stackoverflow.com/questions/79773856/auto-min-width-with-max-width-limit-in-tailwindcss
- Question author: Fonty
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm looking to create an item using tailwind where the width of the div automatically scales to the content up to a maximum size, after which it does text-wrapping. I can get this working in css, but not tailwind:

```typescript
import { useRef, useEffect, useState, type ReactNode } from "react";

type Placement = "left" | "right" | "top" | "bottom";

interface Props {
  children: ReactNode;
  title?: string;
  placement?: Placement;
  maxWidth?: number; // in pixels
  className?: string;
}

export default function Tooltip({
  children,
  title,
  placement = "right",
  maxWidth = 250,
  className,
}: Props) {
  const bubbleRef = useRef<HTMLDivElement>(null);

  if (!title) return <>{children}</>;

  return (
    <div className={`relative inline-block ${className ?? ""}`}>
      {children}
      
      <div
        ref={bubbleRef}
        style={{
          position: "absolute",
          top: "100%",
          left: "50%",
          transform: "translateX(-50%)",
          marginTop: "8px",
          backgroundColor: "#333",
          color: "#fff",
          padding: "6px 10px",
          borderRadius: "4px",
          fontSize: "14px",
          whiteSpace: "normal",
          wordBreak: "break-word",
          maxWidth: `${maxWidth}px`,
          width: "max-content",
        }}
      >
        
        {title}
      </div>
    </div>
  );
}
```
Note I'm aware of other layout issues here - I've pulled those out to focus purely on fixing the width issue. But is there a way to do the same thing in tailwind?

Whenever I try to implement it in tailwind it results in a very narrow and tall tooltip that wraps on every other word or it fails to wraps and exceeds the max width.
