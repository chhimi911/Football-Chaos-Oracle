export type ExportDimensions = {
  width: number;
  height: number;
};

export function getExportDimensions(node: HTMLElement): ExportDimensions {
  const bounds = node.getBoundingClientRect();

  return {
    width: Math.ceil(Math.max(bounds.width, node.offsetWidth, node.scrollWidth)),
    height: Math.ceil(
      Math.max(bounds.height, node.offsetHeight, node.scrollHeight),
    ),
  };
}

export async function downloadCardAsPng(
  node: HTMLElement,
  receiptId: string,
): Promise<void> {
  const { toPng } = await import("html-to-image");
  await document.fonts?.ready;

  const { width, height } = getExportDimensions(node);
  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
    backgroundColor: "#fffdf5",
    width,
    height,
    style: {
      boxSizing: "border-box",
      height: `${height}px`,
      margin: "0",
      maxWidth: "none",
      overflow: "visible",
      transform: "none",
      width: `${width}px`,
    },
  });
  const link = document.createElement("a");
  link.download = `football-chaos-oracle-${receiptId.toLowerCase()}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
