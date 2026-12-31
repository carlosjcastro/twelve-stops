# Security

## Reporting a problem

Please don't open a public issue. Use [private vulnerability reporting](https://github.com/carlosjcastro/twelve-stops/security/advisories/new) and tell me what you did, what you expected and what happened. I maintain this project on my own, so I'll answer as soon as I can.

## What protects the project today

| Measure                                                                                           | Where it lives                           |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| A Content Security Policy with a new nonce per request, without inline code or eval in production | `src/proxy.ts`                           |
| Headers that block framing, content sniffing and access to the camera or the location             | `src/server/security/securityHeaders.ts` |
| Exact dependency versions, with install scripts turned off                                        | `package.json`, `.npmrc`                 |
| Audit of known vulnerabilities on every pull request                                              | `.github/workflows/ci.yml`               |
| GitHub Actions pinned to a commit, with read only permissions                                     | `.github/workflows/ci.yml`               |

This list only includes what already works. It grows with the project.
