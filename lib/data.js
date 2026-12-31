
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const biz = {
  name: "The Luz Solutions",
  phone: "0902 047 1432",
  tel: "tel:+2349020471432",
  wa: "https://wa.me/2349020471432",
  address: "Adetokunbo Ademola Crescent, Wuse 2, Abuja, FCT, Nigeria",
  hours: [
    "Monday to Saturday: 8am to 6pm",
    "Sunday: 10am to 6pm"
  ],
  areas: [
    "Wuse 2",
    "Dawaki",
    "Life Camp",
    "Kabusa Garden Estate",
    "Kado Estate"
  ]
};

export const services = [
  {
    slug: "ac-installation",
    name: "AC installation",
    title: "AC Installation in Abuja",
    img: "outdoor-bracket",
    desc: "Air conditioning installation in Abuja for homes and offices, including copper piping and outdoor unit mounting.",
    intro: "A good air conditioner cools badly when it is the wrong size or poorly fitted. We install split and ceiling cassette units with attention to placement, piping and drainage.",
    problems: [
      "You are moving in and the rooms have no cooling",
      "An old unit needs replacing or relocating",
      "You are unsure what capacity your room needs"
    ],
    steps: [
      "Check room size, sun exposure and power supply",
      "Agree indoor and outdoor unit positions",
      "Mount units and run insulated copper pipe, drain and cable",
      "Test cooling and drainage, then show you the controls"
    ],
    benefit: "Correct sizing and clean pipe runs help the unit cool evenly without working harder than it should.",
    related: ["electrical-services", "ac-servicing"]
  },

  {
    slug: "ac-repair",
    name: "AC repair",
    title: "AC Repair in Abuja",
    img: "cassette",
    desc: "Air conditioner repair in Abuja for units that are not cooling, leaking water, noisy or tripping power.",
    intro: "The same symptom can have several causes, so we diagnose the fault before recommending a fix.",
    problems: [
      "The AC runs but the room stays warm",
      "Water drips from the indoor unit",
      "Ice on pipes, strange noises or bad smells",
      "The unit will not start or trips the breaker"
    ],
    steps: [
      "Listen to what changed and when",
      "Inspect filters, coils, drain, wiring and refrigerant circuit",
      "Explain the fault and cost before work begins",
      "Repair and test"
    ],
    benefit: "Fixing the cause, rather than only topping up gas, reduces the chance of the fault returning. A unit low on gas usually has a leak.",
    related: ["ac-servicing", "ac-installation"]
  },

  {
    slug: "ac-servicing",
    name: "AC servicing",
    title: "AC Servicing and Maintenance in Abuja",
    img: "split-remote",
    desc: "Air conditioning servicing and maintenance in Abuja: filter and coil cleaning, drain checks and performance testing.",
    intro: "Dust, especially during harmattan, clogs filters and coils. Routine servicing keeps air moving and catches small faults early.",
    problems: [
      "Weak airflow",
      "Higher electricity use than usual",
      "Musty smell when the AC starts",
      "No record of when it was last serviced"
    ],
    steps: [
      "Clean filters and indoor coil",
      "Clean the outdoor condenser",
      "Clear the drain line",
      "Check electrical connections and cooling performance"
    ],
    benefit: "As a guide, service every three to six months, more often in dusty locations or heavy use.",
    related: ["ac-repair", "ac-installation"]
  },

  {
    slug: "electrical-services",
    img: "outdoor-closeup",
    name: "Electrical services",
    title: "Electrical Services in Abuja",
    desc: "Electrical services in Abuja, including power points, wiring checks and dedicated circuits for air conditioners.",
    intro: "Heavy appliances need wiring and protection that match their load. We help with faults and new electrical work.",
    problems: [
      "Breakers that trip repeatedly",
      "Warm, sparking or discoloured sockets",
      "A new AC or appliance needing its own circuit"
    ],
    steps: [
      "Make the area safe",
      "Trace the fault or assess the load",
      "Agree the work and materials",
      "Carry out the work and test"
    ],
    benefit: "If you smell burning or see sparks, switch off at the main breaker if safe to do so and call.",
    related: ["ac-installation", "solar-services"]
  },

  {
    slug: "hvac-installation",
    img: "hvac3",
    name: "HVAC Installation",
    title: "HVAC Installation & Maintenance in Abuja",
    desc: "HVAC services in Abuja for air conditioning installation, servicing, maintenance and system upgrades.",
    intro: "An inefficient or poorly maintained HVAC system can affect indoor comfort and increase energy costs. We help keep your cooling systems running efficiently.",
    problems: [
      "New air conditioning installation",
      "Poor cooling or inconsistent temperatures",
      "Dirty filters and restricted airflow",
      "Routine HVAC servicing and maintenance"
    ],
    steps: [
      "Inspect the space and cooling requirements",
      "Recommend a suitable HVAC system",
      "Install or service the equipment",
      "Test cooling performance and airflow"
    ],
    benefit: "Clean your AC filters regularly to maintain good airflow and improve cooling performance.",
    related: ["ac-repair", "electrical-services"]
  },

  {
    slug: "solar-services",
    name: "Solar systems",
    title: "Solar Installation in Abuja",
    img: "photo-1651474738521-efacfb201039",
    desc: "Solar installation in Abuja: panel, inverter and battery systems planned around the appliances you need to run.",
    intro: "A solar system should be sized from your actual load. Air conditioners draw a lot of power, so tell us if you want to run them.",
    problems: [
      "Frequent outages",
      "High generator fuel costs",
      "Unsure what size of inverter and battery you need"
    ],
    steps: [
      "List your appliances and daily hours of use",
      "Assess roof space and shading",
      "Propose panels, inverter and battery capacity",
      "Install, test and explain day-to-day use"
    ],
    benefit: "Planning around real usage avoids paying for too much capacity or running short at night.",
    related: ["electrical-services", "ac-installation"]
  }
];

