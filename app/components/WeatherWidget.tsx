"use client";
import { useEffect, useState } from "react";

// Widget cuaca di bawah header, data live dari Open-Meteo
// untuk Barabai, Hulu Sungai Tengah (-2.59, 115.38), zona Asia/Makassar.
const labels: Record<number, string> = {
  0: "Cerah",
  1: "Cerah Berawan",
  2: "Berawan",
  3: "Mendung",
  45: "Berkabut",
  48: "Berkabut",
  51: "Gerimis Ringan",
  53: "Gerimis",
  55: "Gerimis Lebat",
  61: "Hujan Ringan",
  63: "Hujan",
  65: "Hujan Lebat",
  71: "Salju Ringan",
  80: "Hujan Ringan",
  81: "Hujan",
  82: "Hujan Lebat",
  95: "Hujan Petir",
};

type Weather = {
  temp: number;
  humidity: number;
  wind: number;
  code: number;
  time: string;
};

export default function WeatherWidget() {
  const [w, setW] = useState<Weather | null>(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-2.59&longitude=115.38&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FMakassar"
    )
      .then((r) => r.json())
      .then((d) =>
        setW({
          temp: d.current.temperature_2m,
          humidity: d.current.relative_humidity_2m,
          wind: d.current.wind_speed_10m,
          code: d.current.weather_code,
          time: d.current.time,
        })
      )
      .catch(() => setW(null));
  }, []);

  return (
    <div className="bg-[#0a1628] pt-16 text-white dark:bg-[#12233d]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2.5 text-sm">
        <span className="font-bold">Barabai, Hulu Sungai Tengah</span>
        {w ? (
          <>
            <span>
              {w.temp}°C · {labels[w.code] ?? "Cuaca saat ini"}
            </span>
            <span>Kelembaban {w.humidity}%</span>
            <span>Angin {w.wind} km/jam</span>
            <span className="text-white/60">
              {new Date(w.time).toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
              {" · "}
              {new Date(w.time).toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              WITA
            </span>
          </>
        ) : (
          <span className="text-white/60">Memuat cuaca…</span>
        )}
        <span className="ml-auto hidden text-xs text-white/50 md:inline">
          Sumber: Open-Meteo
        </span>
      </div>
    </div>
  );
}
