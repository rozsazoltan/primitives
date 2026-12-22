# Stack Overflow Question 79609843

- Question ID: 79609843
- Title: Convert Laravel routes with params in a vue template component
- URL: https://stackoverflow.com/questions/79609843/convert-laravel-routes-with-params-in-a-vue-template-component
- Question author: paul kendal23
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am converting a php website to vue js. I am stuck on how to convert the route helpers (with params) to a vue component. I still need the routes to point to laravel routes.   

    <template>
    
    <a class="no-underline hover:underline text-black"
     href="{{ route('display.profile.index',['id'=>$data->member_id]) }}">
      {{$shortName }}
    </a>
    </template>

**Reply to @rozsazoltan's Ziggy solution below**

Rozsazoltan has helpfully given a detailed breakdown of how to use ziggy. 

**Option A.)** Install with using @routes in Blade works. However, it does not look secure.


**Option B)** Install without @routes (using JSON) is a more viable solution but i could not get it to work. 

**Vue JS components**

I am trying to implment the solution for Vue js components but confused about how to use it. 

 Rozsazoltan says i have to generate `resources/js/ziggy.js` using the following command: 

    php artisan ziggy:generate resources/js/ziggy.js

I did this. i noticed some routes on the the ziggy.js file

    const Ziggy = {"url":"http:\/\/localhost","port":null,"defaults":{},"routes":{"debugbar.openhandler":{"uri":"_debugbar\/open","methods":["GET","HEAD"]},"debugbar.clockwork":{"uri":"_debugbar\/clockwork\/{id}","methods":["GET","HEAD"],"parameters":["id"]},"debugbar.telescope":{"uri":"_debugbar\/telescope\/{id}","methods":["GET","HEAD"],"parameters":["id"]},"debugbar.assets.css":{"uri":"_debugbar\/assets\/stylesheets","methods":["GET","HEAD"]},"debugbar.assets.js":{"uri":"_debugbar\/assets\/javascript","methods":["GET","HEAD"]},"debugbar.cache.delete":{"uri":"_debugbar\/cache\/{key}\/{tags?}","methods":["DELETE"],"parameters":["key","tags"]},"debugbar.queries.explain":{"uri":"_debugbar\/queries\/explain","methods":["POST"]},"magic-login":{"uri":"magic-login\/{uid}","methods":["GET","HEAD"],"parameters":["uid"]},"pulse":{"uri":"pulse","methods":["GET","HEAD"]},"sanctum.csrf-cookie":{"uri":"sanctum\/csrf-cookie","methods":["GET","HEAD"]},"telescope":{"uri":"telescope\/{view?}","methods":["GET","HEAD"],"wheres":{"view":"(.*)"},"parameters":["view"]},"livewire.update":{"uri":"livewire\/update","methods":["POST"]},"livewire.upload-file":{"uri":"livewire\/upload-file","methods":["POST"]},"livewire.preview-file":{"uri":"livewire\/preview-file\/{filename}","methods":["GET","HEAD"],"parameters":["filename"]},"ignition.healthCheck":{"uri":"_ignition\/health-check","methods":["GET","HEAD"]},"ignition.executeSolution":{"uri":"_ignition\/execute-solution","methods":["POST"]},"ignition.updateConfig":{"uri":"_ignition\/update-config","methods":["POST"]},"static-pages.terms.conditions":{"uri":"terms-and-conditions","methods":["GET","HEAD"]},"static-pages.privacy.policy":{"uri":"privacy-policy","methods":["GET","HEAD"]},"static-pages.cookie.policy":{"uri":"cookie-policy","methods":["GET","HEAD"]},"static-pages.community.guidelines":{"uri":"community-guidelines","methods":["GET","HEAD"]},"static-pages.safety.tips":{"uri":"safety-tips","methods":["GET","HEAD"]},"static-pages.about.us":{"uri":"about-us","methods":["GET","HEAD"]},"static-pages.user.delete.data":{"uri":"delete-your-data","methods":["GET","HEAD"]},"hero.homepage.one":{"uri":"home-page-one","methods":["GET","HEAD"]},"hero.homepage.two":{"uri":"home-page-five","methods":"display.display.index":{"uri":"display","methods":["GET","HEAD"]},"display.profile.index":{"uri":"display\/profile\/{id}","methods":["GET","HEAD"],"wheres":}};
    if (typeof window !== 'undefined' && typeof window.Ziggy !== 'undefined') {
      Object.assign(Ziggy.routes, window.Ziggy.routes);
    }
    export { Ziggy };

i am however unclear where i am supposed to place this code: 

    import { route as ZiggyRoute } from 'ziggy-js'
    import { Ziggy } from './ziggy'
    
    export function route(name?, params?, absolute?, config?) {
      return ZiggyRoute(name, params, absolute, config ?? Ziggy)
    }

Also

when i tried to use this within my component it was not able to find it: 


    <a class="nav-link" :href="route('display.profile.index',{ id: member.member_id })"> {{member.member_name }}</a>
