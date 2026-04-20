export function getShimmerDataUrl(
  width = 1200,
  height = 750,
  base = "#0f1117",
  highlight = "#1a1f29",
) {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g">
          <stop stop-color="${base}" offset="20%" />
          <stop stop-color="${highlight}" offset="50%" />
          <stop stop-color="${base}" offset="70%" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="${base}" />
      <rect id="r" width="${width}" height="${height}" fill="url(#g)" />
      <animate xlink:href="#r" attributeName="x" from="-${width}" to="${width}" dur="1.2s" repeatCount="indefinite" />
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
