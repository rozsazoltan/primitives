# Stack Overflow Question 79589675

- Question ID: 79589675
- Title: Tailwind CSS 4.2.2 not working with Ruby on Rails 8.0.2 on old mac
- URL: https://stackoverflow.com/questions/79589675/tailwind-css-4-2-2-not-working-with-ruby-on-rails-8-0-2-on-old-mac
- Question author: user30356383
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an older mac running Mac OS Catalina 10.15. Installed ruby on rails 8.0.2 just fine, created a test app, confirmed it worked when I spun it up on the rails server (bin/rails server). 

I wanted to add tailwind CSS so I ran:
```
./bin/bundle add tailwindcss-rails
then
./bin/rails tailwindcss:install
```
When I run bin/dev I get the following error:
```
17:04:43 css.1  | dyld: Symbol not found: ___ulock_wait2
17:04:43 css.1  |   Referenced from: /Users/Austin/.rbenv/versions/3.3.5/lib/ruby/gems/3.3.0/gems/tailwindcss-ruby-4.1.4-x86_64-darwin/exe/x86_64-darwin/tailwindcss (which was built for Mac OS X 13.0)
17:04:43 css.1  |   Expected in: /usr/lib/libSystem.B.dylib
17:04:43 css.1  | 
17:04:43 css.1  | exited with code 0
17:04:43 system | sending SIGTERM to all processes
17:04:43 web.1  | - Gracefully stopping, waiting for requests to finish
17:04:43 web.1  | Exiting
```
I noticed Mac OS X 13.0 in the error, my computer is a late-2012 model mac, running Catalina and can't upgrade anymore. Is there another solution beside upgrading to a new computer? 

  

I tried editing the gemfile for tailwind to an earlier version, 3.0, but it threw errors:
```
17:34:27 web.1  | /Users/.rbenv/versions/3.3.5/lib/ruby/site_ruby/3.3.0/bundler/resolver.rb:348:in `raise_not_found!': Could not find gem 'tailwindcss-rails (~> 3.0)' in locally installed gems. (Bundler::GemNotFound)
```
