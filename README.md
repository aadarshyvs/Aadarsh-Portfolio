# Aadarsh Yedire | Angular Portfolio

I'm an Angular Tech Lead and frontend architect at Capgemini. I build enterprise UIs with Angular, TypeScript, RxJS and AG Grid, and lead frontend delivery from architecture through production.

## Selected work

- **Enterprise licensing platform:** Designed and owned the Angular frontend for a migration that reduced licensing costs by 80%. Lazy loading and code splitting cut initial load time by 30%.
- **Reporting automation:** Built a security reporting dashboard. Automating SonarQube report collection across 15 services cut manual effort from two hours to five minutes.
- **Elasticsearch dashboard:** Built an Angular UI for browsing indices, filtering documents and exporting results with AG Grid and typed API calls.

## Run locally

Use a Node.js version supported by this repository's Angular 17 toolchain. Install the locked dependencies and start the development server:

```sh
npm ci
npm start
```

Open `http://localhost:4200`. Run `npm test -- --watch=false --browsers=ChromeHeadless` with Chrome or Chromium available to run the unit tests.

To build with the GitHub Pages base path without deploying:

```sh
npm run build -- --configuration production --base-href /Aadarsh-Portfolio/ --output-path dist/portfolio
```
