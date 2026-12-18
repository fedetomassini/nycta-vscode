import type { BundledLanguage } from "shiki"

export const samples: [BundledLanguage, string, string, string][] = [
  ["typescript", "TypeScript", "sky.ts", `// Find the brightest stars above the horizon
interface Star {
  name: string
  magnitude: number
  visible: boolean
}

const sky: Star[] = [
  { name: "Vega", magnitude: 0.03, visible: true },
  { name: "Rigel", magnitude: 0.13, visible: false },
]

export function brightest(stars: Star[], limit = 5) {
  return stars
    .filter(star => star.visible)
    .sort((a, b) => a.magnitude - b.magnitude)
    .slice(0, limit)
}

console.log(brightest(sky))`],
  ["python", "Python", "orbit.py", `from dataclasses import dataclass
from math import pi

# Orbital period in seconds
@dataclass
class Orbit:
    radius: float
    velocity: float

    def period(self) -> float:
        return 2 * pi * self.radius / self.velocity

moon = Orbit(radius=384400, velocity=1.022)
days = moon.period() / 86400
print(f"One orbit takes {days:.1f} days")`],
  ["javascript", "JavaScript", "phase.js", `// Approximate the age of the moon
const cycle = 29.53059
const epoch = Date.UTC(2000, 0, 6, 18, 14)

export function lunarAge(date = new Date()) {
  const days = (date.getTime() - epoch) / 86400000
  return ((days % cycle) + cycle) % cycle
}

const age = lunarAge()
const phase = age < cycle / 2 ? "waxing" : "waning"
console.log({ age, phase })`],
  ["rust", "Rust", "stars.rs", `#[derive(Debug)]
struct Star {
    name: String,
    magnitude: f32,
}

fn main() {
    // Lower magnitudes mean brighter stars
    let star = Star {
        name: String::from("Sirius"),
        magnitude: -1.46,
    };

    if star.magnitude < 0.0 {
        println!("Look for {}", star.name);
    }
}`],
  ["go", "Go", "night.go", `package main

import (
    "fmt"
    "time"
)

// Pick a palette for the current hour.
func palette(hour int) string {
    if hour < 7 || hour >= 19 {
        return "Nycta Dark"
    }
    return "Nycta Light"
}

func main() {
    fmt.Println(palette(time.Now().Hour()))
}`],
  ["php", "PHP", "sky.php", `<?php

declare(strict_types=1);

final class Sky
{
    public function __construct(
        public readonly array $stars,
    ) {}

    // Filter by apparent magnitude
    public function visible(float $limit = 6.0): array
    {
        return array_filter($this->stars,
            fn ($star) => $star['magnitude'] <= $limit
        );
    }
}`],
  ["css", "CSS", "theme.css", `/* A quiet night sky */
:root {
  --moon: #c9b9ea;
  --night: #080808;
}

.sky {
  display: grid;
  place-items: center;
  min-height: 100vh;
  background: var(--night);
  color: var(--moon);
}

.sky::after {
  content: "☾";
  font-size: 4rem;
}`],
  ["json", "JSON", "stars.json", `{
  "constellation": "Lyra",
  "hemisphere": "north",
  "stars": [
    {
      "name": "Vega",
      "magnitude": 0.03,
      "visible": true
    },
    {
      "name": "Sheliak",
      "magnitude": 3.52,
      "visible": false
    }
  ]
}`],
]
