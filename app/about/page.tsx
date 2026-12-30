import type { Metadata } from "next";
import Image from "next/image";
import StaggerText from "@/components/StaggerText";
import Cat from "@/components/cat";
import { profileLinks } from "@/data/links";

export const metadata: Metadata = {
  title: "about",
};

const WEATHER_LABELS: Record<number, string> = {
  0: "clear",
  1: "mostly clear",
  2: "partly cloudy",
  3: "overcast",
  45: "foggy",
  48: "foggy",
  51: "light drizzle",
  53: "drizzle",
  55: "heavy drizzle",
  56: "freezing drizzle",
  57: "freezing drizzle",
  61: "light rain",
  63: "rain",
  65: "heavy rain",
  66: "freezing rain",
  67: "freezing rain",
  71: "light snow",
  73: "snow",
  75: "heavy snow",
  77: "snow",
  80: "light showers",
  81: "showers",
  82: "heavy showers",
  85: "snow showers",
  86: "snow showers",
  95: "thunderstorm",
  96: "thunderstorm",
  99: "thunderstorm",
};

async function getLAWeather(): Promise<{
  temp: number;
  condition: string;
} | null> {
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=34.0522&longitude=-118.2437&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles",
      {
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(4000),
      },
    );

    if (!res.ok) return null;

    const data = await res.json();
    const temp = data?.current?.temperature_2m;
    const code = data?.current?.weather_code;

    if (typeof temp !== "number" || typeof code !== "number") return null;

    return {
      temp: Math.round(temp),
      condition: WEATHER_LABELS[code] ?? "fair",
    };
  } catch {
    return null;
  }
}

export default async function AboutPage() {
  const weather = await getLAWeather();

  return (
    <section className="space-y-8 py-10">
      {/* <div className="flex items-center gap-2 border-b border-neutral-300/70 pb-4 text-xs text-neutral-500">
        <span>los angeles, ca</span>
        {weather && (
          <>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <span>
              {weather.temp}°F, {weather.condition}
            </span>
          </>
        )}
      </div> */}

      <div className="flex  min-h-[45vh] items-center justify-center">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,300px)_1fr] md:gap-18">
          <div className="space-y-2">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[5px] bg-[#eae5de] md:aspect-[4/5]">
              <Image
                src={"/jasmine_liu.jpg"}
                alt="Jasmine Liu"
                fill
                sizes="(max-width: 768px) 100vw, 260px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="max-w-xl space-y-6">
            <div>
              <h1 className="text-xl font-medium text-neutral-900">
                hello – i’m jasmine
              </h1>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-neutral-600">
              <p>
                I’m a software developer, creative, and life-long learner. Born
                and raised in LA, I’m currently studying Computer Science + Math
                with a concentration in Art at Harvey Mudd College. This past
                summer, I was creating delightful advertising experiences at
                Apple in Austin, TX.
              </p>
              <p>
                I love getting fixated on a problem and finding elegant
                solutions. As an artist and a technologist, I strive to build
                intuitive tools that draw people in. I’m obsessed with humans –
                from the way they move to how they think. Most of all, I hope to
                improve the world we live in with the technology I create.
              </p>
              <p>
                When I’m not coding, I’m crafting, eating my way through
                wherever I’m located, and exploring the outdoors.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2">
                <span>Connect with me</span>
                <p className="hidden select-none lg:block">/</p>
                <div className="flex flex-wrap items-center gap-4 opacity-70">
                  <p>jasmliu [at] hmc.edu</p>
                  {profileLinks.map(({ href, label }) => (
                    <StaggerText
                      key={label}
                      href={href}
                      text={label}
                      external
                      suffix={
                        <span
                          aria-hidden="true"
                          className="text-[11px] text-neutral-400"
                        >
                          ↗
                        </span>
                      }
                    />
                  ))}
                </div>
                {/* {weather && (
                  <p className="text-neutral-500 text-sm">
                    its currently {weather.temp}°F and {weather.condition} in los angeles,
                    ca
                  </p>
                )} */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Cat />
      </div>
    </section>
  );
}
