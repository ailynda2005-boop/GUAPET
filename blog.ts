import { suppliedProducts } from "@/data/catalog-additions";
import feeder from "@/assets/blog-comedero-automatico.jpg";
import seat from "@/assets/blog-asiento-auto.jpg";
import paws from "@/assets/blog-limpiador-patitas.jpg";
import collar from "@/assets/blog-collar.jpg";
import harness from "@/assets/blog-arnes.jpg";
import chew from "@/assets/blog-juguete-comestible.jpg";
import ball from "@/assets/blog-pelota-premios.jpg";
import litter from "@/assets/blog-arenero-automatico.jpg";
import brush from "@/assets/blog-cepillo.jpg";
import clippers from "@/assets/blog-cortaunas.jpg";

export type Source = { id: string; author: string; year: string; title: string; publisher?: string; url: string; journal?: string };
export const sources: Source[] = [
{"id": "tufts-collars", "author": "Cummings School of Veterinary Medicine at Tufts University", "year": "2022", "title": "Dog Collars and Harnesses", "url": "https://vet.tufts.edu/news-events/news/dog-collars-and-harnesses"},
{"id": "vca-collars", "author": "Lindell, E., Feyrecilde, M., Horwitz, D., & Landsberg, G.", "year": "s. f.", "title": "Collar and Harness Options for Dogs", "url": "https://vcahospitals.com/know-your-pet/collar-and-harness-options-for-dogs", "publisher": "VCA Animal Hospitals"},
{"id": "vca-training", "author": "Horwitz, D., & Landsberg, G.", "year": "s. f.", "title": "Collar and Harness Options for Training Your Dog", "url": "https://vcahospitals.com/know-your-pet/collar-and-harness-options-for-training-your-dog", "publisher": "VCA Animal Hospitals"},
{"id": "cornell-travel", "author": "Cornell University College of Veterinary Medicine", "year": "s. f.", "title": "Traveling safely with your dog: cars, planes and pet-friendly stays", "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/traveling-safely-with-your-dog-cars-planes-and-pet-friendly-stays"},
{"id": "cornell-cat", "author": "Cornell University College of Veterinary Medicine", "year": "s. f.", "title": "Choosing and Caring for Your New Cat", "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/choosing-and-caring-your-new-cat"},
{"id": "fda-handling", "author": "U.S. Food and Drug Administration", "year": "s. f.", "title": "Consejos para el manejo seguro de alimentos y golosinas para mascotas", "url": "https://www.fda.gov/animal-veterinary/animal-health-literacy/consejos-para-el-manejo-seguro-de-alimentos-y-golosinas-para-mascotas"},
{"id": "fda-storage", "author": "U.S. Food and Drug Administration", "year": "s. f.", "title": "Proper Storage of Pet Food & Treats", "url": "https://www.fda.gov/animal-veterinary/animal-health-literacy/proper-storage-pet-food-treats"},
{"id": "aaha-chew", "author": "American Animal Hospital Association", "year": "2024", "title": "Don’t Chew On This!", "url": "https://www.aaha.org/resources/dont-chew-on-this/"},
{"id": "aspca-chew", "author": "American Society for the Prevention of Cruelty to Animals", "year": "s. f.", "title": "Position Statement on Dog Chews/Treats", "url": "https://www.aspca.org/about-us/aspca-policy-and-position-statements/position-statement-dog-chewstreats"},
{"id": "aspca-grooming", "author": "American Society for the Prevention of Cruelty to Animals", "year": "s. f.", "title": "Dog Grooming Tips", "url": "https://www.aspca.org/pet-care/dog-care/dog-grooming-tips"},
{"id": "vca-grooming", "author": "VCA Animal Hospitals", "year": "s. f.", "title": "Don’t wait for the groomer to reopen to get your dog’s coat shining again", "url": "https://vcahospitals.com/resources/conditions-dog/skin-coat/pet-grooming-tips"},
{"id": "wsava-treats", "author": "World Small Animal Veterinary Association", "year": "s. f.", "title": "Feeding treats to your dog", "url": "https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf"},
  { id: "cat-care", author: "Cats Protection", year: "s. f.", title: "Caring for your cat", url: "https://www.cats.org.uk/media/rvpf24h5/caring-for-your-cat-2025.pdf" },
  { id: "car", author: "Dogs Trust", year: "s. f.", title: "How to train your dog to travel in the car", url: "https://www.dogstrust.org.uk/dog-advice/training/outdoors/car-travel" },
  { id: "car-harness", author: "Dogs Trust", year: "s. f.", title: "Car safety harness", url: "https://shop.dogstrust.org.uk/all-products/car-safety-harness" },
  { id: "paws", author: "PDSA", year: "2022", title: "PDSA’s winter advice to keep your pet safe through the cold season", url: "https://www.pdsa.org.uk/press-office/latest-news/pdsa-s-winter-advice-to-keep-your-pet-safe-through-the-cold-season" },
  { id: "autumn", author: "PDSA", year: "2024", title: "Caring for your pet in autumn", url: "https://www.pdsa.org.uk/what-we-do/blog/caring-for-your-pet-in-autumn" },
  { id: "collar", author: "Cats Protection", year: "s. f.", title: "Choosing a cat collar", url: "https://www.cats.org.uk/help-and-advice/caring-for-your-cat/choosing-a-cat-collar" },
  { id: "harness", author: "Dogs Trust", year: "s. f.", title: "How to train your dog to wear a harness", url: "https://www.dogstrust.org.uk/dog-advice/training/outdoors/harness-training" },
  { id: "chew", author: "Barnes, C., Williams, K., & Lerner, R.", year: "2024", title: "Teeth, teething and chewing in puppies", publisher: "VCA Animal Hospitals", url: "https://vcahospitals.com/know-your-pet/teeth-teething-and-chewing-in-puppies" },
  { id: "play", author: "Cats Protection", year: "s. f.", title: "Indoor cats", url: "https://www.cats.org.uk/help-and-advice/caring-for-your-cat/home-and-environment/indoor-cats" },
  { id: "litter", author: "Halls, V.", year: "2013", title: "“To pee, or not to pee…..”, that is the question when it comes to litter trays!", journal: "The Cat, otoño, 24–25", publisher: "Cats Protection", url: "https://www.cats.org.uk/uploads/documents/Behaviour_-_To_pee_or_not_to_pee.pdf" },
  { id: "brush", author: "Cats Protection", year: "s. f.", title: "Grooming your cat", url: "https://www.cats.org.uk/help-and-advice/caring-for-your-cat/grooming" },
  { id: "nails", author: "Barnes, C., & Barnette, C.", year: "2025", title: "How to trim a dog’s nails at home", publisher: "VCA Animal Hospitals", url: "https://vcahospitals.com/know-your-pet/how-to-trim-a-dogs-nails" },
];

