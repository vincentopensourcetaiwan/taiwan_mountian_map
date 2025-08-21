const TaiwanMapHook = {
  mounted() {
    // Initialize Leaflet map
    this.map = L.map(this.el, {
      center: [23.8, 120.9], // Center of Taiwan
      zoom: 8,
      zoomControl: true
    });

    // Add Taiwan topographic tiles
    // Using OpenStreetMap as base layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(this.map);

    // Add Taiwan terrain/topo layer
    L.tileLayer('https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}', {
      attribution: '© National Land Surveying and Mapping Center, Taiwan',
      maxZoom: 18,
      opacity: 0.7
    }).addTo(this.map);

    // Add some major Taiwan mountain markers
    const mountains = [
      { name: "玉山 (Yushan)", lat: 23.4703, lng: 120.9564, elevation: "3952m" },
      { name: "雪山 (Xueshan)", lat: 24.3848, lng: 121.2320, elevation: "3886m" },
      { name: "秀姑巒山 (Xiuguluan)", lat: 23.4566, lng: 120.9978, elevation: "3805m" },
      { name: "南湖大山 (Nanhu Dashan)", lat: 24.3657, lng: 121.4387, elevation: "3742m" },
      { name: "中央尖山 (Zhongyang Jianshan)", lat: 24.3844, lng: 121.4289, elevation: "3705m" }
    ];

    mountains.forEach(mountain => {
      L.marker([mountain.lat, mountain.lng])
        .addTo(this.map)
        .bindPopup(`<b>${mountain.name}</b><br/>海拔: ${mountain.elevation}`);
    });

    // Fit map to Taiwan bounds
    this.map.fitBounds([
      [21.9, 119.3], // Southwest
      [25.3, 122.0]  // Northeast
    ]);
  },

  destroyed() {
    if (this.map) {
      this.map.remove();
    }
  }
};

export default TaiwanMapHook;