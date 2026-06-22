"use client";
import { useWeather } from "@/hooks/uiHooks";

function WeatherComp() {
  const { loading, data, error } = useWeather();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-4 animate-pulse space-y-3">
        <div className="h-3 bg-[#F1E9DF] rounded-full w-1/2" />
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-[#F1E9DF] rounded-xl" />
          <div className="h-7 bg-[#F1E9DF] rounded-full w-16" />
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-[#F1E9DF] rounded-full w-3/4" />
          <div className="h-3 bg-[#F1E9DF] rounded-full w-2/3" />
          <div className="h-3 bg-[#F1E9DF] rounded-full w-1/2" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-4">
        <p className="text-xs text-[#F0701C] font-medium">No se pudo cargar el clima</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#F1E9DF] shadow-card p-4">
      <p className="text-[10px] font-bold text-[#8C7B6E] uppercase tracking-widest mb-3">
        Clima actual
      </p>

      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm font-bold text-[#2A2520]">{data?.location.name}</p>
          <p className="text-xs text-[#8C7B6E]">{data?.current.condition.text}</p>
        </div>
        <img
          src={data?.current.condition.icon}
          alt={data?.current.condition.text}
          className="w-12 h-12"
        />
      </div>

      <p className="text-3xl font-black text-[#2A2520] mb-3">
        {data?.current.temp_c}
        <span className="text-lg font-semibold text-[#8C7B6E]">°C</span>
      </p>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-[#8C7B6E]">Sensación</span>
          <span className="text-[#2A2520] font-medium">{data?.current.feelslike_c}°C</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-[#8C7B6E]">Viento</span>
          <span className="text-[#2A2520] font-medium">{data?.current.wind_kph} km/h {data?.current.wind_dir}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-[#8C7B6E]">Humedad</span>
          <span className="text-[#2A2520] font-medium">{data?.current.humidity}%</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherComp;
