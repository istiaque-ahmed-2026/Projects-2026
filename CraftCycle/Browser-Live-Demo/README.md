# Browser Live Demo — Classic Bangladesh Edition

- Live demo: https://craftcycle-java-demo.vercel.app/
- Compiled Java JAR: https://craftcycle-java-demo.vercel.app/craftcycle.jar
- Photo credits: https://craftcycle-java-demo.vercel.app/photo-credits.txt
- Production deployment: `dpl_9k49mNSfkuYW6z2ZeCbM5QyPzZVk`
- Vercel project: `craftcycle-java-demo`
- Build: JDK 21, CheerpJ 5.0, original Swing layout with polished header and six Bangladeshi sample products.

## Exact browser source snapshot

[Download source archive](./craftcycle-browser-source.zip) — all 23 source files from the production deployment, including Java classes, catalog configuration and patch, original logo, web launcher, photo credit notes, build configuration and smoke tests. Each source file was checked against the deployment file SHA-1 before archiving; the ZIP was subsequently checked using SHA-256. The source archive is separate from the historical NetBeans source in [Original-Java-Swing](../Original-Java-Swing/).

| Item | Value |
| --- | --- |
| Source files | 23 |
| ZIP size | 62,679 bytes |
| SHA-256 | `8c27d62c642b6dea8e8fb492c3c280f507a9962864deb901c6fbf12cf1252793` |

## Rebuild

Download and extract the ZIP to a fresh folder. On a Linux or compatible Bash environment, with Python 3, curl, unzip and network access:

```bash
unzip craftcycle-browser-source.zip -d craftcycle-browser
cd craftcycle-browser
bash build.sh
```

The build prepares a Java 21 JAR, downloads and validates the demonstration images and Bengali font, applies the catalog adaptation, compiles Java, executes smoke tests and writes the static site to `public/`. Use a fresh extraction for another build because the catalog patch modifies the copied source. To serve the generated site locally:

```bash
python3 -m http.server 8000 --directory public
```

Open http://localhost:8000 in a desktop browser. The build and CheerpJ runtime need internet access. External assets are subject to their own availability and licenses; this is a source snapshot, not a fully offline package.

## Verification and limits

- Verified: Java compilation, six photos, registration/login validation, product save, headless search and alignment checks; production READY and HTTP 200.
- A separate preview rebuilt the source and exported the archive; production was not replaced.
- Not independently verified: complete CheerpJ browser interaction and Bangla visual rendering. No actual financial transactions or production authentication.
- Team authorship and image credits preserved; no new general redistribution license is asserted.

[Main project documentation](../README.md)
