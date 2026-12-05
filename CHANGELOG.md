# Changelog

## [0.25.1](https://github.com/sektek/gen/compare/v0.25.0...v0.25.1) (2026-12-05)

### Bug Fixes

* **gen:** name the existing directory or GitHub repo when an explicit project name is already taken ([#75](https://github.com/sektek/gen/issues/75)) ([b09da3d](https://github.com/sektek/gen/commit/b09da3d879bc453bebf4e61676d6be32a451fb50))

## [0.25.0](https://github.com/sektek/gen/compare/v0.24.0...v0.25.0) (2026-11-21)

### Features

* **gen:** populate PromptContext.generator with the requested namespace ([#71](https://github.com/sektek/gen/issues/71)) ([b97ede3](https://github.com/sektek/gen/commit/b97ede3afac2428232b86f03470a8b44741cce2d))

### Bug Fixes

* **gen:** bump @sektek/generator to the release with PromptContext.generator ([#70](https://github.com/sektek/gen/issues/70)) ([168dace](https://github.com/sektek/gen/commit/168dace2f010433067344c7698afe006291ef400))

## [0.24.0](https://github.com/sektek/gen/compare/v0.23.5...v0.24.0) (2026-11-08)

### Features

* **gen:** add --version and -V to the gen CLI ([#68](https://github.com/sektek/gen/issues/68)) ([831e718](https://github.com/sektek/gen/commit/831e718a095682c78d5f4d5c11dbbc245e93e302))
* **gen:** add a function that finds installed [@sektek](https://github.com/sektek) generator packages and their versions ([#67](https://github.com/sektek/gen/issues/67)) ([90314c5](https://github.com/sektek/gen/commit/90314c5ea83cab5328c82a2b6d8a3259aa9cb534))

## [0.23.5](https://github.com/sektek/gen/compare/v0.23.4...v0.23.5) (2026-10-24)

### Bug Fixes

* **gen:** stop pinning generator packages with optional peers and tight dev ranges ([#65](https://github.com/sektek/gen/issues/65)) ([c8327d1](https://github.com/sektek/gen/commit/c8327d11eb954444c3366ad32528bafaa54ccdd3))

## [0.23.4](https://github.com/sektek/gen/compare/v0.23.3...v0.23.4) (2026-10-19)

### Bug Fixes

* **gen:** bump generator-base to the release where githubToken is derived only for createRepo ([#61](https://github.com/sektek/gen/issues/61)) ([69db6d5](https://github.com/sektek/gen/commit/69db6d5bf437ca5036035e0b3556024126de008d))

## [0.23.3](https://github.com/sektek/gen/compare/v0.23.2...v0.23.3) (2026-10-18)

### Bug Fixes

* **gen:** bump generator-base and generator-js to the releases where workspace composes its prompts ([#60](https://github.com/sektek/gen/issues/60)) ([6f9dfb8](https://github.com/sektek/gen/commit/6f9dfb8305acaf8e183d36cb9e9308c0a8ecc396))

## [0.23.2](https://github.com/sektek/gen/compare/v0.23.1...v0.23.2) (2026-10-18)

### Bug Fixes

* **gen:** non-interactive defaults resolve in prompts() order, each seeing the earlier defaults ([#59](https://github.com/sektek/gen/issues/59)) ([b4bd962](https://github.com/sektek/gen/commit/b4bd962a17733fe654510fa5a72f027ade1c52f0))

## [0.23.1](https://github.com/sektek/gen/compare/v0.23.0...v0.23.1) (2026-10-18)

### Bug Fixes

* **gen:** bump generator-base and generator-js ranges to the releases carrying the new prompts ([#56](https://github.com/sektek/gen/issues/56)) ([316b4b6](https://github.com/sektek/gen/commit/316b4b636bc7eb2212b72c8b7e18ec73fd7c7e6e))

## [0.23.0](https://github.com/sektek/gen/compare/v0.22.0...v0.23.0) (2026-10-17)

### Features

* **gen:** flags and resolution come from the namespace's full prompts(), shadowing schema.ts ([#54](https://github.com/sektek/gen/issues/54)) ([5e1d85a](https://github.com/sektek/gen/commit/5e1d85ae15e1c0d910df8f4387b0f375d89fb412))

## [0.22.0](https://github.com/sektek/gen/compare/v0.21.0...v0.22.0) (2026-10-17)

### Features

* **gen:** specs carry their source Prompt and the wizard evaluates includePrompt/provider against live answers ([#53](https://github.com/sektek/gen/issues/53)) ([e5da0f0](https://github.com/sektek/gen/commit/e5da0f00d2e5dd85b775af2f062e230236490eb8))

## [0.21.0](https://github.com/sektek/gen/compare/v0.20.1...v0.21.0) (2026-10-11)

### Features

* **gen:** prompt adapter supports select, required and list prompts ([#52](https://github.com/sektek/gen/issues/52)) ([fbd732b](https://github.com/sektek/gen/commit/fbd732b282d967cccf9cf4a03eb2eb578579bc85))

## [0.20.1](https://github.com/sektek/gen/compare/v0.20.0...v0.20.1) (2026-10-11)

### Bug Fixes

* **gen:** bump @sektek/generator, @sektek/generator-base and @sektek/generator-js to the releases with the new prompts ([#51](https://github.com/sektek/gen/issues/51)) ([43283a6](https://github.com/sektek/gen/commit/43283a67f41634459a09341ae19bac2ad1790273))

## [0.20.0](https://github.com/sektek/gen/compare/v0.19.0...v0.20.0) (2026-10-10)

### Features

* **gen:** add a script that runs gen in Docker against the current directory ([#46](https://github.com/sektek/gen/issues/46)) ([7b4847e](https://github.com/sektek/gen/commit/7b4847e2b65cc01adcda81912ac911db25c35404))

## [0.19.0](https://github.com/sektek/gen/compare/v0.18.1...v0.19.0) (2026-10-10)

### Features

* **gen:** add a Dockerfile that builds an image running gen ([#45](https://github.com/sektek/gen/issues/45)) ([a9c2598](https://github.com/sektek/gen/commit/a9c25987df2f13a46d3c62a3cfcf15af6e1b9f0a))

## [0.18.1](https://github.com/sektek/gen/compare/v0.18.0...v0.18.1) (2026-10-03)

### Bug Fixes

* **gen:** quit the wizard cleanly on ctrl+c, SIGTERM and SIGHUP ([#43](https://github.com/sektek/gen/issues/43)) ([1d207d1](https://github.com/sektek/gen/commit/1d207d115c7150e33b9dfa58d3efea33fd84ee83))

## [0.18.0](https://github.com/sektek/gen/compare/v0.17.0...v0.18.0) (2026-10-03)

### ⚠ BREAKING CHANGES

* **gen:** replace --yes with --no-interactive (#41)

### Features

* **gen:** replace --yes with --no-interactive ([#41](https://github.com/sektek/gen/issues/41)) ([1fd44e9](https://github.com/sektek/gen/commit/1fd44e9c8215b95a23e0348958c3681d6b42b398))

## [0.17.0](https://github.com/sektek/gen/compare/v0.16.0...v0.17.0) (2026-09-26)

### Features

* **gen:** generalize CLI namespace resolution to arbitrary @scope/name packages; redesign gen list ([#26](https://github.com/sektek/gen/issues/26)) ([090aca5](https://github.com/sektek/gen/commit/090aca57af5f593b5da2a7ebf0051eb79fbcead0))

## [0.16.0](https://github.com/sektek/gen/compare/v0.15.0...v0.16.0) (2026-09-25)

### Features

* **gen:** generalize registry.ts to per-invocation dynamic package resolution ([#25](https://github.com/sektek/gen/issues/25)) ([0871a60](https://github.com/sektek/gen/commit/0871a609354331139803e608327f470d5a28c900))

### Bug Fixes

* **gen:** resolve @sektek/generator-base through the shared resolver ([#24](https://github.com/sektek/gen/issues/24)) ([b361bb7](https://github.com/sektek/gen/commit/b361bb70a46e07ed44b638b4325b4d7db09675c3))

## [0.15.0](https://github.com/sektek/gen/compare/v0.14.0...v0.15.0) (2026-09-25)

### Features

* **gen:** add shared cwd-first/global-fallback generator package resolver ([#23](https://github.com/sektek/gen/issues/23)) ([e0ec951](https://github.com/sektek/gen/commit/e0ec951f913bbd0f8a9c88998b7ec01804af8d93))

## [0.14.0](https://github.com/sektek/gen/compare/v0.13.0...v0.14.0) (2026-09-24)

### Features

* **gen:** workspace-prefix-aware project-name input (prefix-clear-retype state machine) ([#22](https://github.com/sektek/gen/issues/22)) ([fab5ebf](https://github.com/sektek/gen/commit/fab5ebf2b37c6826ce0d02b9cdcf0e02412e0b16))

## [0.13.0](https://github.com/sektek/gen/compare/v0.12.0...v0.13.0) (2026-09-24)

### Features

* **gen:** drive projectName through projectNamePrompt instead of a CLI-only spec ([#19](https://github.com/sektek/gen/issues/19)) ([44bdecd](https://github.com/sektek/gen/commit/44bdecd84e502a4b0900a06a638b003480f66338))

### Bug Fixes

* **gen:** also search for gen.config.* from an explicit --dest ([#20](https://github.com/sektek/gen/issues/20)) ([c119abd](https://github.com/sektek/gen/commit/c119abd11e2546d7bf32a81eb8cf10091f654996))

## [0.12.0](https://github.com/sektek/gen/compare/v0.11.0...v0.12.0) (2026-09-23)

### Features

* **gen:** resolve the destination from the generator's destinationMode() ([a273ff7](https://github.com/sektek/gen/commit/a273ff71cf18197d4753046f7da8bb95f90e2815))

### Bug Fixes

* **deps:** bump @sektek/generator, generator-base and generator-js ranges ([f7c5c01](https://github.com/sektek/gen/commit/f7c5c01ac41e873ed659dcbe19cb37ceffd7875c))

## [0.11.0](https://github.com/sektek/gen/compare/v0.10.0...v0.11.0) (2026-09-21)

### Features

* **gen:** prompt-type -> Ink component registry + capability wiring ([#17](https://github.com/sektek/gen/issues/17)) ([280ed43](https://github.com/sektek/gen/commit/280ed436cf9c3fe58c0a18195c3f1546f1948afb))

## [0.10.0](https://github.com/sektek/gen/compare/v0.9.0...v0.10.0) (2026-09-20)

### Features

* **gen:** registry dynamic-import + Prompt→OptionSpec adapter ([#16](https://github.com/sektek/gen/issues/16)) ([a5482b9](https://github.com/sektek/gen/commit/a5482b9aaa7cb065ee93d23525f91d3d6cf52e73)), closes [sektek/generator#10](https://github.com/sektek/generator/issues/10) [generator#11](https://github.com/sektek/generator/issues/11)

## [0.9.0](https://github.com/sektek/gen/compare/v0.8.0...v0.9.0) (2026-09-13)

### Features

* **gen:** derive author default from git config (SEK-92) ([#14](https://github.com/sektek/gen/issues/14)) ([d4ddaea](https://github.com/sektek/gen/commit/d4ddaeaa6fc5da0219f880ce5b4cc9a8ab28ca97))

## [0.8.0](https://github.com/sektek/gen/compare/v0.7.2...v0.8.0) (2026-09-13)

### Features

* **gen:** delay npm scope prompt until GitHub is decided, derive default ([#15](https://github.com/sektek/gen/issues/15)) ([b87a645](https://github.com/sektek/gen/commit/b87a645be0955984541ad3f4ffb81a368df34eae)), closes [#9](https://github.com/sektek/gen/issues/9)

## [0.7.2](https://github.com/sektek/gen/compare/v0.7.1...v0.7.2) (2026-09-13)

### Bug Fixes

* **gen:** skip GitHub questions after declining git init or repo creation ([#12](https://github.com/sektek/gen/issues/12)) ([19b294a](https://github.com/sektek/gen/commit/19b294a97acf06b53bc33538c539f7290c50cdd8))

## [0.7.1](https://github.com/sektek/gen/compare/v0.7.0...v0.7.1) (2026-09-13)

### Bug Fixes

* **gen:** normalize wizard default-text styling to match project-name step ([#11](https://github.com/sektek/gen/issues/11)) ([8d55aa0](https://github.com/sektek/gen/commit/8d55aa01840b2c12e88c7736f89f5c930b886a10))

## [0.7.0](https://github.com/sektek/gen/compare/v0.6.0...v0.7.0) (2026-09-12)

### Features

* pre-fill and ctrl+r-regenerate the wizard's project name step ([#10](https://github.com/sektek/gen/issues/10)) ([c22f01c](https://github.com/sektek/gen/commit/c22f01c5fcd5f782c8448170b56dbf652c1c2ea3))

## [0.6.0](https://github.com/sektek/gen/compare/v0.5.0...v0.6.0) (2026-09-12)

### Features

* wire dependency/dev-dependency CLI options into gen ([#8](https://github.com/sektek/gen/issues/8)) ([3d7c4c6](https://github.com/sektek/gen/commit/3d7c4c695466e32a2fdf71e17adab9dbc174340b)), closes [sektek/generator-js#9](https://github.com/sektek/generator-js/issues/9) [#5](https://github.com/sektek/gen/issues/5)

## [0.5.0](https://github.com/sektek/gen/compare/v0.4.0...v0.5.0) (2026-09-06)

### Features

* auto-generate an adjective-noun destination when --dest is omitted ([#7](https://github.com/sektek/gen/issues/7)) ([a02b7a0](https://github.com/sektek/gen/commit/a02b7a0d237969e5d220972d486f1b434d316c99))

## [0.4.0](https://github.com/sektek/gen/compare/v0.3.1...v0.4.0) (2026-09-06)

### Features

* UNLICENSED license implies private package and repo ([#6](https://github.com/sektek/gen/issues/6)) ([927b58f](https://github.com/sektek/gen/commit/927b58f05840c0314af5a0c2ebf3c634d368c123))

## [0.3.1](https://github.com/sektek/gen/compare/v0.3.0...v0.3.1) (2026-09-05)

### Bug Fixes

* **deps:** bump @sektek/generator-js to ^0.5.0 ([#5](https://github.com/sektek/gen/issues/5)) ([86effc4](https://github.com/sektek/gen/commit/86effc4197b26b01a2e989baa5e1a0e9c2cf309c)), closes [#3](https://github.com/sektek/gen/issues/3)

## [0.3.0](https://github.com/sektek/gen/compare/v0.2.1...v0.3.0) (2026-09-04)

### Features

* add --test-framework CLI option ([#4](https://github.com/sektek/gen/issues/4)) ([f871f62](https://github.com/sektek/gen/commit/f871f62d3de7e42cde27526498a78487e6e12813))

## [0.2.1](https://github.com/sektek/gen/compare/v0.2.0...v0.2.1) (2026-09-03)

### Bug Fixes

* **deps:** bump @sektek/generator-base to ^0.5.0 ([#3](https://github.com/sektek/gen/issues/3)) ([bfc428e](https://github.com/sektek/gen/commit/bfc428efc98a270690e23f2b27d80ca2d22abb8f))

## [0.2.0](https://github.com/sektek/gen/compare/v0.1.0...v0.2.0) (2026-08-29)

### Features

* **schema:** add GIT_OPTIONS and GITHUB_OPTIONS to the CLI schema ([#2](https://github.com/sektek/gen/issues/2)) ([78182e7](https://github.com/sektek/gen/commit/78182e7955da34b5b03d5a2c45dc87a0f0a2e28b))

## 0.1.0 (2026-08-23)

### Features

* extract @sektek/gen from workspace-generator ([538838b](https://github.com/sektek/gen/commit/538838b92c3ca72770481e2813502ca889154fbb))
