# Crawler identification

Before publishing a crawler release, regenerate the public identity from the
active release's package metadata:

```sh
node scripts/sync-crawler-identity.mjs "$HOME/Library/Application Support/Impact Search/current/package.json"
```

Commit the resulting `crawler/index.html` change and publish the site. The
static page is a release snapshot and does not access the Mac at runtime.
