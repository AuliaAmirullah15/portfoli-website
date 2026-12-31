const highlightedTerms = [
  "browse-to-collect prototype",
  "NATS request/reply",
  "shop order hub",
  "wired network",
  "Storyblok",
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
            className="rounded-sm bg-neutral-200 px-0.5 font-semibold text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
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
