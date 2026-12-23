// Calendario unificado de 2027. Las fechas usan el formato AAAA-MM-DD.
const EVENTOS = [
  {
    "nombre": "Santa María, Madre de Dios",
    "fecha": "2027-01-01",
    "hasta": null,
    "mes": 1,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": "Año Nuevo",
    "detalle": "Celebra la maternidad de María al comenzar el año.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Jornada Mundial de la Paz",
    "fecha": "2027-01-01",
    "hasta": null,
    "mes": 1,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": "Año Nuevo",
    "detalle": "Día de oración por la paz.",
    "fuentes": [
      {
        "nombre": "Episcopado venezolano",
        "url": "https://conferenciaepiscopalvenezolana.com/wp-content/uploads/2026/12/calendario-liturgico-2026-2027.pdf#page=11"
      }
    ]
  },
  {
    "nombre": "Epifanía del Señor (trasladada al domingo)",
    "fecha": "2027-01-03",
    "hasta": null,
    "mes": 1,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "En los países que la trasladan. La fecha tradicional de Reyes es el 6 de enero.",
    "fuentes": [
      {
        "nombre": "Episcopado de EE. UU.",
        "url": "https://www.usccb.org/resources/2027cal.pdf"
      }
    ]
  },
  {
    "nombre": "Epifanía del Señor (Día de Reyes)",
    "fecha": "2027-01-06",
    "hasta": null,
    "mes": 1,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Recuerda la manifestación de Jesús a los pueblos, representados por los Magos.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.timeanddate.com/holidays/bolivia/2027"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Bautismo del Señor",
    "fecha": "2027-01-10",
    "hasta": null,
    "mes": 1,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Recuerda el bautismo de Jesús en el Jordán. Cierra el tiempo de Navidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Alasita y Nuestra Señora de La Paz",
    "fecha": "2027-01-24",
    "hasta": null,
    "mes": 1,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "La Paz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Bendición de miniaturas y devoción al Ekeko.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://lapaz.bo/turismo/alasitas/"
      }
    ]
  },
  {
    "nombre": "Domingo de la Palabra de Dios",
    "fecha": "2027-01-24",
    "hasta": null,
    "mes": 1,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": null,
    "detalle": "Tercer domingo del tiempo ordinario, dedicado a la Sagrada Escritura.",
    "fuentes": [
      {
        "nombre": "Dicasterio para la Evangelización",
        "url": "https://www.evangelizatio.va/content/pcpne/es/news/el-lema-para-el-domingo-de-la-palabra-de-dios-2027.html"
      }
    ]
  },
  {
    "nombre": "Presentación del Señor (Candelaria) y Virgen de Copacabana",
    "fecha": "2027-02-02",
    "hasta": null,
    "mes": 2,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "Copacabana, La Paz / Mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "María y José presentan al niño Jesús en el templo. Se bendicen las candelas. En Copacabana también se honra a la Virgen.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2019/12/CALENDARIO-LITURGICO-2019-FILM.pdf#page=10"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Anata Andina",
    "fecha": "2027-02-04",
    "hasta": null,
    "mes": 2,
    "categoria": "bolivia",
    "departamentos": [
      "Oruro"
    ],
    "lugar": "Oruro",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Jueves tradicional previo al sábado de peregrinación.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://correodelsur.com/cultura/20240207/carnaval-oruro-celebra-el-phuqanchawi-jallupacha-el-ritual-previo-al-anata-andino.html"
      }
    ]
  },
  {
    "nombre": "Peregrinación a la Virgen del Socavón",
    "fecha": "2027-02-06",
    "hasta": null,
    "mes": 2,
    "categoria": "bolivia",
    "departamentos": [
      "Oruro"
    ],
    "lugar": "Oruro",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Sábado central del Carnaval de Oruro.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.turismolapaz.com/carnaval-de-oruro/"
      }
    ]
  },
  {
    "nombre": "Lunes de Carnaval",
    "fecha": "2027-02-08",
    "hasta": null,
    "mes": 2,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Calendario nacional",
    "feriado": "Carnaval",
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.timeanddate.com/holidays/bolivia/2027"
      }
    ]
  },
  {
    "nombre": "Primer día de ayuno de Ramadán",
    "fecha": "2027-02-08",
    "hasta": null,
    "mes": 2,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad musulmana",
    "tipo": "Estimada por la luna",
    "feriado": "Carnaval",
    "detalle": "Fecha estimada según el calendario lunar.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://manaratislam.com/es/calendario-oracion/bolivia/departamento-de-tarija/tarija"
      }
    ]
  },
  {
    "nombre": "Martes de Carnaval y ch’alla",
    "fecha": "2027-02-09",
    "hasta": null,
    "mes": 2,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Fecha habitual",
    "feriado": "Carnaval",
    "detalle": "Agradecimiento a la Pachamama.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.noticiasfides.com/cultura-y-farandula/martes-de-challa-una-tradicion-boliviana-de-agradecimiento-a-la-pachamama"
      }
    ]
  },
  {
    "nombre": "Miércoles de Ceniza",
    "fecha": "2027-02-10",
    "hasta": null,
    "mes": 2,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Cuaresma",
    "feriado": null,
    "detalle": "Comienza la preparación para la Pascua con la imposición de la ceniza.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Episcopado español",
        "url": "https://www.conferenciaepiscopal.es/wp-content/uploads/2026/11/Calendario%20Liturgico%202026-2027.pdf"
      }
    ]
  },
  {
    "nombre": "Nuestra Señora de Lourdes y Jornada Mundial del Enfermo",
    "fecha": "2027-02-11",
    "hasta": null,
    "mes": 2,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": null,
    "detalle": "La Iglesia invita a orar por las personas enfermas y por quienes las cuidan.",
    "fuentes": [
      {
        "nombre": "Santa Sede",
        "url": "https://www.humandevelopment.va/es/news/2026/world-day-of-sick-2027.html"
      }
    ]
  },
  {
    "nombre": "Primer domingo de Cuaresma",
    "fecha": "2027-02-14",
    "hasta": null,
    "mes": 2,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Cuaresma",
    "feriado": null,
    "detalle": "Primer domingo del camino hacia la Pascua.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Cátedra de san Pedro",
    "fecha": "2027-02-22",
    "hasta": null,
    "mes": 2,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Recuerda el servicio del apóstol Pedro a la unidad de la Iglesia.",
    "fuentes": [
      {
        "nombre": "Episcopado español",
        "url": "https://www.conferenciaepiscopal.es/wp-content/uploads/2026/11/Calendario%20Liturgico%202026-2027.pdf"
      }
    ]
  },
  {
    "nombre": "Arete Guasu, Fiesta Grande del pueblo guaraní",
    "fecha": null,
    "hasta": null,
    "mes": 2,
    "categoria": "bolivia",
    "departamentos": [
      "Chuquisaca",
      "Santa Cruz",
      "Tarija"
    ],
    "lugar": "Comunidades guaraníes del Chaco",
    "tipo": "Variable por comunidad",
    "feriado": null,
    "detalle": "En torno al Carnaval. Cada comunidad fija su fecha.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://paraguay.un.org/es/194741-celebrando-el-arete-guasu"
      }
    ]
  },
  {
    "nombre": "Eid al-Fitr (fin de Ramadán)",
    "fecha": "2027-03-09",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad musulmana",
    "tipo": "Estimada por la luna",
    "feriado": null,
    "detalle": "Fecha estimada según el calendario lunar.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://manaratislam.com/es/calendario-oracion/bolivia/departamento-de-tarija/tarija"
      }
    ]
  },
  {
    "nombre": "San José, esposo de la Virgen María",
    "fecha": "2027-03-19",
    "hasta": null,
    "mes": 3,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebra a san José, custodio de Jesús y de María.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Domingo de Ramos",
    "fecha": "2027-03-21",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Semana Santa",
    "feriado": null,
    "detalle": "Recuerda la entrada de Jesús en Jerusalén y da comienzo a la Semana Santa.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Pujllay de Tarabuco",
    "fecha": "2027-03-21",
    "hasta": null,
    "mes": 3,
    "categoria": "bolivia",
    "departamentos": [
      "Chuquisaca"
    ],
    "lugar": "Tarabuco, Chuquisaca",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Encuentro tradicional del tercer domingo de marzo.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://musef.gob.bo/pdf/thakhi/Thakhi_8.pdf#page=70"
      }
    ]
  },
  {
    "nombre": "Naw-Rúz (Año Nuevo bahá’í)",
    "fecha": "2027-03-21",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Lunes Santo",
    "fecha": "2027-03-22",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      }
    ]
  },
  {
    "nombre": "Purim",
    "fecha": "2027-03-22",
    "hasta": "2027-03-23",
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Martes Santo",
    "fecha": "2027-03-23",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      }
    ]
  },
  {
    "nombre": "Miércoles Santo",
    "fecha": "2027-03-24",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      }
    ]
  },
  {
    "nombre": "Jueves Santo",
    "fecha": "2027-03-25",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Semana Santa",
    "feriado": null,
    "detalle": "La Misa de la Cena del Señor conmemora la Última Cena e inicia el Triduo Pascual.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Viernes Santo",
    "fecha": "2027-03-26",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Triduo Pascual",
    "feriado": "Viernes Santo",
    "detalle": "Conmemoración de la pasión y muerte de Jesús.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.timeanddate.com/holidays/bolivia/2027"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Sábado Santo y Vigilia Pascual",
    "fecha": "2027-03-27",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Triduo Pascual",
    "feriado": null,
    "detalle": "Durante el día se recuerda la sepultura de Jesús. Por la noche se celebra la Vigilia.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Pascua Florida",
    "fecha": "2027-03-27",
    "hasta": "2027-03-28",
    "mes": 3,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "San Lorenzo, Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Tonadas y zapateo desde la noche del sábado hasta el amanecer.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.tarija.bo/tarija/fiestas-tradicionales-2/"
      }
    ]
  },
  {
    "nombre": "Domingo de Pascua de la Resurrección del Señor",
    "fecha": "2027-03-28",
    "hasta": null,
    "mes": 3,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Pascua",
    "feriado": null,
    "detalle": "Celebración de la resurrección de Jesús, centro del año cristiano.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Domingo de la Divina Misericordia",
    "fecha": "2027-04-04",
    "hasta": null,
    "mes": 4,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Pascua",
    "feriado": null,
    "detalle": "Segundo domingo de Pascua.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Anunciación del Señor",
    "fecha": "2027-04-05",
    "hasta": null,
    "mes": 4,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "En 2027 se traslada del 25 de marzo al lunes posterior a la octava de Pascua.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Episcopado de EE. UU.",
        "url": "https://www.usccb.org/resources/2027cal.pdf"
      }
    ]
  },
  {
    "nombre": "Domingo del Buen Pastor y oración por las vocaciones",
    "fecha": "2027-04-18",
    "hasta": null,
    "mes": 4,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": null,
    "detalle": "Se celebra el cuarto domingo de Pascua.",
    "fuentes": [
      {
        "nombre": "Episcopado venezolano",
        "url": "https://conferenciaepiscopalvenezolana.com/wp-content/uploads/2026/12/calendario-liturgico-2026-2027.pdf#page=11"
      }
    ]
  },
  {
    "nombre": "Pésaj (Pascua judía)",
    "fecha": "2027-04-21",
    "hasta": "2027-04-29",
    "mes": 4,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Primer día de Ridván",
    "fecha": "2027-04-21",
    "hasta": null,
    "mes": 4,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Noveno día de Ridván",
    "fecha": "2027-04-29",
    "hasta": null,
    "mes": 4,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Fiesta patronal de San José de Chiquitos",
    "fecha": "2027-05-01",
    "hasta": null,
    "mes": 5,
    "categoria": "bolivia",
    "departamentos": [
      "Santa Cruz"
    ],
    "lugar": "San José de Chiquitos, Santa Cruz",
    "tipo": "Fecha habitual",
    "feriado": "Día del Trabajo",
    "detalle": "Coincide con el feriado nacional del Día del Trabajo.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.laregion.bo/san-jose-de-chiquitos-celebrara-su-fiesta-patronal-este-1-de-mayo/"
      }
    ]
  },
  {
    "nombre": "San José Obrero",
    "fecha": "2027-05-01",
    "hasta": null,
    "mes": 5,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Memoria facultativa",
    "feriado": "Día del Trabajo",
    "detalle": "Recuerda a san José como trabajador.",
    "fuentes": [
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Santa Vera Cruz Tatala",
    "fecha": "2027-05-02",
    "hasta": "2027-05-03",
    "mes": 5,
    "categoria": "bolivia",
    "departamentos": [
      "Cochabamba"
    ],
    "lugar": "Valle Hermoso, Cochabamba",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Peregrinación y coplas por la fecundidad y la abundancia.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.fundacionculturalbcb.gob.bo/documentos/boletin-cultural/2024/boletin_55_2024.pdf#page=49"
      }
    ]
  },
  {
    "nombre": "Duodécimo día de Ridván",
    "fecha": "2027-05-02",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Día Nacional del Amawt’a Boliviano",
    "fecha": "2027-05-03",
    "hasta": null,
    "mes": 5,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Homenaje a las y los guías espirituales indígenas.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/280979"
      }
    ]
  },
  {
    "nombre": "Fiesta de la Cruz y ritual del Tinku",
    "fecha": "2027-05-03",
    "hasta": "2027-05-04",
    "mes": 5,
    "categoria": "bolivia",
    "departamentos": [
      "Potosí"
    ],
    "lugar": "San Pedro de Macha, Potosí",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://parlamentoandino.org/index.php/actualidad/noticias/2249-la-cruz-de-macha-y-el-tinku-exponentes-de-la-preservacion-de-tradiciones-ancestrales"
      }
    ]
  },
  {
    "nombre": "Ascensión del Señor (jueves)",
    "fecha": "2027-05-06",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Jueves a los cuarenta días de Pascua en los lugares que conservan esa fecha.",
    "fuentes": [
      {
        "nombre": "Episcopado de EE. UU.",
        "url": "https://www.usccb.org/resources/2027cal.pdf"
      }
    ]
  },
  {
    "nombre": "Ascensión del Señor (domingo)",
    "fecha": "2027-05-09",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "En Bolivia y en las iglesias locales que trasladan la celebración al domingo.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Iglesia en Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      }
    ]
  },
  {
    "nombre": "Nuestra Señora de Fátima",
    "fecha": "2027-05-13",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Memoria facultativa",
    "feriado": null,
    "detalle": "Advocación mariana vinculada a Fátima, Portugal.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Domingo de Pentecostés",
    "fecha": "2027-05-16",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebra la venida del Espíritu Santo y cierra el tiempo pascual.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Eid al-Adha (Fiesta del Sacrificio)",
    "fecha": "2027-05-16",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad musulmana",
    "tipo": "Estimada por la luna",
    "feriado": null,
    "detalle": "Fecha estimada según el calendario lunar.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://manaratislam.com/es/calendario-oracion/bolivia/departamento-de-tarija/tarija"
      }
    ]
  },
  {
    "nombre": "Virgen María, Madre de la Iglesia",
    "fecha": "2027-05-17",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Memoria",
    "feriado": null,
    "detalle": "Se celebra el lunes siguiente a Pentecostés.",
    "fuentes": [
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Entrada del Señor Jesús del Gran Poder",
    "fecha": "2027-05-22",
    "hasta": null,
    "mes": 5,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "La Paz",
    "tipo": "Entrada anunciada",
    "feriado": null,
    "detalle": "Fecha anunciada para la entrada de 2027.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://unitel.bo/noticias/sociedad/lanzan-la-festividad-de-jesus-del-gran-poder-2027-con-el-paso-de-37-fraternidades-JH25338616"
      }
    ]
  },
  {
    "nombre": "Santísima Trinidad y Chope Piesta de Trinidad",
    "fecha": "2027-05-23",
    "hasta": null,
    "mes": 5,
    "categoria": "bolivia",
    "departamentos": [
      "Beni"
    ],
    "lugar": "Trinidad, Beni / Mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Primer domingo después de Pentecostés, dedicado al Padre, al Hijo y al Espíritu Santo. En la capital beniana se celebra la Chope Piesta.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://trinidad.gob.bo/inicio/municipio/trinidad/origen-chope-piesta.html"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Declaración del Báb",
    "fecha": "2027-05-24",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Corpus Christi (jueves)",
    "fecha": "2027-05-27",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": "Corpus Christi",
    "detalle": "Celebración de la Eucaristía. En Bolivia se observa este jueves.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.timeanddate.com/holidays/bolivia/2027"
      },
      {
        "nombre": "Iglesia en Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      }
    ]
  },
  {
    "nombre": "Ascensión de Bahá’u’lláh",
    "fecha": "2027-05-29",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Corpus Christi (domingo)",
    "fecha": "2027-05-30",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "En países que lo trasladan al domingo, como España y Estados Unidos.",
    "fuentes": [
      {
        "nombre": "Episcopado español",
        "url": "https://www.conferenciaepiscopal.es/wp-content/uploads/2026/11/Calendario%20Liturgico%202026-2027.pdf"
      }
    ]
  },
  {
    "nombre": "Visitación de la Virgen María",
    "fecha": "2027-05-31",
    "hasta": null,
    "mes": 5,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Recuerda la visita de María a su prima Isabel.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Sagrado Corazón de Jesús",
    "fecha": "2027-06-04",
    "hasta": null,
    "mes": 6,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebración del amor de Cristo por la humanidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Inmaculado Corazón de María",
    "fecha": "2027-06-05",
    "hasta": null,
    "mes": 6,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Memoria",
    "feriado": null,
    "detalle": "Sábado siguiente al Sagrado Corazón. Coincide en 2027 con san Bonifacio.",
    "fuentes": [
      {
        "nombre": "Episcopado de EE. UU.",
        "url": "https://www.usccb.org/resources/2027cal.pdf"
      }
    ]
  },
  {
    "nombre": "Shavuot",
    "fecha": "2027-06-10",
    "hasta": "2027-06-12",
    "mes": 6,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Año Nuevo Andino Amazónico Chaqueño",
    "fecha": "2027-06-21",
    "hasta": null,
    "mes": 6,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Fecha habitual",
    "feriado": "Año Nuevo Andino Amazónico Chaqueño",
    "detalle": "Ceremonias en sitios sagrados.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/160738"
      }
    ]
  },
  {
    "nombre": "Noche de San Juan",
    "fecha": "2027-06-23",
    "hasta": null,
    "mes": 6,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Víspera de la fiesta de San Juan Bautista.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.archivodefolkloreboliviano.org/wp-content/uploads/2021/04/Fiestas_Populares_de_Bolivia_Tomo_I_Antonio_Paredes_Candia.pdf#page=127"
      }
    ]
  },
  {
    "nombre": "Natividad de san Juan Bautista",
    "fecha": "2027-06-24",
    "hasta": null,
    "mes": 6,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebra el nacimiento de Juan, quien anunció la llegada de Jesús.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Santos Pedro y Pablo",
    "fecha": "2027-06-29",
    "hasta": null,
    "mes": 6,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Conmemora a los dos apóstoles y su testimonio en Roma.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Santa Nazaria Ignacia March Mesa",
    "fecha": "2027-07-06",
    "hasta": null,
    "mes": 7,
    "categoria": "santos",
    "departamentos": [
      "Oruro"
    ],
    "lugar": "Bolivia, especialmente Oruro",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2019/12/CALENDARIO-LITURGICO-2019-FILM.pdf#page=10"
      }
    ]
  },
  {
    "nombre": "Martirio del Báb",
    "fecha": "2027-07-10",
    "hasta": null,
    "mes": 7,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Nuestra Señora del Carmen",
    "fecha": "2027-07-16",
    "hasta": null,
    "mes": 7,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "Bolivia, especialmente La Paz / Mundo católico",
    "tipo": "Memoria facultativa",
    "feriado": null,
    "detalle": "En el calendario romano es memoria facultativa. En Bolivia, la Virgen del Carmen es patrona del país.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ceb.bo/2026/07/la-iglesia-pacena-se-prepara-para-celebrar-la-solemnidad-de-nuestra-senora-del-carmen/"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Santa María Magdalena",
    "fecha": "2027-07-22",
    "hasta": null,
    "mes": 7,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Recuerda a la discípula que anunció la resurrección de Jesús.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Tata Santiago",
    "fecha": "2027-07-25",
    "hasta": null,
    "mes": 7,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "Guaqui, La Paz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Día patronal.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://hemeroteca.larazon.bo/la-revista/2026/06/15/suspenden-la-festividad-del-tata-santiago-en-guaqui-hasta-2027/"
      }
    ]
  },
  {
    "nombre": "Fiesta del Santuario de Santiago de Bombori",
    "fecha": "2027-07-25",
    "hasta": null,
    "mes": 7,
    "categoria": "bolivia",
    "departamentos": [
      "Potosí"
    ],
    "lugar": "Bombori, Potosí",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/4030"
      }
    ]
  },
  {
    "nombre": "Jornada Mundial de los Abuelos y de los Mayores",
    "fecha": "2027-07-25",
    "hasta": null,
    "mes": 7,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": null,
    "detalle": "Cuarto domingo de julio, cerca de la memoria de san Joaquín y santa Ana.",
    "fuentes": [
      {
        "nombre": "Episcopado venezolano",
        "url": "https://conferenciaepiscopalvenezolana.com/wp-content/uploads/2026/12/calendario-liturgico-2026-2027.pdf#page=11"
      }
    ]
  },
  {
    "nombre": "San Joaquín y santa Ana",
    "fecha": "2027-07-26",
    "hasta": null,
    "mes": 7,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Memoria",
    "feriado": null,
    "detalle": "Conmemora a los padres de la Virgen María.",
    "fuentes": [
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Ichapekene Piesta de San Ignacio de Moxos",
    "fecha": "2027-07-31",
    "hasta": null,
    "mes": 7,
    "categoria": "bolivia",
    "departamentos": [
      "Beni"
    ],
    "lugar": "San Ignacio de Moxos, Beni",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Día patronal de la Fiesta Grande moxeña.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ich.unesco.org/doc/src/16765-ES.pdf#page=4"
      }
    ]
  },
  {
    "nombre": "Mes de la Pachamama",
    "fecha": "2027-08-01",
    "hasta": "2027-08-31",
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Regiones andinas",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Ofrendas de agradecimiento a la Madre Tierra a lo largo de agosto.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.minculturas.gob.bo/wp-content/uploads/2024/01/Cartilla-1-Cosmovision.pdf#page=24"
      }
    ]
  },
  {
    "nombre": "Jornada Mundial de la Juventud (Seúl)",
    "fecha": "2027-08-03",
    "hasta": "2027-08-08",
    "mes": 8,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Seúl, Corea del Sur",
    "tipo": "Encuentro internacional",
    "feriado": null,
    "detalle": "Encuentro de jóvenes católicos en Seúl, Corea del Sur, del 3 al 8 de agosto.",
    "fuentes": [
      {
        "nombre": "Santa Sede",
        "url": "https://press.vatican.va/content/salastampa/es/bollettino/pubblico/2026/11/03/031126a.html"
      }
    ]
  },
  {
    "nombre": "Virgen de Copacabana",
    "fecha": "2027-08-05",
    "hasta": null,
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "Copacabana, La Paz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Una de las dos grandes fechas de la devoción.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://lapaz.bo/wp-content/uploads/2026/01/5to-ano-de-escolaridad-Valores-Espiritualidades-y-Religiones-2025.pdf#page=40"
      }
    ]
  },
  {
    "nombre": "Transfiguración del Señor",
    "fecha": "2027-08-06",
    "hasta": null,
    "mes": 8,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": "Independencia",
    "detalle": "Recuerda la manifestación de la gloria de Jesús ante tres de sus discípulos.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Fiesta Grande Patronal de San Lorenzo",
    "fecha": "2027-08-10",
    "hasta": null,
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "San Lorenzo, Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/169258"
      }
    ]
  },
  {
    "nombre": "Asunción de la Virgen María",
    "fecha": "2027-08-15",
    "hasta": null,
    "mes": 8,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebra la asunción de María en cuerpo y alma al cielo.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Virgen de Urkupiña",
    "fecha": "2027-08-15",
    "hasta": null,
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [
      "Cochabamba"
    ],
    "lugar": "Quillacollo, Cochabamba",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Día central de la festividad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficialdebolivia.gob.bo/normas/descargarPdf/17783#page=1"
      }
    ]
  },
  {
    "nombre": "Virgen de Chaguaya",
    "fecha": "2027-08-15",
    "hasta": "2027-09-15",
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "Chaguaya, Padcaya, Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Mes de peregrinación al santuario.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://diputados.gob.bo/noticias/diputada-cachambi-promociona-las-festividades-de-san-roque-y-chaguaya-de-tarija/"
      }
    ]
  },
  {
    "nombre": "Día de San Roque",
    "fecha": "2027-08-16",
    "hasta": null,
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "La Fiesta Grande continúa en septiembre.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ich.unesco.org/doc/src/49401.pdf#page=12"
      }
    ]
  },
  {
    "nombre": "Ch’utillos en honor a San Bartolomé",
    "fecha": "2027-08-24",
    "hasta": "2027-08-31",
    "mes": 8,
    "categoria": "bolivia",
    "departamentos": [
      "Potosí"
    ],
    "lugar": "Potosí y La Puerta",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Periodo establecido por ley. San Bartolomé se celebra el 24.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/9906"
      }
    ]
  },
  {
    "nombre": "Santa Rosa de Lima",
    "fecha": "2027-08-30",
    "hasta": null,
    "mes": 8,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "Fiesta en el calendario propio de Bolivia.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2019/12/CALENDARIO-LITURGICO-2019-FILM.pdf#page=10"
      }
    ]
  },
  {
    "nombre": "Mes de la Biblia",
    "fecha": "2027-09-01",
    "hasta": "2027-09-30",
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2024/09/Folleto-guia.pdf#page=9"
      }
    ]
  },
  {
    "nombre": "Fiesta Grande de San Roque",
    "fecha": "2027-09-05",
    "hasta": "2027-09-07",
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Primer domingo de septiembre y los dos días siguientes.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ich.unesco.org/doc/src/49401.pdf#page=12"
      }
    ]
  },
  {
    "nombre": "Divino Niño de Buen Retiro",
    "fecha": "2027-09-05",
    "hasta": null,
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [
      "Santa Cruz"
    ],
    "lugar": "Buen Retiro, San Carlos, Santa Cruz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Primer domingo de septiembre.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficial.santacruz.gob.bo/verpdf/ley-departamental-386#page=1"
      }
    ]
  },
  {
    "nombre": "Virgen de Guadalupe, patrona de Sucre",
    "fecha": "2027-09-08",
    "hasta": null,
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [
      "Chuquisaca"
    ],
    "lugar": "Sucre, Chuquisaca",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Día central de culto. La entrada tiene programación propia.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ceb.bo/2026/09/la-arquidiocesis-de-sucre-ya-vive-la-fiesta-de-la-virgen-de-guadalupe/"
      }
    ]
  },
  {
    "nombre": "Natividad de la Virgen María",
    "fecha": "2027-09-08",
    "hasta": null,
    "mes": 9,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Celebra el nacimiento de María.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Octava de San Roque",
    "fecha": "2027-09-12",
    "hasta": "2027-09-13",
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Domingo y lunes posteriores a la Fiesta Grande.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ich.unesco.org/doc/src/49401.pdf#page=12"
      }
    ]
  },
  {
    "nombre": "Encierro de San Roque",
    "fecha": "2027-09-14",
    "hasta": null,
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Última procesión de la Fiesta Grande.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://ich.unesco.org/doc/src/49401.pdf#page=12"
      }
    ]
  },
  {
    "nombre": "Exaltación de la Santa Cruz",
    "fecha": "2027-09-14",
    "hasta": null,
    "mes": 9,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Conmemora la cruz de Cristo como signo de salvación.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Señor de Quillacas",
    "fecha": "2027-09-14",
    "hasta": null,
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [
      "Oruro"
    ],
    "lugar": "Santuario de Quillacas, Oruro",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Peregrinación al santuario.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://antropologia.fdcps.uto.edu.bo/turismo/santuario-de-quillacas/"
      }
    ]
  },
  {
    "nombre": "Nuestra Señora de los Dolores",
    "fecha": "2027-09-15",
    "hasta": null,
    "mes": 9,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Memoria",
    "feriado": null,
    "detalle": "Recuerda a María junto a la cruz de Jesús.",
    "fuentes": [
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Jornada Nacional de la Biblia",
    "fecha": "2027-09-26",
    "hasta": null,
    "mes": 9,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Último domingo de septiembre en la Iglesia católica boliviana.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2024/09/Folleto-guia.pdf#page=9"
      }
    ]
  },
  {
    "nombre": "Santos arcángeles Miguel, Gabriel y Rafael",
    "fecha": "2027-09-29",
    "hasta": null,
    "mes": 9,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Fiesta de los tres arcángeles mencionados por nombre en la Biblia católica.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Rosh Hashaná (Año Nuevo judío)",
    "fecha": "2027-10-01",
    "hasta": "2027-10-03",
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Virgen María del Rosario de Viacha",
    "fecha": "2027-10-02",
    "hasta": null,
    "mes": 10,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "Viacha, La Paz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Primer sábado de octubre.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/167998"
      }
    ]
  },
  {
    "nombre": "Virgen de Guadalupe de Entre Ríos",
    "fecha": "2027-10-03",
    "hasta": null,
    "mes": 10,
    "categoria": "bolivia",
    "departamentos": [
      "Tarija"
    ],
    "lugar": "Entre Ríos, Tarija",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Primer domingo de octubre, según la tradición local.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.tarijaconecta.bo/noticia/4545"
      }
    ]
  },
  {
    "nombre": "San Francisco de Asís",
    "fecha": "2027-10-04",
    "hasta": null,
    "mes": 10,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Memoria",
    "feriado": null,
    "detalle": "Recuerda al fundador de la familia franciscana.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Nuestra Señora del Rosario",
    "fecha": "2027-10-07",
    "hasta": null,
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Memoria",
    "feriado": null,
    "detalle": "Devoción mariana vinculada a la oración del rosario.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Virgen de Loreto, patrona del Beni",
    "fecha": "2027-10-07",
    "hasta": null,
    "mes": 10,
    "categoria": "bolivia",
    "departamentos": [
      "Beni"
    ],
    "lugar": "Loreto, Beni",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Fecha fijada en la ley boliviana.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficialdebolivia.gob.bo/normas/verGratis_gob/17569"
      }
    ]
  },
  {
    "nombre": "Yom Kipur",
    "fecha": "2027-10-10",
    "hasta": "2027-10-11",
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Nuestra Señora del Pilar",
    "fecha": "2027-10-12",
    "hasta": null,
    "mes": 10,
    "categoria": "bolivia",
    "departamentos": [
      "Pando"
    ],
    "lugar": "Cobija, Pando",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Romería en honor a la patrona de Cobija.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.educa.com.bo/node/2091"
      }
    ]
  },
  {
    "nombre": "Sucot",
    "fecha": "2027-10-15",
    "hasta": "2027-10-22",
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Sheminí Atzéret y Simjat Torá",
    "fecha": "2027-10-22",
    "hasta": "2027-10-24",
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Jornada Mundial de las Misiones (DOMUND)",
    "fecha": "2027-10-24",
    "hasta": null,
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": null,
    "detalle": "Jornada de oración y colaboración con las comunidades misioneras.",
    "fuentes": [
      {
        "nombre": "Vatican News",
        "url": "https://www.vaticannews.va/es/vaticano/news/2026-10/el-amor-de-cristo-nos-envia-jornada-mundial-de-las-misiones-2027.html"
      }
    ]
  },
  {
    "nombre": "Nacimiento del Báb",
    "fecha": "2027-10-30",
    "hasta": null,
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Día de la Reforma",
    "fecha": "2027-10-31",
    "hasta": null,
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidades luteranas y protestantes",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.ielbbolivia.org.bo/Acontecimientos-y-Recursos/Dia-de-la-Reforma-Luterana"
      }
    ]
  },
  {
    "nombre": "Nacimiento de Bahá’u’lláh",
    "fecha": "2027-10-31",
    "hasta": null,
    "mes": 10,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Todos los Santos",
    "fecha": "2027-11-01",
    "hasta": null,
    "mes": 11,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebra a todos los santos. Algunas iglesias locales trasladan la celebración. En Bolivia, las familias reciben a las almas.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://apisi.senado.gob.bo/images/9fda570b-5577-4e32-967c-219fc3fd6f45_1757601120.pdf#page=7"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Conmemoración de todos los fieles difuntos",
    "fecha": "2027-11-02",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Conmemoración",
    "feriado": "Todos los Difuntos",
    "detalle": "Día de oración por los difuntos.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.timeanddate.com/holidays/bolivia/2027"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "San Martín de Porres",
    "fecha": "2027-11-03",
    "hasta": null,
    "mes": 11,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2019/12/CALENDARIO-LITURGICO-2019-FILM.pdf#page=10"
      }
    ]
  },
  {
    "nombre": "Fiesta de las Ñatitas",
    "fecha": "2027-11-08",
    "hasta": null,
    "mes": 11,
    "categoria": "bolivia",
    "departamentos": [
      "La Paz"
    ],
    "lugar": "La Paz y El Alto",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Tradición andina de veneración de cráneos humanos.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.cis.gob.bo/wp-content/uploads/free-downloads-files/temp-files/Los-rostros-andinos-de-la-muerte-las-natitas-de-mi-vida-0gwpio.pdf#page=18"
      }
    ]
  },
  {
    "nombre": "Dedicación de la basílica de San Juan de Letrán",
    "fecha": "2027-11-09",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Aniversario de la dedicación de la catedral del obispo de Roma.",
    "fuentes": [
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Jornada Mundial de los Pobres",
    "fecha": "2027-11-14",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Mundo católico",
    "tipo": "Jornada mundial",
    "feriado": null,
    "detalle": "Se celebra el domingo anterior a Cristo Rey.",
    "fuentes": [
      {
        "nombre": "Episcopado venezolano",
        "url": "https://conferenciaepiscopalvenezolana.com/wp-content/uploads/2026/12/calendario-liturgico-2026-2027.pdf#page=11"
      }
    ]
  },
  {
    "nombre": "Jesucristo, Rey del Universo",
    "fecha": "2027-11-21",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Último domingo del año litúrgico.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Día de la Alianza",
    "fecha": "2027-11-26",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Primer domingo de Adviento",
    "fecha": "2027-11-28",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Adviento",
    "feriado": null,
    "detalle": "Comienza el nuevo año litúrgico y la preparación para la Navidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Episcopado de EE. UU.",
        "url": "https://www.usccb.org/resources/2027cal.pdf"
      }
    ]
  },
  {
    "nombre": "Ascensión de ‘Abdu’l-Bahá",
    "fecha": "2027-11-28",
    "hasta": null,
    "mes": 11,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad bahá’í",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Comienza al atardecer de la víspera.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.bahai.ca/en/holy-days/"
      }
    ]
  },
  {
    "nombre": "Segundo domingo de Adviento",
    "fecha": "2027-12-05",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Adviento",
    "feriado": null,
    "detalle": "Segundo domingo de preparación para la Navidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Peregrinación y fiesta de la Virgen de Cotoca",
    "fecha": "2027-12-07",
    "hasta": "2027-12-08",
    "mes": 12,
    "categoria": "bolivia",
    "departamentos": [
      "Santa Cruz"
    ],
    "lugar": "Cotoca, Santa Cruz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Peregrinación en la víspera y fiesta central el día 8.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficial.santacruz.gob.bo/publicacion/2046#page=2"
      }
    ]
  },
  {
    "nombre": "Inmaculada Concepción de la Virgen María",
    "fecha": "2027-12-08",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": null,
    "detalle": "Celebra que María fue preservada del pecado original desde su concepción.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Tercer domingo de Adviento (Gaudete)",
    "fecha": "2027-12-12",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Adviento",
    "feriado": null,
    "detalle": "Domingo de la alegría por la proximidad de la Navidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Virgen de Guadalupe, patrona de América",
    "fecha": "2027-12-12",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Devoción mariana",
    "tipo": "Calendario católico",
    "feriado": null,
    "detalle": "Fecha devocional. Este año coincide con el tercer domingo de Adviento.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://evangelizacion.ceb.bo/wp-content/uploads/2019/12/CALENDARIO-LITURGICO-2019-FILM.pdf#page=10"
      }
    ]
  },
  {
    "nombre": "Peregrinación de la octava de Cotoca",
    "fecha": "2027-12-14",
    "hasta": "2027-12-15",
    "mes": 12,
    "categoria": "bolivia",
    "departamentos": [
      "Santa Cruz"
    ],
    "lugar": "Cotoca, Santa Cruz",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Segunda peregrinación y octava de la fiesta.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gacetaoficial.santacruz.gob.bo/publicacion/2046#page=2"
      }
    ]
  },
  {
    "nombre": "Cuarto domingo de Adviento",
    "fecha": "2027-12-19",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Adviento",
    "feriado": null,
    "detalle": "Último domingo antes de Navidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Illa Pacha",
    "fecha": "2027-12-21",
    "hasta": null,
    "mes": 12,
    "categoria": "bolivia",
    "departamentos": [],
    "lugar": "Comunidades andinas",
    "tipo": "Fecha habitual",
    "feriado": null,
    "detalle": "Celebración ancestral vinculada al solsticio de diciembre.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.minculturas.gob.bo/wp-content/uploads/2024/01/Cartilla-1-Cosmovision.pdf#page=29"
      }
    ]
  },
  {
    "nombre": "Nochebuena",
    "fecha": "2027-12-24",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Navidad",
    "feriado": null,
    "detalle": "Desde la tarde se celebra la Natividad del Señor.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Janucá",
    "fecha": "2027-12-24",
    "hasta": "2028-01-01",
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Comunidad judía",
    "tipo": "Calendario religioso",
    "feriado": null,
    "detalle": "Desde la puesta del sol del primer día hasta el anochecer del último.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://es.chabad.org/holidays/default_cdo/year/2027/jewish/holidays-2027.htm"
      }
    ]
  },
  {
    "nombre": "Navidad del Señor",
    "fecha": "2027-12-25",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Solemnidad",
    "feriado": "Navidad",
    "detalle": "Celebra el nacimiento de Jesús en Belén.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://www.timeanddate.com/holidays/bolivia/2027"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Sagrada Familia de Jesús, María y José",
    "fecha": "2027-12-26",
    "hasta": null,
    "mes": 12,
    "categoria": "mundial",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "En 2027 se celebra el domingo siguiente a Navidad.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  },
  {
    "nombre": "Santos Inocentes",
    "fecha": "2027-12-28",
    "hasta": null,
    "mes": 12,
    "categoria": "santos",
    "departamentos": [],
    "lugar": "Bolivia y mundo católico",
    "tipo": "Fiesta",
    "feriado": null,
    "detalle": "Recuerda a los niños de Belén del relato del evangelio de Mateo.",
    "fuentes": [
      {
        "nombre": "Fuente de Bolivia",
        "url": "https://gcatholic.org/calendar/2027/BO-es"
      },
      {
        "nombre": "Calendario romano",
        "url": "https://gcatholic.org/calendar/2027/General-A-en"
      }
    ]
  }
];
