type ImageResult = {
  imageUrl: string;
  title: string | null;
  error?: string;
};

function getFallbackSvg(topic: string): string {
  const palette: Record<number, { bg: string; accent: string; text: string }> = {
    0: { bg: "#eef2ff", accent: "#5b5bd6", text: "#1e1e6a" },
    1: { bg: "#0a0e27", accent: "#60a5fa", text: "#dbeafe" },
    2: { bg: "#f4ecdf", accent: "#8b5e34", text: "#5b3715" },
    3: { bg: "#eef4ff", accent: "#2563eb", text: "#1e3a8a" },
    4: { bg: "#eff8f0", accent: "#15803d", text: "#14532d" },
    5: { bg: "#fff3ed", accent: "#db2777", text: "#831843" },
    6: { bg: "#eff8f8", accent: "#0f766e", text: "#134e4a" },
    7: { bg: "#06110a", accent: "#22c55e", text: "#dcfce7" },
  };

  const hash = topic.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const colors = palette[hash % 8];

  const safeTopic = topic
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .slice(0, 30);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
    <rect width="800" height="450" fill="${colors.bg}" />
    <circle cx="600" cy="100" r="140" fill="${colors.accent}" opacity="0.15" />
    <circle cx="180" cy="320" r="180" fill="${colors.accent}" opacity="0.10" />
    <rect x="80" y="80" width="640" height="290" rx="20" fill="none" stroke="${colors.accent}" stroke-opacity="0.25" stroke-width="2" />
    <text x="100" y="200" fill="${colors.text}" font-family="Georgia, serif" font-size="16" letter-spacing="4" opacity="0.5">LEARNING TOPIC</text>
    <text x="100" y="260" fill="${colors.text}" font-family="Georgia, serif" font-size="32" font-weight="700">${safeTopic}</text>
    <rect x="100" y="280" width="50" height="3" rx="1.5" fill="${colors.accent}" opacity="0.7" />
  </svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export async function fetchCommonsImage(topic: string): Promise<ImageResult> {
  const cleanTopic = topic.trim();
  if (!cleanTopic) {
    return { imageUrl: getFallbackSvg(topic), title: null, error: "Empty topic" };
  }

  try {
    const searchUrl = encodeURI(
      `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${cleanTopic}&srnamespace=6&srlimit=5&format=json&origin=*`
    );

    const searchRes = await fetch(searchUrl, {
      headers: { "User-Agent": "LearnAI-Platform/1.0" },
      signal: AbortSignal.timeout(6000),
    });

    if (!searchRes.ok) {
      return {
        imageUrl: getFallbackSvg(topic),
        title: null,
        error: `Commons search HTTP ${searchRes.status}`,
      };
    }

    const searchData = (await searchRes.json()) as {
      query?: {
        search?: Array<{ title: string; pageid: number }>;
      };
    };

    const results = searchData.query?.search ?? [];
    if (results.length === 0) {
      return {
        imageUrl: getFallbackSvg(topic),
        title: null,
        error: "No Commons search results",
      };
    }

    for (const result of results) {
      const fileName = result.title;
      const imageUrl = await getCommonsFileUrl(fileName);
      if (imageUrl) {
        return { imageUrl, title: fileName.replace(/^File:/, "") };
      }
    }

    return {
      imageUrl: getFallbackSvg(topic),
      title: null,
      error: "No image URLs found in Commons results",
    };
  } catch (err) {
    return {
      imageUrl: getFallbackSvg(topic),
      title: null,
      error: `Exception: ${String(err)}`,
    };
  }
}

async function getCommonsFileUrl(fileName: string): Promise<string | null> {
  try {
    const url = encodeURI(
      `https://commons.wikimedia.org/w/api.php?action=query&titles=${fileName}&prop=imageinfo&iiprop=url|thumburl&iiurlwidth=800&format=json&origin=*`
    );

    const res = await fetch(url, {
      headers: { "User-Agent": "LearnAI-Platform/1.0" },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) return null;

    const data = (await res.json()) as {
      query?: {
        pages?: Record<
          string,
          { imageinfo?: Array<{ thumburl?: string; url?: string }> }
        >;
      };
    };

    const pages = data.query?.pages ?? {};
    for (const pageId of Object.keys(pages)) {
      const info = pages[pageId]?.imageinfo?.[0];
      if (info?.thumburl) return info.thumburl;
      if (info?.url) return info.url;
    }
    return null;
  } catch {
    return null;
  }
}
