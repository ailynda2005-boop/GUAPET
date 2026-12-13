export type ProductVideo = { title: string; description: string; src?: string; durationSeconds?: number };
export type ProductMedia = { description: string; renders: [string, string]; videos: [ProductVideo, ProductVideo] };

const renderFiles = import.meta.glob<string>("../assets/render-*.jpg", { eager: true, query: "?url", import: "default" });
const descriptions: Record<string, [string, string, string]> = {
  "comederos-automaticos": ["Dispensador de alimento con depósito, salida de raciones y plato. Según el modelo, incorpora programación y alimentación eléctrica o por baterías. El material del plato, las porciones y el tamaño de croqueta admitido deben verificarse en la ficha del fabricante.", "Dispensación del alimento", "Vista posterior y piezas de limpieza"],
  "asientos-para-autos": ["Asiento de viaje con base acolchada, laterales textiles y correas de instalación. Algunos incluyen un enlace para un arnés compatible y funda desmontable. La capacidad y la protección real dependen del modelo; el acolchado no acredita seguridad ante colisiones.", "Colocación en el vehículo estacionado", "Detalle de correas y funda"],
  "limpiadores-de-patitas": ["Recipiente para la limpieza de patas mediante agua y un inserto de cerdas flexibles. Su abertura debe adaptarse al tamaño de la pata sin apretarla. La facilidad para desmontarlo, lavar el inserto y secarlo es un criterio importante de elección.", "Limpieza suave de una pata", "Desmontaje del inserto"],
  "collares-para-mascotas": ["Banda ajustable para el cuello con cierre y, según el diseño, anilla para identificación. Los tejidos, el ancho y la hebilla varían. Los collares para perros y los felinos de apertura rápida cumplen funciones distintas y no deben intercambiarse indiscriminadamente.", "Vista de ajuste y hebilla", "Detalle del tejido y la anilla"],
  "arneses-para-mascotas": ["Accesorio de sujeción formado por correas y una pieza de pecho, con cierres y puntos de ajuste. Se elige según el contorno del animal y la libertad de movimiento. La posición de las anillas y la compatibilidad con usos de viaje deben comprobarse para cada modelo.", "Arnés durante un paseo tranquilo", "Vista lateral de cierres y ajustes"],
  "juguetes-comestibles": ["Masticable consumible disponible en distintas formas, texturas e ingredientes. Su tamaño, dureza y ración deben corresponder a la especie, edad y forma de masticar. No es un juguete permanente ni reemplaza una alimentación completa o el cuidado dental indicado.", "Masticación supervisada", "Textura desde otra perspectiva"],
  "pelotas-dispensadoras-de-premios": ["Pelota hueca con abertura para introducir y liberar alimento al rodar. Algunos diseños permiten graduar la salida. Debe tener un tamaño seguro y un interior que pueda limpiarse; el diámetro de los premios y la resistencia del material dependen del producto.", "Rodado y salida de premios", "Detalle de la abertura"],
  "areneros-automaticos": ["Equipo con bandeja de arena, mecanismo de separación de residuos y compartimento de recogida. Puede incorporar sensores y ciclos programados. La entrada, el espacio interior, la arena compatible y las restricciones de edad y peso deben revisarse antes de usarlo.", "Ciclo de limpieza sin el gato dentro", "Acceso al compartimento de residuos"],
  "cepillos-para-mascotas": ["Herramienta de aseo con mango y superficie de cerdas, púas o dientes. El tipo de pelaje determina la elección: una carda, un cepillo suave y un peine no realizan exactamente la misma tarea. Debe ofrecer agarre cómodo y contacto suave sin puntas dañadas.", "Cepillado suave del manto", "Detalle de cerdas y mango"],
  "cortaunas-para-mascotas": ["Herramienta con hojas cortantes y mango, disponible en formatos de tijera o guillotina. Se selecciona según el tamaño de la uña y el control que permita el agarre. Los topes no sustituyen identificar el tejido sensible ni recibir orientación profesional.", "Apertura y cierre sin cortar una uña", "Detalle de hojas y agarre"],
};

export function getProductMedia(slug: string): ProductMedia | undefined {
  const item = descriptions[slug];
  const first = renderFiles[`../assets/render-${slug}-1.jpg`];
  const second = renderFiles[`../assets/render-${slug}-2.jpg`];
  if (!item || !first || !second) return undefined;
  return {
    description: item[0], renders: [first, second],
    videos: [
      { title: item[1], description: "Video pendiente · duración prevista: 10–20 segundos." },
      { title: item[2], description: "Video pendiente · duración prevista: 10–20 segundos." },
    ],
  };
}