# Stack Overflow Question 79764223 — Answers

- Question ID: 79764223
- Question title: How to show audio waveform inside the player (like Telegram voice messages) in Vue + Tailwind?
- Question URL: https://stackoverflow.com/questions/79764223/how-to-show-audio-waveform-inside-the-player-like-telegram-voice-messages-in-v
- Question author: RashidCoder
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79764229
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79764223/how-to-show-audio-waveform-inside-the-player-like-telegram-voice-messages-in-v/79764229#79764229
- Question author: RashidCoder

### Answer Markdown

> I looked into using Wavesurfer.js, but it felt too heavy for my use case.

I don't understand this. You don't need a Vue-specific library. You need a JS-specific one, and Wavesurfer.js is exactly that. Its documentation perfectly explains where to provide the parameters and which ones to use. Of course, since it's not a Vue library, you'll have to handle reactivity yourself, something like this:

* https://github.com/katspaugh/wavesurfer.js
* https://wavesurfer.xyz/docs/types/wavesurfer.WaveSurferOptions

```none
npm install --save wavesurfer.js
```

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref, onUnmounted } = Vue;

    const App = {
      setup() {
        const wavesurfer = ref(null)
        const playing = ref(false)
        const waveform = ref(null)

        const handleFileUpload = (event) => {
          const file = event.target.files[0]
          if (!file) return

          if (wavesurfer.value) wavesurfer.value.destroy()

          wavesurfer.value = WaveSurfer.create({
            container: waveform.value,
            waveColor: '#4F4A85',
            progressColor: '#383351',
            height: 80
          })

          wavesurfer.value.on('play', () => playing.value = true)
          wavesurfer.value.on('pause', () => playing.value = false)
          wavesurfer.value.on('finish', () => playing.value = false)

          wavesurfer.value.loadBlob(file)
        }

        const togglePlay = () => wavesurfer.value?.playPause()

        onUnmounted(() => wavesurfer.value?.destroy())

        return { wavesurfer, playing, waveform, handleFileUpload, togglePlay }
      },
      template: `
        <h2>Upload and Play MP3</h2>
        <input type="file" accept="audio/*" @change="handleFileUpload" />
        <div id="waveform" ref="waveform"></div>
        <button v-if="wavesurfer" @click="togglePlay">
          {{ playing ? 'Pause' : 'Play' }}
        </button>
      `
    }

    createApp(App).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
    <script src="https://unpkg.com/wavesurfer.js"></script>

    <div id="app"></div>

<!-- end snippet -->
