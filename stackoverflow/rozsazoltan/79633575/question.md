# Stack Overflow Question 79633575

- Question ID: 79633575
- Title: How to make image scale to fit its container in TailwindCSS and ShadCN Dialog?
- URL: https://stackoverflow.com/questions/79633575/how-to-make-image-scale-to-fit-its-container-in-tailwindcss-and-shadcn-dialog
- Question author: francosang
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The image gets outside its parent bounds.
```tsx
export function Dialog() {
    const src = 'https://placehold.co/1080x1920';
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className='flex max-h-[60%] min-h-[60%] max-w-[60%] min-w-[60%] flex-col bg-white'>
                <div className='flex grow gap-6'>
                    {/* Left column */}
                    <div className='flex flex-1 justify-center overflow-hidden rounded-lg bg-gray-200'>
                        {src && <img className='max-h-full max-w-full rounded-lg' src={src} />}
                    </div>

                    {/* Right Column */}
                    <div className='flex-1 space-y-4'>
                        <div className='text-xl font-semibold'>Title</div>
                        Some content
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
```
How can I make sure it scales to fit its container while preserving aspect ratio?

I tried using different combinations of object-contain, percentages (`h-[80%]`), and fractions (`h-3/4`) but I didn't manage to accomplish it.

---

**Update 1**: The whole thing is wrapped in a shadcn Dialog, could that be the problem?

---

**Update 2**: I made it work with the suggestion from @rozsazoltan and using `!max-w-fit` in the DialogContainer (idea from here: https://stackoverflow.com/questions/78416267/how-to-change-the-size-of-a-shadcn-dialog-component) 
