const highlightedTerms = [
  "Redux Toolkit",
  "React Testing Library",
  "localStorage",
  "Mailchimp",
  "React Three Fiber",
  "ScrollTrigger",
  "OrbitControls",
  "GSAP",
  "one Vue codebase",
  "Vue 3 and Quasar 2",
  "Vue computed values",
  "Quasar breakpoints",
  "Vuex modules",
  "camera",
  "biometric sign-in",
  "geolocation",
  "ApexCharts",
  "Vue I18n",
  "Lottie",
  "browse-to-collect prototype",
  "NATS request/reply",
  "shop order hub",
  "wired network",
  "Storyblok",
  "Gold Gift Card",
  "nutrition and allergen data",
  "guest checkout",
  "mobile number changes",
  "mobile number change",
  "masked email address",
  "change policy",
  "Zendesk",
  "72% to 82%",
  "health check",
  "order history",
  "one screen for orders",
  "one screen for every order",
  "one kitchen workflow",
  "Greggs order model",
  "loosely coupled partner services",
  "loosely coupled services",
  "new channels are easier to add",
  "local processing",
  "durable messages",
  "through failures",
  "after failures",
  "NATS JetStream",
  "NAK",
  "replay",
  "fire-and-forget",
  "NATS KV",
  "outbox",
  "Service Bus",
  "Azure Cosmos DB for MongoDB",
  "jittered backoff",
  "TLS connections",
  "TLS connection",
  "HMAC",
  "username/password authentication",
  "2,178 shops",
  "98%",
  "500 shops",
  "1,500+",
  "out-of-memory",
  "three days",
  "indexes",
  "indexing",
  "partitions",
  "sharding",
];

const kioskTerms = [
  "new channel",
  "browse-to-collect prototype",
  "shop order hub",
  "OnePub",
  "in-store order model",
  "UI snap",
  "backend snap",
  "POS Trading",
  "Kubernetes",
  "request/reply",
  "JetStream-backed KV",
  "health check",
  "order history",
  "HAProxy",
  "stable local URL",
  "Snap Store",
  "overnight refresh",
  "7 shops",
];

function createHighlights(words: string[]) {
  const escapedWords = words
    .slice()
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  return {
    terms: new Set(words.map((word) => word.toLowerCase())),
    pattern: new RegExp(`(${escapedWords.join("|")})`, "gi"),
  };
}

const defaultHighlights = createHighlights(highlightedTerms);
const kioskHighlights = createHighlights(kioskTerms);

export function HighlightText({ text, kiosk = false }: { text: string; kiosk?: boolean }) {
  const { terms, pattern } = kiosk ? kioskHighlights : defaultHighlights;
  return (
    <>
      {text.split(pattern).map((part, index) =>
        terms.has(part.toLowerCase()) ? (
          <strong
            key={`${part}-${index}`}
            className="font-semibold underline decoration-[#ff8000] decoration-2 underline-offset-[0.18em]"
          >
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
