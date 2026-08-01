/**
 *
 * Copyright 2026- David Herron
 *
 * This file is part of @akashacms/country-flag-icons (http://akashacms.com/).
 *
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 */

import * as util from 'util';
import * as path from 'path';
import { default as fs, promises as fsp } from 'node:fs';
import akasha, {
    Configuration,
    CustomElement,
    Munger,
    PageProcessor,
    doHTMLAttribute
} from 'akasharender';
const mahabhuta = akasha.mahabhuta;
import { hasFlag, countries /*, getUnicodeFlagIcon */ } from 'country-flag-icons';

export const pluginName = "@akashacms/country-flag-icons";

// const __dirname = import.meta.dirname;

const resolvIconsPkg = import.meta.resolve('country-flag-icons/package.json');
const pathIconsPkg = path.dirname(new URL(resolvIconsPkg).pathname);
const dirIconsBase = '/vendor/country-flag-icons';

export class CountryFlagIconsPlugin extends akasha.Plugin {

    #config;

	constructor() {
		super(pluginName);
	}

    configure(config, options) {
        this.#config = config;
        this.akasha = config.akasha;
        this.options = options;
        this.options.config = config;
        config.addAssetsDir({
            src: path.join(pathIconsPkg, '3x2'),
            dest: dirIconsBase
        });
        config.addStylesheet({
            href: path.join(dirIconsBase, 'flags.css')
        });
	}

    get config() { return this[_plugin_config]; }

    hasFlag(countryCode) {
        return hasFlag(countryCode);
    }

    countries() {
        return countries();
    }

    // getUnicodeFlagIcon(countryCode) {
    //     return getUnicodeFlagIcon(countryCode);
    // }
}