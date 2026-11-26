# Snooze Button Roast

[![make.fun](https://make.fun/badge/u-carbon-forge-snooze-button-roast-14cbafc6.svg)](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6)
[![Rank](https://make.fun/badge/u-carbon-forge-snooze-button-roast-14cbafc6/huydieu9296/snooze-button-roast/rank.svg)](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6)
[![Reward](https://make.fun/badge/u-carbon-forge-snooze-button-roast-14cbafc6/huydieu9296/snooze-button-roast/reward.svg)](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6)

One line, best laugh: a roast of the snooze button — my entry for the [make.fun bounty](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6).

## The line

> Six AM on a Saturday — even the sun sleeps in, but my snooze button is wide awake, ruining my weekend nine minutes at a time.

(125 characters — under the 200-character limit.)

## Why it lands

The joke turns the snooze button into the villain of the weekend. Saturday at 6 AM is sacred: even the sun is still asleep. Yet the one thing in the house that is wide awake is the button whose entire job is to let you sleep — and it spends its energy waking you up again, nine minutes at a time, until the morning is gone. The button isn't helping you rest; it's the most punctual thing in your life, and it uses that punctuality against you.

## Run

```sh
node main.ts   # validates entry.txt and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt)
```

## How it works

`main.ts` reads `entry.txt` next to itself (resolved from `import.meta.url`, so it works from any working directory), checks the line is non-empty, a single line, and at most 200 characters, then writes it byte-identical to the output directory. No network, no secrets, no dependencies.

## Testing

```sh
mkdir -p /tmp/snooze-test-out
cd /tmp   # any foreign directory works — the entry path is resolved from the file, not the CWD
MAKEFUN_OUTPUT_DIR=/tmp/snooze-test-out node ~/workspace/makefun/u-carbon-forge-snooze-button-roast-14cbafc6/main.ts
diff ~/workspace/makefun/u-carbon-forge-snooze-button-roast-14cbafc6/entry.txt /tmp/snooze-test-out/entry.txt && echo BYTE-IDENTICAL
```
