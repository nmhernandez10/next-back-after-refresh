# Back doesn't render after `pushState`, `router.refresh()` and leaving the route

1. `npm install && npm run build && npm start`, then open http://localhost:3000/item
2. Press **1. pushState**
3. Press **2. refresh**
4. Press the browser's Back
5. Press **4. Home**
6. Press the browser's Back

The URL is `/item`, but the page still shows Home.
