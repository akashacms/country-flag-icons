# @akashacms/country-code-icons - Simple wrapper bringing country-code-icons to AkashaCMS 

This package makes it easy to use [country-code-icons](https://www.npmjs.com/package/country-flag-icons) in an AkashaCMS project.

That package is a collection of nice flags for countries around the world.

## Installing `@akashacms/country-code-icons`

```js
$ npm install @akashacms/country-code-icons --save
```

## Configuring an AkashaCMS project to use `@akashacms/country-code-icons`

In the AkashaCMS configuration object do:


```js
import { CountryFlagIconsPlugin } from '@akashacms/country-code-icons';

config
   //
   .use(CountryFlagIconsPlugin)
   //
   ;
```

## Using Country Flag Icons in your project

The icons are available, as SVG files, in `/vendor/country-code-icons` in your project rendering destination directory.  To include one in your HTML:

```html
<img src="/vendor/country-code-icons/CC.svg"/>
```

Replace `CC` with the standard two-letter country code.

Additional country codes are supported as described in the upstream project README: https://www.npmjs.com/package/country-flag-icons

## API

**hasFlag(countryCode: string): boolean**

Indicates whether there is a flag file for the given country code.

**countries: string[]**

Returns the list of supported country codes.
