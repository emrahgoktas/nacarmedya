import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const runtime = "nodejs";

async function imageToDataUrl(relativePath: string) {
  try {
    const absolutePath = path.join(process.cwd(), "public", relativePath);
    const file = await readFile(absolutePath);
    return `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const heroCaseImage = await imageToDataUrl(path.join("case-studies", "dogan-airbag.png"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(155deg, #0A0910 0%, #14121F 48%, #1B1828 100%)",
          color: "#F3F1F7",
          padding: "56px 68px",
          overflow: "hidden",
        }}
      >
        {heroCaseImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroCaseImage}
            alt="Doğan Airbag case visual"
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.34,
              filter: "saturate(1.05) contrast(1.05)",
            }}
          />
        ) : null}

        <div
          style={{
            position: "absolute",
            inset: "0",
            background:
              "linear-gradient(145deg, rgba(10,9,16,0.82), rgba(20,18,31,0.74)), radial-gradient(circle at 72% 25%, rgba(185,140,255,0.45), transparent 48%), radial-gradient(circle at 25% 72%, rgba(111,227,222,0.34), transparent 55%), radial-gradient(circle at 45% 35%, rgba(255,143,207,0.28), transparent 50%)",
          }}
        />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 30,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#6FE3DE",
            }}
          >
            Nacar Medya
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              maxWidth: "820px",
              background:
                "linear-gradient(120deg, #B98CFF 0%, #FFD98F 52%, #6FE3DE 100%)",
              color: "transparent",
              backgroundClip: "text",
            }}
          >
            FİKİR IŞIĞA DOKUNUR
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#9A93AC",
          }}
        >
          <span>Tam kapsamlı dijital ajans</span>
          <span>nacarmedya.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
