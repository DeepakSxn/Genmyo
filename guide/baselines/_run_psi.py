from pathlib import Path
import csv
import json
import os
import time
import urllib.parse
import urllib.request

root = Path(__file__).resolve().parents[2]
env = {}
env_path = root / ".env"
if env_path.exists():
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")

key = env.get("PAGESPEED_API_KEY") or os.environ.get("PAGESPEED_API_KEY")
if not key:
    raise SystemExit("PAGESPEED_API_KEY missing")

paths = ["/", "/join", "/for-business", "/emotional-check-in", "/how-it-works"]
strategies = ["mobile", "desktop"]
out_dir = Path(__file__).resolve().parent
out_dir.mkdir(parents=True, exist_ok=True)
rows = []


def fetch(url: str, strategy: str) -> dict:
    q = urllib.parse.urlencode(
        {
            "url": url,
            "strategy": strategy,
            "category": "performance",
            "key": key,
        }
    )
    api = f"https://www.googleapis.com/pagespeedonline/v5/runPagespeed?{q}"
    req = urllib.request.Request(api)
    with urllib.request.urlopen(req, timeout=120) as resp:
        return json.loads(resp.read().decode("utf-8"))


def metric_ms(audits: dict, aid: str):
    v = audits.get(aid, {}).get("numericValue")
    return round(v) if isinstance(v, (int, float)) else None


for path in paths:
    url = "https://www.genmyo.ai/" if path == "/" else f"https://www.genmyo.ai{path}"
    for strategy in strategies:
        print(f"PSI {strategy} {url} ...", flush=True)
        try:
            data = fetch(url, strategy)
            lh = data.get("lighthouseResult", {})
            cats = lh.get("categories", {})
            audits = lh.get("audits", {})
            perf = cats.get("performance", {}).get("score")
            row = {
                "url": url,
                "strategy": strategy,
                "performance_score": round(perf * 100) if isinstance(perf, float) else perf,
                "LCP_ms": metric_ms(audits, "largest-contentful-paint"),
                "CLS": audits.get("cumulative-layout-shift", {}).get("numericValue"),
                "INP_ms": metric_ms(audits, "interaction-to-next-paint")
                or metric_ms(audits, "experimental-interaction-to-next-paint"),
                "TBT_ms": metric_ms(audits, "total-blocking-time"),
                "FCP_ms": metric_ms(audits, "first-contentful-paint"),
                "speed_index_ms": metric_ms(audits, "speed-index"),
                "error": "",
            }
            rows.append(row)
            print(
                f"  score={row['performance_score']} LCP={row['LCP_ms']} CLS={row['CLS']}",
                flush=True,
            )
            slug = "home" if path == "/" else path.strip("/").replace("/", "-")
            (out_dir / f"psi-{strategy}-{slug}.json").write_text(
                json.dumps(
                    {
                        "url": url,
                        "strategy": strategy,
                        "performance_score": row["performance_score"],
                        "metrics": {
                            k: row[k]
                            for k in (
                                "LCP_ms",
                                "CLS",
                                "INP_ms",
                                "TBT_ms",
                                "FCP_ms",
                                "speed_index_ms",
                            )
                        },
                    },
                    indent=2,
                ),
                encoding="utf-8",
            )
        except Exception as e:
            err = str(e).replace(key, "[REDACTED]")
            print(f"  ERROR {err}", flush=True)
            rows.append(
                {
                    "url": url,
                    "strategy": strategy,
                    "performance_score": "",
                    "LCP_ms": "",
                    "CLS": "",
                    "INP_ms": "",
                    "TBT_ms": "",
                    "FCP_ms": "",
                    "speed_index_ms": "",
                    "error": err,
                }
            )
        time.sleep(1.5)

csv_path = out_dir / "psi-2026-11-03.csv"
with csv_path.open("w", newline="", encoding="utf-8") as f:
    fields = [
        "url",
        "strategy",
        "performance_score",
        "LCP_ms",
        "CLS",
        "INP_ms",
        "TBT_ms",
        "FCP_ms",
        "speed_index_ms",
        "error",
    ]
    w = csv.DictWriter(f, fieldnames=fields)
    w.writeheader()
    for r in rows:
        w.writerow({k: r.get(k, "") for k in fields})

print(f"Wrote {csv_path}")
print(f"DONE {len(rows)} rows")
