import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const API_BASE = "http://127.0.0.1:8000";

function FitBoundsSemua({ wilayah, jalan, fasilitas }) {
  const map = useMap();

  useEffect(() => {
    const group = L.featureGroup();

    if (wilayah?.features?.length) {
      group.addLayer(L.geoJSON(wilayah));
    }

    if (jalan?.features?.length) {
      group.addLayer(L.geoJSON(jalan));
    }

    if (fasilitas?.features?.length) {
      group.addLayer(L.geoJSON(fasilitas));
    }

    const bounds = group.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [wilayah, jalan, fasilitas, map]);

  return null;
}

function Legend({ wilayah, jalan, fasilitas }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        zIndex: 1000,
        background: "white",
        padding: "10px 12px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        fontSize: "14px",
        lineHeight: "1.6",
        minWidth: "200px",
      }}
    >
      <b>Legenda</b>
      <div><span style={{ color: "#1B5E20" }}>■</span> Wilayah</div>
      <div><span style={{ color: "#D84315" }}>■</span> Jalan</div>
      <div><span style={{ color: "red" }}>●</span> Rumah Sakit / Puskesmas</div>
      <div><span style={{ color: "green" }}>●</span> Sekolah / Kampus</div>
      <div><span style={{ color: "orange" }}>●</span> Kantor</div>
      <div><span style={{ color: "blue" }}>●</span> Lainnya</div>

      <hr />
      <div><b>Debug</b></div>
      <div>Wilayah: {wilayah?.features?.length ?? 0}</div>
      <div>Jalan: {jalan?.features?.length ?? 0}</div>
      <div>Fasilitas: {fasilitas?.features?.length ?? 0}</div>
    </div>
  );
}

export default function MapView() {
  const [wilayah, setWilayah] = useState(null);
  const [jalan, setJalan] = useState(null);
  const [fasilitas, setFasilitas] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [wilayahRes, jalanRes, fasilitasRes] = await Promise.all([
          fetch(`${API_BASE}/wilayah-geojson`),
          fetch(`${API_BASE}/jalan-geojson`),
          fetch(`${API_BASE}/fasilitas-geojson`),
        ]);

        if (!wilayahRes.ok || !jalanRes.ok || !fasilitasRes.ok) {
          throw new Error("Gagal mengambil data dari API");
        }

        const wilayahData = await wilayahRes.json();
        const jalanData = await jalanRes.json();
        const fasilitasData = await fasilitasRes.json();

        console.log("Wilayah:", wilayahData);
        console.log("Jalan:", jalanData);
        console.log("Fasilitas:", fasilitasData);

        setWilayah(wilayahData);
        setJalan(jalanData);
        setFasilitas(fasilitasData);
      } catch (error) {
        console.error("Gagal fetch data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const wilayahStyle = {
    color: "#1B5E20",
    weight: 4,
    fillColor: "#4CAF50",
    fillOpacity: 0.6,
  };

  const jalanStyle = {
    color: "#D84315",
    weight: 6,
  };

  function getFasilitasIcon(jenis) {
    let color = "blue";
    const jenisLower = (jenis || "").toLowerCase();

    if (jenisLower.includes("rumah sakit") || jenisLower.includes("puskesmas")) {
      color = "red";
    } else if (jenisLower.includes("sekolah") || jenisLower.includes("kampus")) {
      color = "green";
    } else if (jenisLower.includes("kantor")) {
      color = "orange";
    }

    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div style="
          background:${color};
          width:20px;
          height:20px;
          border-radius:50%;
          border:3px solid white;
          box-shadow:0 0 8px rgba(0,0,0,0.6);
        "></div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  }

  function onEachWilayah(feature, layer) {
    const props = feature.properties || {};

    layer.bindPopup(`
      <div>
        <b>Data Wilayah</b><br/>
        ID: ${props.id ?? "-"}<br/>
        Nama: ${props.nama ?? "-"}
      </div>
    `);

    layer.on({
      mouseover: (e) => {
        e.target.setStyle({
          weight: 6,
          fillOpacity: 0.85,
        });
      },
      mouseout: (e) => {
        e.target.setStyle(wilayahStyle);
      },
      click: (e) => {
        e.target._map.fitBounds(e.target.getBounds());
      },
    });
  }

  function onEachJalan(feature, layer) {
    const props = feature.properties || {};

    layer.bindPopup(`
      <div>
        <b>Data Jalan</b><br/>
        ID: ${props.id ?? "-"}<br/>
        Nama: ${props.nama ?? "-"}
      </div>
    `);

    layer.on({
      mouseover: (e) => {
        e.target.setStyle({
          weight: 8,
          color: "#FF5722",
        });
      },
      mouseout: (e) => {
        e.target.setStyle(jalanStyle);
      },
    });
  }

  if (loading) {
    return <p style={{ padding: "16px" }}>Memuat peta...</p>;
  }

  return (
    <div style={{ height: "100vh", width: "100%", position: "relative" }}>
      <Legend wilayah={wilayah} jalan={jalan} fasilitas={fasilitas} />

      <MapContainer
        center={[-5.36, 105.31]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitBoundsSemua
          wilayah={wilayah}
          jalan={jalan}
          fasilitas={fasilitas}
        />

        {wilayah && (
          <GeoJSON
            data={wilayah}
            style={() => wilayahStyle}
            onEachFeature={onEachWilayah}
          />
        )}

        {jalan && (
          <GeoJSON
            data={jalan}
            style={() => jalanStyle}
            onEachFeature={onEachJalan}
          />
        )}

        {fasilitas &&
          fasilitas.features?.map((feature, index) => {
            const coords = feature.geometry?.coordinates;
            const props = feature.properties || {};

            if (!coords || coords.length < 2) return null;

            const [lng, lat] = coords;

            return (
              <Marker
                key={index}
                position={[lat, lng]}
                icon={getFasilitasIcon(props.jenis)}
                eventHandlers={{
                  click: (e) => {
                    e.target._map.flyTo([lat, lng], 17);
                  },
                }}
              >
                <Popup>
                  <div>
                    <b>Fasilitas Publik</b><br />
                    ID: {props.id ?? "-"}<br />
                    Nama: {props.nama ?? "-"}<br />
                    Jenis: {props.jenis ?? "-"}<br />
                    Alamat: {props.alamat ?? "-"}
                  </div>
                </Popup>
              </Marker>
            );
          })}
      </MapContainer>
    </div>
  );
}