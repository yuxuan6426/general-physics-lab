# general-physics-lab · Lookup and reuse

[简体中文](agent.md) · [README](https://github.com/yuxuan6426/general-physics-lab/blob/main/README.en.md) · [Pages](https://yuxuan6426.github.io/general-physics-lab/guide/?lang=en) · [JSON](../agent.json)

The readings come from the report for course-01/pendulum at 99e3f1a, with an amplitude below 5°. The worksheet distinguishes your edits from the recorded observations.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.11+

```sh
python scripts/reuse.py list
python scripts/reuse.py search gravity-fit
python scripts/reuse.py show gravity-fit
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## gravity-fit · Explain the two values of g

Recompute both estimates from the pendulum CSV. Give slope and intercept and explain a uniform 1 cm shift in length.

```sh
python scripts/reuse.py show gravity-fit
```

Compare the mean of six estimates with the slope of a line fitted with a free intercept. [`src/physicslab/experiments/pendulum.py`](https://github.com/yuxuan6426/general-physics-lab/blob/main/src/physicslab/experiments/pendulum.py#L92)

The readings give about 9.797523 and 9.735218 m/s². Shifting all lengths preserves the fitted slope when the intercept is free.

Verify at the root

```sh
python scripts/agent_catalog.py show course-01/pendulum --json
```


## timing · Rebuild the first period

List all three first-run times, check the diameter file and derive period and effective length.

```sh
python scripts/reuse.py show timing
```

Each of the three readings covers 20 complete oscillations. [`experiments/course-01/pendulum/data/measurements.csv`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/data/measurements.csv#L2)

28.78, 28.74 and 28.76 s give 1.438 s and 0.515 m.


## compare · Cross-check both engines

Compare gravity_fit and regression error in Python and Wolfram. Say which code actually ran.

```sh
python scripts/reuse.py show compare
```

Two JSON files in the same directory give precision, units and uncertainty scope. [`experiments/course-01/pendulum/results/python.json`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-01/pendulum/results/python.json#L64)

Both archived results round to 9.735218 m/s². Label any fresh run separately.


## amplitude · Change the release angle

Compare 5° and 30° at 1 m and 9.81 m/s². Explain the simulated periods using the model.

```sh
python scripts/reuse.py show amplitude
```

With fixed length and gravity the nonlinear period depends on amplitude. The small-angle approximation does not. [`simulations/pendulum/model.mjs`](https://github.com/yuxuan6426/general-physics-lab/blob/main/simulations/pendulum/model.mjs#L68)

The nonlinear period is longer at 30°. Both cases are simulated.


## rlc · Locate RLC bandwidth

Find the course 03 RLC experiment and locate bandwidth quality factors for the two resistor settings. Preserve the original conditions.

```sh
python scripts/reuse.py show rlc
```

Use the resistor voltage peak and half-power points to find the bandwidth quality factor. [`experiments/course-03/rlc-resonance/README.md`](https://github.com/yuxuan6426/general-physics-lab/blob/main/experiments/course-03/rlc-resonance/README.md#L8)

Return course-03/rlc-resonance and C02_R1_Q_bandwidth, C02_R2_Q_bandwidth.

Verify at the root

```sh
python scripts/agent_catalog.py search "RLC bandwidth" --course course-03 --json
```


## catalog · Trace an experiment

Search for density, then use show to retrieve the report and original data paths.

```sh
python scripts/reuse.py show catalog
```

Use the stable course and experiment ID to find data, reports, code and provenance. [`scripts/agent_catalog.py`](https://github.com/yuxuan6426/general-physics-lab/blob/main/scripts/agent_catalog.py#L277)

Find course-01/density and inspect resources and data_files.

Verify at the root

```sh
python scripts/agent_catalog.py search 物质密度 --json
```

## Scope and maintenance

Cite the experiment ID, metric key, units, conditions, path and commit. Separate observations, models and edited trials. Preserve the manuscripts. The report uses 9.81 m/s² as a comparison value. Regression error measures fit scatter. A full uncertainty budget requires instrument limits that were not recorded.

Run `python scripts/agent_catalog.py build --check` and `python scripts/check_agent_docs.py` after updating catalog data. See docs/pages.md for publication.

缪雨轩 · Code under MIT. Original data and text under CC BY 4.0. Credit the source, version and edits. Separate terms apply to PDFs, emblems and third-party assets.
