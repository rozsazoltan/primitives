# Stack Overflow Question 79672785

- Question ID: 79672785
- Title: Angular project renders same primeng's timeline card components twice in Angular version 19.2.15
- URL: https://stackoverflow.com/questions/79672785/angular-project-renders-same-primengs-timeline-card-components-twice-in-angular
- Question author: WastedxBusted
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am encountering an issue where the p-card tags provided by primeng in my components html renders the same card for each timeline's event twice. In the below image it shows the timeline component being rendered right after i ng serve:
[![before modifying component's scss file](https://i.sstatic.net/FyU0wMCV.png)](https://i.sstatic.net/FyU0wMCV.png)

The image below renders my timeline component when i change anything within my scss file, even if that means taking a line of code out and putting it back in before saving the file, this however only lasts until the next ng serve:
[![after modifying component's scss file](https://i.sstatic.net/EDOyUWnZ.png)](https://i.sstatic.net/EDOyUWnZ.png)

here is my HTML code:

```
<div class="body-time">
<div class="desc"><span>Experience Timeline</span></div>
  <p-timeline
    [value]="events"
    align="alternate"
    styleClass="customized-timeline"
  >
    <!-- Timeline marker -->
    <ng-template pTemplate="marker" let-event>
      <span
        class="p-timeline-event-marker custom-marker"
        [ngStyle]="{ 'background-color': '#34D399'}">
      </span>
    </ng-template>

    <!-- Timeline content -->
    <ng-template pTemplate="content" let-event>
      <p-card
        [header]="event.status"
        [subheader]="event.startDate + ' to ' + event.endDate"
        [style]="{'background-color': event.color}"
        class="shadow-md"
      >
        <div class="space-y-4">
          <img
            *ngIf="event.image"
            [src]="event.image"
            [alt]="event.name"
            class="w-40 h-auto shadow-md rounded-md"
          />
          <div
            class="text-sm leading-relaxed text-gray-800 dark:text-gray-200"
            [innerHTML]="event.description"
          ></div>
        </div>
      </p-card>
    </ng-template>
  </p-timeline>
</div>
```

my scss code:

```
.body-time {
    background-color: #dee2e6;
}

.desc {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 25px;

    & span {
        font-family:Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
        font-size:xx-large;
    }
}

::ng-deep .p-card {
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  opacity: 0;
  transform: translateY(40px);
  animation: fadeInUp 1s ease forwards;
}

::ng-deep .p-card .space-y-4 {
  display: flex;
  flex-direction: column;
  gap: 1rem; /* or adjust spacing */
}

::ng-deep .p-timeline-event-marker::after {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 9999px;
  background-color: #ff950a;
  z-index: 10;
  border: none;
  box-shadow: 0 0 0 6px rgba(211, 134, 52, 0.2);
  animation: pulseShadow 2s infinite ease-in-out;
}

::ng-deep .p-timeline-event-connector {
  width: 3px;
  background: linear-gradient(to bottom, #CBD5E0, #2B2B33);
  border-radius: 1px;
}

::ng-deep .p-card-title {
    color: #333
}

@media (max-width: 800px) {
  ::ng-deep .p-timeline-event {
    flex-direction: column !important;
    align-items: stretch;
  }


    ::ng-deep .p-timeline-event-connector {
        position: absolute;
        top: 0;
        left: 0.5rem;
        height: 100%;
        width: 2px;
        background-color: #2B2B33;
        z-index: 1;
    }

    ::ng-deep .p-card {
        width: 100%;
    } 
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulseShadow {
  0% {
    box-shadow: 0 0 0 0 rgba(211, 134, 52, 0.5);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(211, 134, 52, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(211, 134, 52, 0);
  }
}
```

and lastly here is my typescript code:

```
import { Component } from '@angular/core';
import { TimelineModule } from 'primeng/timeline';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-timeline',
  imports: [TimelineModule, CardModule, ButtonModule, NgIf, NgStyle],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent {
  
    events = [
    {
      status: 'Studying in Carleton University',
      startDate: 'Sept 2022',
      endDate: 'Graduation Expected May 2027',
      color: '#FAFAFA',
      image: 'https://carleton.ca/brand/wp-content/uploads/brand-logo-800w-1.jpg',
      description: `
      <span> Studying Computer Science with a specialization in Artificial Intelligence and Machine Learning at Carleton University, I’ve spent the past three years immersing myself in both foundational and advanced topics.</span> 
      `
    },
    {
      status: 'Undergraduate Teaching Assistant',
      startDate: 'Jan 2025',
      endDate: 'April 2025',
      color: '#FAFAFA',
      image: 'https://carleton.ca/brand/wp-content/uploads/brand-logo-800w-1.jpg',
      description: `
      <span> Teaching assistant for Introduction to Software Engineering (COMP2404) under Dr. Darryl Hill. </span>
      `
    },
  ];
}
```

I did not change anything in my timeline.component.spec.ts at all.

When i run ng serve i get the following warning:

```
▲ [WARNING] Deprecation [plugin angular-sass]

    src/styles.scss:9:10:
      9 │   @import "tailwindcss";
        ╵           ^


  Sass @import rules are deprecated and will be removed in Dart Sass 3.0.0.
  
  More info and automated migrator: https://sass-lang.com/d/import

  The plugin "angular-sass" was triggered by this import

    angular:styles/global:styles:3:8:
      3 │ @import 'src/styles.scss';
```

when i run npm tailwind --version and npm primeng --version I get the \`10.9.2\`\`\` vrsion code output

here is my src/style.scss code:

```
@use '@angular/material' as mat;
@use 'primeicons/primeicons.css';
@layer tailwind, primeng;

@layer tailwind {
  @import "tailwindcss";
}

html {
  @include mat.theme((
    color: (
      theme-type: light,
      primary: mat.$azure-palette,
      tertiary: mat.$blue-palette,
    ),
    typography: Roboto,
    density: 0,
  ));
}body {
  margin: 0;
  padding: 0;
  background-color: #fff !important; // or your brand color
  color: #000 !important;
}

html, body { height: 100%; }
body { margin: 0; font-family: Roboto, "Helvetica Neue", sans-serif; }
```

i tried to remove the following code block from the src/style.scss to suppress the warning:

```
@layer tailwind {
  @import "tailwindcss";
}
```

The timeline component gets messed up so i dont know what exactly is going on... I am working on this project on MacOS M2 chip.
