import image1 from "@/assets/guapet-product-1.asset.json";
import image2 from "@/assets/guapet-product-2.asset.json";
import image3 from "@/assets/guapet-product-3.asset.json";
import image4 from "@/assets/guapet-product-4.asset.json";
import image5 from "@/assets/guapet-product-5.asset.json";
import image6 from "@/assets/guapet-product-6.asset.json";
import image7 from "@/assets/guapet-product-7.asset.json";
import image8 from "@/assets/guapet-product-8.asset.json";
import image9 from "@/assets/guapet-product-9.asset.json";
import image10 from "@/assets/guapet-product-10.asset.json";

const images = [image1.url, image2.url, image3.url, image4.url, image5.url, image6.url, image7.url, image8.url, image9.url, image10.url];

export const suppliedProducts = [
  {
    "number": 11,
    "slug": "collar-salvia",
    "productId": "guapet-collar-salvia",
    "name": "Collar Salvia",
    "category": "Paseo e identificación",
    "petType": "Perros y gatos, según la talla y el diseño",
    "description": "El Collar Salvia es un accesorio de paseo e identificación para mascotas. Su nombre identifica una propuesta de estilo en tono salvia; puede incorporar una hebilla o broche de cierre, ajuste regulable y un punto para colocar una placa o enganchar la correa, de acuerdo con el modelo comercializado.",
    "care": [
      "El ajuste debe permitir introducir aproximadamente dos dedos entre el collar y el cuello, sin que quede demasiado flojo.",
      "Antes de utilizarlo, se debe comprobar que la hebilla, las costuras y la argolla estén firmes y en buen estado.",
      "Es conveniente revisar periódicamente el tamaño, especialmente en cachorros o mascotas en crecimiento.",
      "El collar no debe utilizarse para ejercer tirones fuertes ni causar presión o incomodidad en el cuello."
    ],
    "sourceNote": "Tufts University – Dog Collars and Harnesses | VCA Animal Hospitals – Collar and Harness Options for Dogs",
    "sourceIds": [
      "tufts-collars",
      "vca-collars"
    ]
  },
  {
    "number": 12,
    "slug": "correa-paseo-salvia",
    "productId": "guapet-correa-paseo-salvia",
    "name": "Correa Paseo Salvia",
    "category": "Paseo y seguridad",
    "petType": "Principalmente perros",
    "description": "La Correa Paseo Salvia es un accesorio que permite mantener a la mascota conectada con la persona responsable durante los paseos. Su diseño puede combinarse con el Collar Salvia y contar con una cinta resistente, un mosquetón de sujeción y un asa para facilitar el agarre, según las características del producto.",
    "care": [
      "La longitud debe permitir controlar el recorrido de la mascota sin limitar innecesariamente su movimiento.",
      "Antes de cada salida, se recomienda revisar el mosquetón, las costuras y posibles desgastes de la cinta.",
      "El mosquetón debe quedar correctamente cerrado y sujeto a un collar o arnés compatible.",
      "Durante el paseo, se debe evitar enrollar la correa alrededor de la mano o permitir tirones bruscos."
    ],
    "sourceNote": "VCA Animal Hospitals – Collar and Harness Options for Dogs | VCA Animal Hospitals – Collar and Harness Options for Training Your Dog",
    "sourceIds": [
      "vca-collars",
      "vca-training"
    ]
  },
  {
    "number": 13,
    "slug": "cama-nido",
    "productId": "guapet-cama-nido",
    "name": "Cama Nido",
    "category": "Descanso y comodidad",
    "petType": "Perros y gatos",
    "description": "La Cama Nido es un espacio de descanso para mascotas, caracterizado por una forma envolvente y bordes elevados que delimitan la superficie de reposo. Este tipo de cama puede ofrecer una zona acogedora para que el animal se acomode, se enrosque y descanse.",
    "care": [
      "El tamaño debe permitir que la mascota se acueste y cambie de posición cómodamente.",
      "Los bordes elevados pueden servir como superficie de apoyo para la cabeza, según la preferencia del animal.",
      "Se recomienda colocarla en un lugar tranquilo, seco y protegido de corrientes de aire.",
      "La funda o superficie debe limpiarse de acuerdo con las instrucciones del fabricante y revisarse para detectar roturas o relleno expuesto."
    ],
    "sourceNote": "Cornell University – Traveling safely with your dog | Cornell University – Choosing and Caring for Your New Cat",
    "sourceIds": [
      "cornell-travel",
      "cornell-cat"
    ]
  },
  {
    "number": 14,
    "slug": "set-comederos-terracota",
    "productId": "guapet-set-comederos-terracota",
    "name": "Set Comederos Terracota",
    "category": "Alimentación",
    "petType": "Perros y gatos, según el tamaño",
    "description": "El Set Comederos Terracota reúne recipientes destinados a servir alimento y agua a las mascotas. Su propuesta se distingue por una presentación en tono terracota y puede incluir dos platos o recipientes colocados en una base, de acuerdo con la composición del set.",
    "care": [
      "Los recipientes deben tener una capacidad y altura adecuadas al tamaño y las necesidades de la mascota.",
      "Es importante lavar los comederos después de su uso y renovar el agua con frecuencia.",
      "La superficie debe ser estable para reducir desplazamientos y derrames durante la alimentación.",
      "Se debe revisar que los materiales sean aptos para el contacto con alimentos y que no presenten bordes dañados."
    ],
    "sourceNote": "FDA – Consejos para el manejo seguro de alimentos y golosinas para mascotas | FDA – Proper Storage of Pet Food & Treats",
    "sourceIds": [
      "fda-handling",
      "fda-storage"
    ]
  },
  {
    "number": 15,
    "slug": "juguete-de-cuerda",
    "productId": "guapet-juguete-de-cuerda",
    "name": "Juguete de Cuerda",
    "category": "Entretenimiento y juego interactivo",
    "petType": "Perros",
    "description": "El Juguete de Cuerda es un accesorio elaborado con fibras trenzadas que permite realizar actividades de juego, como tirar suavemente, transportar y morder. Su uso puede favorecer la interacción entre la mascota y su cuidador, siempre que el juguete sea apropiado para el tamaño y la fuerza de mordida del perro.",
    "care": [
      "Debe elegirse un tamaño que no pueda ser tragado ni quedar atascado en la boca de la mascota.",
      "Se recomienda utilizarlo en sesiones de juego supervisadas y evitar tirones excesivos.",
      "Las fibras sueltas o partes desprendidas deben retirarse para reducir el riesgo de ingestión.",
      "El juguete debe lavarse y secarse cuando sea necesario, y reemplazarse si presenta daños importantes."
    ],
    "sourceNote": "American Animal Hospital Association – Don’t Chew On This! | ASPCA – Position Statement on Dog Chews/Treats",
    "sourceIds": [
      "aaha-chew",
      "aspca-chew"
    ]
  },
  {
    "number": 16,
    "slug": "bandana-terracota",
    "productId": "guapet-bandana-terracota",
    "name": "Bandana Terracota",
    "category": "Accesorios y estilo",
    "petType": "Perros y gatos, según el diseño",
    "description": "La Bandana Terracota es un accesorio textil pensado para complementar la presentación de la mascota. Su color terracota aporta un detalle decorativo y puede colocarse alrededor del cuello mediante un nudo, broche o sistema de ajuste, según el diseño.",
    "care": [
      "Debe seleccionarse una talla que permita colocarla sin apretar el cuello ni restringir el movimiento.",
      "Es importante supervisar a la mascota durante su uso y retirarla si intenta morderla o se muestra incómoda.",
      "La tela y los cierres deben revisarse para comprobar que no tengan piezas sueltas o bordes que irriten la piel.",
      "Se recomienda lavar la bandana siguiendo las indicaciones del material y dejarla secar completamente."
    ],
    "sourceNote": "VCA Animal Hospitals – Collar and Harness Options for Dogs | Tufts University – Dog Collars and Harnesses",
    "sourceIds": [
      "vca-collars",
      "tufts-collars"
    ]
  },
  {
    "number": 17,
    "slug": "bebedero-portatil",
    "productId": "guapet-bebedero-portatil",
    "name": "Bebedero portátil",
    "category": "Hidratación y paseo",
    "petType": "Principalmente perros",
    "description": "El bebedero portátil es un recipiente diseñado para facilitar el suministro de agua a la mascota durante paseos, viajes y actividades al aire libre. Algunos modelos incorporan una botella y un depósito abatible o integrado que permite ofrecer agua y guardar el excedente.",
    "care": [
      "Permite llevar agua para ofrecerla durante recorridos y actividades fuera de casa.",
      "Se debe llenar con agua potable y lavar regularmente el depósito y las superficies de contacto.",
      "Es recomendable comprobar que la tapa y las uniones no presenten fugas antes de salir.",
      "La mascota debe disponer de agua cuando la necesite, especialmente en días calurosos o durante el ejercicio."
    ],
    "sourceNote": "Cornell University – Traveling safely with your dog | FDA – Proper Storage of Pet Food & Treats",
    "sourceIds": [
      "cornell-travel",
      "fda-storage"
    ]
  },
  {
    "number": 18,
    "slug": "cepillo-de-aseo",
    "productId": "guapet-cepillo-de-aseo",
    "name": "Cepillo de aseo",
    "category": "Higiene y cuidado del pelaje",
    "petType": "Perros y gatos, según el tipo de pelo",
    "description": "El Cepillo de Aseo es una herramienta destinada al mantenimiento cotidiano del pelaje. Según su diseño, puede contar con cerdas suaves, púas flexibles o una superficie específica para retirar pelo suelto y suciedad superficial durante el cepillado.",
    "care": [
      "La herramienta debe elegirse de acuerdo con la longitud, densidad y sensibilidad del pelaje.",
      "El cepillado debe realizarse con movimientos suaves, sin ejercer presión excesiva sobre la piel.",
      "Conviene revisar el pelaje por secciones para identificar nudos, suciedad o posibles irritaciones.",
      "Después de utilizarlo, se debe retirar el pelo acumulado y limpiar el cepillo según las indicaciones del fabricante."
    ],
    "sourceNote": "VCA Animal Hospitals – Pet Grooming Tips | ASPCA – Dog Grooming Tips",
    "sourceIds": [
      "vca-grooming",
      "aspca-grooming"
    ]
  },
  {
    "number": 19,
    "slug": "mordedor-de-goma",
    "productId": "guapet-mordedor-de-goma",
    "name": "Mordedor de goma",
    "category": "Entretenimiento y masticación",
    "petType": "Perros",
    "description": "El Mordedor de Goma es un juguete fabricado con un material flexible o resistente, diseñado para que el perro pueda sujetarlo y morderlo durante sus momentos de entretenimiento. Algunos modelos presentan relieves o cavidades; las características dependen del producto específico.",
    "care": [
      "El tamaño y la resistencia deben corresponder al tamaño del perro y a la intensidad de su masticación.",
      "Se recomienda supervisar su uso y retirar el mordedor si se rompe o desprende fragmentos.",
      "No debe ser tan pequeño que pueda tragarse ni tan duro que pueda ocasionar lesiones dentales.",
      "Debe lavarse periódicamente y mantenerse en buenas condiciones de higiene."
    ],
    "sourceNote": "ASPCA – Position Statement on Dog Chews/Treats | American Animal Hospital Association – Don’t Chew On This!",
    "sourceIds": [
      "aspca-chew",
      "aaha-chew"
    ]
  },
  {
    "number": 20,
    "slug": "dispensador-de-premios",
    "productId": "guapet-dispensador-de-premios",
    "name": "Dispensador de premios",
    "category": "Alimentación interactiva y estimulación mental",
    "petType": "Perros y gatos, según el modelo",
    "description": "El Dispensador de Premios es un accesorio interactivo que permite colocar pequeñas cantidades de alimento o snacks para que la mascota los obtenga mediante la manipulación del dispositivo. A diferencia de una pelota dispensadora, puede presentarse en distintos formatos, como recipientes, juguetes de actividad o dispensadores de sobremesa.",
    "care": [
      "Convierte la obtención de premios en una actividad de exploración y estimulación mental.",
      "La dificultad y el tamaño de las aberturas deben adaptarse a la experiencia y tamaño de la mascota.",
      "Los premios utilizados deben ofrecerse en cantidades moderadas y considerarse dentro de la alimentación diaria.",
      "Se debe supervisar la actividad, limpiar el dispensador y revisar que no existan piezas sueltas o daños."
    ],
    "sourceNote": "American Animal Hospital Association – Don’t Chew On This! | WSAVA – Feeding treats to your dog",
    "sourceIds": [
      "aaha-chew",
      "wsava-treats"
    ]
  }
].map((record, index) => ({ ...record, image: images[index] ?? "" }));
