# Contributing to react-christmas-eve

Thanks for helping improve the package. `open-dev` is the shared branch for community contributions. Start from its latest commit, work on your own branch, then open a pull request into `open-dev`. The maintainer reviews and merges contributions and promotes release-ready work from `open-dev` to `dev`, then to `main`.

## Start with an issue

- Search [GitHub Issues](https://github.com/Deneth-Pinsara/react-christmas-eve/issues) for an existing report or request.
- Use the [bug report or feature request form](https://github.com/Deneth-Pinsara/react-christmas-eve/issues/new/choose). A bug report should include steps to reproduce, the expected and actual behavior, and your package, React, and browser versions. For a feature, describe the use case and give an example of how you would use it.
- Report vulnerabilities privately using the instructions in [SECURITY.md](SECURITY.md).

## Create a branch from open-dev

Fork the repository on GitHub. These examples use Windows PowerShell or Command Prompt. Replace `YOUR-GITHUB-USERNAME` with your account name and `123` with your issue number. If your fork already exists locally, start at the fetch step and add the `upstream` remote only if it is missing.

```bat
git clone https://github.com/YOUR-GITHUB-USERNAME/react-christmas-eve.git
```

```bat
cd react-christmas-eve
```

```bat
git remote add upstream https://github.com/Deneth-Pinsara/react-christmas-eve.git
```

```bat
git fetch upstream
```

```bat
git switch --no-track -c fix/123-snowfall upstream/open-dev
```

Use a descriptive name such as `fix/123-snowfall` for a bug or `feat/123-sleigh-timing` for a feature. Push to your fork’s topic branch. The upstream `open-dev`, `dev`, and `main` branches are maintainer-controlled.

## Build and test

```bat
npm.cmd ci
```

```bat
npm.cmd run build
```

```bat
npm.cmd pack
```

On macOS or Linux, use `npm` in place of `npm.cmd`. Install the generated `.tgz` from its local path in a separate React app and run that app in a browser. Verify the reported fix or the new option, and exercise its existing defaults. For motion and layout changes, check screen and container scope, disabled effects, reduced motion, and whether navigation and controls remain usable under the overlays.

Update [README.md](README.md) when you change the public API or its defaults. Keep generated bundles, tarballs, credentials, and local configuration out of the PR.

## Open a pull request

Review the diff before staging your changed files. Then commit and push your topic branch to your fork:

```bat
git status --short
```

```bat
git diff --check
```

```bat
git add -- src/components/Snowfall.jsx README.md
```

```bat
git commit -m "fix: correct snowfall behavior"
```

```bat
git push -u origin fix/123-snowfall
```

Adjust the staging paths, commit message, and branch name to match your change. On GitHub, create a PR from your fork’s branch with **base repository** `Deneth-Pinsara/react-christmas-eve` and **base branch** `open-dev`. Link your issue with `Refs #123`, summarize the change, and list the tests you ran. The maintainer closes the issue when the contribution is merged or released, as appropriate.
