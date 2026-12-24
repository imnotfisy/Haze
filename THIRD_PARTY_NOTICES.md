# Third party notices

Haze includes Node.js, Rust crates and npm packages used by its Windows build and interface. Each dependency remains under its own licence. Package licence texts found in the local package caches are copied into `third-party-licenses/`. The Steam, Epic Games, GOG, Ubisoft, EA, Xbox and Battle.net icon attribution is in `ui-src/public/store-logos/ATTRIBUTION.txt`.

The inventory includes target-resolved Rust build dependencies as a conservative record. It can therefore list crates that are not present in the final executable. Confirm the final shipped dependency graph during each release.

| Ecosystem | Package | Version | Declared licence | Included text |
|---|---|---:|---|---|
| npm | @esbuild/win32-x64 | 0.25.12 | MIT | npm-esbuild-LICENSE.md |
| npm | @jridgewell/gen-mapping | 0.3.13 | MIT | npm-gen-mapping-LICENSE |
| npm | @jridgewell/remapping | 2.3.5 | MIT | npm-remapping-LICENSE |
| npm | @jridgewell/resolve-uri | 3.1.2 | MIT | npm-resolve-uri-LICENSE |
| npm | @jridgewell/sourcemap-codec | 1.6.0 | MIT | npm-sourcemap-codec-LICENSE |
| npm | @jridgewell/trace-mapping | 0.3.31 | MIT | npm-trace-mapping-LICENSE |
| npm | @rollup/rollup-win32-x64-gnu | 4.66.0 | MIT | npm-rollup-LICENSE.md |
| npm | @rollup/rollup-win32-x64-msvc | 4.66.0 | MIT | npm-rollup-LICENSE.md |
| npm | @sveltejs/acorn-typescript | 1.0.13 | MIT | npm-acorn-typescript-LICENSE.md |
| npm | @sveltejs/vite-plugin-svelte | 5.1.1 | MIT | npm-vite-plugin-svelte-LICENSE |
| npm | @sveltejs/vite-plugin-svelte-inspector | 4.0.1 | MIT | npm-vite-plugin-svelte-inspector-LICENSE |
| npm | @types/estree | 1.0.10 | MIT | npm-estree-LICENSE |
| npm | acorn | 8.19.0 | MIT | npm-acorn-LICENSE |
| npm | aria-query | 5.3.1 | Apache-2.0 | npm-aria-query-LICENSE |
| npm | autoprefixer | 10.7.1 | MIT | npm-autoprefixer-LICENSE |
| npm | axobject-query | 4.1.0 | Apache-2.0 | npm-axobject-query-LICENSE |
| npm | baseline-browser-mapping | 2.11.46 | Apache-2.0 | npm-baseline-browser-mapping-LICENSE.txt |
| npm | browserslist | 4.30.0 | MIT | npm-browserslist-LICENSE |
| npm | caniuse-lite | 1.0.30001835 | CC-BY-4.0 | npm-caniuse-lite-LICENSE |
| npm | clsx | 2.1.1 | MIT | npm-clsx-license |
| npm | debug | 4.4.3 | MIT | npm-debug-LICENSE |
| npm | deepmerge | 4.3.1 | MIT | npm-deepmerge-license.txt |
| npm | devalue | 5.9.4 | MIT | npm-devalue-LICENSE |
| npm | electron-to-chromium | 1.5.514 | ISC | npm-electron-to-chromium-LICENSE |
| npm | esbuild | 0.25.12 | MIT | npm-esbuild-LICENSE.md |
| npm | escalade | 3.2.0 | MIT | npm-escalade-license |
| npm | esm-env | 1.2.2 | MIT | npm-esm-env-LICENSE |
| npm | esrap | 2.4.0 | MIT | npm-esrap-LICENSE |
| npm | fdir | 6.5.0 | MIT | npm-fdir-LICENSE |
| npm | fraction.js | 5.3.4 | MIT | npm-fraction.js-LICENSE |
| npm | is-reference | 3.0.3 | MIT | MIT-standard-text.txt (build tool, author Rich Harris) |
| npm | kleur | 4.1.5 | MIT | npm-kleur-license |
| npm | locate-character | 3.0.0 | MIT | MIT-standard-text.txt (build tool, author Rich Harris) |
| npm | magic-string | 0.30.21 | MIT | npm-magic-string-LICENSE |
| npm | ms | 2.1.3 | MIT | npm-ms-license.md |
| npm | nanoid | 3.3.20 | MIT | npm-nanoid-LICENSE |
| npm | node-releases | 2.0.70 | MIT | npm-node-releases-LICENSE |
| npm | picocolors | 1.1.1 | ISC | npm-picocolors-LICENSE |
| npm | picomatch | 4.0.7 | MIT | npm-picomatch-LICENSE |
| npm | postcss | 8.5.35 | MIT | npm-postcss-LICENSE |
| npm | postcss-value-parser | 4.2.0 | MIT | npm-postcss-value-parser-LICENSE |
| npm | rollup | 4.66.0 | MIT | npm-rollup-LICENSE.md |
| npm | rollup/node_modules/@types/estree | 1.0.9 | MIT | npm-estree-LICENSE |
| npm | source-map-js | 1.3.0 | BSD-3-Clause | npm-source-map-js-LICENSE |
| npm | svelte | 5.57.3 | MIT | npm-svelte-LICENSE.md |
| npm | tinyglobby | 0.2.17 | MIT | npm-tinyglobby-LICENSE |
| npm | update-browserslist-db | 1.4.0 | MIT | npm-update-browserslist-db-LICENSE |
| npm | vite | 6.4.6 | MIT | npm-vite-LICENSE.md |
| npm | vitefu | 1.1.3 | MIT | npm-vitefu-LICENSE |
| npm | zimmerframe | 1.1.5 | MIT | npm-zimmerframe-LICENSE |
| cargo | adler2 | 2.0.1 | 0BSD OR MIT OR Apache-2.0 | cargo-adler2-2.0.1-LICENSE-0BSD, cargo-adler2-2.0.1-LICENSE-APACHE, cargo-adler2-2.0.1-LICENSE-MIT |
| cargo | aho-corasick | 1.1.5 | Unlicense OR MIT | cargo-aho-corasick-1.1.5-COPYING, cargo-aho-corasick-1.1.5-LICENSE-MIT |
| cargo | alloc-no-stdlib | 3.0.0 | BSD-3-Clause | cargo-alloc-no-stdlib-3.0.0-LICENSE |
| cargo | alloc-stdlib | 0.3.0 | BSD-3-Clause | upstream-alloc-stdlib-LICENSE.txt |
| cargo | anyhow | 1.0.104 | MIT OR Apache-2.0 | cargo-anyhow-1.0.104-LICENSE-APACHE, cargo-anyhow-1.0.104-LICENSE-MIT |
| cargo | auto-launch | 0.6.0 | MIT | cargo-auto-launch-0.6.0-LICENSE |
| cargo | autocfg | 1.5.1 | Apache-2.0 OR MIT | cargo-autocfg-1.5.1-LICENSE-APACHE, cargo-autocfg-1.5.1-LICENSE-MIT |
| cargo | base64 | 0.22.1 | MIT OR Apache-2.0 | cargo-base64-0.22.1-LICENSE-APACHE, cargo-base64-0.22.1-LICENSE-MIT |
| cargo | base64 | 0.23.1 | MIT OR Apache-2.0 | cargo-base64-0.23.1-LICENSE-APACHE, cargo-base64-0.23.1-LICENSE-MIT |
| cargo | bit-set | 0.8.0 | Apache-2.0 OR MIT | cargo-bit-set-0.8.0-LICENSE-APACHE, cargo-bit-set-0.8.0-LICENSE-MIT |
| cargo | bit-vec | 0.8.0 | Apache-2.0 OR MIT | cargo-bit-vec-0.8.0-LICENSE-APACHE, cargo-bit-vec-0.8.0-LICENSE-MIT |
| cargo | bitflags | 1.3.2 | MIT/Apache-2.0 | cargo-bitflags-1.3.2-LICENSE-APACHE, cargo-bitflags-1.3.2-LICENSE-MIT |
| cargo | bitflags | 2.13.2 | MIT OR Apache-2.0 | cargo-bitflags-2.13.2-LICENSE-APACHE, cargo-bitflags-2.13.2-LICENSE-MIT |
| cargo | block-buffer | 0.10.4 | MIT OR Apache-2.0 | cargo-block-buffer-0.10.4-LICENSE-APACHE, cargo-block-buffer-0.10.4-LICENSE-MIT |
| cargo | brotli | 9.1.1 | BSD-3-Clause AND MIT | cargo-brotli-9.1.1-LICENSE.BSD-3-Clause, cargo-brotli-9.1.1-LICENSE.MIT |
| cargo | brotli-decompressor | 6.2.0 | BSD-3-Clause/MIT | cargo-brotli-decompressor-6.2.0-LICENSE |
| cargo | bs58 | 0.5.1 | MIT/Apache-2.0 | cargo-bs58-0.5.1-LICENSE-APACHE, cargo-bs58-0.5.1-LICENSE-MIT |
| cargo | bytemuck | 1.25.2 | Zlib OR Apache-2.0 OR MIT | cargo-bytemuck-1.25.2-LICENSE-APACHE, cargo-bytemuck-1.25.2-LICENSE-MIT, cargo-bytemuck-1.25.2-LICENSE-ZLIB |
| cargo | byteorder | 1.5.0 | Unlicense OR MIT | cargo-byteorder-1.5.0-COPYING, cargo-byteorder-1.5.0-LICENSE-MIT |
| cargo | byteorder-lite | 0.1.0 | Unlicense OR MIT | cargo-byteorder-lite-0.1.0-LICENSE-MIT |
| cargo | bytes | 1.12.1 | MIT | cargo-bytes-1.12.1-LICENSE |
| cargo | camino | 1.2.6 | MIT OR Apache-2.0 | cargo-camino-1.2.6-LICENSE-APACHE, cargo-camino-1.2.6-LICENSE-MIT |
| cargo | cargo-platform | 0.1.9 | MIT OR Apache-2.0 | cargo-cargo-platform-0.1.9-LICENSE-APACHE, cargo-cargo-platform-0.1.9-LICENSE-MIT |
| cargo | cargo_metadata | 0.19.2 | MIT | cargo-cargo_metadata-0.19.2-LICENSE-MIT |
| cargo | cargo_toml | 1.0.1 | Apache-2.0 OR MIT | cargo-cargo_toml-1.0.1-LICENSE |
| cargo | cc | 1.10.0 | MIT OR Apache-2.0 | cargo-cc-1.10.0-LICENSE-APACHE, cargo-cc-1.10.0-LICENSE-MIT |
| cargo | cfb | 0.14.0 | MIT | cargo-cfb-0.14.0-LICENSE |
| cargo | cfg-if | 1.0.5 | MIT OR Apache-2.0 | cargo-cfg-if-1.0.5-LICENSE-APACHE, cargo-cfg-if-1.0.5-LICENSE-MIT |
| cargo | chacha20 | 0.10.2 | MIT OR Apache-2.0 | cargo-chacha20-0.10.2-LICENSE-APACHE, cargo-chacha20-0.10.2-LICENSE-MIT |
| cargo | chrono | 0.4.45 | MIT OR Apache-2.0 | cargo-chrono-0.4.45-LICENSE.txt |
| cargo | cookie | 0.18.4 | MIT OR Apache-2.0 | cargo-cookie-0.18.4-LICENSE-APACHE, cargo-cookie-0.18.4-LICENSE-MIT |
| cargo | cpufeatures | 0.2.17 | MIT OR Apache-2.0 | cargo-cpufeatures-0.2.17-LICENSE-APACHE, cargo-cpufeatures-0.2.17-LICENSE-MIT |
| cargo | cpufeatures | 0.3.1 | MIT OR Apache-2.0 | cargo-cpufeatures-0.3.1-LICENSE-APACHE, cargo-cpufeatures-0.3.1-LICENSE-MIT |
| cargo | crc32fast | 1.5.3 | MIT OR Apache-2.0 | cargo-crc32fast-1.5.3-LICENSE-APACHE, cargo-crc32fast-1.5.3-LICENSE-MIT |
| cargo | crossbeam-channel | 0.5.17 | MIT OR Apache-2.0 | cargo-crossbeam-channel-0.5.17-LICENSE-APACHE, cargo-crossbeam-channel-0.5.17-LICENSE-MIT, cargo-crossbeam-channel-0.5.17-LICENSE-THIRD-PARTY |
| cargo | crossbeam-utils | 0.8.23 | MIT OR Apache-2.0 | cargo-crossbeam-utils-0.8.23-LICENSE-APACHE, cargo-crossbeam-utils-0.8.23-LICENSE-MIT |
| cargo | crypto-common | 0.1.7 | MIT OR Apache-2.0 | cargo-crypto-common-0.1.7-LICENSE-APACHE, cargo-crypto-common-0.1.7-LICENSE-MIT |
| cargo | cssparser | 0.37.0 | MPL-2.0 | cargo-cssparser-0.37.0-LICENSE |
| cargo | cssparser-macros | 0.7.1 | MPL-2.0 | cargo-cssparser-macros-0.7.1-LICENSE |
| cargo | ctor | 1.0.13 | Apache-2.0 OR MIT | cargo-ctor-1.0.13-LICENSE-APACHE, cargo-ctor-1.0.13-LICENSE-MIT |
| cargo | darling | 0.24.1 | MIT | cargo-darling-0.24.1-LICENSE |
| cargo | darling_core | 0.24.1 | MIT | cargo-darling_core-0.24.1-LICENSE |
| cargo | darling_macro | 0.24.1 | MIT | cargo-darling_macro-0.24.1-LICENSE |
| cargo | defmt | 1.2.0 | MIT OR Apache-2.0 | cargo-defmt-1.2.0-LICENSE-APACHE, cargo-defmt-1.2.0-LICENSE-MIT |
| cargo | defmt-macros | 1.2.0 | MIT OR Apache-2.0 | cargo-defmt-macros-1.2.0-LICENSE-APACHE, cargo-defmt-macros-1.2.0-LICENSE-MIT |
| cargo | defmt-parser | 1.1.0 | MIT OR Apache-2.0 | cargo-defmt-parser-1.1.0-LICENSE-APACHE, cargo-defmt-parser-1.1.0-LICENSE-MIT |
| cargo | deranged | 0.5.9 | MIT OR Apache-2.0 | cargo-deranged-0.5.9-LICENSE-Apache, cargo-deranged-0.5.9-LICENSE-MIT |
| cargo | derive_more | 2.1.1 | MIT | cargo-derive_more-2.1.1-LICENSE |
| cargo | derive_more-impl | 2.1.1 | MIT | cargo-derive_more-impl-2.1.1-LICENSE |
| cargo | digest | 0.10.7 | MIT OR Apache-2.0 | cargo-digest-0.10.7-LICENSE-APACHE, cargo-digest-0.10.7-LICENSE-MIT |
| cargo | dirs | 7.0.0 | MIT OR Apache-2.0 | cargo-dirs-7.0.0-LICENSE-APACHE, cargo-dirs-7.0.0-LICENSE-MIT |
| cargo | dirs-sys | 0.5.0 | MIT OR Apache-2.0 | cargo-dirs-sys-0.5.0-LICENSE-APACHE, cargo-dirs-sys-0.5.0-LICENSE-MIT |
| cargo | displaydoc | 0.2.7 | MIT OR Apache-2.0 | cargo-displaydoc-0.2.7-LICENSE-APACHE, cargo-displaydoc-0.2.7-LICENSE-MIT |
| cargo | dom_query | 0.28.0 | MIT | cargo-dom_query-0.28.0-LICENSE |
| cargo | dpi | 0.1.2 | Apache-2.0 AND MIT | cargo-dpi-0.1.2-LICENSE, cargo-dpi-0.1.2-LICENSE-LIBM-MIT |
| cargo | dtoa | 1.0.11 | MIT OR Apache-2.0 | cargo-dtoa-1.0.11-LICENSE-APACHE, cargo-dtoa-1.0.11-LICENSE-MIT |
| cargo | dtoa-short | 0.3.5 | MPL-2.0 | cargo-dtoa-short-0.3.5-LICENSE |
| cargo | dunce | 1.0.5 | CC0-1.0 OR MIT-0 OR Apache-2.0 | cargo-dunce-1.0.5-LICENSE |
| cargo | dyn-clone | 1.0.20 | MIT OR Apache-2.0 | cargo-dyn-clone-1.0.20-LICENSE-APACHE, cargo-dyn-clone-1.0.20-LICENSE-MIT |
| cargo | embed-resource | 3.0.12 | MIT | cargo-embed-resource-3.0.12-LICENSE |
| cargo | equivalent | 1.0.3 | Apache-2.0 OR MIT | cargo-equivalent-1.0.3-LICENSE-APACHE, cargo-equivalent-1.0.3-LICENSE-MIT |
| cargo | erased-serde | 0.4.11 | MIT OR Apache-2.0 | cargo-erased-serde-0.4.11-LICENSE-APACHE, cargo-erased-serde-0.4.11-LICENSE-MIT |
| cargo | fastrand | 2.5.0 | Apache-2.0 OR MIT | cargo-fastrand-2.5.0-LICENSE-APACHE, cargo-fastrand-2.5.0-LICENSE-MIT |
| cargo | fdeflate | 0.3.7 | MIT OR Apache-2.0 | cargo-fdeflate-0.3.7-LICENSE-APACHE, cargo-fdeflate-0.3.7-LICENSE-MIT |
| cargo | find-msvc-tools | 0.1.15 | MIT OR Apache-2.0 | cargo-find-msvc-tools-0.1.15-LICENSE-APACHE, cargo-find-msvc-tools-0.1.15-LICENSE-MIT |
| cargo | flate2 | 1.1.10 | MIT OR Apache-2.0 | cargo-flate2-1.1.10-LICENSE-APACHE, cargo-flate2-1.1.10-LICENSE-MIT |
| cargo | fnv | 1.0.7 | Apache-2.0 / MIT | cargo-fnv-1.0.7-LICENSE-APACHE, cargo-fnv-1.0.7-LICENSE-MIT |
| cargo | foldhash | 0.2.0 | Zlib | cargo-foldhash-0.2.0-LICENSE |
| cargo | form_urlencoded | 1.2.3 | MIT OR Apache-2.0 | cargo-form_urlencoded-1.2.3-LICENSE-APACHE, cargo-form_urlencoded-1.2.3-LICENSE-MIT |
| cargo | generic-array | 0.14.7 | MIT | cargo-generic-array-0.14.7-LICENSE |
| cargo | getrandom | 0.3.4 | MIT OR Apache-2.0 | cargo-getrandom-0.3.4-LICENSE-APACHE, cargo-getrandom-0.3.4-LICENSE-MIT |
| cargo | getrandom | 0.4.3 | MIT OR Apache-2.0 | cargo-getrandom-0.4.3-LICENSE-APACHE, cargo-getrandom-0.4.3-LICENSE-MIT |
| cargo | glob | 0.3.4 | MIT OR Apache-2.0 | cargo-glob-0.3.4-LICENSE-APACHE, cargo-glob-0.3.4-LICENSE-MIT |
| cargo | global-hotkey | 0.8.0 | Apache-2.0 OR MIT | cargo-global-hotkey-0.8.0-LICENSE-APACHE, cargo-global-hotkey-0.8.0-LICENSE-MIT, cargo-global-hotkey-0.8.0-LICENSE.spdx |
| cargo | hashbrown | 0.12.3 | MIT OR Apache-2.0 | cargo-hashbrown-0.12.3-LICENSE-APACHE, cargo-hashbrown-0.12.3-LICENSE-MIT |
| cargo | hashbrown | 0.17.1 | MIT OR Apache-2.0 | cargo-hashbrown-0.17.1-LICENSE-APACHE, cargo-hashbrown-0.17.1-LICENSE-MIT |
| cargo | heck | 0.5.0 | MIT OR Apache-2.0 | cargo-heck-0.5.0-LICENSE-APACHE, cargo-heck-0.5.0-LICENSE-MIT |
| cargo | hex | 0.4.3 | MIT OR Apache-2.0 | cargo-hex-0.4.3-LICENSE-APACHE, cargo-hex-0.4.3-LICENSE-MIT |
| cargo | html5ever | 0.39.0 | MIT OR Apache-2.0 | cargo-html5ever-0.39.0-LICENSE-APACHE, cargo-html5ever-0.39.0-LICENSE-MIT |
| cargo | http | 1.5.0 | MIT OR Apache-2.0 | cargo-http-1.5.0-LICENSE-APACHE, cargo-http-1.5.0-LICENSE-MIT |
| cargo | ico | 0.6.0 | MIT | cargo-ico-0.6.0-LICENSE |
| cargo | icu_collections | 2.4.0 | Unicode-3.0 | cargo-icu_collections-2.4.0-LICENSE |
| cargo | icu_locale_core | 2.4.0 | Unicode-3.0 | cargo-icu_locale_core-2.4.0-LICENSE |
| cargo | icu_normalizer | 2.4.0 | Unicode-3.0 | cargo-icu_normalizer-2.4.0-LICENSE |
| cargo | icu_normalizer_data | 2.4.0 | Unicode-3.0 | cargo-icu_normalizer_data-2.4.0-LICENSE |
| cargo | icu_properties | 2.4.0 | Unicode-3.0 | cargo-icu_properties-2.4.0-LICENSE |
| cargo | icu_properties_data | 2.4.0 | Unicode-3.0 | cargo-icu_properties_data-2.4.0-LICENSE |
| cargo | icu_provider | 2.4.0 | Unicode-3.0 | cargo-icu_provider-2.4.0-LICENSE |
| cargo | ident_case | 1.0.1 | MIT/Apache-2.0 | cargo-ident_case-1.0.1-LICENSE |
| cargo | idna | 1.1.0 | MIT OR Apache-2.0 | cargo-idna-1.1.0-LICENSE-APACHE, cargo-idna-1.1.0-LICENSE-MIT |
| cargo | idna_adapter | 1.2.2 | Apache-2.0 OR MIT | cargo-idna_adapter-1.2.2-LICENSE-APACHE, cargo-idna_adapter-1.2.2-LICENSE-MIT |
| cargo | image | 0.25.10 | MIT OR Apache-2.0 | cargo-image-0.25.10-LICENSE-APACHE, cargo-image-0.25.10-LICENSE-MIT |
| cargo | indexmap | 1.9.3 | Apache-2.0 OR MIT | cargo-indexmap-1.9.3-LICENSE-APACHE, cargo-indexmap-1.9.3-LICENSE-MIT |
| cargo | indexmap | 2.14.2 | Apache-2.0 OR MIT | cargo-indexmap-2.14.2-LICENSE-APACHE, cargo-indexmap-2.14.2-LICENSE-MIT |
| cargo | infer | 0.22.0 | MIT | cargo-infer-0.22.0-LICENSE |
| cargo | itoa | 1.0.18 | MIT OR Apache-2.0 | cargo-itoa-1.0.18-LICENSE-APACHE, cargo-itoa-1.0.18-LICENSE-MIT |
| cargo | jiff | 0.2.38 | Unlicense OR MIT | cargo-jiff-0.2.38-COPYING, cargo-jiff-0.2.38-LICENSE-MIT |
| cargo | jiff-core | 0.1.1 | Unlicense OR MIT | cargo-jiff-core-0.1.1-COPYING, cargo-jiff-core-0.1.1-LICENSE-MIT |
| cargo | jiff-tzdb | 0.1.9 | Unlicense OR MIT | cargo-jiff-tzdb-0.1.9-COPYING, cargo-jiff-tzdb-0.1.9-LICENSE-MIT |
| cargo | jiff-tzdb-platform | 0.1.3 | Unlicense OR MIT | cargo-jiff-tzdb-platform-0.1.3-COPYING, cargo-jiff-tzdb-platform-0.1.3-LICENSE-MIT |
| cargo | json-patch | 4.2.0 | MIT/Apache-2.0 | cargo-json-patch-4.2.0-LICENSE-APACHE, cargo-json-patch-4.2.0-LICENSE-MIT |
| cargo | jsonptr | 0.7.1 | MIT OR Apache-2.0 | cargo-jsonptr-0.7.1-LICENSE-APACHE, cargo-jsonptr-0.7.1-LICENSE-MIT |
| cargo | keyboard-types | 0.7.0 | MIT OR Apache-2.0 | cargo-keyboard-types-0.7.0-LICENSE-APACHE, cargo-keyboard-types-0.7.0-LICENSE-MIT |
| cargo | keyboard-types | 0.8.3 | MIT OR Apache-2.0 | cargo-keyboard-types-0.8.3-LICENSE-APACHE, cargo-keyboard-types-0.8.3-LICENSE-MIT |
| cargo | libc | 0.2.191 | MIT OR Apache-2.0 | cargo-libc-0.2.191-LICENSE-APACHE, cargo-libc-0.2.191-LICENSE-MIT |
| cargo | litemap | 0.8.3 | Unicode-3.0 | cargo-litemap-0.8.3-LICENSE |
| cargo | lock_api | 0.4.14 | MIT OR Apache-2.0 | cargo-lock_api-0.4.14-LICENSE-APACHE, cargo-lock_api-0.4.14-LICENSE-MIT |
| cargo | log | 0.4.34 | MIT OR Apache-2.0 | cargo-log-0.4.34-LICENSE-APACHE, cargo-log-0.4.34-LICENSE-MIT |
| cargo | markup5ever | 0.39.0 | MIT OR Apache-2.0 | cargo-markup5ever-0.39.0-LICENSE-APACHE, cargo-markup5ever-0.39.0-LICENSE-MIT |
| cargo | memchr | 2.8.3 | Unlicense OR MIT | cargo-memchr-2.8.3-COPYING, cargo-memchr-2.8.3-LICENSE-MIT |
| cargo | mime | 0.3.17 | MIT OR Apache-2.0 | cargo-mime-0.3.17-LICENSE-APACHE, cargo-mime-0.3.17-LICENSE-MIT |
| cargo | miniz_oxide | 0.8.9 | MIT OR Zlib OR Apache-2.0 | cargo-miniz_oxide-0.8.9-LICENSE, cargo-miniz_oxide-0.8.9-LICENSE-APACHE.md, cargo-miniz_oxide-0.8.9-LICENSE-MIT.md, cargo-miniz_oxide-0.8.9-LICENSE-ZLIB.md |
| cargo | miniz_oxide | 0.9.1 | MIT OR Zlib OR Apache-2.0 | cargo-miniz_oxide-0.9.1-LICENSE, cargo-miniz_oxide-0.9.1-LICENSE-APACHE.md, cargo-miniz_oxide-0.9.1-LICENSE-MIT.md, cargo-miniz_oxide-0.9.1-LICENSE-ZLIB.md |
| cargo | mio | 1.2.4 | MIT | cargo-mio-1.2.4-LICENSE |
| cargo | moxcms | 0.8.1 | BSD-3-Clause OR Apache-2.0 | cargo-moxcms-0.8.1-LICENSE-APACHE.md, cargo-moxcms-0.8.1-LICENSE.md |
| cargo | muda | 0.20.0 | Apache-2.0 OR MIT | cargo-muda-0.20.0-LICENSE-APACHE, cargo-muda-0.20.0-LICENSE-MIT, cargo-muda-0.20.0-LICENSE.spdx |
| cargo | new_debug_unreachable | 1.0.6 | MIT | cargo-new_debug_unreachable-1.0.6-LICENSE-MIT |
| cargo | notify-rust | 4.18.2 | MIT OR Apache-2.0 | cargo-notify-rust-4.18.2-LICENSE-Apache, cargo-notify-rust-4.18.2-LICENSE-MIT |
| cargo | num-conv | 0.2.2 | MIT OR Apache-2.0 | cargo-num-conv-0.2.2-LICENSE-Apache, cargo-num-conv-0.2.2-LICENSE-MIT |
| cargo | num-traits | 0.2.19 | MIT OR Apache-2.0 | cargo-num-traits-0.2.19-LICENSE-APACHE, cargo-num-traits-0.2.19-LICENSE-MIT |
| cargo | once_cell | 1.21.4 | MIT OR Apache-2.0 | cargo-once_cell-1.21.4-LICENSE-APACHE, cargo-once_cell-1.21.4-LICENSE-MIT |
| cargo | open | 5.4.5 | MIT | cargo-open-5.4.5-LICENSE.md |
| cargo | option-ext | 0.2.0 | MPL-2.0 | cargo-option-ext-0.2.0-LICENSE.txt |
| cargo | os_info | 3.15.0 | MIT | cargo-os_info-3.15.0-LICENSE |
| cargo | parking_lot | 0.12.5 | MIT OR Apache-2.0 | cargo-parking_lot-0.12.5-LICENSE-APACHE, cargo-parking_lot-0.12.5-LICENSE-MIT |
| cargo | parking_lot_core | 0.9.12 | MIT OR Apache-2.0 | cargo-parking_lot_core-0.9.12-LICENSE-APACHE, cargo-parking_lot_core-0.9.12-LICENSE-MIT |
| cargo | percent-encoding | 2.3.2 | MIT OR Apache-2.0 | cargo-percent-encoding-2.3.2-LICENSE-APACHE, cargo-percent-encoding-2.3.2-LICENSE-MIT |
| cargo | phf | 0.13.1 | MIT | cargo-phf-0.13.1-LICENSE |
| cargo | phf_codegen | 0.13.1 | MIT | cargo-phf_codegen-0.13.1-LICENSE |
| cargo | phf_generator | 0.13.1 | MIT | cargo-phf_generator-0.13.1-LICENSE |
| cargo | phf_macros | 0.13.1 | MIT | cargo-phf_macros-0.13.1-LICENSE |
| cargo | phf_shared | 0.13.1 | MIT | cargo-phf_shared-0.13.1-LICENSE |
| cargo | pin-project-lite | 0.2.17 | Apache-2.0 OR MIT | cargo-pin-project-lite-0.2.17-LICENSE-APACHE, cargo-pin-project-lite-0.2.17-LICENSE-MIT |
| cargo | plist | 1.10.3 | MIT | cargo-plist-1.10.3-LICENCE |
| cargo | png | 0.18.1 | MIT OR Apache-2.0 | cargo-png-0.18.1-LICENSE-APACHE, cargo-png-0.18.1-LICENSE-MIT |
| cargo | potential_utf | 0.1.6 | Unicode-3.0 | cargo-potential_utf-0.1.6-LICENSE |
| cargo | powerfmt | 0.2.1 | MIT OR Apache-2.0 | cargo-powerfmt-0.2.1-LICENSE-Apache, cargo-powerfmt-0.2.1-LICENSE-MIT |
| cargo | precomputed-hash | 0.1.1 | MIT | cargo-precomputed-hash-0.1.1-LICENSE |
| cargo | proc-macro2 | 1.0.107 | MIT OR Apache-2.0 | cargo-proc-macro2-1.0.107-LICENSE-APACHE, cargo-proc-macro2-1.0.107-LICENSE-MIT |
| cargo | pxfm | 0.1.30 | BSD-3-Clause OR Apache-2.0 | cargo-pxfm-0.1.30-LICENSE-APACHE.md, cargo-pxfm-0.1.30-LICENSE.md |
| cargo | quick-xml | 0.42.0 | MIT | cargo-quick-xml-0.42.0-LICENSE-MIT.md |
| cargo | quote | 1.0.47 | MIT OR Apache-2.0 | cargo-quote-1.0.47-LICENSE-APACHE, cargo-quote-1.0.47-LICENSE-MIT |
| cargo | rand | 0.10.3 | MIT OR Apache-2.0 | cargo-rand-0.10.3-LICENSE-APACHE, cargo-rand-0.10.3-LICENSE-MIT |
| cargo | rand_core | 0.10.1 | MIT OR Apache-2.0 | cargo-rand_core-0.10.1-LICENSE-APACHE, cargo-rand_core-0.10.1-LICENSE-MIT |
| cargo | raw-window-handle | 0.6.2 | MIT OR Apache-2.0 OR Zlib | cargo-raw-window-handle-0.6.2-LICENSE-APACHE.md, cargo-raw-window-handle-0.6.2-LICENSE-MIT.md, cargo-raw-window-handle-0.6.2-LICENSE-ZLIB.md |
| cargo | ref-cast | 1.0.27 | MIT OR Apache-2.0 | cargo-ref-cast-1.0.27-LICENSE-APACHE, cargo-ref-cast-1.0.27-LICENSE-MIT |
| cargo | ref-cast-impl | 1.0.27 | MIT OR Apache-2.0 | cargo-ref-cast-impl-1.0.27-LICENSE-APACHE, cargo-ref-cast-impl-1.0.27-LICENSE-MIT |
| cargo | regex | 1.13.1 | MIT OR Apache-2.0 | cargo-regex-1.13.1-LICENSE-APACHE, cargo-regex-1.13.1-LICENSE-MIT |
| cargo | regex-automata | 0.4.18 | MIT OR Apache-2.0 | cargo-regex-automata-0.4.18-LICENSE-APACHE, cargo-regex-automata-0.4.18-LICENSE-MIT |
| cargo | regex-syntax | 0.8.11 | MIT OR Apache-2.0 | cargo-regex-syntax-0.8.11-LICENSE-APACHE, cargo-regex-syntax-0.8.11-LICENSE-MIT |
| cargo | rfd | 0.17.2 | MIT | cargo-rfd-0.17.2-LICENSE |
| cargo | rustc-hash | 2.1.3 | Apache-2.0 OR MIT | cargo-rustc-hash-2.1.3-LICENSE-APACHE, cargo-rustc-hash-2.1.3-LICENSE-MIT |
| cargo | rustc_version | 0.4.1 | MIT OR Apache-2.0 | cargo-rustc_version-0.4.1-LICENSE-APACHE, cargo-rustc_version-0.4.1-LICENSE-MIT |
| cargo | same-file | 1.0.6 | Unlicense/MIT | cargo-same-file-1.0.6-COPYING, cargo-same-file-1.0.6-LICENSE-MIT |
| cargo | schemars | 0.8.22 | MIT | cargo-schemars-0.8.22-LICENSE |
| cargo | schemars | 0.9.0 | MIT | cargo-schemars-0.9.0-LICENSE |
| cargo | schemars | 1.2.3 | MIT | cargo-schemars-1.2.3-LICENSE |
| cargo | schemars_derive | 0.8.22 | MIT | cargo-schemars_derive-0.8.22-LICENSE |
| cargo | scopeguard | 1.2.0 | MIT OR Apache-2.0 | cargo-scopeguard-1.2.0-LICENSE-APACHE, cargo-scopeguard-1.2.0-LICENSE-MIT |
| cargo | selectors | 0.38.0 | MPL-2.0 | MPL-2.0.txt |
| cargo | semver | 1.0.28 | MIT OR Apache-2.0 | cargo-semver-1.0.28-LICENSE-APACHE, cargo-semver-1.0.28-LICENSE-MIT |
| cargo | serde | 1.0.229 | MIT OR Apache-2.0 | cargo-serde-1.0.229-LICENSE-APACHE, cargo-serde-1.0.229-LICENSE-MIT |
| cargo | serde-untagged | 0.1.9 | MIT OR Apache-2.0 | cargo-serde-untagged-0.1.9-LICENSE-APACHE, cargo-serde-untagged-0.1.9-LICENSE-MIT |
| cargo | serde_core | 1.0.229 | MIT OR Apache-2.0 | cargo-serde_core-1.0.229-LICENSE-APACHE, cargo-serde_core-1.0.229-LICENSE-MIT |
| cargo | serde_derive | 1.0.229 | MIT OR Apache-2.0 | cargo-serde_derive-1.0.229-LICENSE-APACHE, cargo-serde_derive-1.0.229-LICENSE-MIT |
| cargo | serde_derive_internals | 0.29.1 | MIT OR Apache-2.0 | cargo-serde_derive_internals-0.29.1-LICENSE-APACHE, cargo-serde_derive_internals-0.29.1-LICENSE-MIT |
| cargo | serde_json | 1.0.157 | MIT OR Apache-2.0 | cargo-serde_json-1.0.157-LICENSE-APACHE, cargo-serde_json-1.0.157-LICENSE-MIT |
| cargo | serde_repr | 0.1.21 | MIT OR Apache-2.0 | cargo-serde_repr-0.1.21-LICENSE-APACHE, cargo-serde_repr-0.1.21-LICENSE-MIT |
| cargo | serde_spanned | 1.1.2 | MIT OR Apache-2.0 | cargo-serde_spanned-1.1.2-LICENSE-APACHE, cargo-serde_spanned-1.1.2-LICENSE-MIT |
| cargo | serde_with | 3.24.0 | MIT OR Apache-2.0 | cargo-serde_with-3.24.0-LICENSE-APACHE, cargo-serde_with-3.24.0-LICENSE-MIT |
| cargo | serde_with_macros | 3.24.0 | MIT OR Apache-2.0 | cargo-serde_with_macros-3.24.0-LICENSE-APACHE, cargo-serde_with_macros-3.24.0-LICENSE-MIT |
| cargo | serialize-to-javascript | 0.1.2 | MIT OR Apache-2.0 | cargo-serialize-to-javascript-0.1.2-LICENSE-APACHE, cargo-serialize-to-javascript-0.1.2-LICENSE-MIT |
| cargo | serialize-to-javascript-impl | 0.1.2 | MIT OR Apache-2.0 | cargo-serialize-to-javascript-impl-0.1.2-LICENSE-APACHE, cargo-serialize-to-javascript-impl-0.1.2-LICENSE-MIT |
| cargo | servo_arc | 0.4.3 | MIT OR Apache-2.0 | cargo-servo_arc-0.4.3-LICENSE-APACHE, cargo-servo_arc-0.4.3-LICENSE-MIT |
| cargo | sha2 | 0.10.9 | MIT OR Apache-2.0 | cargo-sha2-0.10.9-LICENSE-APACHE, cargo-sha2-0.10.9-LICENSE-MIT |
| cargo | shlex | 2.0.1 | MIT OR Apache-2.0 | cargo-shlex-2.0.1-LICENSE-APACHE, cargo-shlex-2.0.1-LICENSE-MIT |
| cargo | simd-adler32 | 0.3.10 | MIT | cargo-simd-adler32-0.3.10-LICENSE.md |
| cargo | siphasher | 1.0.4 | MIT OR Apache-2.0 | cargo-siphasher-1.0.4-COPYING, cargo-siphasher-1.0.4-LICENSE-APACHE, cargo-siphasher-1.0.4-LICENSE-MIT |
| cargo | smallvec | 1.16.4 | MIT OR Apache-2.0 | cargo-smallvec-1.16.4-LICENSE-APACHE, cargo-smallvec-1.16.4-LICENSE-MIT |
| cargo | socket2 | 0.6.5 | MIT OR Apache-2.0 | cargo-socket2-0.6.5-LICENSE-APACHE, cargo-socket2-0.6.5-LICENSE-MIT |
| cargo | softbuffer | 0.4.8 | MIT OR Apache-2.0 | cargo-softbuffer-0.4.8-LICENSE-APACHE, cargo-softbuffer-0.4.8-LICENSE-MIT |
| cargo | stable_deref_trait | 1.2.1 | MIT OR Apache-2.0 | cargo-stable_deref_trait-1.2.1-LICENSE-APACHE, cargo-stable_deref_trait-1.2.1-LICENSE-MIT |
| cargo | static_vcruntime | 3.0.0 | MIT OR Apache-2.0 OR Zlib | cargo-static_vcruntime-3.0.0-LICENSE, cargo-static_vcruntime-3.0.0-LICENSE-APACHE, cargo-static_vcruntime-3.0.0-LICENSE-MIT, cargo-static_vcruntime-3.0.0-LICENSE-ZLIB |
| cargo | string_cache | 0.9.0 | MIT OR Apache-2.0 | cargo-string_cache-0.9.0-LICENSE-APACHE, cargo-string_cache-0.9.0-LICENSE-MIT |
| cargo | string_cache_codegen | 0.6.1 | MIT OR Apache-2.0 | cargo-string_cache_codegen-0.6.1-LICENSE-APACHE, cargo-string_cache_codegen-0.6.1-LICENSE-MIT |
| cargo | strsim | 0.11.1 | MIT | cargo-strsim-0.11.1-LICENSE |
| cargo | syn | 2.0.119 | MIT OR Apache-2.0 | cargo-syn-2.0.119-LICENSE-APACHE, cargo-syn-2.0.119-LICENSE-MIT |
| cargo | syn | 3.0.9 | MIT OR Apache-2.0 | cargo-syn-3.0.9-LICENSE-APACHE, cargo-syn-3.0.9-LICENSE-MIT |
| cargo | synstructure | 0.14.0 | MIT | cargo-synstructure-0.14.0-LICENSE |
| cargo | tao | 0.37.2 | Apache-2.0 | cargo-tao-0.37.2-LICENSE, cargo-tao-0.37.2-LICENSE.spdx |
| cargo | tauri | 2.12.5 | Apache-2.0 OR MIT | cargo-tauri-2.12.5-LICENSE-APACHE-2.0, cargo-tauri-2.12.5-LICENSE-MIT |
| cargo | tauri-build | 2.7.4 | Apache-2.0 OR MIT | cargo-tauri-build-2.7.4-LICENSE-APACHE-2.0, cargo-tauri-build-2.7.4-LICENSE-MIT |
| cargo | tauri-codegen | 2.7.4 | Apache-2.0 OR MIT | cargo-tauri-codegen-2.7.4-LICENSE-APACHE-2.0, cargo-tauri-codegen-2.7.4-LICENSE-MIT |
| cargo | tauri-macros | 2.7.4 | Apache-2.0 OR MIT | cargo-tauri-macros-2.7.4-LICENSE-APACHE-2.0, cargo-tauri-macros-2.7.4-LICENSE-MIT |
| cargo | tauri-plugin | 2.7.2 | Apache-2.0 OR MIT | upstream-tauri-LICENSE-MIT.txt |
| cargo | tauri-plugin-autostart | 2.7.0 | Apache-2.0 OR MIT | cargo-tauri-plugin-autostart-2.7.0-LICENSE.spdx, cargo-tauri-plugin-autostart-2.7.0-LICENSE_APACHE-2.0, cargo-tauri-plugin-autostart-2.7.0-LICENSE_MIT |
| cargo | tauri-plugin-dialog | 2.8.4 | Apache-2.0 OR MIT | cargo-tauri-plugin-dialog-2.8.4-LICENSE.spdx, cargo-tauri-plugin-dialog-2.8.4-LICENSE_APACHE-2.0, cargo-tauri-plugin-dialog-2.8.4-LICENSE_MIT |
| cargo | tauri-plugin-fs | 2.7.1 | Apache-2.0 OR MIT | cargo-tauri-plugin-fs-2.7.1-LICENSE.spdx, cargo-tauri-plugin-fs-2.7.1-LICENSE_APACHE-2.0, cargo-tauri-plugin-fs-2.7.1-LICENSE_MIT |
| cargo | tauri-plugin-global-shortcut | 2.4.1 | Apache-2.0 OR MIT | cargo-tauri-plugin-global-shortcut-2.4.1-LICENSE.spdx, cargo-tauri-plugin-global-shortcut-2.4.1-LICENSE_APACHE-2.0, cargo-tauri-plugin-global-shortcut-2.4.1-LICENSE_MIT |
| cargo | tauri-plugin-notification | 2.8.0 | Apache-2.0 OR MIT | cargo-tauri-plugin-notification-2.8.0-LICENSE.spdx, cargo-tauri-plugin-notification-2.8.0-LICENSE_APACHE-2.0, cargo-tauri-plugin-notification-2.8.0-LICENSE_MIT |
| cargo | tauri-plugin-opener | 2.7.2 | Apache-2.0 OR MIT | cargo-tauri-plugin-opener-2.7.2-LICENSE.spdx, cargo-tauri-plugin-opener-2.7.2-LICENSE_APACHE-2.0, cargo-tauri-plugin-opener-2.7.2-LICENSE_MIT |
| cargo | tauri-plugin-single-instance | 2.5.5 | Apache-2.0 OR MIT | cargo-tauri-plugin-single-instance-2.5.5-LICENSE.spdx, cargo-tauri-plugin-single-instance-2.5.5-LICENSE_APACHE-2.0, cargo-tauri-plugin-single-instance-2.5.5-LICENSE_MIT |
| cargo | tauri-runtime | 2.12.2 | Apache-2.0 OR MIT | cargo-tauri-runtime-2.12.2-LICENSE-APACHE-2.0, cargo-tauri-runtime-2.12.2-LICENSE-MIT |
| cargo | tauri-runtime-wry | 2.12.3 | Apache-2.0 OR MIT | cargo-tauri-runtime-wry-2.12.3-LICENSE-APACHE-2.0, cargo-tauri-runtime-wry-2.12.3-LICENSE-MIT |
| cargo | tauri-utils | 2.10.2 | Apache-2.0 OR MIT | cargo-tauri-utils-2.10.2-LICENSE-APACHE-2.0, cargo-tauri-utils-2.10.2-LICENSE-MIT |
| cargo | tauri-winres | 0.3.7 | MIT | cargo-tauri-winres-0.3.7-LICENSE |
| cargo | tauri-winrt-notification | 0.8.1 | MIT OR Apache-2.0 | cargo-tauri-winrt-notification-0.8.1-LICENSE.spdx, cargo-tauri-winrt-notification-0.8.1-LICENSE_APACHE-2.0, cargo-tauri-winrt-notification-0.8.1-LICENSE_MIT |
| cargo | tendril | 0.5.1 | MIT OR Apache-2.0 | cargo-tendril-0.5.1-LICENSE-APACHE, cargo-tendril-0.5.1-LICENSE-MIT |
| cargo | thiserror | 2.0.21 | MIT OR Apache-2.0 | cargo-thiserror-2.0.21-LICENSE-APACHE, cargo-thiserror-2.0.21-LICENSE-MIT |
| cargo | thiserror-impl | 2.0.21 | MIT OR Apache-2.0 | cargo-thiserror-impl-2.0.21-LICENSE-APACHE, cargo-thiserror-impl-2.0.21-LICENSE-MIT |
| cargo | time | 0.3.55 | MIT OR Apache-2.0 | cargo-time-0.3.55-LICENSE-Apache, cargo-time-0.3.55-LICENSE-MIT |
| cargo | time-core | 0.1.9 | MIT OR Apache-2.0 | cargo-time-core-0.1.9-LICENSE-Apache, cargo-time-core-0.1.9-LICENSE-MIT |
| cargo | time-macros | 0.2.32 | MIT OR Apache-2.0 | cargo-time-macros-0.2.32-LICENSE-Apache, cargo-time-macros-0.2.32-LICENSE-MIT |
| cargo | tinystr | 0.8.5 | Unicode-3.0 | cargo-tinystr-0.8.5-LICENSE |
| cargo | tinyvec | 1.13.3 | Zlib OR Apache-2.0 OR MIT | cargo-tinyvec-1.13.3-LICENSE-APACHE.md, cargo-tinyvec-1.13.3-LICENSE-MIT.md, cargo-tinyvec-1.13.3-LICENSE-ZLIB.md |
| cargo | tokio | 1.54.1 | MIT | cargo-tokio-1.54.1-LICENSE |
| cargo | toml | 1.1.8+spec-1.1.0 | MIT OR Apache-2.0 | cargo-toml-1.1.8_spec-1.1.0-LICENSE-APACHE, cargo-toml-1.1.8_spec-1.1.0-LICENSE-MIT |
| cargo | toml_datetime | 1.1.2+spec-1.1.0 | MIT OR Apache-2.0 | cargo-toml_datetime-1.1.2_spec-1.1.0-LICENSE-APACHE, cargo-toml_datetime-1.1.2_spec-1.1.0-LICENSE-MIT |
| cargo | toml_parser | 1.1.5+spec-1.1.0 | MIT OR Apache-2.0 | cargo-toml_parser-1.1.5_spec-1.1.0-LICENSE-APACHE, cargo-toml_parser-1.1.5_spec-1.1.0-LICENSE-MIT |
| cargo | toml_writer | 1.1.3+spec-1.1.0 | MIT OR Apache-2.0 | cargo-toml_writer-1.1.3_spec-1.1.0-LICENSE-APACHE, cargo-toml_writer-1.1.3_spec-1.1.0-LICENSE-MIT |
| cargo | tracing | 0.1.44 | MIT | cargo-tracing-0.1.44-LICENSE |
| cargo | tracing-attributes | 0.1.31 | MIT | cargo-tracing-attributes-0.1.31-LICENSE |
| cargo | tracing-core | 0.1.36 | MIT | cargo-tracing-core-0.1.36-LICENSE |
| cargo | tray-icon | 0.25.1 | MIT OR Apache-2.0 | cargo-tray-icon-0.25.1-LICENSE-APACHE, cargo-tray-icon-0.25.1-LICENSE-MIT, cargo-tray-icon-0.25.1-LICENSE.spdx |
| cargo | typeid | 1.0.3 | MIT OR Apache-2.0 | cargo-typeid-1.0.3-LICENSE-APACHE, cargo-typeid-1.0.3-LICENSE-MIT |
| cargo | typenum | 1.20.1 | MIT OR Apache-2.0 | cargo-typenum-1.20.1-LICENSE, cargo-typenum-1.20.1-LICENSE-APACHE, cargo-typenum-1.20.1-LICENSE-MIT |
| cargo | unicode-ident | 1.0.27 | (MIT OR Apache-2.0) AND Unicode-3.0 | cargo-unicode-ident-1.0.27-LICENSE-APACHE, cargo-unicode-ident-1.0.27-LICENSE-MIT, cargo-unicode-ident-1.0.27-LICENSE-UNICODE |
| cargo | unicode-segmentation | 1.13.3 | MIT OR Apache-2.0 | cargo-unicode-segmentation-1.13.3-LICENSE-APACHE, cargo-unicode-segmentation-1.13.3-LICENSE-MIT |
| cargo | url | 2.5.9 | MIT OR Apache-2.0 | cargo-url-2.5.9-LICENSE-APACHE, cargo-url-2.5.9-LICENSE-MIT |
| cargo | urlpattern | 0.6.0 | MIT | cargo-urlpattern-0.6.0-LICENSE |
| cargo | utf8_iter | 1.0.4 | Apache-2.0 OR MIT | cargo-utf8_iter-1.0.4-LICENSE-APACHE, cargo-utf8_iter-1.0.4-LICENSE-MIT |
| cargo | uuid | 1.29.0 | Apache-2.0 OR MIT | cargo-uuid-1.29.0-LICENSE-APACHE, cargo-uuid-1.29.0-LICENSE-MIT |
| cargo | version_check | 0.9.5 | MIT/Apache-2.0 | cargo-version_check-0.9.5-LICENSE-APACHE, cargo-version_check-0.9.5-LICENSE-MIT |
| cargo | vswhom | 0.1.0 | MIT | cargo-vswhom-0.1.0-LICENSE |
| cargo | vswhom-sys | 0.1.3 | MIT | cargo-vswhom-sys-0.1.3-LICENSE |
| cargo | walkdir | 2.5.0 | Unlicense/MIT | cargo-walkdir-2.5.0-COPYING, cargo-walkdir-2.5.0-LICENSE-MIT |
| cargo | web-time | 1.1.0 | MIT OR Apache-2.0 | cargo-web-time-1.1.0-LICENSE-APACHE, cargo-web-time-1.1.0-LICENSE-MIT |
| cargo | web_atoms | 0.2.6 | MIT OR Apache-2.0 | cargo-web_atoms-0.2.6-LICENSE-APACHE, cargo-web_atoms-0.2.6-LICENSE-MIT |
| cargo | webview2-com | 0.39.1 | MIT | upstream-webview2-rs-LICENSE.txt |
| cargo | webview2-com-macros | 0.8.1 | MIT | upstream-webview2-rs-LICENSE.txt |
| cargo | webview2-com-sys | 0.39.1 | MIT | upstream-webview2-rs-LICENSE.txt |
| cargo | winapi-util | 0.1.11 | Unlicense OR MIT | cargo-winapi-util-0.1.11-COPYING, cargo-winapi-util-0.1.11-LICENSE-MIT |
| cargo | window-vibrancy | 0.8.1 | Apache-2.0 OR MIT | cargo-window-vibrancy-0.8.1-LICENSE-APACHE, cargo-window-vibrancy-0.8.1-LICENSE-MIT, cargo-window-vibrancy-0.8.1-LICENSE.spdx |
| cargo | windows | 0.62.2 | MIT OR Apache-2.0 | cargo-windows-0.62.2-license-apache-2.0, cargo-windows-0.62.2-license-mit |
| cargo | windows-collections | 0.3.2 | MIT OR Apache-2.0 | cargo-windows-collections-0.3.2-license-apache-2.0, cargo-windows-collections-0.3.2-license-mit |
| cargo | windows-core | 0.62.2 | MIT OR Apache-2.0 | cargo-windows-core-0.62.2-license-apache-2.0, cargo-windows-core-0.62.2-license-mit |
| cargo | windows-future | 0.3.2 | MIT OR Apache-2.0 | cargo-windows-future-0.3.2-license-apache-2.0, cargo-windows-future-0.3.2-license-mit |
| cargo | windows-implement | 0.60.2 | MIT OR Apache-2.0 | cargo-windows-implement-0.60.2-license-apache-2.0, cargo-windows-implement-0.60.2-license-mit |
| cargo | windows-interface | 0.59.3 | MIT OR Apache-2.0 | cargo-windows-interface-0.59.3-license-apache-2.0, cargo-windows-interface-0.59.3-license-mit |
| cargo | windows-link | 0.2.1 | MIT OR Apache-2.0 | cargo-windows-link-0.2.1-license-apache-2.0, cargo-windows-link-0.2.1-license-mit |
| cargo | windows-numerics | 0.3.1 | MIT OR Apache-2.0 | cargo-windows-numerics-0.3.1-license-apache-2.0, cargo-windows-numerics-0.3.1-license-mit |
| cargo | windows-registry | 0.6.1 | MIT OR Apache-2.0 | cargo-windows-registry-0.6.1-license-apache-2.0, cargo-windows-registry-0.6.1-license-mit |
| cargo | windows-result | 0.4.1 | MIT OR Apache-2.0 | cargo-windows-result-0.4.1-license-apache-2.0, cargo-windows-result-0.4.1-license-mit |
| cargo | windows-strings | 0.5.1 | MIT OR Apache-2.0 | cargo-windows-strings-0.5.1-license-apache-2.0, cargo-windows-strings-0.5.1-license-mit |
| cargo | windows-sys | 0.59.0 | MIT OR Apache-2.0 | cargo-windows-sys-0.59.0-license-apache-2.0, cargo-windows-sys-0.59.0-license-mit |
| cargo | windows-sys | 0.61.2 | MIT OR Apache-2.0 | cargo-windows-sys-0.61.2-license-apache-2.0, cargo-windows-sys-0.61.2-license-mit |
| cargo | windows-targets | 0.52.6 | MIT OR Apache-2.0 | cargo-windows-targets-0.52.6-license-apache-2.0, cargo-windows-targets-0.52.6-license-mit |
| cargo | windows-threading | 0.2.1 | MIT OR Apache-2.0 | cargo-windows-threading-0.2.1-license-apache-2.0, cargo-windows-threading-0.2.1-license-mit |
| cargo | windows-version | 0.1.7 | MIT OR Apache-2.0 | cargo-windows-version-0.1.7-license-apache-2.0, cargo-windows-version-0.1.7-license-mit |
| cargo | windows_x86_64_msvc | 0.52.6 | MIT OR Apache-2.0 | cargo-windows_x86_64_msvc-0.52.6-license-apache-2.0, cargo-windows_x86_64_msvc-0.52.6-license-mit |
| cargo | winnow | 1.0.4 | MIT | cargo-winnow-1.0.4-LICENSE-MIT |
| cargo | winreg | 0.56.0 | MIT | cargo-winreg-0.56.0-LICENSE |
| cargo | writeable | 0.6.4 | Unicode-3.0 | cargo-writeable-0.6.4-LICENSE |
| cargo | wry | 0.57.1 | Apache-2.0 OR MIT | cargo-wry-0.57.1-LICENSE-APACHE, cargo-wry-0.57.1-LICENSE-MIT, cargo-wry-0.57.1-LICENSE.spdx |
| cargo | yoke | 0.8.4 | Unicode-3.0 | cargo-yoke-0.8.4-LICENSE |
| cargo | yoke-derive | 0.8.4 | Unicode-3.0 | cargo-yoke-derive-0.8.4-LICENSE |
| cargo | zerofrom | 0.1.8 | Unicode-3.0 | cargo-zerofrom-0.1.8-LICENSE |
| cargo | zerofrom-derive | 0.1.8 | Unicode-3.0 | cargo-zerofrom-derive-0.1.8-LICENSE |
| cargo | zerotrie | 0.2.5 | Unicode-3.0 | cargo-zerotrie-0.2.5-LICENSE |
| cargo | zerovec | 0.11.9 | Unicode-3.0 | cargo-zerovec-0.11.9-LICENSE |
| cargo | zerovec-derive | 0.11.7 | Unicode-3.0 | cargo-zerovec-derive-0.11.7-LICENSE |
| cargo | zlib-rs | 0.6.8 | Zlib | cargo-zlib-rs-0.6.8-LICENSE |
| cargo | zmij | 1.0.23 | MIT | cargo-zmij-1.0.23-LICENSE-MIT |
| cargo | zune-core | 0.5.3 | MIT OR Apache-2.0 OR Zlib | cargo-zune-core-0.5.3-LICENSE-APACHE, cargo-zune-core-0.5.3-LICENSE-MIT, cargo-zune-core-0.5.3-LICENSE-ZLIB |
| cargo | zune-jpeg | 0.5.15 | MIT OR Apache-2.0 OR Zlib | cargo-zune-jpeg-0.5.15-LICENSE-APACHE, cargo-zune-jpeg-0.5.15-LICENSE-MIT, cargo-zune-jpeg-0.5.15-LICENSE-ZLIB |
| runtime | Node.js | 26.14.0 | MIT and included third-party components; see Node.js-LICENSE.txt | Node.js-LICENSE.txt |
