# Topic 1: What is GIS? Why is GIS Important?


Geographic Information Systems (GIS) are powerful tools that allow us to capture, store, analyze, and visualize spatial data. But what exactly *is* GIS, and why has it become so essential in our modern world?

---

## Learning Objectives

By the end of this topic, you should be able to:

- Define what a Geographic Information System is
- Identify the key components of a GIS
- Explain why GIS is important across various disciplines
- Recognize GIS applications in everyday life
- Understand basic spatial thinking concepts

---

## What is Geographic Information Systems?

<div class="admonition definition" markdown>
<p class="admonition-title">Definition</p>

**Geographic Information System (GIS)** is a computer-based system designed to capture, store, manipulate, analyze, manage, and visualize all types of geographical or spatial data.

</div>

At its core, GIS answers one fundamental question: **"Where?"**

- Where are things located?
- Where should we build this facility?
- Where is the disease spreading?
- Where are the resources we need?

<figure markdown>
  ![Five stacked map layers of the same area: places, roads, water, elevation and land cover](../images/topic-images/topic-01/gis-layers.svg){ width="480" }
  <figcaption>A GIS stores each kind of information as its own layer. Stacking the layers shows how they relate.</figcaption>
</figure>

#### The Power of "Where" { .look-h3 }

Many of the world's most pressing challenges have a geographic component:

| Domain | GIS Application |
|--------|----------------|
| 🌡️ **Climate Change** | Tracking temperature changes, sea level rise, habitat loss |
| 🏥 **Public Health** | Disease mapping, healthcare accessibility, pandemic response |
| 🏙️ **Urban Planning** | Land use optimization, transportation networks, zoning |
| 🌾 **Agriculture** | Precision farming, yield prediction, soil mapping |
| 🔥 **Emergency Response** | Disaster management, evacuation routes, resource allocation |
| 🌲 **Conservation** | Habitat monitoring, biodiversity tracking, protected areas |

---

## The Five Components of GIS

A complete GIS consists of five key components working together:

<div class="ring" data-title="GIS" markdown>

<div class="ring-part" data-icon="🗄️" markdown>

#### Data { .look-h3 }

The foundation of GIS - spatial and attribute information about features on Earth:

- **Spatial data**: Locations, shapes, and relationships (where things are)
- **Attribute data**: Characteristics and properties (what things are)

</div>

<div class="ring-part" data-icon="👥" markdown>

#### People { .look-h3 }

GIS specialists, analysts, developers, and users who:

- Design GIS applications
- Manage spatial databases
- Perform spatial analysis
- Make decisions based on GIS outputs

</div>

<div class="ring-part" data-icon="⚙️" markdown>

#### Methods { .look-h3 }

Procedures and workflows for:

- Data collection and processing
- Spatial analysis techniques
- Cartographic design principles
- Quality control and validation

</div>

<div class="ring-part" data-icon="💻" markdown>

#### Hardware { .look-h3 }

Physical computing equipment:

- Desktop computers and workstations
- Servers for data storage and processing
- GPS receivers and field devices
- Drones and satellite platforms
- Mobile devices

</div>

<div class="ring-part" data-icon="📦" markdown>

#### Software { .look-h3 }

Applications that provide GIS functionality:

- Desktop GIS (ArcGIS Pro, QGIS)
- Web GIS (ArcGIS Online, Google Earth Engine)
- Programming libraries (GDAL, Shapely, GeoPandas)
- Database management systems (PostgreSQL/PostGIS)

</div>

</div>

<script src="../assets/ring.js"></script>

!!! tip "All Five Components Required"
    A true GIS requires all five components. Software alone is not GIS - you need data, trained people, proper methods, and hardware to create a functional system.

---

## Why is GIS Important?

<figure markdown>
  ![Animated world map showing snow cover and vegetation changing from January to December](../images/topic-images/topic-01/earth-seasons-nasa.gif){ width="640" }
  <figcaption>GIS helps us monitor our planet. Watch the snow and vegetation change through the year. Imagery: <a href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/">NASA Blue Marble: Next Generation</a>.</figcaption>
</figure>

#### GIS in Everyday Life { .look-h3 }

You interact with GIS more than you might think:

<div class="grid cards" markdown>

-   🗺️ **Navigation**
    
    Google Maps, Waze, GPS devices use GIS to route you efficiently

