(function(){
  window.valenzBeforeAfterGallery = {
    pairingRule: "Pairs were generated from repair photo filenames sharing the same example number and before/after labels.",
    featuredPairIds: [
      "example-2-red-suv",
      "example-4-camry-grayish",
      "example-10-bronco-roof",
      "example-15-black-sedan-rear-left",
      "example-14-subaru-wrx-gray"
    ],
    masks: {}, // Privacy redaction is baked into the image assets.
    imageSizes: {
      "example-22-before-tesla-model-3-white.jpg": { w: 1200, h: 900 },
      "example-22-after-tesla-model-3-white-1.jpg": { w: 1200, h: 900 },
      "example-22-after-tesla-model-3-white-2.jpg": { w: 1200, h: 900 },
      "example-23-before-camry-hybrid-white.jpg": { w: 1200, h: 900 },
      "example-23-after-camry-hybrid-white.jpg": { w: 1200, h: 900 },
      "example-24-before-ford-pickup-gold-safe.jpg": { w: 1200, h: 900 },
      "example-24-after-ford-pickup-gold-safe.jpg": { w: 943, h: 574 },
      "example-19-before-safe.jpg": { w: 600, h: 800 },
      "example-19-after-safe.jpg": { w: 600, h: 800 },
      "example-20-before-safe.jpg": { w: 960, h: 1280 },
      "example-20-before-2-safe.jpg": { w: 768, h: 1024 },
      "example-20-after-safe.jpg": { w: 1400, h: 1050 },
      "example-21-before-safe.jpg": { w: 800, h: 600 },
      "example-21-before-2-safe.jpg": { w: 800, h: 600 },
      "example-21-after-safe.jpg": { w: 1050, h: 1400 },
      "example-21-after-2-safe.jpg": { w: 1050, h: 1400 },
      "example-2-before-red-suv-clean-optimized.jpg": { w: 900, h: 543 },
      "example-2-after-red-suv.jpg": { w: 480, h: 360 },
      "example-3-before-tesla-white-horizontal-optimized.jpg": { w: 900, h: 799 },
      "example-3-after-tesla-white-clean-optimized.jpg": { w: 720, h: 800 },
      "example-4-before-camry-grayish-optimized-private.jpg": { w: 800, h: 600 },
      "example-4-after-camry-grayish-optimized-private.jpg": { w: 540, h: 720 },
      "example-5-before-gray-truck-optimized.jpg": { w: 800, h: 600 },
      "example-5-after-gray-truck-optimized.jpg": { w: 900, h: 675 },
      "example-6-before-hyundai-gray-optimized.jpg": { w: 600, h: 800 },
      "example-6-after-hyundai-gray-optimized.jpg": { w: 600, h: 800 },
      "example-7-before-toyota-blue-optimized.jpg": { w: 800, h: 600 },
      "example-7-after-toyota-blue-horizontal-optimized.jpg": { w: 800, h: 600 },
      "example-8-before-cooper-orange-optimized.jpg": { w: 760, h: 570 },
      "example-8-after-cooper-orange-cropped-optimized.jpg": { w: 800, h: 604 },
      "example-9-before-nissan-white-optimized-private.jpg": { w: 760, h: 570 },
      "example-9-after-nissan-white-optimized-private.jpg": { w: 800, h: 600 },
      "example-10-before-bronco-roof-optimized.jpg": { w: 630, h: 840 },
      "example-10-after-bronco-roof-optimized.jpg": { w: 900, h: 675 },
      "example-11-before-toyota-prius-greenish-crop-optimized.jpg": { w: 600, h: 450 },
      "example-11-after-toyota-prius-greenish-crop-optimized.jpg": { w: 600, h: 450 },
      "example-12-before-scion-white-optimized-private.jpg": { w: 720, h: 960 },
      "example-12-after-scion-white-optimized-private.jpg": { w: 720, h: 960 },
      "example-13-before-honda-civic-white-optimized.jpg": { w: 800, h: 600 },
      "example-13-after-honda-civic-white-optimized.jpg": { w: 800, h: 600 },
      "example-14-before-subaru-wrx-gray-1-optimized.jpg": { w: 1000, h: 750 },
      "example-14-before-subaru-wrx-gray-2-optimized.jpg": { w: 1000, h: 750 },
      "example-14-after-subaru-wrx-gray-3-optimized.jpg": { w: 1000, h: 750 },
      "example-14-after-subaru-wrx-gray-4-optimized.jpg": { w: 1000, h: 750 },
      "example-15-before-black-sedan-rear-left-optimized.jpg": { w: 1000, h: 750 },
      "example-15-after-black-sedan-rear-left-optimized-private.jpg": { w: 720, h: 960 },
      "example-17-before-blue-nissan-1-optimized.jpg": { w: 850, h: 638 },
      "example-17-before-blue-nissan-2-optimized.jpg": { w: 800, h: 600 },
      "example-17-after-blue-nissan-1-optimized.jpg": { w: 800, h: 600 },
      "example-17-after-blue-nissan-2-optimized.jpg": { w: 600, h: 800 },
      "example-18-before-white-truck-1-optimized.jpg": { w: 600, h: 800 },
      "example-18-before-white-truck-2-optimized.jpg": { w: 600, h: 800 },
      "example-18-after-white-truck-1-optimized.jpg": { w: 800, h: 600 },
      "example-18-after-white-truck-2-optimized-private.jpg": { w: 480, h: 640 }
    },
    pairs: [
      // Order: new repairs go at the end. The desktop gallery has two columns, so keep
      // cards with the same number of photos side by side to avoid empty gaps.
      {
        id: "example-2-red-suv",
        before: "example-2-before-red-suv-clean-optimized.jpg",
        after: "example-2-after-red-suv.jpg",
        caption: {
          en: "Side-impact repair with door and quarter-panel areas brought back into shape.",
          es: "Reparación de impacto lateral con puerta y panel trasero trabajados de nuevo."
        },
        alt: {
          enBefore: "Red SUV side damage before repair",
          enAfter: "Red SUV after side repair work",
          esBefore: "SUV rojo con daño lateral antes de la reparación",
          esAfter: "SUV rojo después de reparación lateral"
        }
      },
      {
        id: "example-3-tesla-white",
        before: "example-3-before-tesla-white-horizontal-optimized.jpg",
        after: "example-3-after-tesla-white-clean-optimized.jpg",
        caption: {
          en: "White Tesla body repair with damaged areas cleaned up and finish restored.",
          es: "Reparación de carrocería en Tesla blanco con áreas dañadas corregidas."
        },
        alt: {
          enBefore: "White Tesla body damage before repair",
          enAfter: "White Tesla after body repair",
          esBefore: "Tesla blanco con daño antes de la reparación",
          esAfter: "Tesla blanco después de reparación"
        }
      },
      {
        id: "example-4-camry-grayish",
        before: "example-4-before-camry-grayish-optimized-private.jpg",
        after: "example-4-after-camry-grayish-optimized-private.jpg",
        caption: {
          en: "Camry rear repair with bumper, trunk, and finish work completed.",
          es: "Reparación trasera de Camry con defensa, cajuela y acabado trabajados."
        },
        alt: {
          enBefore: "Gray Camry rear damage before repair",
          enAfter: "Gray Camry after rear repair",
          esBefore: "Camry gris con daño trasero antes de la reparación",
          esAfter: "Camry gris después de reparación trasera"
        }
      },
      {
        id: "example-5-gray-truck",
        before: "example-5-before-gray-truck-optimized.jpg",
        after: "example-5-after-gray-truck-optimized.jpg",
        caption: {
          en: "Gray truck bedside repair with panel shape and finish brought back cleanly.",
          es: "Reparación lateral de camioneta gris con panel y acabado corregidos."
        },
        alt: {
          enBefore: "Gray truck bedside damage before repair",
          enAfter: "Gray truck after bedside repair",
          esBefore: "Camioneta gris con daño lateral antes de la reparación",
          esAfter: "Camioneta gris después de reparación lateral"
        }
      },
      {
        id: "example-6-hyundai-gray",
        before: "example-6-before-hyundai-gray-optimized.jpg",
        after: "example-6-after-hyundai-gray-optimized.jpg",
        caption: {
          en: "Hyundai rear damage repair with bumper and liftgate area addressed.",
          es: "Reparación trasera de Hyundai con defensa y área de cajuela trabajadas."
        },
        alt: {
          enBefore: "Gray Hyundai rear damage before repair",
          enAfter: "Gray Hyundai after repair",
          esBefore: "Hyundai gris con daño trasero antes de la reparación",
          esAfter: "Hyundai gris después de reparación"
        }
      },
      {
        id: "example-7-toyota-blue",
        before: "example-7-before-toyota-blue-optimized.jpg",
        after: "example-7-after-toyota-blue-horizontal-optimized.jpg",
        caption: {
          en: "Blue sports car front-end repair with the damaged panel and finish restored.",
          es: "Reparación frontal de deportivo azul con panel y acabado restaurados."
        },
        alt: {
          enBefore: "Blue sports car front-end damage before repair",
          enAfter: "Blue sports car after front-end repair",
          esBefore: "Deportivo azul con daño frontal antes de la reparación",
          esAfter: "Deportivo azul después de reparación frontal"
        }
      },
      {
        id: "example-8-cooper-orange",
        before: "example-8-before-cooper-orange-optimized.jpg",
        after: "example-8-after-cooper-orange-cropped-optimized.jpg",
        caption: {
          en: "Orange MINI Cooper side repair with body work and paint blend completed.",
          es: "Reparación lateral de MINI Cooper naranja con carrocería y pintura integradas."
        },
        alt: {
          enBefore: "Orange MINI Cooper side damage before repair",
          enAfter: "Orange MINI Cooper after repair",
          esBefore: "MINI Cooper naranja con daño lateral antes de la reparación",
          esAfter: "MINI Cooper naranja después de reparación"
        }
      },
      {
        id: "example-9-nissan-white",
        before: "example-9-before-nissan-white-optimized-private.jpg",
        after: "example-9-after-nissan-white-optimized-private.jpg",
        caption: {
          en: "White Nissan rear collision repair with the quarter, bumper, and trunk area brought back together.",
          es: "Reparación trasera de Nissan blanco con cuarto, defensa y área de cajuela integrados de nuevo."
        },
        alt: {
          enBefore: "White Nissan rear collision damage before repair",
          enAfter: "White Nissan after rear collision repair",
          esBefore: "Nissan blanco con daño trasero antes de la reparación",
          esAfter: "Nissan blanco después de reparación trasera"
        }
      },
      {
        id: "example-10-bronco-roof",
        before: "example-10-before-bronco-roof-optimized.jpg",
        after: "example-10-after-bronco-roof-optimized.jpg",
        caption: {
          en: "Custom Ford Bronco roof refinish from matte black to glossy black for a deeper shine.",
          es: "Trabajo personalizado en Ford Bronco: techo de negro mate a negro brillante para un acabado con mas brillo."
        },
        alt: {
          enBefore: "Ford Bronco matte black roof before gloss refinish",
          enAfter: "Ford Bronco after glossy black roof refinish",
          esBefore: "Ford Bronco con techo negro mate antes del acabado brillante",
          esAfter: "Ford Bronco con techo negro brillante despues del trabajo personalizado"
        }
      },
      {
        id: "example-11-toyota-prius-greenish",
        before: "example-11-before-toyota-prius-greenish-crop-optimized.jpg",
        after: "example-11-after-toyota-prius-greenish-crop-optimized.jpg",
        caption: {
          en: "Toyota Prius front-end repair with the bumper and front body area restored.",
          es: "Reparación frontal de Toyota Prius con defensa y área delantera restauradas."
        },
        alt: {
          enBefore: "Toyota Prius front-end damage before repair",
          enAfter: "Toyota Prius after front-end repair",
          esBefore: "Toyota Prius con daño frontal antes de la reparación",
          esAfter: "Toyota Prius después de reparación frontal"
        }
      },
      {
        id: "example-12-scion-white",
        before: "example-12-before-scion-white-optimized-private.jpg",
        after: "example-12-after-scion-white-optimized-private.jpg",
        caption: {
          en: "White Scion xB rear collision repair with the liftgate, bumper, and finish restored.",
          es: "Reparación trasera de Scion xB blanco con cajuela, defensa y acabado restaurados."
        },
        alt: {
          enBefore: "White Scion xB rear collision damage before repair",
          enAfter: "White Scion xB after rear collision repair",
          esBefore: "Scion xB blanco con daño trasero antes de la reparación",
          esAfter: "Scion xB blanco después de reparación trasera"
        }
      },
      {
        id: "example-13-honda-civic-white",
        before: "example-13-before-honda-civic-white-optimized.jpg",
        after: "example-13-after-honda-civic-white-optimized.jpg",
        caption: {
          en: "White Honda Civic quarter-panel repair with rear side damage restored and the finish matched cleanly.",
          es: "Reparación de cuarto trasero en Honda Civic blanco con daño lateral corregido y acabado igualado."
        },
        alt: {
          enBefore: "White Honda Civic rear quarter-panel damage before repair",
          enAfter: "White Honda Civic after rear quarter-panel repair",
          esBefore: "Honda Civic blanco con daño en cuarto trasero antes de la reparación",
          esAfter: "Honda Civic blanco después de reparación del cuarto trasero"
        }
      },
      {
        id: "example-15-black-sedan-rear-left",
        before: "example-15-before-black-sedan-rear-left-optimized.jpg",
        after: "example-15-after-black-sedan-rear-left-optimized-private.jpg",
        caption: {
          en: "Black sedan rear-left body repair with the quarter-panel area restored and refinished.",
          es: "Reparación trasera izquierda de sedán negro con el cuarto restaurado y repintado."
        },
        alt: {
          enBefore: "Black sedan rear-left body damage before repair at Valenz Autobody in Riverside",
          enAfter: "Black sedan after rear-left body repair at Valenz Autobody in Riverside",
          esBefore: "Sedán negro con daño trasero izquierdo antes de la reparación en Valenz Autobody",
          esAfter: "Sedán negro después de reparación trasera izquierda en Valenz Autobody"
        }
      },
      {
        "id": "example-19-black-honda",
        "before": "example-19-before-safe.jpg",
        "after": "example-19-after-safe.jpg",
        "caption": {
          "en": "Black Honda before-and-after auto body repair.",
          "es": "Reparación de carrocería de un Honda negro: antes y después."
        },
        "alt": {
          "enBefore": "Black Honda before auto body repair at Valenz Autobody in Riverside",
          "enAfter": "Black Honda after auto body repair at Valenz Autobody in Riverside",
          "esBefore": "Honda negro antes de reparar la carrocería en Valenz Autobody, Riverside",
          "esAfter": "Honda negro después de reparar la carrocería en Valenz Autobody, Riverside"
        }
      },
      {
        id: "example-17-blue-nissan-side-repair",
        layout: "multi",
        label: {
          en: "Multi-Photo Repair Example",
          es: "Ejemplo de Reparación con Varias Fotos"
        },
        caption: {
          en: "Blue Nissan side and front body repair shown from multiple angles before and after.",
          es: "Reparación lateral y frontal de Nissan azul mostrada desde varios ángulos antes y después."
        },
        images: [
          {
            file: "example-17-before-blue-nissan-1-optimized.jpg",
            stage: "before",
            alt: {
              en: "Blue Nissan side damage before body repair at Valenz Autobody",
              es: "Nissan azul con daño lateral antes de reparación de carrocería en Valenz Autobody"
            }
          },
          {
            file: "example-17-before-blue-nissan-2-optimized.jpg",
            stage: "before",
            alt: {
              en: "Blue Nissan front side repair area before body work",
              es: "Área delantera lateral de Nissan azul antes del trabajo de carrocería"
            }
          },
          {
            file: "example-17-after-blue-nissan-1-optimized.jpg",
            stage: "after",
            alt: {
              en: "Blue Nissan side after body repair at Valenz Autobody",
              es: "Nissan azul después de reparación lateral de carrocería en Valenz Autobody"
            }
          },
          {
            file: "example-17-after-blue-nissan-2-optimized.jpg",
            stage: "after",
            alt: {
              en: "Blue Nissan front side after repair at Valenz Autobody",
              es: "Nissan azul después de reparación delantera lateral en Valenz Autobody"
            }
          }
        ]
      },
      {
        id: "example-18-white-truck-front-repair",
        layout: "multi",
        label: {
          en: "Multi-Photo Repair Example",
          es: "Ejemplo de Reparación con Varias Fotos"
        },
        caption: {
          en: "White truck front fender and bumper-area repair shown from multiple angles.",
          es: "Reparación de salpicadera delantera y área de defensa en camioneta blanca, mostrada desde varios ángulos."
        },
        images: [
          {
            file: "example-18-before-white-truck-1-optimized.jpg",
            stage: "before",
            alt: {
              en: "White truck front fender damage before repair",
              es: "Camioneta blanca con daño en salpicadera delantera antes de la reparación"
            }
          },
          {
            file: "example-18-before-white-truck-2-optimized.jpg",
            stage: "before",
            alt: {
              en: "White truck front fender and bumper area before repair",
              es: "Salpicadera delantera y área de defensa de camioneta blanca antes de la reparación"
            }
          },
          {
            file: "example-18-after-white-truck-1-optimized.jpg",
            stage: "after",
            alt: {
              en: "White truck side after front fender repair",
              es: "Camioneta blanca de lado después de reparación de salpicadera delantera"
            }
          },
          {
            file: "example-18-after-white-truck-2-optimized-private.jpg",
            stage: "after",
            alt: {
              en: "White truck front after fender and bumper-area repair",
              es: "Frente de camioneta blanca después de reparación de salpicadera y defensa"
            }
          }
        ]
      },
      {
        id: "example-14-subaru-wrx-gray",
        layout: "multi",
        featuredWide: true,
        label: {
          en: "Multi-Photo Repair Example",
          es: "Ejemplo de Reparación con Varias Fotos"
        },
        caption: {
          en: "Multi-photo Subaru WRX repair showing front-end and driver-side damage restored from multiple angles.",
          es: "Ejemplo con varias fotos de Subaru WRX mostrando daño frontal y lateral restaurado desde diferentes ángulos."
        },
        images: [
          {
            file: "example-14-before-subaru-wrx-gray-1-optimized.jpg",
            stage: "before",
            alt: {
              en: "Gray Subaru WRX front-end collision damage before repair",
              es: "Subaru WRX gris con daño frontal de colisión antes de la reparación"
            }
          },
          {
            file: "example-14-before-subaru-wrx-gray-2-optimized.jpg",
            stage: "before",
            alt: {
              en: "Gray Subaru WRX driver-side damage before repair",
              es: "Subaru WRX gris con daño del lado del conductor antes de la reparación"
            }
          },
          {
            file: "example-14-after-subaru-wrx-gray-3-optimized.jpg",
            stage: "after",
            alt: {
              en: "Gray Subaru WRX front end after repair",
              es: "Subaru WRX gris después de reparación frontal"
            }
          },
          {
            file: "example-14-after-subaru-wrx-gray-4-optimized.jpg",
            stage: "after",
            alt: {
              en: "Gray Subaru WRX driver side after repair",
              es: "Subaru WRX gris después de reparación lateral"
            }
          }
        ]
      },
      {
        "id": "example-21-silver-toyota",
        "layout": "multi",
        "label": {
          "en": "Multi-Photo Repair Example",
          "es": "Ejemplo de reparación con varias fotos"
        },
        "caption": {
          "en": "Silver Toyota before-and-after auto body repair.",
          "es": "Reparación de carrocería de un Toyota plateado: antes y después."
        },
        "images": [
          {
            "file": "example-21-before-safe.jpg",
            "stage": "before",
            "alt": {
              "en": "Silver Toyota front before auto body repair at Valenz Autobody",
              "es": "Frente de Toyota plateado antes de reparar la carrocería en Valenz Autobody"
            }
          },
          {
            "file": "example-21-before-2-safe.jpg",
            "stage": "before",
            "alt": {
              "en": "Silver Toyota rear before auto body repair",
              "es": "Parte trasera de Toyota plateado antes de reparar la carrocería"
            }
          },
          {
            "file": "example-21-after-safe.jpg",
            "stage": "after",
            "alt": {
              "en": "Silver Toyota rear after auto body repair at Valenz Autobody",
              "es": "Parte trasera de Toyota plateado después de reparar la carrocería en Valenz Autobody"
            }
          },
          {
            "file": "example-21-after-2-safe.jpg",
            "stage": "after",
            "alt": {
              "en": "Silver Toyota front after auto body repair",
              "es": "Frente de Toyota plateado después de reparar la carrocería"
            }
          }
        ]
      },
      {
        "id": "example-20-nissan-quest",
        "layout": "two-before-one-after",
        "label": {
          "en": "Multi-Photo Repair Example",
          "es": "Ejemplo de reparación con varias fotos"
        },
        "caption": {
          "en": "2012 Nissan Quest SV before-and-after repair.",
          "es": "Nissan Quest SV 2012: antes y después de la reparación."
        },
        "images": [
          {
            "file": "example-20-before-safe.jpg",
            "stage": "before",
            "alt": {
              "en": "2012 Nissan Quest SV side before repair at Valenz Autobody",
              "es": "Costado de Nissan Quest SV 2012 antes de la reparación en Valenz Autobody"
            }
          },
          {
            "file": "example-20-before-2-safe.jpg",
            "stage": "before",
            "alt": {
              "en": "Second before view of 2012 Nissan Quest SV repair",
              "es": "Segundo ángulo de Nissan Quest SV 2012 antes de la reparación"
            }
          },
          {
            "file": "example-20-after-safe.jpg",
            "stage": "after",
            "alt": {
              "en": "2012 Nissan Quest SV after repair at Valenz Autobody in Riverside",
              "es": "Nissan Quest SV 2012 después de la reparación en Valenz Autobody, Riverside"
            }
          }
        ]
      },
      {
        id: "example-22-tesla-model-3-white",
        layout: "one-before-two-after",
        label: {
          en: "Multi-Photo Repair Example",
          es: "Ejemplo de Reparación con Varias Fotos"
        },
        caption: {
          en: "White Tesla Model 3 side-impact repair with the crushed doors, front fender, and side mirror restored.",
          es: "Reparación de impacto lateral en Tesla Model 3 blanco con puertas, salpicadera delantera y espejo restaurados."
        },
        images: [
          {
            file: "example-22-before-tesla-model-3-white.jpg",
            stage: "before",
            alt: {
              en: "White Tesla Model 3 with crushed doors, fender, and broken mirror before repair",
              es: "Tesla Model 3 blanco con puertas y salpicadera hundidas y espejo roto antes de la reparación"
            }
          },
          {
            file: "example-22-after-tesla-model-3-white-1.jpg",
            stage: "after",
            alt: {
              en: "White Tesla Model 3 after side-impact repair at Valenz Autobody in Riverside",
              es: "Tesla Model 3 blanco después de reparación de impacto lateral en Valenz Autobody, Riverside"
            }
          },
          {
            file: "example-22-after-tesla-model-3-white-2.jpg",
            stage: "after",
            alt: {
              en: "Passenger side of white Tesla Model 3 after door and fender repair",
              es: "Lado del pasajero de Tesla Model 3 blanco después de reparar puertas y salpicadera"
            }
          }
        ]
      },
      {
        id: "example-23-camry-hybrid-white",
        before: "example-23-before-camry-hybrid-white.jpg",
        after: "example-23-after-camry-hybrid-white.jpg",
        caption: {
          en: "White Toyota Camry Hybrid side repair with the scraped rear door, rocker panel, and finish restored.",
          es: "Reparación lateral de Toyota Camry Hybrid blanco con puerta trasera, estribo y acabado restaurados."
        },
        alt: {
          enBefore: "White Toyota Camry Hybrid with scraped rear door and rocker panel before repair",
          enAfter: "White Toyota Camry Hybrid after side body repair at Valenz Autobody in Riverside",
          esBefore: "Toyota Camry Hybrid blanco con puerta trasera y estribo raspados antes de la reparación",
          esAfter: "Toyota Camry Hybrid blanco después de reparación lateral en Valenz Autobody, Riverside"
        }
      },
      {
        id: "example-24-ford-pickup-gold",
        before: "example-24-before-ford-pickup-gold-safe.jpg",
        after: "example-24-after-ford-pickup-gold-safe.jpg",
        caption: {
          en: "Gold Ford pickup rear-end repair with the crushed tailgate and rear bumper restored.",
          es: "Reparación trasera de camioneta Ford dorada con la tapa de la caja y la defensa restauradas."
        },
        alt: {
          enBefore: "Gold Ford pickup with crushed tailgate and bent rear bumper before repair",
          enAfter: "Gold Ford pickup after tailgate and rear bumper repair at Valenz Autobody",
          esBefore: "Camioneta Ford dorada con tapa de la caja hundida y defensa doblada antes de la reparación",
          esAfter: "Camioneta Ford dorada después de reparar la tapa de la caja y la defensa en Valenz Autobody"
        }
      }
    ]
  };
})();
