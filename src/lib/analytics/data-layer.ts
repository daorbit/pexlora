type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function pushDataLayer(event: string, props: Record<string, string | number | boolean>) {
  const target = window as DataLayerWindow;
  target.dataLayer = target.dataLayer || [];
  target.dataLayer.push({ event, ...props });
}
