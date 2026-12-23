
## [9.0.0](https://github.com/bitress/animal-crossing/compare/v8.3.2...v9.0.0) (2026-12-23)


### ⚠ BREAKING CHANGES

* - SeasonsAndEvents: datesNorthernHemisphere / datesSouthernHemisphere are
  replaced by per-year columns 2000Nh … 2060Sh ("Jun 27", "Jan 20 – Feb 18").
  Events on several dates are one row each ("Bug-Off (1)" … "(4)", same
  displayName). eventNotes, year, unlockDate and unlockMethod are removed.
  Types: "Shopping season" is gone; "Calendar season" and "Blooming season"
  are new.
- Items: trees and flower plants have sourceSheet "Plants" (was "Other"),
  plus buds, stems and nurseries. The 16 "present (colour)" items are one
  "present" with variations. MsgWherearenOffice00 is "Card from Paradise
  Planning". seasonEvent labels changed ("Summer shopping" → "Summer
  (shopping)", "Bug-Off" → "Bug-Off (1); …").
- Construction: the 182 unnamed entries are named Siding entries; category
  "Roofing" is "Roof".
- Images are served from nh-cdn.catalogue.ac instead of acnhcdn.com.
- Types regenerated with quicktype from the new data.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

### Features

* full data refresh from the August sheets ([e5286d4](https://github.com/bitress/animal-crossing/commit/e5286d407f587481533f82b67956a28f2e117fc3))

### [8.3.2](https://github.com/bitress/animal-crossing/compare/v8.3.1...v8.3.2) (2026-12-22)

### 8.3.1 (2026-12-22)


### ⚠ BREAKING CHANGES

* retrieve translations from the new and active spreadsheet
* remove the seasons spreadsheet in favor of the 'Seasons and Events' tab from the AC spreadsheet
* **items:** moved repetitive values from variations to the base object
* **villagers:** changed the key 'defaultClothingID' to 'defaultClothingInternalId'

### Features

* **achievements:** changed the key 'modifier' to 'modifier' ([230e9b8](https://github.com/bitress/animal-crossing/commit/230e9b83c06e977f311646976a803d9f1f019d6d))
* add 3.0.0 villagers (Cece, Mineru, Tulin, Viché) ([a39c6cb](https://github.com/bitress/animal-crossing/commit/a39c6cb241f295a52843f9b139c1e9757b3d2170))
* **categories:** add the tab 'Message Cards' to items ([c333c8b](https://github.com/bitress/animal-crossing/commit/c333c8b5b4c4e428ba2d8466e24a59b5673f93ef))
* **categories:** added support for the tab 'Nook Shopping Seasonal' ([b4b71bd](https://github.com/bitress/animal-crossing/commit/b4b71bd35278d4acb6f7b9a2b1e263dcf3b26a44))
* **categories:** rename the tools/goods tab as it contains an invalid character ([f13ec16](https://github.com/bitress/animal-crossing/commit/f13ec1635baec13eb9d8eb99183049d0d64945e0))
* **creatures:** added an array to represent the consecutive hours that a creature is available ([cd285e1](https://github.com/bitress/animal-crossing/commit/cd285e110e6cad460facbf502cb524ed434fedc0))
* **creatures:** added an array to represent the consecutive months that a creature is available for each hemisphere ([15fce75](https://github.com/bitress/animal-crossing/commit/15fce75cc2f67ff36096a99b9b11cf8f0a051554))
* generate types for 'seasons and events' ([0c9217f](https://github.com/bitress/animal-crossing/commit/0c9217fd572d16a1c595e0eb453cfeb197339a8c))
* generate types for 'seasons and events' ([85f41c7](https://github.com/bitress/animal-crossing/commit/85f41c7cdeca4b3aaff18e78c84fc1800c2b8f5c))
* implement a new exported property for the 'Seasons and Events' tab ([87cd726](https://github.com/bitress/animal-crossing/commit/87cd726c4dd747bf959611cdbc3c1fd720bf3947))
* improve mapping translations to items ([c956d6e](https://github.com/bitress/animal-crossing/commit/c956d6e679ec1e3288a6d284d42d237ed1932f11))
* improved mapping of translations ([66b3365](https://github.com/bitress/animal-crossing/commit/66b3365f8cd4bacded333ad66ce5b35665a0d0f0))
* **items/recipes:** renamed the key 'sources' to 'source' ([8f72126](https://github.com/bitress/animal-crossing/commit/8f72126f673f140ba300e42737bf928cf5568948))
* **items:** added translations for the series/themes of items ([e8ffab6](https://github.com/bitress/animal-crossing/commit/e8ffab605346c5f183c847d959b9947dccea0e3d))
* **items:** changed the value 'Not in catalog' to null ([ed89fc0](https://github.com/bitress/animal-crossing/commit/ed89fc0ac8db74a1b54b3b994014cdb42b0c60a5))
* **items:** check for patterns as well when looking for variations ([557e162](https://github.com/bitress/animal-crossing/commit/557e1627d120efc2127b13f580dec9a8953e62fb))
* **items:** make sure that items other than furnitures have translations for their pattern/variation ([7c60a9b](https://github.com/bitress/animal-crossing/commit/7c60a9b7eed59ea901afa2ab44d2a5495d6dae05))
* **items:** moved repetitive values from variations to the base object ([6076924](https://github.com/bitress/animal-crossing/commit/60769244f1f2d9c085ef35db61120977ddcd782d))
* **items:** moved static entries to the base of items ([8607145](https://github.com/bitress/animal-crossing/commit/8607145038dc97d755114a4b05d910ad9b3b4f7f))
* **items:** remove translations from recipes ([fc9ec47](https://github.com/bitress/animal-crossing/commit/fc9ec47c3aefdbfa43eb7b038e9ab6e99cd5a803))
* **items:** set the 'unlock' key to the base object for items with variations ([2b2ea8a](https://github.com/bitress/animal-crossing/commit/2b2ea8a7b15f269a9991595c5d9ecbcedf850b86))
* merged recipes into their relevant item ([bf19c71](https://github.com/bitress/animal-crossing/commit/bf19c71deb712d80a9af728f840c6804bf88452d))
* minify json files for the package ([ba59032](https://github.com/bitress/animal-crossing/commit/ba59032ee44e266d122a74a5358dd3c1c61194aa))
* **npcs:** added support for the new spreadsheet: special npcs ([6daa2c2](https://github.com/bitress/animal-crossing/commit/6daa2c2a8d443556525f7722d29cbbda2d0bf3db))
* **recipe:** ensure translations for materials are picked from the correct source sheets ([1637110](https://github.com/bitress/animal-crossing/commit/163711046c2e8486b10e3487fb292de783b361a6))
* **recipes:** added translations for materials ([fb6f5cc](https://github.com/bitress/animal-crossing/commit/fb6f5cc8cd2cd1e6c4a99e2e216138287521ad9a))
* retrieve translations from the new and active spreadsheet ([78347ec](https://github.com/bitress/animal-crossing/commit/78347ec9ac2781789bb638a1c5c67ce5ad993522))
* separate values from the key 'unlockNotes' ([71de3ee](https://github.com/bitress/animal-crossing/commit/71de3ee5e178474b0f74a37c666a8be9fe41a0f1))
* separated specific values of items into an array ([c772f9c](https://github.com/bitress/animal-crossing/commit/c772f9c7286952661618ec4865819312b788a58b))
* **style:** split the description/catchphrases of items into an array ([e1f4c0b](https://github.com/bitress/animal-crossing/commit/e1f4c0bfb8a98f9c78aa4295e8b07e259df1bf95))
* support two styles for items ([2b36ce3](https://github.com/bitress/animal-crossing/commit/2b36ce3124fed7e327f75a3f351e538388166659))
* **translations:** support translations for variations of items other than furnitures ([aa0fbdc](https://github.com/bitress/animal-crossing/commit/aa0fbdc3aa7911a439ee14588c977031fadad50f))
* updated categories for the summer update of ac ([04d2486](https://github.com/bitress/animal-crossing/commit/04d248629ce5b5bb14b33a363fe14aae33f8e809))
* **util/separate:** update typings for parameters ([449541a](https://github.com/bitress/animal-crossing/commit/449541acf817fd64993990157b6127fd2d5a3fba))
* **villagers:** changed the array furnitureList to numbers ([4901431](https://github.com/bitress/animal-crossing/commit/4901431d8515fb04a850c1c47711c7dc394a75d4))
* **villagers:** changed the key 'defaultClothingID' to 'defaultClothingInternalId' ([4761462](https://github.com/bitress/animal-crossing/commit/4761462bd9e3ed37be1ec47836fdda50950315c6))


### Bug Fixes

* **creatures:** fix the misspelling of 'hemisphere' ([70cd6b8](https://github.com/bitress/animal-crossing/commit/70cd6b80e89beed27542486fc62d61d1fbeb1791))
* **documentation:** fix invalid characters within generated types ([bea9ebf](https://github.com/bitress/animal-crossing/commit/bea9ebf145bcb7fbb867ae9888ce726d0f8f519e))
* ensure that the names of translations are in english before checking ([9dccb9b](https://github.com/bitress/animal-crossing/commit/9dccb9beec6bd875314af5df78d868d89095b3fd))
* fixed keys to separate from achievements ([3c612f6](https://github.com/bitress/animal-crossing/commit/3c612f6739c22ad7843b3974cab7880019da7ce3))
* ignore message cards when setting recipes for items ([2c57b7e](https://github.com/bitress/animal-crossing/commit/2c57b7e93e0c8437ba25887fe3bddea172e90fe0))
* **items:** correctly set translations for patterns ([066c5b3](https://github.com/bitress/animal-crossing/commit/066c5b3aa744c16b7a06602cbff96abe68f69c4e))
* **items:** correctly set translations for patterns ([eede6fe](https://github.com/bitress/animal-crossing/commit/eede6fe313d717552ed8261ceb832855ae5df610))
* **items:** ensure that a valid translation has been found ([c386989](https://github.com/bitress/animal-crossing/commit/c3869897d341f75fa77a0d16b2e0edcaa3a2f833))
* **spreadsheets:** use the new translation spreadsheet ([70f1447](https://github.com/bitress/animal-crossing/commit/70f144780ad25bf03faaa36c9545f72d3e175c4d))
* **translations:** ensure translations are picked from desired source sheets ([0dfe46d](https://github.com/bitress/animal-crossing/commit/0dfe46d5c9d399c59a81a4728dd9ef9c4692cef2))
* **translations:** separate the checks when looking for variations so both checks are ensured ([702d5e1](https://github.com/bitress/animal-crossing/commit/702d5e1e76975b6a2f0d5f0a1965bee6d91479c5))
* **translations:** set the correct name for translations of catchphrases ([5340347](https://github.com/bitress/animal-crossing/commit/53403472f10686e9244e54c54dc3ea9f847ef523))
* update property for the spreadsheet module ([ac4c5a8](https://github.com/bitress/animal-crossing/commit/ac4c5a8e26306b0310693121b6f980e4c44048c9))
* **util/separate:** return an empty array if null is given ([7940eb4](https://github.com/bitress/animal-crossing/commit/7940eb4ae91566f36046853b39a054062a714ead))


### Formatting

* **json:** add the key 'style' to the list of values to separate ([c914370](https://github.com/bitress/animal-crossing/commit/c91437012a32e31053d5d1114f0d1c19ac96b64c))
* **json:** add the key 'style' to the list of values to separate ([971bf8d](https://github.com/bitress/animal-crossing/commit/971bf8d576cff36b446b69d99ed64374d9367942))
* **json:** alphabetized output ([341cd2b](https://github.com/bitress/animal-crossing/commit/341cd2b9a1bfa55e3d8032d6497270d07393a355))
* **json:** moved the generated json files into a sub-directory ([a0c7484](https://github.com/bitress/animal-crossing/commit/a0c7484a853c7e97fb6036389fa3029241419337))
* **json:** moved the generated json files into a sub-directory ([c95562f](https://github.com/bitress/animal-crossing/commit/c95562f7577374fe0bf622914554abe1417a7fd6))


### Refactor

* favor exporting constants ([009a7c9](https://github.com/bitress/animal-crossing/commit/009a7c9c8b2ffd27aa832fb70a051dcfae1f82a3))
* refactor codebase ([5e90912](https://github.com/bitress/animal-crossing/commit/5e90912928fd8cdaa1ddbc0deef4f4ceddbb5923))
* refactor codebase ([08aa9e6](https://github.com/bitress/animal-crossing/commit/08aa9e6a8c96c44a15245a0625c8c071fee55d9d))
* refactor codebase ([027d7f7](https://github.com/bitress/animal-crossing/commit/027d7f711d60bb274fe95174ed37242ecf89baa0))
* **util:** move readdir into it's own file ([409ae08](https://github.com/bitress/animal-crossing/commit/409ae085c531ab897f756ec4178b926278b41d4f))


### Build System

* ensure scripts finish successfully before running another script ([54624e7](https://github.com/bitress/animal-crossing/commit/54624e7d4f5d7fde7f3ddbea13ac2fd0d23c4499))
* fix the header for the 'remove' section ([92189b8](https://github.com/bitress/animal-crossing/commit/92189b86bbc23b72cbcd9d370e5f5a14f43eb912))
* implement a config file for building changelogs ([a17fa5f](https://github.com/bitress/animal-crossing/commit/a17fa5f7ef05b9239b1901a10c90d4592960c08f))
* implement a new section for additions/changes ([381b0d1](https://github.com/bitress/animal-crossing/commit/381b0d1965cb06e6fc4492b2e2e11aff1910e2c9))
* implement a new section for aspects that are removed ([13c59d6](https://github.com/bitress/animal-crossing/commit/13c59d6b843e609f2c3ceb11cb5dbe46ce6f9743))


### Removals

* remove 'ids' ([2eb75b4](https://github.com/bitress/animal-crossing/commit/2eb75b402a212c160d602a7c0d4bacfaf630693a))
* remove the seasons spreadsheet in favor of the 'Seasons and Events' tab from the AC spreadsheet ([7a44ba3](https://github.com/bitress/animal-crossing/commit/7a44ba334ef34710ef6e8bead2332f88fb348c7c))


### Additions

* 3.0.0 items, Cornimer and hotel achievements ([c731f97](https://github.com/bitress/animal-crossing/commit/c731f97d66289f03e6253838cc82f360219bad23))
* implement additions/changes from 1/29 to 2/27 ([7075ff6](https://github.com/bitress/animal-crossing/commit/7075ff6813ba6ce5f759b414ada376247f4946d4))
* implement additions/changes from 10/1 ([2a3ab44](https://github.com/bitress/animal-crossing/commit/2a3ab4499f50460dbbda3592684b965c9b97decc))
* implement additions/changes from 10/3 to 10/12 ([ec2a9ec](https://github.com/bitress/animal-crossing/commit/ec2a9ec07c1490d8de408235026797c4ac1544b0))
* implement additions/changes from 3/21 to 5/24 ([ffb1ac1](https://github.com/bitress/animal-crossing/commit/ffb1ac1735ba596f9a0fb7f09662cae9d61a58fd))
* implement additions/changes from 5/24 to 8/2 ([8f77172](https://github.com/bitress/animal-crossing/commit/8f7717272b9089cd5f95d6a3c710ab61e2a9bdf0))
* implement additions/changes from 8/14 to 9/17 ([1f88956](https://github.com/bitress/animal-crossing/commit/1f8895672bc7f40345f9ef916f374948edc0817f))
* implement additions/changes from the 1.9.0 update ([97fa125](https://github.com/bitress/animal-crossing/commit/97fa1250b73a4274d507c4a77d4d67b01ac36018))
* implement additions/changes from the december update ([6fbca0f](https://github.com/bitress/animal-crossing/commit/6fbca0fa06823d0fed0384a28a7e7d64b4b4d663))
* implement additions/changes from the festival update ([f6681dc](https://github.com/bitress/animal-crossing/commit/f6681dcbb8db8bb5eb7dbbdf26db1b4127bda1f9))
* implement additions/changes from the halloween update ([b73643e](https://github.com/bitress/animal-crossing/commit/b73643e7083a3e1087b65b4c0e0d6b3100e94470))
* implement additions/changes from the latest update ([d1d2b0f](https://github.com/bitress/animal-crossing/commit/d1d2b0f0f3c36d2e9066a53333751adf3900abd1))
* implement additions/changes from the latest update ([2ce2604](https://github.com/bitress/animal-crossing/commit/2ce2604b06c973873e185a0a59d1a142f3b65360))
* implement additions/changes from the new year update ([e5028e4](https://github.com/bitress/animal-crossing/commit/e5028e48341abdc020015e54907d37d2aebc4f32))
* implement additions/changes from the turkey day update ([45af291](https://github.com/bitress/animal-crossing/commit/45af29162c74924198c86dba41a4724df8fc9163))
* implement additions/changes up to 1/06 ([cef1b61](https://github.com/bitress/animal-crossing/commit/cef1b613836ef48773de220888db90e9776f7673))
* implement additions/changes up to 10/2 ([ed9af2c](https://github.com/bitress/animal-crossing/commit/ed9af2c7dac91d003cbf58920dc4d42b579c7f5f))
* implement changes/fixes ([667fafa](https://github.com/bitress/animal-crossing/commit/667fafa9074bc805ad1d614498a6ba5a787e6c13))
* implement translations for new items ([ad07f6a](https://github.com/bitress/animal-crossing/commit/ad07f6a8b345ffa40a8d609dbcd53bad157554f8))

## [8.2.0](https://github.com/Norviah/animal-crossing/compare/v8.1.0...v8.2.0) (2022-01-07)


### Features

* minify json files for the package ([199214e](https://github.com/Norviah/animal-crossing/commit/199214ec99880012bff83088fcedb3605de869a4))

## [8.1.0](https://github.com/Norviah/animal-crossing/compare/v8.0.0...v8.1.0) (2022-01-07)


### Additions

* implement additions/changes up to 1/06 ([281ce9b](https://github.com/Norviah/animal-crossing/commit/281ce9bf5347f5eac3339f8133692a88fc6a27fa))

## [8.0.0](https://github.com/Norviah/animal-crossing/compare/v7.8.0...v8.0.0) (2021-12-06)


### ⚠ BREAKING CHANGES

* retrieve translations from the new and active spreadsheet

### Features

* **categories:** rename the tools/goods tab as it contains an invalid character ([10c9442](https://github.com/Norviah/animal-crossing/commit/10c9442ecc27812b1f2751b79af97334a768535b))
* retrieve translations from the new and active spreadsheet ([299da3a](https://github.com/Norviah/animal-crossing/commit/299da3a2d91cc63503f4f0309623833071fe02c1))


### Bug Fixes

* **documentation:** fix invalid characters within generated types ([bcfe477](https://github.com/Norviah/animal-crossing/commit/bcfe47782665dfac8fd0456da535ecb839d9ea0c))
* **spreadsheets:** use the new translation spreadsheet ([8018371](https://github.com/Norviah/animal-crossing/commit/8018371061fbaebc3afa8d9975372b7f8897ec31))
* **translations:** set the correct name for translations of catchphrases ([d6e407b](https://github.com/Norviah/animal-crossing/commit/d6e407b05e40a4945d6930dc726b1c0f6c7f83a3))
* update property for the spreadsheet module ([7f067de](https://github.com/Norviah/animal-crossing/commit/7f067de53a57d45db73c4769d43b2092f612df7d))

## [7.8.0](https://github.com/Norviah/animal-crossing/compare/v7.7.0...v7.8.0) (2021-10-03)


### Additions

* implement additions/changes up to 10/2 ([fc1c04c](https://github.com/Norviah/animal-crossing/commit/fc1c04cd492d504091e04f122044e933311c9637))

## [7.7.0](https://github.com/Norviah/animal-crossing/compare/v7.6.0...v7.7.0) (2021-08-02)


### Additions

* implement additions/changes from 5/24 to 8/2 ([0abcdca](https://github.com/Norviah/animal-crossing/commit/0abcdca728d613a30048f17a9ff6cea75434efa0))

## [7.6.0](https://github.com/Norviah/animal-crossing/compare/v7.3.0...v7.6.0) (2021-05-24)


### Features

* **util/separate:** update typings for parameters ([55eae51](https://github.com/Norviah/animal-crossing/commit/55eae51a0adcab55faeada9eef9cd1bce5345742))


### Bug Fixes

* **util/separate:** return an empty array if null is given ([db7b614](https://github.com/Norviah/animal-crossing/commit/db7b61432ab0aaa40c3bead5cf81514ffea8dd5e))


### Additions

* implement additions/changes from 3/21 to 5/24 ([0a43cf5](https://github.com/Norviah/animal-crossing/commit/0a43cf589e085743511447fcb47324af55117544))
* implement additions/changes from the 1.9.0 update ([966151a](https://github.com/Norviah/animal-crossing/commit/966151aafe733838a261aebcaa84b1c417dd8aed))

## [7.5.0](https://github.com/Norviah/animal-crossing/compare/v7.3.0...v7.5.0) (2021-05-24)


### Features

* **util/separate:** update typings for parameters ([55eae51](https://github.com/Norviah/animal-crossing/commit/55eae51a0adcab55faeada9eef9cd1bce5345742))


### Bug Fixes

* **util/separate:** return an empty array if null is given ([db7b614](https://github.com/Norviah/animal-crossing/commit/db7b61432ab0aaa40c3bead5cf81514ffea8dd5e))


### Additions

* implement additions/changes from 3/21 to 5/24 ([0a43cf5](https://github.com/Norviah/animal-crossing/commit/0a43cf589e085743511447fcb47324af55117544))
* implement additions/changes from the 1.9.0 update ([966151a](https://github.com/Norviah/animal-crossing/commit/966151aafe733838a261aebcaa84b1c417dd8aed))

## [7.4.0](https://github.com/Norviah/animal-crossing/compare/v7.3.0...v7.4.0) (2021-03-21)


### Features

* **util/separate:** update typings for parameters ([55eae51](https://github.com/Norviah/animal-crossing/commit/55eae51a0adcab55faeada9eef9cd1bce5345742))


### Bug Fixes

* **util/separate:** return an empty array if null is given ([db7b614](https://github.com/Norviah/animal-crossing/commit/db7b61432ab0aaa40c3bead5cf81514ffea8dd5e))


### Additions

* implement additions/changes from the 1.9.0 update ([966151a](https://github.com/Norviah/animal-crossing/commit/966151aafe733838a261aebcaa84b1c417dd8aed))

## [7.3.0](https://github.com/Norviah/animal-crossing/compare/v7.3.0...v7.4.0) (2021-03-21)


### Additions

* implement additions/changes from 1/29 to 2/27 ([d658b73](https://github.com/Norviah/animal-crossing/commit/d658b73dc9210e336c2748356932b79c66268a8e))

## [7.2.0](https://github.com/Norviah/animal-crossing/compare/v7.1.0...v7.2.0) (2021-01-29)


### Additions

* implement additions/changes from the festival update ([0fcac2a](https://github.com/Norviah/animal-crossing/commit/0fcac2abf6974cc8aafde118470f9dd6e9e72d1d))

## [7.1.0](https://github.com/Norviah/animal-crossing/compare/v7.0.0...v7.1.0) (2021-01-01)


### Bug Fixes

* ignore message cards when setting recipes for items ([7dc871b](https://github.com/Norviah/animal-crossing/commit/7dc871b7528d028bca4e41d34049b2005b5a34cb))


### Additions

* implement additions/changes from the new year update ([4c72bc9](https://github.com/Norviah/animal-crossing/commit/4c72bc9555c22a079ae880c89dca702c3557ae04))

## [7.0.0](https://github.com/Norviah/animal-crossing/compare/v6.13.0...v7.0.0) (2020-12-04)


### ⚠ BREAKING CHANGES

* remove the seasons spreadsheet in favor of the 'Seasons and Events' tab from the AC spreadsheet

### Features

* generate types for 'seasons and events' ([f22c64d](https://github.com/Norviah/animal-crossing/commit/f22c64d2dd4e5e8ab517e96e489bb03bb14c212f))
* generate types for 'seasons and events' ([6d5cc14](https://github.com/Norviah/animal-crossing/commit/6d5cc142146ec36393db1a98a0515cf458bf778c))
* implement a new exported property for the 'Seasons and Events' tab ([a06a85c](https://github.com/Norviah/animal-crossing/commit/a06a85c32ac0e6355bdd9c03a76200751cf06198))


### Removals

* remove the seasons spreadsheet in favor of the 'Seasons and Events' tab from the AC spreadsheet ([9170d50](https://github.com/Norviah/animal-crossing/commit/9170d502c950845ddb1853567f2b2f979e9ca01e))


### Additions

* implement additions/changes from the december update ([aa33ca0](https://github.com/Norviah/animal-crossing/commit/aa33ca0d3bff6f713b4890993d3a4452c384173e))

## [6.13.0](https://github.com/Norviah/animal-crossing/compare/v6.12.0...v6.13.0) (2020-11-25)


### Additions

* implement additions/changes from the turkey day update ([5291937](https://github.com/Norviah/animal-crossing/commit/52919376585bd0e08d1148ff03a25cc412b679de))

## [6.12.0](https://github.com/Norviah/animal-crossing/compare/v6.11.0...v6.12.0) (2020-11-20)


### Build System

* ensure scripts finish successfully before running another script ([8c7d5d0](https://github.com/Norviah/animal-crossing/commit/8c7d5d0e6000d3af5cd92e7920e7a72b7bb99573))


### Additions

* implement translations for new items ([e7f6b4e](https://github.com/Norviah/animal-crossing/commit/e7f6b4ebed5b94a04ff4b3b833f2bc5c305a186b))

## [6.11.0](https://github.com/Norviah/animal-crossing/compare/v6.10.0...v6.11.0) (2020-11-20)


### Additions

* implement additions/changes from the latest update ([bbf0b9c](https://github.com/Norviah/animal-crossing/commit/bbf0b9c5efcb7319105928a81c4540ed8af49b45))
* implement additions/changes from the latest update ([69e974a](https://github.com/Norviah/animal-crossing/commit/69e974a5bc87dc945bb7f943b27c7e8a3de620c6))

## [6.10.0](https://github.com/Norviah/animal-crossing/compare/v6.9.1...v6.10.0) (2020-10-19)


### Additions

* implement additions/changes from 10/3 to 10/12 ([78b7d91](https://github.com/Norviah/animal-crossing/commit/78b7d91cfb0d511c54e588c4a3241a890246ff48))

### [6.9.1](https://github.com/Norviah/animal-crossing/compare/v6.9.0...v6.9.1) (2020-10-02)


### Features

* **recipe:** ensure translations for materials are picked from the correct source sheets ([8b7fa77](https://github.com/Norviah/animal-crossing/commit/8b7fa77c19e0382d49de86597b426c07ee69c452))


### Bug Fixes

* **translations:** ensure translations are picked from desired source sheets ([e51075e](https://github.com/Norviah/animal-crossing/commit/e51075e7a5ee4d17584d9a6c8a8c72411f5555f2))


### Additions

* implement changes/fixes ([befe3d4](https://github.com/Norviah/animal-crossing/commit/befe3d4ad94459d67ebee31c93321233365fabd4))

## [6.9.0](https://github.com/Norviah/animal-crossing/compare/v6.8.1...v6.9.0) (2020-10-02)


### Features

* **items:** remove translations from recipes ([4e70f44](https://github.com/Norviah/animal-crossing/commit/4e70f44b902cababe3cbb63afe19df8be4535997))


### Additions

* implement additions/changes from 10/1 ([34a435a](https://github.com/Norviah/animal-crossing/commit/34a435a021ac7dcee74d85568d721ba5c0ef7f0f))

### [6.8.1](https://github.com/Norviah/animal-crossing/compare/v6.8.0...v6.8.1) (2020-10-01)


### Bug Fixes

* **creatures:** fix the misspelling of 'hemisphere' ([06515c1](https://github.com/Norviah/animal-crossing/commit/06515c18f83784b1ba3a69d0119537e9c9a80e01))


### Build System

* fix the header for the 'remove' section ([c9eb585](https://github.com/Norviah/animal-crossing/commit/c9eb58565ca5e16441b5d619fb9aba3e7c6970d4))

## [6.8.0](https://github.com/Norviah/animal-crossing/compare/v6.7.0...v6.8.0) (2020-09-30)


### Features

* improve mapping translations to items ([67a582e](https://github.com/Norviah/animal-crossing/commit/67a582e001334da06fa1deef24465142f79b2175))


### Removals

* remove 'ids' ([08652a4](https://github.com/Norviah/animal-crossing/commit/08652a411b64bf7640b7aeb50c90f4d3ed0adcbd))


### Build System

* implement a new section for aspects that are removed ([f38ccbd](https://github.com/Norviah/animal-crossing/commit/f38ccbdfbcee0dbdf81fa64fdb9a36fc8bf93737))


### Refactor

* favor exporting constants ([3e0053e](https://github.com/Norviah/animal-crossing/commit/3e0053e771c1ab00992fa1d3ee8dcabc96d840a4))
* refactor codebase ([6476932](https://github.com/Norviah/animal-crossing/commit/64769323657c0deb1c753ed0ef31241e2c675e52))
* refactor codebase ([7246cf6](https://github.com/Norviah/animal-crossing/commit/7246cf68247c990177c7438c495ab0d168e82611))
* refactor codebase ([a064f15](https://github.com/Norviah/animal-crossing/commit/a064f150e2d5d42e1bdb770df4c3975475afbc24))
* **util:** move readdir into it's own file ([820f533](https://github.com/Norviah/animal-crossing/commit/820f533ddab15073ac0d09efc278316bde487b9c))


### Additions

* implement additions/changes from the halloween update ([5f0fdfb](https://github.com/Norviah/animal-crossing/commit/5f0fdfb5c8b837151cb00b9fafa3a23e223702e6))

## [6.7.0](https://github.com/Norviah/animal-crossing/compare/v6.6.1...v6.7.0) (2020-09-25)


### Features

* separate values from the key 'unlockNotes' ([457a971](https://github.com/Norviah/animal-crossing/commit/457a971c06f9f00b5663015df4f70799a90d07e9))
* **categories:** add the tab 'Message Cards' to items ([52bbd3f](https://github.com/Norviah/animal-crossing/commit/52bbd3fcfe9fed255f8bd902e409df48edcf9672))
* **items:** set the 'unlock' key to the base object for items with variations ([79f1637](https://github.com/Norviah/animal-crossing/commit/79f1637da760a65e3aabd087dfde9c1f5a9d9522))
* support two styles for items ([ac736df](https://github.com/Norviah/animal-crossing/commit/ac736df1093e66c3ca011a4612c2b5282f3ca408))


### Additions

* implement additions/changes from 8/14 to 9/17 ([9f9e9e4](https://github.com/Norviah/animal-crossing/commit/9f9e9e4767772d82ec4e6f2efe302301cdb2b3d2))


### Build System

* implement a config file for building changelogs ([682361d](https://github.com/Norviah/animal-crossing/commit/682361d0a0d7ad7fff5051c8ce1ff2331c840216))
* implement a new section for additions/changes ([bd50236](https://github.com/Norviah/animal-crossing/commit/bd50236a325efb86275c49fafa41c0a81f861d23))

### [6.6.1](https://github.com/Norviah/animal-crossing/compare/v6.6.0...v6.6.1) (2020-08-14)


### Bug Fixes

* **translations:** separate the checks when looking for variations so both checks are ensured ([738a792](https://github.com/Norviah/animal-crossing/commit/738a792681dd3c44d973fa939a1cf7aaf1e6ac29))

## [6.6.0](https://github.com/Norviah/animal-crossing/compare/v6.5.0...v6.6.0) (2020-08-12)


### Features

* **items:** check for patterns as well when looking for variations ([fbef868](https://github.com/Norviah/animal-crossing/commit/fbef868839c910839e3f5a8ac5f8d1bf53e032c4))


### Bug Fixes

* **items:** ensure that a valid translation has been found ([fc7c924](https://github.com/Norviah/animal-crossing/commit/fc7c924ee5d47d2168aa841ae281d44ba48e6c2a))

## [6.5.0](https://github.com/Norviah/animal-crossing/compare/v6.4.0...v6.5.0) (2020-08-06)


### Features

* **translations:** support translations for variations of items other than furnitures ([37a256e](https://github.com/Norviah/animal-crossing/commit/37a256e27599c3a6d79dcfa1827d9bc5bad59197))


### Bug Fixes

* ensure that the names of translations are in english before checking ([64d3b2b](https://github.com/Norviah/animal-crossing/commit/64d3b2b8429cad48c2f7c702f8921f040190f787))

## [6.4.0](https://github.com/Norviah/animal-crossing/compare/v6.3.0...v6.4.0) (2020-07-30)


### Features

* **categories:** added support for the tab 'Nook Shopping Seasonal' ([4ac4ba9](https://github.com/Norviah/animal-crossing/commit/4ac4ba97ebd4cc1967e61d31daa816c0f0fb05bf))

## [6.1.0](https://github.com/Norviah/animal-crossing/compare/v6.0.0...v6.1.0) (2020-07-17)


### Features

* **npcs:** added support for the new spreadsheet: special npcs ([ba82ab6](https://github.com/Norviah/animal-crossing/commit/ba82ab6c9469d0e9ef96de1a92c376a1b94753f5))

## [6.0.0](https://github.com/Norviah/animal-crossing/compare/v5.2.0...v6.0.0) (2020-07-15)


### ⚠ BREAKING CHANGES

* **items:** moved repetitive values from variations to the base object

### Features

* **items:** moved repetitive values from variations to the base object ([0f4888a](https://github.com/Norviah/animal-crossing/commit/0f4888a1f680855d3a801d685648952bb0c5220a))

## [5.1.0](https://github.com/Norviah/animal-crossing/compare/v5.0.0...v5.1.0) (2020-07-10)


### Features

* **recipes:** added translations for materials ([a002b35](https://github.com/Norviah/animal-crossing/commit/a002b3520c7ce1dfd99b4946330c165c284c4d00))

## [5.0.0](https://github.com/Norviah/animal-crossing/compare/v4.5.1...v5.0.0) (2020-07-09)


### Features

* **items/recipes:** renamed the key 'sources' to 'source' ([1708eda](https://github.com/Norviah/animal-crossing/commit/1708eda6631c1bebf072c3cf63666ae6763c0464))

### [4.5.1](https://github.com/Norviah/animal-crossing/compare/v4.5.0...v4.5.1) (2020-07-09)


### Bug Fixes

* **items:** correctly set translations for patterns ([cd08762](https://github.com/Norviah/animal-crossing/commit/cd08762beb57886b7173d01671a6d1dea7ab7dbb))

## [4.5.0](https://github.com/Norviah/animal-crossing/compare/v4.4.0...v4.5.0) (2020-07-08)


### Features

* **items:** added translations for the series/themes of items ([f4f077d](https://github.com/Norviah/animal-crossing/commit/f4f077deabea17f32fef0b99201c4d0052373950))
* **items:** make sure that items other than furnitures have translations for their pattern/variation ([93b25b1](https://github.com/Norviah/animal-crossing/commit/93b25b1d096739d1d5c1f1e7ebaf84dcfe7e11f2))


### Bug Fixes

* **items:** correctly set translations for patterns ([caec6ad](https://github.com/Norviah/animal-crossing/commit/caec6ada78d9ca29745e9e0e9f594312eac698ba))

## [4.3.0](https://github.com/Norviah/animal-crossing/compare/v4.2.0...v4.3.0) (2020-07-06)


### Features

* **style:** split the description/catchphrases of items into an array ([1959535](https://github.com/Norviah/animal-crossing/commit/1959535da7119398c5f88d920e54d42d322895d8))

## [4.2.0](https://github.com/Norviah/animal-crossing/compare/v4.1.0...v4.2.0) (2020-07-05)


### Features

* **villagers:** changed the array furnitureList to numbers ([95a2959](https://github.com/Norviah/animal-crossing/commit/95a2959f02f94a76f1977efabd20ade7a166fa69))

## [4.0.0](https://github.com/Norviah/animal-crossing/compare/v3.0.0...v4.0.0) (2020-07-04)


### Features

* **creatures:** added an array to represent the consecutive hours that a creature is available ([1f1553d](https://github.com/Norviah/animal-crossing/commit/1f1553ddaf56b765711f1cc0be591522f7bc6692))
* **creatures:** added an array to represent the consecutive months that a creature is available for each hemisphere ([350931d](https://github.com/Norviah/animal-crossing/commit/350931d4caf1d523855ebd967fcf9a9c74d900d3))
* **items:** changed the value 'Not in catalog' to null ([18dc317](https://github.com/Norviah/animal-crossing/commit/18dc317e0eb69410579d8fdbf639fcee82b2c3e9))

## [3.0.0](https://github.com/Norviah/animal-crossing/compare/v2.0.0...v3.0.0) (2020-07-03)


### Features

* updated categories for the summer update of ac ([4ea4a91](https://github.com/Norviah/animal-crossing/commit/4ea4a91bece586b76a2bc9a715af3772306768f8))
* **achievements:** changed the key 'modifier' to 'modifier' ([068a77c](https://github.com/Norviah/animal-crossing/commit/068a77c2f558575df3340f048f4b7beae9e6bb50))
* **items:** moved static entries to the base of items ([556d6ec](https://github.com/Norviah/animal-crossing/commit/556d6ec47e6b9bdaac8cc2a7e94591055fcb0073))

## [2.0.0](https://github.com/Norviah/animal-crossing/compare/v1.2.1...v2.0.0) (2020-06-22)


### ⚠ BREAKING CHANGES

* **villagers:** changed the key 'defaultClothingID' to 'defaultClothingInternalId'

### Features

* **villagers:** changed the key 'defaultClothingID' to 'defaultClothingInternalId' ([821b23e](https://github.com/Norviah/animal-crossing/commit/821b23e8e008dcdd163a7aa3f64aa8cf505c4ac5))

## [1.2.0](https://github.com/Norviah/animal-crossing/compare/v1.1.1...v1.2.0) (2020-06-19)


### Features

* merged recipes into their relevant item ([02b4c7f](https://github.com/Norviah/animal-crossing/commit/02b4c7f565751b73c2e27568d1fd24778b5f5a6f))

### [1.1.1](https://github.com/Norviah/animal-crossing/compare/v1.1.0...v1.1.1) (2020-06-15)


### Features

* separated specific values of items into an array ([d7e0652](https://github.com/Norviah/animal-crossing/commit/d7e0652485ca9bc9b32b6f7fd4575823965e8457))


### Bug Fixes

* fixed keys to separate from achievements ([d20f7e8](https://github.com/Norviah/animal-crossing/commit/d20f7e8b590b3473e381107eed4bea0bbab79201))

## [1.1.0](https://github.com/Norviah/animal-crossing/compare/v1.0.0...v1.1.0) (2020-06-15)


### Features

* improved mapping of translations ([d672a60](https://github.com/Norviah/animal-crossing/commit/d672a601cf160237419317101d6dc947b2d3e6a7))

## 1.0.0 (2020-06-11)
