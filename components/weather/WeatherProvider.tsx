"use client";

import Morning from "./Morning";
import Afternoon from "./Afternoon";
import Evening from "./Evening";
import Night from "./Night";

export default function WeatherProvider() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return <Morning />;

  if (hour >= 12 && hour < 17) return <Afternoon />;

  if (hour >= 17 && hour < 20) return <Evening />;

  return <Night />;
}