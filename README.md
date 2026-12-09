# Google Earth Engine: Reefs and the Deep Sea

Google Earth Engine scripts for two marine mapping projects: how much coral reef lies within snorkelling distance of research stations, and how much of each deep sea zone falls inside a marine protected area (MPA). Written for the MB5370 Google Earth Engine module at James Cook University.

## Repository layout

| File | What it does |
| --- | --- |
| `Coral Atlas.js` | Measures coral/algae habitat from the Allen Coral Atlas around eight research stations |
| `Deep Sea Ecosystem.js` | Interactive app showing ocean depth zones and MPAs |
| `Java Basics.js` | Introductory JavaScript practice for the Earth Engine Code Editor |
| `README.md` | This file |

## Data sources

| Dataset | Used for | Reference |
| --- | --- | --- |
| Allen Coral Atlas global benthic habitat map (v2.0, 5 m resolution) | Coral/algae habitat around research stations | Allen Coral Atlas (2020); Lyons et al. (2020) |
| ETOPO1 global relief model (bathymetry) | Mapping ocean depth zones | Amante and Eakins (2009) |
| World Database on Protected Areas (WDPA), November 2026 | Marine and coastal MPA boundaries | UNEP-WCMC and IUCN (2026) |
| Google Earth Engine | Platform for all analysis | Gorelick et al. (2017) |

Full references are in the bibliography on each ePortfolio page.

## Project 1: Allen Coral Atlas

**Question:** how much reef is actually within snorkelling distance?

**Method:** I picked out the coral/algae class from the Atlas and buffered eight research stations by 800 m, the distance we are allowed to snorkel. The stations are Heron Island, Hamilton Island, Lizard Island, Daydream Island, Orpheus Island and One Tree Island on the Great Barrier Reef, Gump Station in Moorea, and Bocas del Toro in Panama. I summed the coral/algae pixel area inside each buffer and reported it in three ways: as km², as a percentage of the whole buffer, and as a percentage of the area the Atlas has mapped. Because the Atlas leaves some pixels unmapped, I also calculated how much of each buffer was mapped and flagged any station below 50% so I could check that its point sat on the shore or cay.

### Results

| Station | Coral/algae (km²) | % of buffer | % of mapped area |
| --- | --- | --- | --- |
| Heron Island | 0.35 | 17.5% | 20.8% |
| Orpheus Island | 0.20 | 9.9% | 26.6% |
| One Tree Island | 0.17 | 8.7% | 11.5% |
| Hamilton Island | 0.15 | 7.5% | - |
| Lizard Island | 0.12 | - | - |
| Bocas del Toro | 0.11 | - | 45.0% |
| Gump Station (Moorea) | 0.08 | - | 38.7% |
| Daydream Island | 0.04 | - | 9.1% |

- **By area:** each 800 m buffer covers roughly 2 km². Heron Island had the most coral/algae, followed by Orpheus Island, One Tree Island and Hamilton Island.
- **By share of mapped area:** the ranking shifts. Bocas del Toro comes out on top, then Gump Station and Orpheus Island, while Heron Island drops to fourth.
- **Mapping coverage:** Heron Island (84%) and One Tree Island (76%) were mostly mapped. The other six stations ranged from 11% to 37%, so the percentages for those stations rest on a small mapped area.

**Limitations:** the Atlas leaves some pixels unmapped, so area-based and share-based rankings disagree, and stations with low mapped coverage need cautious reading.

App and full write-up: [Coral Atlas on my ePortfolio](https://sites.google.com/view/hariharansantosh/google-earth-engine/coral-atlas).

## Project 2: Deep Sea Ecosystems

**Question:** does ocean protection actually reach the deep sea habitats that need it? The Kunming-Montreal Global Biodiversity Framework commits countries to protecting 30% of the ocean by 2030, but progress is usually reported as one global percentage that doesn't show which habitats are covered.

**Method:** I used ETOPO1 bathymetry on a 20 km raster to map ocean depth zones (abyssal plains, continental slopes, hadal trenches and submarine canyons) and the WDPA to map marine and coastal MPAs, then estimated how much of the ocean each covers. The results are in an interactive app where each zone and MPA layer loads when you switch it on.

### Results

| Ocean zone | Area (million km²) | % of ocean |
| --- | --- | --- |
| Abyssal plains | 268.4 | 73.2% |
| Continental slopes | 64.8 | 17.7% |
| Hadal trenches | 3.5 | 0.9% |
| Submarine canyons | 2.0 | 0.5% |

The estimated global ocean area is about 366.6 million km². Zones overlap, because canyon cells also fall inside the depth-based categories, so the percentages shouldn't be added up.

| Protected area type | Number of MPAs | Area (million km²) | % of ocean |
| --- | --- | --- | --- |
| Marine MPAs | 6,462 | 34.0 | 9.3% |
| Coastal MPAs | 10,884 | 0.8 | 0.2% |

- **Slopes and plains dominate:** abyssal plains and continental slopes make up roughly nine-tenths of the ocean, while hadal trenches and canyons together are under 1.5%.
- **Protection is slim:** less than 10% of the ocean sits inside an MPA, and nearly all of that is in the marine realm.
- **Raster and attribute totals differ:** the WDPA attribute tables give larger areas (43.1 million km² for marine sites and 1.1 million km² for coastal ones) because overlapping designations are counted more than once. The raster figures are the better guide to how much of the ocean is protected.

**Limitations:** my total ocean area is probably a little high, since published estimates sit nearer 361 million km², so all figures are approximate. The 20 km raster is coarse, and the zones overlap.

App and full write-up: [Deep Sea Ecosystem on my ePortfolio](https://sites.google.com/view/hariharansantosh/google-earth-engine/deep-sea-ecosystem).

## Get in touch

| **Platform** | **Link** |
|---|---|
| **LinkedIn** | [Hariharan Santosh](https://www.linkedin.com/in/hariharan-santosh-0b350328a/) |
| **Email** | [hariharansantosh2025@gmail.com](mailto:hariharansantosh2025@gmail.com) |
| **GitHub** | [Hariharan-Santosh1](https://github.com/Hariharan-Santosh1) |

**Hari Haran** · Master of Marine Biology, James Cook University
