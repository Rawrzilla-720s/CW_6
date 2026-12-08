# CW_6 · React Fundamentals

CW-06 for CSC 4370: a React 16 app built from class components.

- `src/HelloWorld.jsx` renders "Hello World!" with JSX.
- `src/Counter.jsx` keeps `count` in state and raises it with `setState()` on each click.
- `src/List.jsx` renders the `items` prop with `map()`, keyed by name.
- `src/FilteredList.jsx` combines a name search AND a Fruit / Vegetables / All dropdown (react-bootstrap 0.32).
- `src/App.js` holds the produce data and passes it to `FilteredList` as `items`.
- `src/App.css` holds the custom styling.

Live site: [https://rawrzilla-720s.github.io/CW_6](https://codd.cs.gsu.edu/~smurugavvel1/WP/CW/cw06/)

## Run it

```bash
npm install
npm start          # http://localhost:3000
npm test -- --watchAll=false
```

## Deploy

```bash
npm run deploy     # builds and pushes build/ to the gh-pages branch
```

Then in the repository's Settings → Pages, deploy from the `gh-pages` branch, `/ (root)`.
