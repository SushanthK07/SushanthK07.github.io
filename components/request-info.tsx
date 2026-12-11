import { headers } from "next/headers";

const decodeGeo = (value: string | null) => {
  if (!value) return null;
  try {
    const geo = JSON.parse(Buffer.from(value, "base64").toString("utf8")) as {
      city?: string;
      country?: { name?: string };
    };
    return [geo.city, geo.country?.name].filter(Boolean).join(", ") || null;
  } catch {
    return null;
  }
};

export async function RequestInfo() {
  const requestHeaders = await headers();
  const location =
    decodeGeo(requestHeaders.get("x-nf-geo")) ?? requestHeaders.get("x-country") ?? "somewhere on the internet";
  const renderedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });

  return (
    <div className="spotlight rounded-xl border border-accent/30 bg-accent/5 p-5 font-mono text-sm">
      <p className="text-accent">❯ curl -I {"<this page>"}</p>
      <p className="mt-3 text-fg">
        rendered on the server at <span className="text-accent-2">{renderedAt} IST</span>
      </p>
      <p className="mt-1 text-fg">
        for a visitor from <span className="text-accent-3">{location}</span>
      </p>
      <p className="mt-3 text-xs text-muted">This panel is server-side rendered on every request. Refresh and the time changes.</p>
    </div>
  );
}
