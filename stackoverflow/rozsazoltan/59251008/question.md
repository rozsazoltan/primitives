# Stack Overflow Question 59251008

- Question ID: 59251008
- Title: configure: error: Package requirements (oniguruma) were not met
- URL: https://stackoverflow.com/questions/59251008/configure-error-package-requirements-oniguruma-were-not-met
- Question author: Amy Murphy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When I try to create a docker image from a dockerfile for Laravel application I get this error:    

> checking for oniguruma... no
>     configure: error: Package requirements (oniguruma) were not met:
>     
>     No package 'oniguruma' found
>     
>     Consider adjusting the PKG_CONFIG_PATH environment variable if you
>     installed software in a non-standard prefix.
>     
>     Alternatively, you may set the environment variables ONIG_CFLAGS
>     and ONIG_LIBS to avoid the need to call pkg-config.
>     See the pkg-config man page for more details.
>    The command '**/bin/sh -c docker-php-ext-install pdo mbstring**' returned a non-zero code: 1


Here is my Dockerfile:

    FROM php:7
    RUN apt-get update -y && apt-get install -y openssl zip unzip git
    RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer
    RUN docker-php-ext-install pdo mbstring
    WORKDIR /app
    COPY app /app # this copies all the app files to a folder called `app`
    RUN composer install
    
    CMD php artisan serve --host=0.0.0.0 --port=8000
    EXPOSE 8000

and the docker command to build the Dockerfile

    sudo docker build -t test .