-   🌤️ **Weather**
    
    Forecasts combine GIS with meteorological data

-   🏡 **Real Estate**
    
    Zillow and Redfin use GIS for property searches and valuations

-   🚗 **Ride Sharing**
    
    Uber/Lyft optimize routes and match drivers to riders

-   📦 **Delivery**
    
    Amazon and FedEx use GIS for logistics and tracking

-   🚨 **Emergency Services**
    
    911 systems use GIS to dispatch help quickly

</div>

#### GIS Across Disciplines { .look-h3 }

GIS tools can be incorporated into nearly every discipline in some way. While the four fields below are some of the most common users of GIS, these technologies also have the potential to streamline data sharing across agencies, scales, and sectors.

<div class="grid" markdown>

!!! topic-box ""

    #### Environmental Science { .look-h3 }

    - Habitat modeling and species distribution
    - Water quality monitoring
    - Climate change impacts
    - Forest inventory and change detection

!!! topic-box ""

    #### Public Health { .look-h3 }

    - Disease outbreak tracking (COVID-19, Ebola)
    - Healthcare accessibility analysis
    - Environmental health risk assessment
    - Social determinants of health mapping

!!! topic-box ""

    #### Business & Marketing { .look-h3 }

    - Site selection for new stores
    - Customer demographic analysis
    - Delivery route optimization
    - Market penetration studies

!!! topic-box ""

    #### Natural Resources { .look-h3 }

    - Timber harvest planning
    - Wildlife corridor identification
    - Watershed management
    - Agricultural yield optimization

</div>

!!! question "Think About It"
    What field are you studying or interested in? Think of one question in that field that depends on *where* something happens. How could GIS help answer it?

---

## Fundamental Spatial Concepts

#### Location, Direction, and Space { .look-h3 }

Three fundamental ways we describe geography:

**1. Location (Where)**

- *Absolute location*: Exact coordinates (34.0522° N, 118.2437° W)
- *Relative location*: Position relative to other features ("near downtown", "west of the river")

**2. Direction (Which way)**

- Cardinal directions (N, S, E, W)
- Bearings and azimuths (0-360°)
- Relative directions ("towards the coast")

**3. Space (How much area)**

- Distance between features
- Area of regions
- Spatial extent and scale

#### The Geographic Perspective { .look-h3 }

Thinking geographically means:

- **Recognizing patterns** in the distribution of phenomena
- **Understanding relationships** between features and their environment
- **Analyzing processes** that operate across space
- **Making predictions** about future spatial patterns

!!! example "Example: Coffee Shop Location"
    Choosing where to open a coffee shop requires geographic thinking:
    
    - **Location**: Where are potential customers? (demographics)
    - **Direction**: How do people travel? (commute patterns)
    - **Space**: What area can the shop serve? (drive time zones)
    - **Competition**: Where are other coffee shops? (proximity analysis)
    - **Context**: What else is nearby? (complementary businesses)

---

## Brief History of GIS

#### Pre-Computer Era { .look-h3 }
- **1854**: John Snow's cholera map (London) - early disease mapping
- **1960s**: Computer mapping begins at Harvard Lab

<figure markdown>
  ![Black and white 1854 street map of Soho, London, with black bars marking cholera deaths](../images/topic-images/topic-01/snow-cholera-map-1854.png){ width="520" }
  <figcaption>John Snow's 1854 map. Each black bar marks a cholera death. They cluster around the Broad Street water pump, which pointed to contaminated water as the cause. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg">Wikimedia Commons</a>.</figcaption>
</figure>

#### The Digital Revolution { .look-h3 }
- **1960s**: Canada develops first operational GIS (CGIS)
- **1980s**: Desktop GIS emerges (ArcInfo, GRASS)
- **1990s**: GPS becomes publicly available
- **2000s**: Google Maps revolutionizes web mapping
- **2010s**: Cloud GIS and mobile mapping explode
- **2020s**: AI/ML integration, real-time analysis, massive satellite data

---

## Types of Geographic Questions

GIS helps answer five fundamental types of questions:

#### 1. **Location Questions** { .look-h3 }
"What is at this location?"
<br>*Example: What land cover type exists at these coordinates?*

#### 2. **Condition Questions** { .look-h3 }
"Where does X exist?"
<br>*Example: Where are all the wetlands in this county?*

#### 3. **Trend Questions** { .look-h3 }
"What has changed over time?"
<br>*Example: How has urban sprawl changed over 20 years?*

