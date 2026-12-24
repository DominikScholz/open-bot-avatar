---
'open-bot-avatar': patch
---

Compile the `glass` shader much faster on Windows (Direct3D). The ray tracer now has one call site, which stops the page freezing for many seconds the first time a glass avatar is drawn. The rendered image is unchanged.
