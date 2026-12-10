---
title: metadata.nz
dek: Making New Zealand's open data searchable for people and agents.
description: An independent metadata catalogue of nearly 80,000 New Zealand open datasets, with a read-only MCP server.
date: December 2026
order: 0
---
[metadata.nz](https://www.metadata.nz) is an independent catalogue of New Zealand open data I built so both people and coding [[agent|agents]] can find public datasets without hunting through dozens of separate council and agency portals. It indexes roughly 80,000 datasets harvested from 194 portals — including `data.govt.nz`, LINZ, GNS Science, Stats NZ, university repositories, and regional council ArcGIS and Hilltop monitoring servers.

It stores metadata only; the actual files stay on each publisher's site. Every record is normalised into an OpenMetadata entity covering the description, columns and types, spatial extent and coordinate system, feature count, access formats, and a machine-readable download plan (for example, how to page through an ArcGIS feature service or fetch a file directly with the `mdnz` CLI).

Licensing is treated conservatively rather than guessed. Each dataset is sorted into `open` (around 39,000 records under recognised licences like CC-BY-4.0 or CC-BY-3.0-NZ), `restricted` (non-commercial or no-derivatives), or `unknown` — where a publisher hasn't stated a licence or uses an unrecognised one, which is explicitly flagged to treat as all rights reserved.

## Connecting an agent

Alongside the web search and map view, there is a read-only HTTP MCP server at `https://www.metadata.nz/mcp` with no API key or sign-up required:

```sh
claude mcp add --transport http metadata-nz https://www.metadata.nz/mcp
```

It exposes three [[tool-use|tools]]: `search_datasets` (full-text search combined with publisher, portal, licence, format, geometry, or WGS84 bounding-box filters), `get_dataset` (columns, attribution requirements, access URLs, and the download plan), and `list_filter_values` (valid filter values with dataset counts, so an agent doesn't have to guess exact publisher names).
