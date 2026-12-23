# Stack Overflow Question 79730527 — Answers

- Question ID: 79730527
- Question title: Readable cross-browser (webkit, moz) input slider styling using custom-variants
- Question URL: https://stackoverflow.com/questions/79730527/readable-cross-browser-webkit-moz-input-slider-styling-using-custom-variants
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79730528
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79730527/readable-cross-browser-webkit-moz-input-slider-styling-using-custom-variants/79730528#79730528
- Question author: rozsazoltan

### Answer Markdown

You're on the right track - using custom variants, you can make the values written as arbitrary values more readable. Not only single-line custom variants can be created, but much more complex ones as well. In this case, the styles passed to the variant need to be declared twice: once for WebKit and once for Mozilla, and these cannot be merged.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant slider-track {
      &::-webkit-slider-runnable-track {
        @slot;
      }
      &::-moz-range-track {
        @slot;
      }
    }

    @custom-variant slider-thumb {
      &::-webkit-slider-thumb {
        @slot;
      }
      &::-moz-range-thumb {
        @slot;
      }
    }
    </style>

    <input
      type="range"
      class="
        m-5 appearance-none w-[20em] h-[2em] outline-none overflow-hidden rounded

        slider-track:h-full
        slider-track:bg-slate-300 slider-track:rounded

        slider-thumb:h-full slider-thumb:w-[8px]
        slider-thumb:bg-sky-500 slider-thumb:[box-shadow:_-20em_0_0_20em_black]
      "
    />

<!-- end snippet -->

**Note**: _The example is not perfect yet, as it lacks Mozilla-specific and WebKit-specific styling._

After that, we can create additional custom variant - with consistent naming - that apply styles specifically for WebKit or Mozilla only.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant slider-track {
      &::-webkit-slider-runnable-track {
        @slot;
      }
      &::-moz-range-track {
        @slot;
      }
    }
    @custom-variant slider-track--webkit (&::-webkit-slider-runnable-track);
    @custom-variant slider-track--moz (&::-moz-range-track);

    @custom-variant slider-thumb {
      &::-webkit-slider-thumb {
        @slot;
      }
      &::-moz-range-thumb {
        @slot;
      }
    }
    @custom-variant slider-thumb--webkit (&::-webkit-slider-thumb);
    @custom-variant slider-thumb--moz (&::-moz-range-thumb);
    </style>

    <input
      type="range"
      class="
        m-5 appearance-none w-[20em] h-[2em] outline-none overflow-hidden rounded

        slider-track:h-full
        slider-track:bg-slate-300 slider-track:rounded

        slider-thumb:h-full slider-thumb:w-[8px]
        slider-thumb:bg-sky-500 slider-thumb:[box-shadow:_-20em_0_0_20em_black]

        slider-thumb--webkit:appearance-none
        slider-thumb--moz:border-0 slider-thumb--moz:rounded-none
      "
    />


<!-- end snippet -->
