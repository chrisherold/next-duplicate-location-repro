// Run against `next start` on port 3000. Prints how many Location headers each response carries.
import http from "node:http";

function get(path) {
  return new Promise((resolve) => {
    http.get({ host: "127.0.0.1", port: 3000, path }, (res) => {
      const locations = [];
      for (let i = 0; i < res.rawHeaders.length; i += 2) {
        if (res.rawHeaders[i].toLowerCase() === "location") locations.push(res.rawHeaders[i + 1]);
      }
      res.resume();
      resolve({ path, status: res.statusCode, cache: res.headers["x-nextjs-cache"], locations });
    });
  });
}

for (const path of ["/old/a", "/old/a"]) console.log(JSON.stringify(await get(path)));

const res = await fetch("http://127.0.0.1:3000/old/b", { redirect: "manual" });
console.log(JSON.stringify({ path: "/old/b", fetchLocation: res.headers.get("location") }));
