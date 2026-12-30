# vudinhhan1995.github.io

HanBass Dev developer portal: https://vudinhhan1995.github.io/

Static site (HTML, CSS, plain JS). It is deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

| Path | Content |
| --- | --- |
| `/app-ads.txt` | AdMob authorised sellers (publisher pub-6010642636029106) |
| `/apps/kythanh-ai/privacy/` | Kỳ Thánh AI privacy policy |
| `/apps/kythanh-ai/huong-dan/` | Kỳ Thánh AI guides (Vietnamese) |
| `/apps/kythanh-ai/en/` | Kỳ Thánh AI landing page in English |
| `/apps/cube-master-ai/privacy/` | Cube Master AI privacy policy |
| `/apps/farm-fun-world/privacy/` | Farm Fun World privacy policy |
| `/apps/lifemind-ai/privacy/` | LifeMind AI privacy policy |
| `/terms/` | Terms of Service |
| `/support/` (`#delete`) | Support and data deletion |

To add an app, create `apps/<slug>/index.html` and `apps/<slug>/privacy/index.html`, then link them from `apps/index.html`, `index.html`, `privacy/index.html` and `sitemap.xml`.