<figure markdown>
  ![Animated satellite images of the Aral Sea shrinking from 2000 to 2011](../images/topic-images/topic-01/aral-sea-2000-2011-nasa.gif){ width="480" }
  <figcaption>The Aral Sea shrinking from 2000 to 2011. The thin black line is the approximate 1960 shoreline. Images: <a href="https://science.nasa.gov/earth/earth-observatory/world-of-change/aral-sea/">NASA Earth Observatory</a>.</figcaption>
</figure>

#### 4. **Pattern Questions** { .look-h3 }
"What spatial patterns exist?"
<br>*Example: Are crimes clustered near certain features?*

#### 5. **Modeling Questions** { .look-h3 }
"What if?"
<br>*Example: What would flood if sea level rose 2 meters?*

---

## Interactive Example: GIS in Action
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<div id="map" style="height: 400px; margin: 20px 0;"></div>

<script>
// Initialize map
var map = L.map('map').setView([37.0902, -95.7129], 4);

// Add basemap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Add sample markers for GIS applications
var applications = [
    {
        coords: [37.7749, -122.4194],
        title: "San Francisco",
        description: "Urban Planning: Smart city initiatives use GIS for traffic management and public services"
    },
    {
        coords: [28.5383, -81.3792],
        title: "Florida",
        description: "Emergency Management: Hurricane tracking and evacuation route planning"
    },
    {
        coords: [44.9778, -93.2650],
        title: "Minneapolis",
        description: "Public Health: GIS used to analyze food desert accessibility"
    },
    {
        coords: [40.7128, -74.0060],
        title: "New York",
        description: "Real Estate: Property valuation and market analysis with spatial data"
    }
];

applications.forEach(function(app) {
    L.marker(app.coords)
        .bindPopup("<b>" + app.title + "</b><br>" + app.description)
        .bindTooltip(app.title, {permanent: true, direction: 'right', offset: [10, 0] })
        .addTo(map);
});
</script>

*Click on the markers to see GIS applications in different cities*

---

## Career Opportunities in GIS

GIS skills are in high demand across many sectors:

| Sector | Career Paths | Typical Roles |
|--------|--------------|---------------|
| 🏛️ **Government** | Urban planning, environmental protection | GIS Analyst, Cartographer |
| 🏢 **Private Sector** | Tech companies, consulting, engineering | GIS Developer, Spatial Data Scientist |
| 🎓 **Academia** | Research, education | Research Scientist, Professor |
| 🌳 **Non-profit** | Conservation, international development | GIS Specialist, Program Manager |
| 🚀 **Emerging Fields** | Autonomous vehicles, drone mapping, AR/VR | Geospatial Engineer, UAV Analyst |

**Average Salary Range**: $50,000 - $100,000+ (varies by experience and specialization)

---

## Key Takeaways

<div class="admonition success" markdown>
<p class="admonition-title">✅ Remember These Points</p>

1. **GIS is more than software** - it's a system of data, people, methods, hardware, and software
2. **"Where?" is the fundamental question** - geography matters for most decisions
3. **GIS is everywhere** - you use it daily without realizing it
4. **Spatial thinking is powerful** - the geographic perspective reveals patterns and relationships
5. **GIS skills are valuable** - high demand across many industries

</div>

---

#### Further Reading { .look-h3 }

- [ESRI: What is GIS?](https://www.esri.com/en-us/what-is-gis/overview)
- [USGS: What is a Geographic Information System?](https://www.usgs.gov/faqs/what-geographic-information-system-gis)
- Watch: [What is GIS? (YouTube)](https://www.youtube.com/watch?v=YSuRw6-kVuY)

---

## Lab Exercise

!!! lab "Lab 1: Creating Your First Map"
    In [Lab 1](../labs/lab01.md), you'll:
    
    - Install and explore GIS software (QGIS or ArcGIS Pro)
    - Load your first spatial dataset
    - Navigate the map interface
    - Create and export a simple map
    
    **Time Required**: 2-3 hours
    
    [:octicons-arrow-right-24: Go to Lab 1](../labs/lab01.md)

---

#### Next Topic { .look-h3 }

Now that you understand what GIS is, let's explore how spatial data is represented:

[:octicons-arrow-right-24: Topic 2: Spatial Data Models](02-spatial-data-models.md)
