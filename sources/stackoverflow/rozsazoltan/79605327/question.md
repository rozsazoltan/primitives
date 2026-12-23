# Stack Overflow Question 79605327

- Question ID: 79605327
- Title: Why I can't use Mixins with class expressions in TypeScript
- URL: https://stackoverflow.com/questions/79605327/why-i-cant-use-mixins-with-class-expressions-in-typescript
- Question author: Denis Kramarenko
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I was learning about **Mixins** in **JavaScript** and decided to implement them in **TypeScript**. Everything works fine when I declare classes normally, but when I assign them to variables, I encounter unexpected behavior. The Mixin methods become inaccessible on objects instantiated from a class combined with a Mixin.

I want to investigate the root cause of this issue and understand why Mixin methods become inaccessible in this scenario.
```typescript
// Mixin declaration
interface SpeechMixin {
	greetings(): string;
}
const speechMixin: SpeechMixin = {
	greetings() {
		return `Hello, my name is ${this.name}`;
	},
};

// Class expression
const User = class {
	constructor(public name: string) {}
};

Object.assign(User.prototype, speechMixin);

interface User extends SpeechMixin {}

const george = new User('George');
console.log(george.greetings()); // ERROR: Property 'greetings' does not exist on type 'User'.
```