export const projects = [
  ["cassette", "Technician working at a ceiling cassette AC", "Ceiling cassette"],

  ...[
    ["split-lounge", "beneath ceiling strip lights"],
    ["split-white", "on a white wall"],
    ["split-remote", "with wall-mounted remote"],
    ["split-office", "on a beige wall"],
    ["split-wall", "on a painted wall"]
  ].map(([f, d]) => [
    f,
    "Indoor split AC unit " + d,
    "Indoor units"
  ]),

  ...[
    ["outdoor-royal", "Royal outdoor unit on a textured wall"],
    ["outdoor-hisense", "Hisense outdoor unit on wall brackets"],
    ["outdoor-closeup", "Close view of a Hisense outdoor unit"],
    ["outdoor-bracket", "Outdoor condenser on brackets"],
    ["outdoor-mounted", "Outdoor unit mounted beside a building"]
  ].map(x => [...x, "Outdoor units"]),

  ["up1", "Four-way ceiling cassette AC installation", "Ceiling cassette"],
  ["up2", "Commercial ceiling cassette air conditioning system", "Ceiling cassette"],
  ["up3", "Modern office ceiling cassette AC unit", "Ceiling cassette"]
];

export const faqs = [
  [
    "What size AC do I need?",
    "It depends on room size, ceiling height, sunlight, occupancy and equipment. As a rough guide a small bedroom often suits 1HP and a larger living room 1.5HP to 2HP, but we confirm after looking at the space."
  ],
  [
    "Why is my AC not cooling?",
    "Common causes are dirty filters or coils, low refrigerant from a leak, a failing capacitor or compressor, or a unit too small for the room."
  ],
  [
    "How often should an AC be serviced?",
    "Every three to six months is a sensible guide, depending on use and dust."
  ],
  [
    "Why is water leaking from my indoor unit?",
    "Usually a blocked drain line, dirty filters causing ice, or a unit that is not level. Switch it off and have it checked."
  ],
  [
    "Do you provide electrical, HVAC and solar services?",
    "Yes. Alongside air conditioning installation, repair and maintenance, we offer HVAC solutions, electrical services and solar systems."
  ],
  [
    "Which areas do you serve?",
    "Areas include Wuse 2, Dawaki, Life Camp, Kabusa Garden Estate and Kado Estate. Call to ask about your location."
  ]
];

export const serviceFaqs = {
  "ac-installation": [
    [
      "Can you move an existing unit?",
      "Usually, yes. The unit and pipe run need checking first."
    ],
    [
      "Where should the indoor unit go?",
      "On a wall that lets air cross the room, with a practical drain route and service access."
    ]
  ],

  "ac-repair": [
    [
      "Should I keep running a faulty AC?",
      "Switch it off if it smells of burning, trips power, ices up or leaks near electrics."
    ],
    [
      "Repair or replace?",
      "It depends on the fault, the unit's condition and repair cost. We explain the options."
    ]
  ],

  "ac-servicing": [
    [
      "Can I clean the filter myself?",
      "Yes, gently washing and drying it helps. It does not replace coil and drain servicing."
    ],
    [
      "Does servicing include gas?",
      "Refrigerant is not used up in normal running. Low gas points to a leak that needs checking."
    ]
  ],

  "electrical-services": [
    [
      "Why does my breaker trip?",
      "Overload, a short circuit or a faulty appliance are common causes."
    ],
    [
      "Does an AC need its own circuit?",
      "A dedicated, correctly rated circuit is good practice."
    ]
  ],

  "hvac-installation": [
    [
      "What HVAC services do you provide?",
      "We provide air conditioning installation, servicing, maintenance and related HVAC solutions for homes and businesses in Abuja."
    ],
    [
      "Do you install HVAC systems for offices?",
      "Yes. We help with suitable cooling solutions for offices and other commercial spaces."
    ],
    [
      "How often should HVAC systems be maintained?",
      "Regular maintenance every three to six months is a useful guide, depending on usage and the environment."
    ]
  ],

  "solar-services": [
    [
      "Can solar run my AC?",
      "It can, if panels, inverter and battery are sized for it."
    ],
    [
      "What information do you need?",
      "Your appliances, hours of use and photos of the roof and meter area."
    ]
  ]
};
