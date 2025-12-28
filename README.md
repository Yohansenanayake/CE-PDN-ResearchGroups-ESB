# CE-PDN Research Groups ESB (WSO2 Micro Integrator)

![WSO2 MI](https://img.shields.io/badge/WSO2-Micro%20Integrator-orange)
![Maven](https://img.shields.io/badge/Maven-build%20%2B%20CAR-blue)
![Java](https://img.shields.io/badge/Java-JDK%20required-red)
![Status](https://img.shields.io/badge/Status-In%20progress-yellow)

Enterprise Service Bus that unifies research-group APIs for the Department of Computer Engineering (University of Peradeniya) by integrating departmental data services (students, staff, publications, projects, events/news) into a consistent API surface.

## Why

Research groups maintain separate sites, leading to scattered and duplicated data. This ESB provides a single, group-aware API using a short `{slug}` (e.g., `vision`, `escal`, `pera-swarm`).

## Architecture (high level)

- Sources: Students, Staff, Publications, Projects, Events, News APIs
- ESB (WSO2 MI): routes by `{slug}`, filters/maps/transforms, exposes group-friendly endpoints

## API

Base pattern:

```
/research-groups/v1/{slug}/...
```

Endpoints:

- `GET /research-groups/v1/{slug}/students/`
- `GET /research-groups/v1/{slug}/staff/`
- `GET /research-groups/v1/{slug}/publications/`
- `GET /research-groups/v1/{slug}/projects/`
- `GET /research-groups/v1/{slug}/news/`
- `GET /research-groups/v1/{slug}/events/`

Example:

- `GET /research-groups/v1/vision/students/`
- `GET /research-groups/v1/vision/publications/`

## Quick start

Vision group (current implementation):

```
curl http://localhost:8290/research-groups/v1/vision/
```

```
curl http://localhost:8290/research-groups/v1/vision/publications
```

## Docker quick start

Run with Docker:

```
docker run --rm -p 8290:8290 -p 8253:8253 yohansenanayake/ce-pdn-esb-v1:1.0.0
```

Run with Docker Compose:

```
docker compose up
```

Then try:

```
curl http://localhost:8290/research-groups/v1/vision/
```

## Status

- Scaffolded using WSO2 Integrator: MI for VS Code
- Data mappers: `rg-vision-basic-details-mapper`, `rg-vision-publications-mapper`
- In progress: ResearchGroup API for `vision` with departmental wiring and transforms

## Tech stack

- WSO2 Micro Integrator (MI)
- Maven (build + CAR packaging)
- Data Mapper

## Project layout

- `src/main/wso2mi/artifacts/` (APIs, sequences, endpoints)
- `src/main/wso2mi/resources/` (configs, metadata, mappers)
- `src/main/wso2mi/resources/datamapper/` (mapper folders)

## Prerequisites

- Java (supported JDK for MI)
- Node.js + npm (Data Mapper bundling)
- VS Code + WSO2 Integrator: MI extension
- Maven (or wrapper)

## Getting started

1) Build

```
mvn clean install
```

2) Run

Use the WSO2 MI VS Code extension (Run / Build & Run).

## Windows note

Avoid spaces in the project path (example: `D:\wso2\CE-PDN-ESB-V1`) since Data Mapper schema generation may fail.

## Add a new research group

1) Pick a slug (e.g., `vision`, `escal`, `pera-swarm`)
2) Add endpoints under `/research-groups/v1/{slug}/...`
3) Create a Data Mapper in `src/main/wso2mi/resources/datamapper/<mapper-name>/`
4) Implement mediation: call source API, filter by group, map to group contract
5) Test (Postman/curl) and validate payloads

## Contributing

- Keep group-specific transforms isolated
- Prefer reusable sequences
- Use `rg-<slug>-...` for group artifacts/mappers

## License / Usage

Internal academic project for Department of Computer Engineering integration work.
