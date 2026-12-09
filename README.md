# miguelangelcofrancesco.com

This is the source code from my personal website as each personal project I do is a showcase of a different language/technology/architecture I want to tryout.

## Run Locally

Just open or serve the src folder.

Yes, that simple.

I wanted to tryout a buildless project using webcomponents and ended creating this project using lit and importmaps, so this can be edited easily without CLI in any device with a browser and a code editor. Lots of these commits are made from the phone waiting in the train.

## Installation

The production code is another story, support for importmaps is not common and is also good idea to bundle everything.

To build the production version just run

```bash
  npm ci
  npm run build
```

The only requirement is Node.js. The `.tool-versions` file specifies the
project's Node.js version; install it manually or use any version manager that
supports the file.

It will be built in the _build_ folder.

## Deploying with GitHub Pages

The GitHub Actions workflow checks and builds changes on pull requests to
`master`, and deploys to GitHub Pages when changes are pushed to `master`.
GitHub Pages must be enabled in the repository settings with the source set to
**GitHub Actions**, and `miguelangelcofrancesco.com` must be set as the custom
domain.

Point the domain's DNS records to GitHub Pages before switching the site over.