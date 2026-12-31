---
bump: patch
---
the descriptor check fails when `trellis.json` is there but cannot be read or parsed, instead of skipping it; `readTrellisClaims` throws in that case
