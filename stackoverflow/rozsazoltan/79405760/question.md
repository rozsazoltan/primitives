# Stack Overflow Question 79405760

- Question ID: 79405760
- Title: Unable to install Tailwind on Rails 8 App
- URL: https://stackoverflow.com/questions/79405760/unable-to-install-tailwind-on-rails-8-app
- Question author: Nikolay Lipovtsev
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I do everything according to the official instructions from [https://tailwindcss.com/docs/installation/framework-guides/ruby-on-rails][1]:

Create your project:

    rails new test_app
    cd my-project

Install Tailwind CSS:

    ./bin/bundle add tailwindcss-ruby
    ./bin/bundle add tailwindcss-rails
    ./bin/rails tailwindcss:install

Import Tailwind CSS to application.tailwind.css:

    @import "tailwindcss";
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    
    /*
    
    @layer components {
      .btn-primary {
        @apply py-2 px-4 bg-blue-200;
      }
    }
    
    */

Generate Pages Controller:

    rails g controller pages home

Start your build process:

    ./bin/dev

 
Google Chrome reports that it cannot find CSS:
> GET http://127.0.0.1:3000/assets/tailwindcss net::ERR_ABORTED 404 (Not Found)

[![enter image description here][2]][2]

[![enter image description here][3]][3]

Gemfile:

    source "https://rubygems.org"
    
    # Bundle edge Rails instead: gem "rails", github: "rails/rails", branch: "main"
    gem "rails", "~> 8.0.1"
    # The modern asset pipeline for Rails [https://github.com/rails/propshaft]
    gem "propshaft"
    # Use sqlite3 as the database for Active Record
    gem "sqlite3", ">= 2.1"
    # Use the Puma web server [https://github.com/puma/puma]
    gem "puma", ">= 5.0"
    # Use JavaScript with ESM import maps [https://github.com/rails/importmap-rails]
    gem "importmap-rails"
    # Hotwire's SPA-like page accelerator [https://turbo.hotwired.dev]
    gem "turbo-rails"
    # Hotwire's modest JavaScript framework [https://stimulus.hotwired.dev]
    gem "stimulus-rails"
    # Build JSON APIs with ease [https://github.com/rails/jbuilder]
    gem "jbuilder"
    
    # Use Active Model has_secure_password [https://guides.rubyonrails.org/active_model_basics.html#securepassword]
    # gem "bcrypt", "~> 3.1.7"
    
    # Windows does not include zoneinfo files, so bundle the tzinfo-data gem
    gem "tzinfo-data", platforms: %i[ windows jruby ]
    
    # Use the database-backed adapters for Rails.cache, Active Job, and Action Cable
    gem "solid_cache"
    gem "solid_queue"
    gem "solid_cable"
    
    # Reduces boot times through caching; required in config/boot.rb
    gem "bootsnap", require: false
    
    # Deploy this application anywhere as a Docker container [https://kamal-deploy.org]
    gem "kamal", require: false
    
    # Add HTTP asset caching/compression and X-Sendfile acceleration to Puma [https://github.com/basecamp/thruster/]
    gem "thruster", require: false
    
    # Use Active Storage variants [https://guides.rubyonrails.org/active_storage_overview.html#transforming-images]
    # gem "image_processing", "~> 1.2"
    
    group :development, :test do
      # See https://guides.rubyonrails.org/debugging_rails_applications.html#debugging-with-the-debug-gem
      gem "debug", platforms: %i[ mri windows ], require: "debug/prelude"
    
      # Static analysis for security vulnerabilities [https://brakemanscanner.org/]
      gem "brakeman", require: false
    
      # Omakase Ruby styling [https://github.com/rails/rubocop-rails-omakase/]
      gem "rubocop-rails-omakase", require: false
    end
    
    group :development do
      # Use console on exceptions pages [https://github.com/rails/web-console]
      gem "web-console"
    end
    
    group :test do
      # Use system testing [https://guides.rubyonrails.org/testing.html#system-testing]
      gem "capybara"
      gem "selenium-webdriver"
    end
    
    gem "tailwindcss-ruby", "~> 4.0"
    
    gem "tailwindcss-rails", "~> 3.3"

  [1]: https://tailwindcss.com/docs/installation/framework-guides/ruby-on-rails
  [2]: https://i.sstatic.net/TpfHQLoJ.png
  [3]: https://i.sstatic.net/pzBxHjmf.png
