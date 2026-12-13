// Address supplied by GUAPET; no inferred coordinates or unverified place ID.
export const guapetAddress = "Av. Lizarzaburu y Calle A S/N, Riobamba, Chimborazo, Ecuador";

export function getLocationLinks(browserKey?: string) {
  const destination = encodeURIComponent(guapetAddress);
  return {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
    embedUrl: browserKey
      ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(browserKey)}&q=${destination}&language=es`
      : null,
  };
}