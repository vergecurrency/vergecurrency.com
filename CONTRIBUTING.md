# CONTRIBUTING

Contributions are always welcome, no matter how large or small. Before contributing, please read the [code of conduct](CODE_OF_CONDUCT.md).

## Pull Requests

We actively welcome your pull requests.

1. Fork the repo and create your branch from `master`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code lints.
6. PR's must be rebased before merge (feel free to ask for help)
7. You may merge the Pull Request in once you have the sign-off of two other developers, or if you do not have permission to do that, you may request the second reviewer to merge it for you.

## Local checks

Use Node.js 26 LTS and npm. Install locked dependencies and run the active checks:

```console
npm ci
npm run audit
npm run lint
npm run check
npm run build
```

For interface changes, start the local site and run `npm test` for desktop and mobile browser coverage. See README.md for browser setup and content locations. Do not edit generated files under docs/ or modify archived code under legacy/ as part of active site changes.

## License

By contributing to VergeCurrency, you agree that your contributions will be licensed under its [MIT license](LICENSE).
