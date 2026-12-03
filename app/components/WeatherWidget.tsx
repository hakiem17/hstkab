"use client";
import { useEffect, useState } from "react";

// Widget cuaca ala https://www.jogjaprov.go.id/ :
// satu bar putih panjang, sudut membulat, bayangan lembut, di bawah
// header dan di atas hero. Kiri: lokasi, ikon, suhu besar. Kanan:
// 7 kolom prakiraan, singkatan hari, ikon kecil, suhu maks di atas
// suhu min. Tanpa kelembaban, angin, dan jam. Data live Open-Meteo
// untuk Barabai (-2.59, 115.38), zona Asia/Makassar.
function Icon({ code, size = 36 }: { code: number; size?: number }) {
  const rain = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95].includes(code);
  const cloudy = code >= 1;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="20" cy="18" r="9" fill="#fbbf24" />
      {cloudy && (
        <ellipse cx="26" cy="26" rx="13" ry="8" fill="#94a3b8" />
      )}
      {rain && (
        <g stroke="#4379F2" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="38" x2="16" y2="43" />
          <line x1="26" y1="38" x2="24" y2="43" />
          <line x1="34" y1="38" x2="32" y2="43" />
        </g>
      )}
    </svg>
  );
}

type Day = { date: string; code: number; max: number; min: number };
type Data = { temp: number; code: number; days: Day[] };

const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export default function WeatherWidget() {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-2.59&longitude=115.38&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FMakassar&forecast_days=7"
    )
      .then((r) => r.json())
      .then((d) =>
        setData({
          temp: Math.round(d.current.temperature_2m),
          code: d.current.weather_code,
          days: d.daily.time.map((date: string, i: number) => ({
            date,
            code: d.daily.weather_code[i],
            max: Math.round(d.daily.temperature_2m_max[i]),
            min: Math.round(d.daily.temperature_2m_min[i]),
          })),
        })
      )
      .catch(() => setData(null));
  }, []);

  return (
    <div className="bg-[#E8EFFF] pt-36 pb-4 dark:bg-[#0A1128]">
      <div className="mx-auto w-[94%] sm:w-[88%] lg:w-[78%] lg:max-w-[1500px]">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl bg-white px-6 py-4 text-[#0A1128] shadow-md dark:bg-[#1C3782] dark:text-white">
          {!data ? (
            <>
              <span className="h-6 w-24 animate-pulse rounded bg-slate-200" />
              <span className="h-10 w-10 animate-pulse rounded-full bg-slate-200" />
              <span className="h-8 w-16 animate-pulse rounded bg-slate-200" />
            </>
          ) : (
            <>
              <span className="text-lg font-bold">Barabai</span>
              <Icon code={data.code} size={44} />
              <span className="text-4xl font-bold">{data.temp}°C</span>
              <div className="ml-auto grid flex-1 grid-cols-7 gap-2">
                {data.days.map((d) => (
                  <div key={d.date} className="text-center">
                    <p className="text-sm font-semibold">
                      {dayNames[new Date(d.date + "T12:00:00").getDay()]}
                    </p>
                    <div className="mx-auto w-fit">
                      <Icon code={d.code} size={28} />
                    </div>
                    <p className="text-sm">
                      <span className="font-bold">{d.max}°</span> / {d.min}°
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
