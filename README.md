Git-friendly modular autounattend.xml config generator.
To automate Windows installation.

Heavly based on https://github.com/cschneegans/unattend-generator

With some simplifications and few additonal features

Use [Deno](https://docs.deno.com/runtime/getting_started/installation/) to generate output

```sh
# usage:

# option 1
cat ./.misc/tests/arm-iot/config.jsonc | deno -A https://skyfalconua.github.io/autounattend.js > autounattend.xml

# option 2 
deno -A https://skyfalconua.github.io/autounattend.js ./.misc/tests/arm-iot/config.jsonc > autounattend.xml

# option 3
curl https://skyfalconua.github.io/autounattend.js > autounattend.js
deno -A autounattend.js ./.misc/tests/arm-iot/config.jsonc > autounattend.xml

# to make a local build run
deno -A .misc/compile.ts
```
