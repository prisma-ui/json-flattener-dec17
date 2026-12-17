# Fastest Nested JSON Flattener

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/prisma-ui/json-flattener-dec17/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/prisma-ui/json-flattener-dec17/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Flattens a JSON array of nested objects into dotted-column CSV: one recursive walk per row collecting columns in a Set, JavaScript default string sort for the header, exact cell forms (arrays as compact JSON, null as empty), RFC-style quoting only where needed, and a cache for repeated escaped cells.

## Run

`node main.ts` — reads `/input/<id>.in`, writes the CSV table to `/output/<id>.out`.
