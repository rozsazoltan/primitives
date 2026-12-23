# Stack Overflow Question 59251008 — Answers

- Question ID: 59251008
- Question title: configure: error: Package requirements (oniguruma) were not met
- Question URL: https://stackoverflow.com/questions/59251008/configure-error-package-requirements-oniguruma-were-not-met
- Question author: Amy Murphy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79443157
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/59251008/configure-error-package-requirements-oniguruma-were-not-met/79443157#79443157
- Question author: Amy Murphy

### Answer Markdown

After installing PHP by any method, if you want to install `mbstring` as well, you will encounter the following error message due to the absence of the `oniguruma` (and `oniguruma-devel`) package:

> checking for oniguruma... no configure: error: Package requirements
> (oniguruma) were not met:
> 
> Package 'oniguruma', required by 'virtual:world', not found
> 
> Consider adjusting the PKG_CONFIG_PATH environment variable if you
> installed software in a non-standard prefix.
> 
> Alternatively, you may set the environment variables ONIG_CFLAGS and
> ONIG_LIBS to avoid the need to call pkg-config. See the pkg-config man
> page for more details.

### What causes the error?

Although I don't have control over the PHP installation method by default, it's good to know the cause of the error:

> Oniguruma is necessary for the regular expression functions with multibyte character support.

* [Multibyte String (`mbstring`) installation](https://www.php.net/manual/en/mbstring.installation.php) - PHP Manual

What made it harder for me to move forward with the problem was that on CentOS systems, not only the `oniguruma` package but also the `oniguruma-devel` package was required. The interpretation of the error itself also took some time, as this was the only question on the topic, which misdirected the reader towards Docker and Laravel, even though the error clearly occurs due to the installation dependency of the PHP `mbstring` package.

I'll leave the installation commands here for other systems as well. I used the following source for the installation commands:
* [`kkos/oniguruma`: Linux Distributon Packages](https://github.com/kkos/oniguruma?tab=readme-ov-file#case-1-linux-distribution-packages) - GitHub Repository

### Solution for RHEL and CentOS systems

Installing the `oniguruma` package alone was not the solution.
```none
dnf install -y oniguruma
```

The `oniguruma-devel` package is also required. For CentOS systems, it can be accessed from the EPEL Repository:
```none
dnf install -y epel-release
dnf config-manager --set-enabled crb
dnf install -y oniguruma oniguruma-devel
```
* [How to install EPEL on RHEL and CentOS Stream](https://www.redhat.com/en/blog/install-epel-linux) - RedHat Blog

### Solution for Debian-based and Ubuntu systems

```
apt install libonig5
```

### Solution for Arch systems

```
pacman -S oniguruma
```

### Solution for openSUSE systems

```
zypper install oniguruma
```
