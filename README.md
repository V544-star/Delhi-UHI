
# DELHI-UHI: Urban Heat Island Analysis of West Delhi

An end-to-end GIS and Remote Sensing project analyzing the correlation between vegetation density (NDVI) and Land Surface Temperature (LST) across the Delhi National Capital Region.

## 🌐 Interactive Results
*   **[Live Webmap](https://github.io)**: Explore interactive LST and NDVI layers.
*   **[Source Repository](https://github.com)**: Access scripts, metadata, and raw GIS data.

---

## 📊 Project Overview
This study employs a rigorous remote sensing workflow using **Landsat 9** imagery to evaluate the Urban Heat Island (UHI) effect. By integrating vegetation indices with thermal derivations, the methodology transforms raw satellite data into actionable climate insights for urban planning.

### **Key Findings**
*   **Thermal Mitigation:** Healthy vegetation (NDVI > 0.6) consistently correlates with the lowest temperature bracket ($28^\circ\text{C}$ – $33^\circ\text{C}$).
*   **The "Heat Penalty":** Dense urban fabric (Intermediate Areas) recorded temperatures **$2.41^\circ\text{C}$ higher** than vegetated zones.
*   **Extreme Hotspots:** Peak temperatures reaching **$46^\circ\text{C}$** were identified in the industrial peripheries, showing a $13^\circ\text{C}$ gap compared to "Cooling Islands."

---

## 🛠️ Technical Methodology
The project follows a 100% transparent workflow, avoiding "black box" pre-processed products to ensure radiometric integrity.

1.  **Atmospheric Correction:** Manual conversion of raw DN to Surface Reflectance using the **COST Model**. (Achieved a Power Law scattering fit of **$R^2 = 0.9998$**).
2.  **Vegetation Indexing:** Derived **NDVI** via **RVI transformation** to highlight biomass vs. built environment.
3.  **Kinetic LST Retrieval:** Thermal data was converted to Brightness Temperature and adjusted using the **Artis & Carnahan (1982)** emissivity equation.
4.  **Zonal Statistics:** A multi-step GIS workflow (Polygonization -> Fix Geometries -> Aggregation) was used to extract precise mean temperatures for land cover thresholds.

---

## 📈 Statistical Baseline


| Land Cover Threshold | Average Mean Temp (°C) | Thermal Impact |
| :--- | :---: | :--- |
| **Dense Vegetation** | **37.09** | Significant cooling; lowest thermal retention. |
| **Bare Soil** | **38.39** | Higher heat absorption compared to biomass. |
| **Intermediate Areas**| **39.50** | **Peak Heat Retention**; typical of dense urban fabric. |

---

## 🗺️ Webmap Classification


| Layer | Range | Categories |
| :--- | :--- | :--- |
| **LST (Thermal)** | $30^\circ\text{C} - 46^\circ\text{C}$ | Low, Moderate, Very Hot, Extreme |
| **NDVI (Greenery)**| $-1.0$ to $1.0$ | Low, Sparse, Moderate, Dense, Healthy |

---

## 🔧 Tools & Tech Stack
*   **Satellite Data:** Landsat 9 OLI/TIRS (Band 10 Thermal).
*   **Models:** COST (Atmospheric), Artis & Carnahan (Emissivity).
*   **Software:** QGIS (Zonal Statistics, Reclassification, Polygonization).
*   **Web GIS:** QGIS2Web (OpenLayers/Leaflet framework).
*   **Hosting:** GitHub Pages.

---
**Developed by [V544-star](https://github.com)**