export type BlogArticle = {
  slug: string; title: string; topic: string; image: string; alt: string; excerpt: string;
  introduction: string; sections: { title: string; text: string; sourceIds: string[] }[];
  benefits: string[]; care: string[]; conclusion: string; sourceIds: string[]; category?: string; number?: number; productId?: string; petType?: string; suppliedImage?: boolean; sourceNote?: string;
};

export const articles: BlogArticle[] = [
  {
    slug: "comederos-automaticos", title: "Comederos automáticos para mascotas", topic: "Alimentación", image: feeder, alt: "Comedero automático con depósito de alimento y un gato a su lado",
    excerpt: "Horarios, porciones y limpieza: qué revisar antes de automatizar la hora de comer.",
    introduction: "Un comedero automático libera alimento en horarios programados. Puede ayudar a organizar la rutina de perros y gatos, pero no sustituye la supervisión diaria ni determina por sí solo cuánto debe comer una mascota. Antes de elegirlo, conviene conocer el tipo de alimento, las necesidades del animal y las limitaciones del equipo.",
    sections: [
      { title: "Una rutina adaptada a cada mascota", text: "Cats Protection aconseja ofrecer a los gatos una dieta completa y repartir su alimento en varias comidas pequeñas. Un dispensador puede facilitar ese reparto, siempre que la suma de las porciones coincida con la cantidad diaria indicada para el animal. En hogares con varios animales, comprueba quién come realmente: programar una ración no garantiza que llegue a su destinatario.", sourceIds: ["cat-care"] },
      { title: "Qué comparar antes de elegir", text: "Revisa la capacidad, el tamaño de croqueta compatible, las piezas desmontables y el funcionamiento ante un corte de energía. Los modelos para alimento seco y los destinados a comida húmeda no son intercambiables. Si el equipo ofrece refrigeración, sigue sus límites de conservación; no presupongas que cualquier depósito mantiene la comida fresca. Prueba varias dispensaciones y pesa el alimento para verificar la ración real.", sourceIds: [] },
    ],
    benefits: ["Programación de comidas, según el modelo.", "Posibilidad de repartir la ración sin servirla toda de una vez.", "Depósito y plato desmontables que pueden facilitar la limpieza."],
    care: ["Comprueba cada día el alimento dispensado y la respuesta de tu mascota.", "Lava y seca las piezas según el manual; no sumerjas la parte eléctrica.", "Mantén agua fresca disponible y una alternativa de alimentación si el equipo falla.", "Consulta al veterinario si hay cambios de apetito o una dieta especial."],
    conclusion: "La automatización resulta útil cuando acompaña una rutina bien supervisada. El mejor equipo es el que permite servir el alimento adecuado, se limpia con facilidad y funciona de manera previsible en tu hogar.", sourceIds: ["cat-care"], category: "Comederos",
  },
  {
    slug: "asientos-para-autos", title: "Asientos para autos para mascotas", topic: "Paseos y viajes", image: seat, alt: "Asiento acolchado para perros instalado en el asiento trasero de un automóvil",
    excerpt: "Comodidad no es lo mismo que seguridad: conoce las diferencias antes de viajar.",
    introduction: "Los asientos para mascotas ofrecen un espacio delimitado dentro del auto y pueden proteger la tapicería. Sin embargo, un asiento acolchado no equivale por sí mismo a un sistema de protección ante un choque. La prioridad debe ser una sujeción adecuada y una instalación compatible con el vehículo y el tamaño del animal.",
    sections: [
      { title: "Distinguir asiento y sistema de sujeción", text: "Dogs Trust recomienda que los perros viajen sujetos mediante un sistema adecuado, como un arnés de viaje o una transportadora bien colocada. Elige el equipo por sus instrucciones y las pruebas de seguridad que pueda acreditar el fabricante, no solo por su apariencia. No atribuyas a un asiento protección en colisiones si no existe evidencia específica para ese modelo.", sourceIds: ["car"] },
      { title: "Preparar un viaje tranquilo", text: "Antes de salir, permite que tu perro explore el equipo con el auto estacionado y aumenta gradualmente la duración de los trayectos. La conexión de viaje debe fijarse a un arnés compatible, nunca al collar. Para gatos, una transportadora firme, ventilada y bien asegurada suele ser la opción apropiada; no uses un asiento abierto como sustituto.", sourceIds: ["car", "car-harness", "cat-care"] },
    ],
    benefits: ["Espacio delimitado para el perro, si el tamaño es adecuado.", "Fundas lavables en algunos modelos.", "Protección de la tapicería frente a pelo y suciedad; no implica protección en choques."],
    care: ["Respeta las instrucciones de instalación y el peso admitido.", "Revisa correas, anclajes y costuras antes de cada viaje.", "Planifica descansos y lleva agua; nunca dejes a tu mascota sola dentro del auto.", "Si hay miedo intenso o malestar repetido, consulta al veterinario."],
    conclusion: "Un viaje cómodo empieza por una instalación segura. Usa el asiento solo para la función que el fabricante describe y combina la preparación gradual con una sujeción apropiada para tu mascota.", sourceIds: ["car", "car-harness", "cat-care"],
  },
  {
    slug: "limpiadores-de-patitas", title: "Limpiadores de patitas", topic: "Higiene y cuidado", image: paws, alt: "Vaso limpiador de patas con cerdas de silicona junto a la pata de un perro",
    excerpt: "Una ayuda para retirar suciedad del paseo sin convertir la limpieza en una molestia.",
    introduction: "Un limpiador de patitas suele ser un recipiente con cerdas flexibles para retirar barro mediante agua y movimientos suaves. También puede bastar una toalla húmeda. La elección depende del tamaño de las patas, de la suciedad y, sobre todo, de que tu mascota tolere el contacto sin miedo ni dolor.",
    sections: [
      { title: "Limpieza práctica, sin promesas médicas", text: "PDSA recomienda limpiar las patas sucias después de paseos con barro y lavar los residuos de sal o gravilla usados en vías durante el invierno. Estas pautas respaldan la limpieza tras la exposición a suciedad; no demuestran que un vaso limpiador prevenga enfermedades o desinfecte. Su utilidad es mecánica: ayudar a desprender residuos visibles.", sourceIds: ["autumn", "paws"] },
      { title: "Elegir y presentar el accesorio", text: "Busca una abertura en la que la pata entre sin presión y piezas que puedan desmontarse. Presenta primero el recipiente vacío, deja que lo huela y realiza contactos breves. Si retira la pata o se incomoda, detén la sesión y utiliza una alternativa más sencilla. No frotes sobre heridas ni intentes retirar objetos clavados con las cerdas.", sourceIds: [] },
    ],
    benefits: ["Ayuda a contener el agua y la suciedad durante la limpieza.", "Cerdas flexibles en los modelos diseñados para ese uso.", "Formato portátil y piezas desmontables, según el producto."],
    care: ["Utiliza agua limpia a temperatura confortable; evita desinfectantes domésticos.", "Haz movimientos suaves y seca después, también entre los dedos.", "Renueva el agua sucia y lava el recipiente antes de guardarlo seco.", "Si observas dolor, cojera, sangrado o irritación persistente, solicita atención veterinaria."],
    conclusion: "El limpiador puede facilitar una tarea cotidiana, pero no es indispensable ni adecuado para todas las mascotas. Una limpieza suave, el secado y observar las patas son más importantes que el formato del accesorio.", sourceIds: ["paws", "autumn"],
  },
  {
    slug: "collares-para-mascotas", title: "Collares para mascotas", topic: "Paseos y viajes", image: collar, alt: "Collar ajustable verde salvia con hebilla",
    excerpt: "Materiales, ajuste e identificación: perros y gatos necesitan elecciones diferentes.",
    introduction: "El collar puede llevar una placa de identificación y, en perros, servir como punto de conexión para determinadas actividades. No todos los diseños son apropiados para ambas especies. Elegir por color sin revisar ajuste, cierre y uso previsto puede dejar de lado lo más importante: la comodidad y la seguridad.",
    sections: [
      { title: "El cierre importa especialmente en gatos", text: "Cats Protection advierte que los collares pueden engancharse. Si decides usar uno en un gato, recomienda un cierre de apertura rápida que se libere al quedar atrapado y desaconseja los collares elásticos. Una placa no sustituye el microchip ni mantener actualizados sus datos. Un collar de paseo para perros con cierre fijo no debe presentarse como collar seguro para gatos.", sourceIds: ["collar"] },
      { title: "Ajuste y revisión cotidiana", text: "Mide el cuello y consulta la tabla del modelo. Cats Protection indica que en gatos deben caber dos dedos cómodamente bajo el collar. Un ajuste demasiado holgado puede permitir que se enganche la mandíbula o una pata; uno demasiado apretado puede incomodar. En perros, sigue las instrucciones de talla y considera un arnés apropiado para el paseo, especialmente si tiran de la correa.", sourceIds: ["collar", "harness"] },
    ],
    benefits: ["Lugar visible para una placa con datos de contacto.", "Ajuste regulable en modelos que permiten adaptarse al contorno.", "Materiales y anillas que deben elegirse según la especie y el uso."],
    care: ["Revisa el ajuste durante el crecimiento y tras cambios de peso.", "Comprueba hebillas, anillas y desgaste del tejido.", "Lava según las indicaciones del fabricante y seca bien.", "No conectes una sujeción de auto al collar ni uses un collar felino de apertura rápida como punto de sujeción para pasear."],
    conclusion: "Un buen collar no es solo un detalle de estilo. Debe ser adecuado para la especie, ajustar bien y cumplir una función concreta sin comprometer el bienestar del animal.", sourceIds: ["collar", "harness", "car-harness"], category: "Collares y correas",
  },
  {
    slug: "arneses-para-mascotas", title: "Arneses para mascotas", topic: "Paseos y viajes", image: harness, alt: "Arnés verde salvia con correas regulables y pieza de pecho",
    excerpt: "Cómo elegir un ajuste cómodo y acostumbrar a tu perro al arnés paso a paso.",
    introduction: "El arnés conecta la correa al cuerpo en lugar de depender únicamente del cuello. Su comodidad depende del diseño y del ajuste: un arnés demasiado estrecho, suelto o mal colocado puede rozar o limitar el movimiento. Conviene probarlo con calma antes de incorporarlo al paseo.",
    sections: [
      { title: "Movimiento libre y talla correcta", text: "Dogs Trust recomienda evitar diseños que crucen directamente delante de los hombros y restrinjan su movimiento. Mide el pecho y las zonas que indique el fabricante, comprueba que las correas no rocen las axilas y observa cómo camina el perro. El arnés debe quedar estable sin que el animal pueda salirse al retroceder.", sourceIds: ["harness"] },
      { title: "Aprender a usarlo sin forzar", text: "Presenta el arnés, deja que lo explore y premia la aproximación voluntaria. Divide la colocación en pasos pequeños: acercarse, introducir la cabeza si corresponde y cerrar las correas. Dogs Trust subraya que esta adaptación debe ser amable y gradual. El accesorio no enseña por sí solo a caminar sin tirar; el aprendizaje con refuerzo positivo sigue siendo necesario. En gatos no presupongas aceptación: valora su respuesta individual y nunca fuerces la experiencia.", sourceIds: ["harness"] },
    ],
    benefits: ["Punto de sujeción en el cuerpo para el paseo.", "Correas regulables y alternativas que no se introducen por la cabeza.", "Opciones de diseño que permiten el movimiento natural si ajustan correctamente."],
    care: ["Comprueba cierres y talla antes de salir.", "Prueba primero en un espacio seguro, con sesiones cortas.", "Retíralo si hay rozaduras o incomodidad y revisa la talla.", "No asumas que un arnés de paseo sirve para viajar en auto: verifica su uso previsto."],
    conclusion: "El arnés apropiado acompaña el movimiento y permite un paseo tranquilo. El ajuste, la adaptación gradual y el aprendizaje importan tanto como el material o el diseño.", sourceIds: ["harness", "car"], category: "Collares y correas",
  },
  {
    slug: "juguetes-comestibles", title: "Juguetes comestibles", topic: "Juego y enriquecimiento", image: chew, alt: "Masticable trenzado para perros junto a un beagle",
    excerpt: "Masticables y premios: cómo elegir con criterio y supervisar cada sesión.",
    introduction: "Con el nombre de juguetes comestibles se comercializan masticables que el animal puede consumir. A diferencia de un juguete reutilizable, forman parte de su ingesta y deben elegirse por especie, tamaño y composición. Que un producto sea natural o comestible no significa que esté libre de riesgos.",
    sections: [
      { title: "Masticar no equivale a cuidar los dientes", text: "Barnes, Williams y Lerner explican que masticar es un comportamiento habitual en cachorros y recomiendan opciones apropiadas en lugar de objetos demasiado duros. No atribuyas a cualquier masticable limpieza dental, prevención de enfermedad o alivio garantizado. Los beneficios clínicos requieren evidencia específica del producto, y la elección debe considerar el estado dental y las necesidades de tu perro.", sourceIds: ["chew"] },
      { title: "Revisar composición, tamaño y forma de comer", text: "Lee los ingredientes, la especie y edad indicadas y las instrucciones de ración. Elige un tamaño que no pueda tragarse entero y observa si tu perro mastica o intenta engullir. Retira el resto cuando se convierta en un fragmento pequeño o se deshaga de forma peligrosa. Una etiqueta para perros no autoriza a ofrecer el mismo producto a un gato.", sourceIds: ["chew"] },
    ],
    benefits: ["Oportunidad supervisada de expresar el comportamiento de masticación.", "Texturas y tamaños distintos para necesidades diferentes.", "Uso como premio ocasional, sin sustituir la alimentación completa."],
    care: ["Supervisa siempre; no dejes masticables como actividad sin vigilancia.", "Ten en cuenta su aporte a la ración diaria y consulta si hay una dieta especial.", "Evita objetos excesivamente duros y revisa el producto al ablandarse o fragmentarse.", "Ante atragantamiento o dificultad para respirar, busca atención veterinaria inmediata."],
    conclusion: "El masticable debe adaptarse al animal, no al revés. Selección cuidadosa, porciones apropiadas y supervisión son condiciones básicas para incorporarlo como actividad ocasional.", sourceIds: ["chew"], category: "Juguetes",
  },
  {
    slug: "pelotas-dispensadoras-de-premios", title: "Pelotas dispensadoras de premios", topic: "Juego y enriquecimiento", image: ball, alt: "Pelota dispensadora verde con abertura y premios alrededor",
    excerpt: "Convertir parte de la comida en una actividad de exploración a su propio ritmo.",
    introduction: "Una pelota dispensadora libera pequeñas piezas de alimento cuando la mascota la mueve. Combina exploración, juego y comida, pero no todos los animales disfrutan la misma dificultad. El objetivo es que puedan obtener el premio sin frustrarse y que el accesorio sea seguro para su tamaño.",
    sections: [
      { title: "Una forma de enriquecimiento", text: "Cats Protection recomienda comederos interactivos para hacer más interesante la alimentación de gatos de interior. Una pelota compatible puede ser una de esas opciones: el animal descubre cómo moverla para conseguir alimento. No es un tratamiento para problemas de conducta ni sustituye el juego compartido, el descanso o las demás necesidades del entorno.", sourceIds: ["play", "cat-care"] },
      { title: "Empezar fácil y observar", text: "Introduce poca comida y usa la apertura más sencilla si es regulable. Permite que vea cómo cae una pieza y deja que explore en un espacio tranquilo. Utiliza parte de su alimento habitual cuando sea compatible, en lugar de añadir premios indefinidamente. Si abandona la actividad o muerde con intensidad el recipiente, reduce la dificultad o prueba otro formato; no retengas su comida para obligarlo a jugar.", sourceIds: ["cat-care", "play"] },
    ],
    benefits: ["Actividad de búsqueda y manipulación del alimento.", "Aberturas regulables en algunos modelos.", "Posibilidad de emplear una parte de la ración diaria como enriquecimiento."],
    care: ["Escoge una pelota demasiado grande para tragarse y apropiada para la especie.", "Supervisa al introducirla y retírala si aparecen grietas o piezas sueltas.", "Comprueba que puede vaciarse y limpiarse por dentro.", "Lava y seca completamente; no dejes restos de comida deteriorarse."],
    conclusion: "La mejor pelota no es la más complicada: es la que tu mascota puede usar con interés y seguridad. Ajusta la dificultad a su respuesta y mantén el alimento dentro de una rutina equilibrada.", sourceIds: ["play", "cat-care"], category: "Juguetes",
  },
  {
    slug: "areneros-automaticos", title: "Areneros automáticos", topic: "Higiene y cuidado", image: litter, alt: "Arenero automático de entrada amplia junto a un gato",
    excerpt: "Limpieza asistida, espacio y aceptación: qué valorar antes de cambiar el arenero.",
    introduction: "Un arenero automático separa residuos mediante un mecanismo de limpieza. Puede reducir parte del trabajo de recogida, pero no elimina la limpieza manual ni garantiza que un gato acepte el equipo. Antes de elegir, observa las preferencias del animal y revisa tanto el espacio interior como las condiciones de funcionamiento.",
    sections: [
      { title: "Las preferencias del gato van primero", text: "Vicky Halls describe desde bandejas sencillas hasta dispositivos automáticos y advierte que no hay una respuesta única para todos los gatos. Recomienda priorizar una bandeja amplia. El ruido, la entrada y un espacio cerrado pueden influir en la aceptación; un sistema tecnológico no es necesariamente más cómodo que una bandeja convencional.", sourceIds: ["litter"] },
      { title: "Automatizar sin perder la supervisión", text: "Comprueba las restricciones de edad y peso, los sensores, el mecanismo de parada y el tipo de arena compatible. Sigue el manual del modelo y nunca anules sus protecciones. Durante la adaptación, conserva una bandeja convencional accesible y deja que el gato explore el equipo sin forzarlo. La guía de Cats Protection respalda mantener los recursos de higiene limpios y alejados de la comida; no certifica la seguridad de ningún arenero automático concreto.", sourceIds: ["cat-care", "litter"] },
    ],
    benefits: ["Recogida de residuos asistida por un mecanismo, según el modelo.", "Compartimento de residuos que puede facilitar su retirada.", "Menos tareas de recogida directa, sin eliminar el mantenimiento."],
    care: ["Vigila diariamente si tu gato utiliza el arenero y si el ciclo funciona bien.", "Vacía residuos y limpia sensores y piezas siguiendo el manual.", "Desconecta el equipo para el mantenimiento; no lo actives con el gato dentro.", "Ante esfuerzo para orinar, dolor o intentos sin producir orina, busca atención veterinaria inmediata."],
    conclusion: "La comodidad de la familia nunca debe desplazar las preferencias y la seguridad del gato. Elige un equipo accesible y mantenible, y conserva una alternativa si no se adapta.", sourceIds: ["litter", "cat-care"],
  },
  {
    slug: "cepillos-para-mascotas", title: "Cepillos para mascotas", topic: "Higiene y cuidado", image: brush, alt: "Cepillo de cuidado del pelaje junto a un gato de pelo largo",
    excerpt: "El cepillo adecuado depende del pelaje y de cómo vive tu mascota el contacto.",
    introduction: "Cepillar puede ayudar a retirar pelo suelto y mantener el manto ordenado. La herramienta correcta depende de la longitud, densidad y estado del pelaje. No hace falta buscar el cepillo más agresivo: un contacto cómodo y una técnica suave son mejores puntos de partida.",
    sections: [
      { title: "Elegir según el manto", text: "Cats Protection explica que algunos gatos, especialmente los de pelo largo, necesitan ayuda adicional con el aseo. Cepillos suaves, peines y otras herramientas tienen funciones distintas; consulta cuál corresponde a su pelaje. Para perros también conviene valorar el tipo de manto con un profesional, en vez de asumir que una herramienta sirve para cualquier raza.", sourceIds: ["brush"] },
      { title: "Sesiones breves y respetuosas", text: "Introduce el cepillo gradualmente y realiza unas pocas pasadas suaves antes de aumentar la duración. Cats Protection recomienda evitar una sujeción excesiva y construir la experiencia poco a poco. No tires de nudos pegados a la piel ni los cortes con tijeras en casa: solicita ayuda profesional. Si el animal cambia bruscamente su aseo o rechaza el contacto por dolor, consulta al veterinario.", sourceIds: ["brush"] },
    ],
    benefits: ["Retirada de pelo suelto y revisión visual del manto.", "Detección de enredos antes de que se vuelvan difíciles de manejar.", "Oportunidad de interacción tranquila si el animal disfruta el cepillado."],
    care: ["Escoge una herramienta adecuada y sin puntas dañadas.", "Trabaja sin presionar la piel ni insistir en zonas sensibles.", "Retira el pelo acumulado y limpia el cepillo según su material.", "Respeta las señales de incomodidad y deja los nudos importantes a un profesional."],
    conclusion: "El cepillado funciona mejor como una rutina amable, no como una tarea que deba completarse a la fuerza. La elección de herramienta y la tolerancia individual marcan el ritmo.", sourceIds: ["brush"],
  },
  {
    slug: "cortaunas-para-mascotas", title: "Cortauñas para mascotas", topic: "Higiene y cuidado", image: clippers, alt: "Cortauñas para mascotas con mango verde junto a las patas de un perro",
    excerpt: "Herramientas, preparación y límites para cuidar las uñas sin improvisar.",
    introduction: "El cortauñas para mascotas permite recortar la punta de la uña cuando es necesario. No todas las mascotas necesitan la misma frecuencia y la parte interna contiene tejido sensible. Si no sabes identificar el límite o tu mascota no tolera la manipulación, lo más prudente es pedir una demostración profesional.",
    sections: [
      { title: "Herramienta y técnica adecuada", text: "Barnes y Barnette describen cortauñas de tipo tijera y guillotina para perros y señalan la importancia de evitar el tejido interno. Selecciona una herramienta del tamaño apropiado, con buen filo y agarre estable. Un tope de seguridad no sustituye saber dónde cortar. En uñas oscuras, la dificultad para ver ese tejido exige especial cautela y puede justificar recurrir a un profesional.", sourceIds: ["nails"] },
      { title: "Necesidades distintas en perros y gatos", text: "El desgaste y la longitud de la uña ayudan a valorar cuándo revisar las uñas de un perro; evita aplicar un calendario rígido a todos. Cats Protection recuerda que muchos gatos no requieren recortes rutinarios y que, si hacen falta, conviene pedir orientación. Acostumbra al animal al contacto con las patas mediante pasos pequeños y termina la sesión si muestra miedo o dolor.", sourceIds: ["nails", "brush"] },
    ],
    benefits: ["Control del recorte de la punta cuando está indicado.", "Formatos y tamaños para distintos animales.", "Mangos que pueden facilitar un agarre estable; no garantizan un corte seguro."],
    care: ["Pide una demostración antes del primer recorte y corta solo si puedes hacerlo con seguridad.", "No fuerces la pata ni intentes completar todas las uñas en una sesión.", "Mantén las hojas limpias y reemplaza la herramienta si pierde filo.", "Si hay una uña lesionada, dolor o sangrado que no cesa, solicita atención veterinaria."],
    conclusion: "El cuidado de las uñas exige más criterio que rapidez. La orientación profesional, la herramienta apropiada y una experiencia tranquila ayudan a decidir qué puede hacerse en casa y cuándo es mejor pedir ayuda.", sourceIds: ["nails", "brush"],
  },
  ...suppliedProducts.map((p): BlogArticle => ({
    slug: p.slug, title: p.name, number: p.number, productId: p.productId, petType: p.petType,
    topic: p.category, category: p.category, image: p.image, alt: p.name, suppliedImage: true,
    excerpt: p.description.split(". ")[0] + ".", introduction: p.description, sections: [],
    benefits: [], care: p.care, conclusion: "", sourceIds: p.sourceIds, sourceNote: p.sourceNote,
  })),
];

export function articleSources(article: BlogArticle): Source[] {
  return sources.filter((source) => article.sourceIds.includes(source.id)).sort((a, b) => a.author.localeCompare(b.author) || a.title.localeCompare(b.title));
}

export function apaYear(source: Source): string {
  const sameYear = sources.filter((s) => s.author === source.author && s.year === source.year).sort((a, b) => a.title.localeCompare(b.title));
  if (sameYear.length < 2) return source.year;
  const suffix = String.fromCharCode(97 + sameYear.findIndex((s) => s.id === source.id));
  return source.year === "s. f." ? `${source.year}-${suffix}` : `${source.year}${suffix}`;
}

export function citationLabel(source: Source): string {
  const name = source.id === "chew" ? "Barnes et al." : source.id === "nails" ? "Barnes y Barnette" : source.id === "litter" ? "Halls" : source.author;
  return `${name}, ${apaYear(source)}`;
}