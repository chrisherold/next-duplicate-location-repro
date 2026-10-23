# Duplicate `Location` header on an uncached `permanentRedirect`

Minimal reproduction, created from `npx create-next-app -e reproduction-template`.

`app/old/[slug]/page.tsx` is an ISR page (`revalidate = 60`, empty `generateStaticParams`) that calls `permanentRedirect('/new/<slug>')`.

## Steps

```sh
npm install
npm run build
npm run start          # serves on port 3000
node check-headers.mjs # in a second terminal
```

## Result on next@16.5.0-canary.25

```
{"path":"/old/a","status":308,"cache":"MISS","locations":["/new/a","/new/a"]}
{"path":"/old/a","status":308,"cache":"HIT","locations":["/new/a"]}
{"path":"/old/b","fetchLocation":"/new/b, /new/b"}
```

The first (cache MISS) response carries `Location` twice; the cached (HIT) response carries it once. Node's `fetch` joins the two values into `/new/b, /new/b`.

Same result on 16.4.1 and 16.4.3.
