# @akashacms/country-code-icons - Simple wrapper bringing country-code-icons to AkashaCMS 

This package makes it easy to use [country-flag-icons](https://www.npmjs.com/package/country-flag-icons) in an AkashaCMS project.

That package is a collection of nice flags for countries around the world.

## Installing `@akashacms/country-flag-icons`

```js
$ npm install @akashacms/country-flag-icons --save
```

## Configuring an AkashaCMS project to use `@akashacms/country-flag-icons`

In the AkashaCMS configuration object do:


```js
import { CountryFlagIconsPlugin } from '@akashacms/country-flag-icons';

config
   //
   .use(CountryFlagIconsPlugin)
   //
   ;
```

## Using Country Flag Icons in your project

The icons are available, as SVG files, in `/vendor/country-flag-icons` in your project rendering destination directory.  To include one in your HTML:

```html
<img src="/vendor/country-flag-icons/CC.svg"/>
```

Replace `CC` with the standard two-letter country code.

Additional country codes are supported as described in the upstream project README: https://www.npmjs.com/package/country-flag-icons

## API

**hasFlag(countryCode: string): boolean**

Indicates whether there is a flag file for the given country code.

**countries: string[]**

Returns the list of supported country codes.
