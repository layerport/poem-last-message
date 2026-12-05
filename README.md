# A Poem for the Last Message You Never Sent

[![Bounty](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/layerport/poem-last-message/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/layerport/poem-last-message/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

A program that writes one original poem about the last message the writer
never sent — a 2 a.m. draft, typed and deleted — to `/output/entry.txt`.

## Run

```sh
node main.ts
```

`main.ts` writes the poem to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It is deterministic: no network, no
randomness, no time dependence. Requires Node 22 or later, which runs
TypeScript directly.

See [STRATEGY.md](STRATEGY.md) for the poem's angle and craft choices.
